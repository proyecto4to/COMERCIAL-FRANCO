---
id: "PV-DAT-MODELO"
titulo: "Modelo de datos"
tipo: "analisis-datos"
nivel: 2
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Convenciones (M_/T_/S_/V_, cabecera-detalle, IdUsuario+FechaReg, códigos char(1)), núcleo entidad-relación, 15 FK declaradas y 123 inferidas, dinero en float, sin lógica en procedimientos."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/claves_foraneas.md", "estado/relaciones_generadas.md"]
tags: ["puntov/datos"]
actualizado: "2026-11-29"
---

# Modelo de datos de `PUNTOV`

**Motor y origen:** SQL Server. La base nació en **SQL 2000** (`dtproperties`, 30 procedimientos `dt_*`), se respaldó en **SQL 2008** (archivo v655) y se analizó en SQL 2022 con compatibilidad 100. Intercalación `Modern_Spanish_CI_AS`. VERIFICADA · [[procedimientos-heredados-dt]].

## Convenciones (VERIFICADAS por el catálogo)
| Convención | Detalle |
|---|---|
| Prefijos | `M_` maestros (25 tablas) · `T_` transacciones (28) · `S_` sistema (7) · `V_` vistas (61) |
| Cabecera y detalle | `T_X` + `T_XDetalle` (factura, compra, ajustes, notas de crédito, presupuesto, devolución) |
| Claves | Entero `IdX` con identidad. 57 tablas con PK; **sin PK**: `M_ZonaVenta`, `S_Parametro`, `S_RegistroBorrado` |
| Auditoría | `IdUsuario` y `FechaReg` en **todas** las tablas salvo `S_RegistroBorrado`. `FechaReg` casi siempre vacía en facturas |
| Códigos | `char(1)` o `nchar(1)` con letras (`TipoEstado`, `TipoFactura`, `TipoImpresion`…). Ver [[codigos-y-estados]] |
| Dinero | **`float`** en 49 columnas de importes y precios. Hay riesgo de redondeo; ver [[deuda-tecnica]] |
| Totales | La cabecera de factura **no guarda el total**: lo calculan las vistas (`V_FacturaCliente.TotalGral`). El exe nuevo quiere agregarlo («Insertar TotalGral en la Cabe.») |
| Stock | Guardado de forma desnormalizada en `M_Producto.CantidadActual` |
| Lógica | 0 procedimientos y 0 triggers propios: la lógica vive en el exe y en las vistas |

## Núcleo entidad-relación (VERIFICADO; las relaciones marcadas «inf» son INFERIDAS por nombre de columna)
```mermaid
erDiagram
  M_Cliente ||--o{ T_FacturaCliente : "IdCliente (FK)"
  M_CondicionVenta ||--o{ T_FacturaCliente : "IdCondicionVenta (FK)"
  M_Vendedor ||--o{ T_FacturaCliente : "IdVendedor (inf)"
  T_Arqueo ||--o{ T_FacturaCliente : "IdArqueo (inf)"
  T_FacturaCliente ||--o{ T_FacturaClienteDetalle : "IdFacturaCliente (inf)"
  M_Producto ||--o{ T_FacturaClienteDetalle : "IdProducto (FK)"
  M_Impuesto ||--o{ T_FacturaClienteDetalle : "IdImpuesto (FK)"
  T_FacturaCliente ||--o{ T_FacturaClienteCuota : "IdFacturaCliente (FK)"
  T_FacturaCliente ||--o{ T_PagoClienteFactura : "IdFacturaCliente (FK)"
  T_PagoCliente ||--o{ T_PagoClienteFactura : "IdPagoCliente (inf)"
  M_Cliente ||--o{ T_PagoCliente : "IdCliente (inf)"
  M_Proveedor ||--o{ T_FacturaProveedor : "IdProveedor (FK)"
  T_FacturaProveedor ||--o{ T_FacturaProveedorDetalle : "IdFacturaProveedor (inf)"
  M_Producto ||--o{ T_FacturaProveedorDetalle : "IdProducto (FK)"
  T_Arqueo ||--o{ T_OtroEgreso : "IdArqueo (inf)"
  M_TipoEgreso ||--o{ T_OtroEgreso : "IdTipoEgreso (inf)"
  M_TipoGrupoEgreso ||--o{ M_TipoEgreso : "IdTipoGrupoEgreso (inf)"
  M_Marca ||--o{ M_Producto : "IdMarca (inf)"
  M_TipoProducto ||--o{ M_Producto : "IdTipoProducto (inf)"
  T_AjusteNegativo ||--o{ T_AjusteNegativoDetalle : "FK"
  T_AjustePositivo ||--o{ T_AjustePositivoDetalle : "FK"
  S_Usuario ||--o{ T_Arqueo : "IdUsuarioArqueo (inf)"
```

## Relaciones
- **15 FK declaradas**, creadas entre 2010 y 2019. Muchas son de 2019, cuando se reconstruyeron tablas.
- **123 relaciones inferidas**: la columna `IdX` coincide con la PK de otra tabla.
- **171 lecturas de vistas** sobre tablas o vistas.
- Todo está en el [[GRAFO]] y en `08_grafo/grafo-datos.md`. La ausencia de FK explica en parte los huérfanos y las facturas sin detalle ([[calidad-de-datos]]).

## Volumen (VERIFICADO)
Base de 37 MB. Las tablas grandes: `T_FacturaClienteDetalle` 164.869 · `T_FacturaCliente` 54.673 · `T_FacturaProveedorDetalle` 26.523 · `S_RegistroBorrado` 15.746 · `T_PagoClienteFactura` 8.740. Hay **15 tablas vacías**. Índice completo: [[INDICE_DATOS]].

## Evolución del esquema
Por fecha de creación: núcleo en 2006; egresos, ciudades e impuestos en 2009; proveedores y vendedores en 2010; IVA 5 %/10 % en 2012; presupuestos en 2014; cuotas e intereses en 2015; reconstrucción de factura, egresos y pagos el 21/07/2019; **arqueo** y nuevas versiones de producto y detalle el 25/10/2019; pagos de clientes en 2020. Ver [[linea-de-tiempo]].
