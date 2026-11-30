---
id: "PV-HERR-verificaciones"
titulo: "Consultas de verificación VQ-01…VQ-23"
tipo: "herramienta"
nivel: 4
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Consultas SQL de solo lectura que respaldan cada cifra de la bóveda (reglas, calidad, métricas); se citan como VQ-xx."
tags: ["puntov/herramienta", "sql"]
actualizado: "2026-11-29"
---

# Consultas de verificación (VQ-01…VQ-23)

Cada cifra de la bóveda cita la consulta que la produce (`VQ-xx`). Todas son **SELECT de solo lectura** sobre la copia montada `PUNTOV`.
Las fechas son relativas al respaldo (VQ-02 toma como corte la última factura con fecha válida), así que se pueden correr sobre un respaldo nuevo.
⚠️ VQ-20 devuelve datos por persona: sus resultados **no** se transcriben a la bóveda (solo agregados, VQ-23).

## Ejecutar (PowerShell 7, desde `PROJECT_VAULT`)

```text
$t = Get-Content -Raw herramientas/verificaciones.md
$sql = [regex]::Match($t, '(?s)(`{3,})sql\r?\n(.*?)\r?\n\1(\r?\n|$)').Groups[2].Value
$f = Join-Path $env:TEMP 'verificaciones_puntov.sql'; [IO.File]::WriteAllText($f, $sql, [Text.UTF8Encoding]::new($false))
sqlcmd -S .\SQLEXPRESS -E -C -d PUNTOV -f 65001 -W -s "|" -i $f
```

Para otra base (p. ej. un respaldo restaurado como `PUNTOV_2026`), cambiar `-d PUNTOV`. Ver [[entorno-de-analisis]] y [[mantenimiento-de-la-boveda]].

## Consultas

```sql
-- Verificaciones de reglas de negocio y calidad de datos sobre PUNTOV. SOLO LECTURA.
-- Cada bloque está separado por GO y tiene un identificador (VQ-xx) citado en las notas de la bóveda.
-- Ejecutar contra la copia montada (.\SQLEXPRESS, base PUNTOV).

-- VQ-01 Vistas cuya definición guardada no coincide con su nombre (renombradas con sp_rename)
SELECT o.name AS vista, LEFT(LTRIM(REPLACE(REPLACE(m.definition, CHAR(13), ' '), CHAR(10), ' ')), 60) AS inicio_definicion
FROM sys.sql_modules m JOIN sys.objects o ON o.object_id = m.object_id
WHERE o.type = 'V' AND PATINDEX('%VIEW%' + o.name + '[^A-Za-z0-9]%',
  REPLACE(REPLACE(REPLACE(m.definition, CHAR(13), ' '), CHAR(10), ' '), ']', ' ')) = 0
GO
-- VQ-02 Saldo real de cuentas por cobrar (V_FacturaClienteSaldo descuenta pagos parciales)
-- Fechas relativas al respaldo: @corte = última factura con fecha válida (11/06/2022 en el respaldo analizado).
-- Nota: excluye facturas sin detalle (su total es NULL); ver VQ-22.
DECLARE @corte datetime = (SELECT MAX(Fecha) FROM T_FacturaCliente WHERE Fecha <= GETDATE());
SELECT @corte AS fecha_corte, COUNT(*) AS facturas_con_saldo, SUM(Saldo) AS saldo_total,
  SUM(CASE WHEN f.Fecha >= DATEADD(YEAR, -1, @corte) THEN Saldo ELSE 0 END) AS saldo_ultimo_anio,
  SUM(CASE WHEN f.Fecha < DATEFROMPARTS(YEAR(@corte) - 3, 1, 1) THEN Saldo ELSE 0 END) AS saldo_anterior_a_tres_anios_calendario
FROM V_FacturaClienteSaldo s JOIN T_FacturaCliente f ON f.IdFacturaCliente = s.IdFacturaCliente WHERE s.Saldo > 0
GO
-- VQ-03 ¿El stock guardado (M_Producto.CantidadActual) coincide con el recalculado desde los movimientos?
WITH mov AS (
  SELECT d.IdProducto, SUM(d.Cantidad) AS q FROM T_FacturaProveedorDetalle d JOIN T_FacturaProveedor f ON f.IdFacturaProveedor = d.IdFacturaProveedor WHERE f.TipoEstado <> 'A' GROUP BY d.IdProducto
  UNION ALL SELECT d.IdProducto, -SUM(d.Cantidad) FROM T_FacturaClienteDetalle d JOIN T_FacturaCliente f ON f.IdFacturaCliente = d.IdFacturaCliente WHERE f.TipoEstado <> 'A' GROUP BY d.IdProducto
  UNION ALL SELECT IdProducto, SUM(Cantidad) FROM T_AjustePositivoDetalle GROUP BY IdProducto
  UNION ALL SELECT IdProducto, -SUM(Cantidad) FROM T_AjusteNegativoDetalle GROUP BY IdProducto),
calc AS (SELECT IdProducto, SUM(q) AS stock_calc FROM mov GROUP BY IdProducto)
SELECT COUNT(*) AS productos, SUM(CASE WHEN ABS(ISNULL(c.stock_calc, 0) - p.CantidadActual) < 0.001 THEN 1 ELSE 0 END) AS coinciden,
  SUM(CASE WHEN ABS(ISNULL(c.stock_calc, 0) - p.CantidadActual) >= 0.001 THEN 1 ELSE 0 END) AS difieren
FROM M_Producto p LEFT JOIN calc c ON c.IdProducto = p.IdProducto
GO
-- VQ-04 Números de factura repetidos entre facturas no anuladas
SELECT COUNT(*) AS numeros_repetidos, SUM(n) AS facturas_involucradas FROM (
  SELECT NroFacturaCliente, COUNT(*) AS n FROM T_FacturaCliente WHERE TipoEstado <> 'A' GROUP BY NroFacturaCliente HAVING COUNT(*) > 1) x
GO
-- VQ-05 Cabeceras de factura sin líneas de detalle, por estado
SELECT f.TipoEstado, COUNT(*) AS sin_detalle FROM T_FacturaCliente f
WHERE NOT EXISTS (SELECT 1 FROM T_FacturaClienteDetalle d WHERE d.IdFacturaCliente = f.IdFacturaCliente) GROUP BY f.TipoEstado
GO
-- VQ-06 Líneas vendidas por debajo del costo (excluye productos de cobro de servicios)
SELECT COUNT(*) AS lineas_bajo_costo, SUM(d.Cantidad * (d.PrecioCompra - d.PrecioUnitario)) AS perdida
FROM T_FacturaClienteDetalle d JOIN T_FacturaCliente f ON f.IdFacturaCliente = d.IdFacturaCliente
WHERE f.TipoEstado <> 'A' AND d.PrecioUnitario < d.PrecioCompra AND d.PrecioCompra > 0
GO
-- VQ-07 Uso del arqueo de caja y de la impresión por año
SELECT YEAR(Fecha) AS anio, COUNT(*) AS facturas,
  SUM(CASE WHEN IdArqueo IS NOT NULL AND IdArqueo > 0 THEN 1 ELSE 0 END) AS con_arqueo,
  SUM(CASE WHEN TipoImpresion = 'S' THEN 1 ELSE 0 END) AS impresas
FROM T_FacturaCliente WHERE Fecha BETWEEN '2004-01-01' AND GETDATE() GROUP BY YEAR(Fecha) ORDER BY anio
GO
-- VQ-08 Productos de "pasamanos" (cobros de servicios registrados como producto)
SELECT p.Descripcion, COUNT(*) AS lineas, SUM(d.Cantidad * d.PrecioUnitario) AS importe
FROM T_FacturaClienteDetalle d JOIN M_Producto p ON p.IdProducto = d.IdProducto
WHERE p.Descripcion LIKE '%PAGO EXPRESS%' OR p.Descripcion LIKE '%CARGA%' OR p.Descripcion LIKE '%GIRO%' OR p.Descripcion LIKE '%TIGO%' OR p.Descripcion LIKE '%PERSONAL%'
GROUP BY p.Descripcion ORDER BY importe
GO
-- VQ-09 Códigos de barra duplicados
SELECT COUNT(*) AS codigos_repetidos FROM (SELECT CodigoBarra FROM M_Producto WHERE ISNULL(CodigoBarra, '') <> '' GROUP BY CodigoBarra HAVING COUNT(*) > 1) x
GO
-- VQ-10 Productos creados por año (alta de catálogo)
SELECT YEAR(FechaReg) AS anio, COUNT(*) AS productos_nuevos FROM M_Producto GROUP BY YEAR(FechaReg) ORDER BY anio
GO
-- VQ-11 Facturas sin detalle por año y cuántas tienen pagos imputados
WITH sd AS (SELECT f.IdFacturaCliente, YEAR(f.Fecha) AS anio, CASE WHEN p.IdFacturaCliente IS NULL THEN 0 ELSE 1 END AS con_pago
  FROM T_FacturaCliente f LEFT JOIN (SELECT DISTINCT IdFacturaCliente FROM T_PagoClienteFactura) p ON p.IdFacturaCliente = f.IdFacturaCliente
  WHERE NOT EXISTS (SELECT 1 FROM T_FacturaClienteDetalle d WHERE d.IdFacturaCliente = f.IdFacturaCliente))
SELECT anio, COUNT(*) AS sin_detalle, SUM(con_pago) AS con_pago FROM sd GROUP BY anio ORDER BY anio
GO
-- VQ-12 Líneas de venta borradas por año (auditoría)
SELECT YEAR(FechaHora) AS anio, COUNT(*) AS lineas_borradas FROM S_RegistroBorrado WHERE NombreTabla = 'V_FacturaClienteDetalleP' GROUP BY YEAR(FechaHora) ORDER BY anio
GO
-- VQ-13 Cuotas por estado
SELECT TipoEstado, COUNT(*) AS cuotas, SUM(MontoCuota) AS monto, SUM(SaldoCuota) AS saldo, MIN(Fecha) AS primera, MAX(Fecha) AS ultima FROM T_FacturaClienteCuota GROUP BY TipoEstado
GO
-- VQ-14 Ventas, margen y ticket por año (facturas no anuladas con detalle)
WITH tot AS (SELECT IdFacturaCliente, SUM(Cantidad * PrecioUnitario) AS total, SUM(Cantidad * (PrecioUnitario - PrecioCompra)) AS margen FROM T_FacturaClienteDetalle GROUP BY IdFacturaCliente)
SELECT YEAR(f.Fecha) AS anio, COUNT(*) AS facturas, SUM(t.total) AS ventas, SUM(t.margen) AS margen, AVG(t.total) AS ticket
FROM T_FacturaCliente f JOIN tot t ON t.IdFacturaCliente = f.IdFacturaCliente WHERE f.TipoEstado <> 'A' GROUP BY YEAR(f.Fecha) ORDER BY anio OPTION (HASH JOIN)
GO
-- VQ-15 Ventas acumuladas por rubro
SELECT tp.Descripcion AS rubro, COUNT(DISTINCT p.IdProducto) AS productos, SUM(d.Cantidad * d.PrecioUnitario) AS ventas
FROM T_FacturaClienteDetalle d JOIN T_FacturaCliente f ON f.IdFacturaCliente = d.IdFacturaCliente JOIN M_Producto p ON p.IdProducto = d.IdProducto
LEFT JOIN M_TipoProducto tp ON tp.IdTipoProducto = p.IdTipoProducto WHERE f.TipoEstado <> 'A' GROUP BY tp.Descripcion ORDER BY ventas DESC
GO
-- VQ-16 Compras por año y las líneas de compra de mayor importe (detecta errores de carga)
SELECT YEAR(f.Fecha) AS anio, COUNT(DISTINCT f.IdFacturaProveedor) AS compras, SUM(d.Cantidad * d.PrecioUnitario) AS total
FROM T_FacturaProveedor f JOIN T_FacturaProveedorDetalle d ON d.IdFacturaProveedor = f.IdFacturaProveedor WHERE f.TipoEstado <> 'A' GROUP BY YEAR(f.Fecha) ORDER BY anio
GO
SELECT TOP 3 f.NroFacturaProveedor, f.Fecha, d.Cantidad, d.PrecioUnitario, d.Cantidad * d.PrecioUnitario AS total
FROM T_FacturaProveedorDetalle d JOIN T_FacturaProveedor f ON f.IdFacturaProveedor = d.IdFacturaProveedor ORDER BY d.Cantidad * d.PrecioUnitario DESC
GO
-- VQ-17 Stock: valor a costo, negativos y productos con mayor valor (detecta costos erróneos)
SELECT SUM(CASE WHEN CantidadActual > 0 THEN CantidadActual * PrecioCompra ELSE 0 END) AS valor_stock_costo,
  SUM(CASE WHEN CantidadActual < 0 THEN 1 ELSE 0 END) AS stock_negativo, SUM(CASE WHEN ISNULL(CodigoBarra, '') = '' THEN 1 ELSE 0 END) AS sin_codigo FROM M_Producto
GO
SELECT TOP 5 Descripcion, CantidadActual, PrecioCompra, CantidadActual * PrecioCompra AS valor FROM M_Producto ORDER BY CantidadActual * PrecioCompra DESC
GO
-- VQ-18 Clientes sin RUC
SELECT COUNT(*) AS clientes, SUM(CASE WHEN RUC IS NULL OR RUC IN ('', '0') THEN 1 ELSE 0 END) AS sin_ruc FROM M_Cliente
GO
-- VQ-19 Otros egresos por año y tipo
SELECT YEAR(e.Fecha) AS anio, te.Descripcion AS tipo, COUNT(*) AS n, SUM(e.TotalE + e.Total5 + e.Total10) AS total
FROM T_OtroEgreso e LEFT JOIN M_TipoEgreso te ON te.IdTipoEgreso = e.IdTipoEgreso WHERE ISNULL(e.TipoEstado, '') <> 'A'
GROUP BY YEAR(e.Fecha), te.Descripcion ORDER BY anio, total DESC
GO
-- VQ-20 Arqueos por usuario y facturas/borrados por usuario
-- ⚠️ DATOS PERSONALES: los resultados por persona NO se transcriben a la bóveda (solo agregados, ver VQ-23).
SELECT u.Descripcion AS usuario, COUNT(*) AS arqueos FROM T_Arqueo a LEFT JOIN S_Usuario u ON u.IdUsuario = a.IdUsuarioArqueo GROUP BY u.Descripcion
GO
SELECT YEAR(b.FechaHora) AS anio, u.Descripcion AS usuario, COUNT(*) AS facturas_borradas FROM S_RegistroBorrado b LEFT JOIN S_Usuario u ON u.IdUsuario = b.IdUsuario
WHERE b.NombreTabla = 'T_FacturaCliente' AND b.FechaHora >= '2019-01-01' GROUP BY YEAR(b.FechaHora), u.Descripcion ORDER BY anio
GO
-- VQ-21 Facturas por día de la semana (DATEFIRST por defecto: 1 = domingo)
SELECT DATEPART(WEEKDAY, Fecha) AS dia, COUNT(*) AS facturas FROM T_FacturaCliente WHERE TipoEstado <> 'A' GROUP BY DATEPART(WEEKDAY, Fecha) ORDER BY dia
GO
-- VQ-22 Cuotas pendientes según el estado de su factura y si la factura tiene detalle (explica U-014)
WITH det AS (SELECT DISTINCT IdFacturaCliente FROM T_FacturaClienteDetalle),
c AS (SELECT c.IdFacturaClienteCuota, c.SaldoCuota, ISNULL(f.TipoEstado, '(sin factura)') AS estado_factura,
        CASE WHEN f.IdFacturaCliente IS NULL THEN '-' WHEN d.IdFacturaCliente IS NULL THEN 'sin detalle' ELSE 'con detalle' END AS detalle
      FROM T_FacturaClienteCuota c LEFT JOIN T_FacturaCliente f ON f.IdFacturaCliente = c.IdFacturaCliente
      LEFT JOIN det d ON d.IdFacturaCliente = f.IdFacturaCliente
      WHERE c.TipoEstado = 'N')
SELECT estado_factura, detalle, COUNT(*) AS cuotas_pendientes, SUM(SaldoCuota) AS saldo_cuotas FROM c GROUP BY estado_factura, detalle ORDER BY 1, 2
GO
-- VQ-23 Facturas borradas por año (agregado, sin personas)
SELECT YEAR(FechaHora) AS anio, COUNT(*) AS facturas_borradas FROM S_RegistroBorrado
WHERE NombreTabla = 'T_FacturaCliente' GROUP BY YEAR(FechaHora) ORDER BY anio
```
