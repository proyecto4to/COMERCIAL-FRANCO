---
id: "PV-EXE-SQL"
titulo: "SQL embebido en el ejecutable"
tipo: "analisis"
nivel: 3
modulos: ["administracion"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "113 sentencias DDL (migración parcial de vistas y tablas) y 864 fragmentos DML armados por concatenación; 42 operaciones destructivas."
fuentes: ["05_ejecutable/_extraccion/exe_cadenas.md"]
tags: ["puntov/exe", "sql", "seguridad"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# SQL embebido en `PuntoV.exe`

- **VERIFICADA:** 113 fragmentos DDL y 864 fragmentos DML. Verbos DML: SELECT 653, WHERE 49, FROM 43, DELETE 39, UPDATE 23, ORDER 19, GROUP 12, EXEC 9, INSERT 7, LEFT 3, CALL 2, BACKUP 2.
- **VERIFICADA:** el SQL se arma **concatenando texto**. Hay 460 fragmentos que terminan en `= '` o `=` esperando un valor, por ejemplo el login: `… WHERE IdUsuario = ` + `… AND ClaveSeguridad = '`.
- **INFERIDA (alta):** por la concatenación es **posible la inyección SQL**, incluida la del login. No se probó en ejecución porque el exe no arranca. Ver [[seguridad]] y [[registro-de-riesgos]] R-006.
- Las cadenas se redactaron: contraseñas, IPs, correos y números largos quedan como `[REDACTADO]`.

## Operaciones destructivas o de administración (42)
- `0x73254` CREATE DATABASE
- `0x73a20` DROP DATABASE
- `0x605ec` DELETE FROM [
- `0x6ee84` RESTORE DATABASE
- `0x7bacc` BACKUP DATABASE [
- `0x82bb0` DELETE FROM T_DevolucionCliente WHERE IdDevolucionCliente =
- `0x847f4` DELETE FROM T_FacturaCompraCliente WHERE IdFacturaCompraCliente =
- `0x85e58` DELETE FROM T_NotaCreditoCliente WHERE IdNotaCreditoCliente =
- `0x88fa8` DELETE FROM T_NotaCreditoProveedor WHERE IdNotaCreditoProveedor =
- `0x8a75c` DELETE FROM T_PagoClienteTarjeta WHERE IdPagoClienteTarjeta =
- `0x8acfc` DELETE FROM T_PagoClienteFactura WHERE IdPagoClienteFactura =
- `0x8adcc` DELETE FROM T_PagoClienteCheque WHERE IdPagoClienteCheque =
- `0x8aed8` DELETE FROM T_PagoClienteNotaCredito WHERE IdNotaCreditoCliente =
- `0x8c7f8` DELETE FROM T_PagoCliente WHERE IdPagoCliente =
- `0x8e200` DELETE FROM T_PagoProveedorFactura WHERE IdPagoProveedorFactura =
- `0x8e354` DELETE FROM T_PagoProveedorCheque WHERE IdPagoProveedorCheque =
- `0x8e3dc` DELETE FROM T_PagoProveedorNotaCredito WHERE IdNotaCreditoProveedor =
- `0x8f250` DELETE FROM T_PagoProveedor WHERE IdPagoProveedor =
- `0x8fa60` DELETE FROM T_ArqueoAD WHERE IdArqueoAD =
- `0x90498` DELETE FROM T_AjustePositivo WHERE IdAjustePositivo =
- `0x9112c` DELETE FROM
- `0x936ec` DELETE FROM T_CantidadHistorica
- `0x93cfc` DELETE FROM T_Importacion WHERE IdImportacion =
- `0x95578` DELETE FROM T_Produccion WHERE IdProduccion =
- `0x96954` DELETE FROM T_NotaRemision WHERE IdNotaRemision =
- `0x98278` DELETE FROM T_FacturaClienteCuota WHERE IdFacturaCliente =
- `0x9940c` DELETE FROM T_AjusteNegativo WHERE IdAjusteNegativo =
- `0x99e20` DELETE FROM T_Prestamo WHERE IdPrestamo =
- `0x9a460` DELETE FROM M_PlantillaTexto WHERE IdPlantillaTexto =
- `0x9b178` DELETE FROM T_FacturaCliente WHERE IdFacturaCliente NOT IN (SELECT IdFacturaCliente FROM T_FacturaClienteDetalle)
- `0x9fa5c` DELETE FROM T_OrdenPago WHERE IdOrdenPago =
- `0xa0860` DELETE FROM T_ResumenCobranza WHERE IdResumenCobranza =
- `0xa1050` DELETE FROM T_ResumenFactura WHERE IdResumenFactura =
- `0xa16c8` DELETE FROM T_Viaje WHERE IdViaje =
- `0xa3a94` DELETE FROM T_Inventario WHERE IdInventario =
- `0xa55ec` DELETE FROM T_Transferencia WHERE IdTransferencia =
- `0xa72cc` DELETE FROM T_ReciboEquipo WHERE IdReciboEquipo =
- `0xa826c` DELETE FROM T_OrdenCompra WHERE IdOrdenCompra =
- `0xa9d24` DELETE FROM T_Presupuesto WHERE IdPresupuesto =
- `0xaca70` DELETE FROM T_PagoClienteTipoPago WHERE IdPagoClienteTipoPago =
- `0xb1c74` DELETE FROM T_FacturaCliente WHERE IdFacturaCliente =
- `0xbcda8` DELETE FROM T_FacturaProveedor WHERE IdFacturaProveedor =

## DDL: migraciones que el exe aplica por su cuenta
- `0x4e194` CREATE VIEW [dbo].[V_CantHistProdActu] AS SELECT 'A' AS Tipo, 0 AS IdCabe, '01/01/2500' AS Fecha, 0 AS IdDeta, IdProducto, CantidadActual FROM dbo.M_Producto
- `0x4e37c` CREATE VIEW [dbo].[V_CantHistNtCrProv] AS SELECT TOP (100) PERCENT 'D' AS Tipo, dbo.T_NotaCreditoProveedor.IdNotaCreditoProveedor AS IdCabe, dbo.T_NotaCreditoPr
- `0x4e754` CREATE VIEW [dbo].[V_CantHistNtCrClie] AS SELECT TOP (100) PERCENT 'R' AS Tipo, dbo.T_NotaCreditoCliente.IdNotaCreditoCliente AS IdCabe, dbo.T_NotaCreditoClient
- `0x4ed10` CREATE VIEW [dbo].[V_CantHistFactProv] AS SELECT TOP (100) PERCENT 'C' AS Tipo, dbo.T_FacturaProveedor.IdFacturaProveedor AS IdCabe, dbo.T_FacturaProveedor.Fech
- `0x4f2d8` CREATE VIEW [dbo].[V_CantHistFactClie] AS SELECT TOP (100) PERCENT 'V' AS Tipo, dbo.T_FacturaCliente.IdFacturaCliente AS IdCabe, dbo.T_FacturaCliente.Fecha, dbo
- `0x4f6a4` CREATE VIEW [dbo].[V_CantHistAjusPosi] AS SELECT TOP (100) PERCENT 'P' AS Tipo, dbo.T_AjustePositivo.IdAjustePositivo AS IdCabe, dbo.T_AjustePositivo.Fecha, dbo
- `0x4fc64` CREATE VIEW [dbo].[V_CantHistAjusNega] AS SELECT TOP (100) PERCENT 'N' AS Tipo, dbo.T_AjusteNegativo.IdAjusteNegativo AS IdCabe, dbo.T_AjusteNegativo.Fecha, dbo
- `0x5003c` CREATE VIEW [dbo].[V_CantHistUA] AS SELECT * From dbo.V_CantHistAjusNega Union All SELECT * From dbo.V_CantHistAjusPosi Union All SELECT * From dbo.V_CantHistFa
- `0x50410` CREATE VIEW [dbo].[V_CantHist] AS SELECT TOP (100) PERCENT Tipo, IdCabe, Fecha, IdDeta, IdProducto, Cantidad From dbo.V_CantHistUA ORDER BY Fecha DESC
- `0x51aa0` CREATE TABLE [dbo].[T_FacturaClienteCuota]( [IdFacturaClienteCuota] [int] IDENTITY(1,1)
- `0x521c4` CREATE VIEW [dbo].[V_FacturaClienteCuota] AS
- `0x5293c` DROP VIEW V_FacturaClienteDetalleP
- `0x52988` DROP VIEW [dbo].[V_Producto]
- `0x529c8` CREATE VIEW V_FacturaClienteDetalleP AS SELECT dbo.T_FacturaClienteDetalle.IdFacturaClienteDetalle, dbo.T_FacturaClienteDetalle.IdFacturaCliente, dbo.T_FacturaC
- `0x5318c` CREATE VIEW [dbo].[V_Producto] AS SELECT dbo.M_Producto.IdProducto, dbo.M_Producto.CodigoBarra, dbo.M_Producto.Descripcion, dbo.M_Producto.CantidadActual, dbo.M
- `0x5389c` CREATE VIEW [dbo].[V_Producto] AS SELECT dbo.M_Producto.IdProducto, dbo.M_Producto.CodigoBarra, dbo.M_Producto.Descripcion, dbo.M_Producto.CantidadActual, dbo.M
- `0x53b0c` CREATE VIEW [dbo].[V_Producto] AS SELECT dbo.M_Producto.IdProducto, dbo.M_Producto.CodigoBarra, dbo.M_Producto.Descripcion, dbo.M_Producto.PrecioVenta, dbo.M_Pr
- `0x53d7c` CREATE VIEW [dbo].[V_Producto] AS SELECT dbo.M_Producto.IdProducto, dbo.M_Producto.CodigoBarra, dbo.M_Producto.Descripcion, dbo.M_Producto.CantidadActual, dbo.M
- `0x54638` DROP VIEW V_RG90_Cliente
- `0x54714` CREATE VIEW V_RG90_Cliente AS SELECT TOP (100) PERCENT IdCliente, Descripcion, RUC, CASE WHEN LEN(RUC) < 6 THEN 'X' WHEN CHARINDEX('-', RUC) > 0 THEN SUBSTRING(
- `0x54c18` DROP VIEW V_RG90_1
- `0x54c44` CREATE VIEW V_RG90_1 AS
- `0x56130` DROP VIEW V_RG90_1n
- `0x5615c` CREATE VIEW V_RG90_1n AS
- `0x575cc` DROP VIEW V_Arqueo
- `0x575f8` CREATE VIEW V_Arqueo AS SELECT TOP (100) PERCENT dbo.T_Arqueo.IdArqueo, dbo.T_Arqueo.NroArqueo, dbo.T_Arqueo.FechaHoraApertura, dbo.T_Arqueo.FechaHoraCierre, db
- `0x57bb0` CREATE VIEW [dbo].[V_FacturaClienteTotalGral] AS SELECT IdFacturaCliente, SUM(PrecioUnitario * Cantidad) AS TotalGral From dbo.T_FacturaClienteDetalle GROUP BY 
- `0x57d98` CREATE VIEW V_FacturaClienteBuscar AS SELECT dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.Fecha, dbo.M_Cl
- `0x58350` CREATE VIEW [dbo].[V_FacturaClientePago] AS SELECT dbo.V_FacturaCliente.IdFacturaCliente, dbo.V_FacturaCliente.NroFacturaCliente, dbo.V_FacturaCliente.Fecha, db
- `0x58908` CREATE VIEW [dbo].[V_FacturaProveedorPago] AS SELECT dbo.V_FacturaProveedor.IdFacturaProveedor, dbo.V_FacturaProveedor.NroFacturaProveedor, dbo.V_FacturaProveed
- `0x58ed4` CREATE VIEW [dbo].[V_FacturaClienteDetalleP] AS SELECT dbo.T_FacturaClienteDetalle.IdFacturaClienteDetalle, dbo.T_FacturaClienteDetalle.IdFacturaCliente, dbo.T_
- `0x59688` ALTER VIEW [dbo].[V_FacturaClienteDetalleP] AS SELECT dbo.T_FacturaClienteDetalle.IdFacturaClienteDetalle, dbo.T_FacturaClienteDetalle.IdFacturaCliente, dbo.T_F
- `0x59e48` CREATE VIEW [dbo].[V_Presupuesto] AS SELECT dbo.T_Presupuesto.IdPresupuesto, dbo.T_Presupuesto.NroPresupuesto, dbo.T_Presupuesto.TipoFactura, dbo.T_Presupuesto.
- `0x5ab6c` DROP VIEW V_RG90_1n
- `0x5abe4` CREATE VIEW [dbo].[V_RG90_1n] AS SELECT '1' AS TIPO_REGISTRO, dbo.V_RG90_Cliente.RG90_IDENTIFICADOR AS TIPO_IDENTIFICACION, dbo.V_RG90_Cliente.RG90_RUC AS IDENT
- `0x5c818` DROP VIEW V_RG90_1
- `0x5c8ac` CREATE VIEW [dbo].[V_RG90_1] AS SELECT '1' AS TIPO_REGISTRO, CASE dbo.M_Cliente.RUC WHEN '0' THEN '15' ELSE '11' END AS TIPO_IDENTIFICACION, CASE WHEN LEN(dbo.M
- `0x5d3d8` DROP VIEW V_FacturaClienteIVA105
- `0x5d7d4` DROP VIEW V_NotaCreditoClienteIVA105
- `0x5da08` CREATE VIEW dbo.V_NotaCreditoClienteIVA105 AS SELECT dbo.T_NotaCreditoCliente.IdNotaCreditoCliente, dbo.T_NotaCreditoCliente.NroNotaCreditoCliente, 'N' AS TipoF
- `0x5f0f4` CREATE VIEW dbo.V_FacturaClienteIVA105 AS SELECT dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.TipoFactura
- `0x61b10` DROP VIEW [dbo].[V_ProductoPrVentPrComp]
- `0x61bdc` CREATE VIEW V_ProductoPrVentPrComp AS SELECT IdProducto, CodigoBarra, Descripcion, PrecioCompra, PrecioVenta, PrecioVentaMinimo, IdUsuario, FechaReg From M_Prod
- `0x665a0` ALTER VIEW [dbo].[V_FiltroEspecialFacturaCliente] AS SELECT dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.
- `0x67304` ALTER VIEW [dbo].[V_FiltroEspecialFacturaProveedor] AS SELECT dbo.T_FacturaProveedor.IdFacturaProveedor, dbo.T_FacturaProveedor.NroFacturaProveedor, dbo.T_Factu
- `0x68024` ALTER VIEW [dbo].[V_FiltroEspecialNotaRemision] AS SELECT dbo.T_NotaRemision.IdNotaRemision, dbo.T_NotaRemision.NroNotaRemision, dbo.M_TipoRemision.Descripcion,
- `0x68eb4` ALTER VIEW ---> Terminado
- `0x68eec` CREATE TABLE [dbo].[T_NotaRemision] ([IdNotaRemision] [int] IDENTITY(1,1) NOT NULL,
- `0x69d70` CREATE TABLE [dbo].[T_NotaRemision] ---> Terminado
- `0x69ddc` CREATE TABLE [dbo].[T_NotaRemisionDetalle] ([IdNotaRemisionDetalle] [int] IDENTITY(1,1) NOT NULL,
- `0x6a470` ALTER TABLE [dbo].[T_NotaRemisionDetalle] WITH CHECK ADD CONSTRAINT [FK_T_NotaRemisionDetalle_M_Impuesto] FOREIGN KEY([IdImpuesto])
- `0x6a788` CREATE VIEW V_FiltroEspecialNotaRemisionSerial ---> Terminado
- `0x6ad64` CREATE VIEW V_FiltroEspecialNotaRemision ---> Terminado
- `0x6af68` CREATE TABLE [dbo].[T_NotaRemisionDetalle] ---> Terminado
- `0x6b018` CREATE VIEW [dbo].[V_FiltroEspecialNotaRemision] AS SELECT dbo.T_NotaRemision.IdNotaRemision, dbo.T_NotaRemision.NroNotaRemision, dbo.M_TipoRemision.Descripcion
- `0x6b20c` CREATE VIEW [dbo].[V_FiltroEspecialNotaRemisionSerial] AS SELECT dbo.T_NotaRemision.IdNotaRemision, dbo.T_NotaRemision.NroNotaRemision, dbo.T_NotaRemision.Fecha
- `0x6bdb4` CREATE VIEW dbo.V_PagoClienteCQ AS SELECT 'Q' AS Tipo, dbo.T_PagoClienteCheque.IdPagoClienteCheque, dbo.T_PagoClienteCheque.IdPagoCliente, dbo.M_Banco.Descripci
- `0x6c1a0` CREATE VIEW dbo.V_PagoClienteEF AS SELECT 'E' AS Tipo, IdPagoCliente AS IdPagoCliente2, IdPagoCliente, NroRecibo, Fecha, MontoEfectivo FROM dbo.T_PagoCliente
- `0x6c394` CREATE VIEW dbo.V_PagoClienteFC AS SELECT 'F' AS Tipo, dbo.V_PagoClienteFactura.IdPagoClienteFactura, dbo.V_PagoClienteFactura.IdPagoCliente, dbo.V_PagoClienteF
- `0x6c778` CREATE VIEW dbo.V_PagoClienteNC AS SELECT 'N' AS Tipo, dbo.V_NotaCreditoCliente.IdNotaCreditoCliente AS IdTransaccion, dbo.T_PagoClienteNotaCredito.IdPagoClient
- `0x6cbc8` CREATE VIEW dbo.V_PagoClienteCompleto AS SELECT * From dbo.V_PagoClienteNC Union All SELECT * From dbo.V_PagoClienteEF Union All SELECT * From dbo.V_PagoCliente
- `0x6cdbc` CREATE VIEW V_FiltroEspecialFacturaCliente AS SELECT dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.TipoFac
- `0x6cf48` CREATE VIEW V_FiltroEspecialFacturaProveedor AS
- `0x6eae8` CREATE VIEW V_FacturaCliente AS SELECT dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.TipoFactura, dbo.T_Fa
- `0x6efec` ALTER TABLE [dbo].[T_FacturaClienteCuota] CHECK CONSTRAINT [FK_T_FacturaClienteCuota_T_FacturaCliente]
- `0x6f248` ALTER VIEW [dbo].[V_FacturaCliente] AS
- `0x6f5dc` CREATE TABLE [dbo].[T_FacturaClienteCuota] ---> Terminado
- `0x6fb84` ALTER VIEW [dbo].[V_FacturaCliente] ---> Terminado
- `0x6ffa0` CREATE VIEW V_FiltroEspecialPagoCliente AS
- `0x70598` CREATE VIEW V_FiltroEspecialPagoProveedor AS
- `0x710ec` CREATE VIEW V_FiltroEspecialFacturaCompraCliente AS
- `0x71e24` CREATE TABLE [dbo].[T_FacturaClienteCuota](
- `0x720b4` ALTER VIEW [dbo].[V_PagoClienteFactura] AS
- `0x72120` ALTER TABLE [dbo].[T_FacturaClienteCuota] WITH CHECK ADD CONSTRAINT [FK_T_FacturaClienteCuota_T_FacturaCliente] FOREIGN KEY([IdFacturaCliente])
- `0x727fc` CREATE VIEW [dbo].[V_FiltroEspecialAjusteNegativo y Positivo] ---> Terminado
- `0x72a44` CREATE VIEW [dbo].[V_FiltroEspecialAjusteNegativo] AS
- `0x72ddc` ALTER VIEW [dbo].[V_PagoClienteFactura] ---> Terminado
- `0x72e50` CREATE VIEW [dbo].[V_Cuota] AS
- `0x72fd0` CREATE VIEW [dbo].[V_ProductoEntradaSalidaTotal] AS
- `0x731fc` CREATE VIEW [dbo].[V_ProductoSalida] AS
- `0x73254` CREATE DATABASE
- `0x73368` CREATE VIEW [dbo].[V_PagoClienteFactura] ---> Terminado
- `0x733dc` CREATE VIEW [dbo].[V_ProductoEntrada] AS
- `0x7374c` CREATE VIEW [dbo].[V_ProductoEntradaTotal] AS
- `0x73a20` DROP DATABASE
- `0x73b34` CREATE VIEW [dbo].[V_ProductoSalidaTotal] AS
- `0x73d54` CREATE VIEW [dbo].[V_ProductoEntradaSalidaTotal] ---> Terminado
- `0x7492c` CREATE VIEW [dbo].[V_FiltroEspecialAjustePositivo] AS
- `0x87224` DROP VIEW [dbo].[V_NotaCreditoCliente]
- `0x87278` CREATE VIEW [dbo].[V_NotaCreditoCliente] AS
- `0x89680` DROP VIEW [dbo].[V_NotaCreditoProveedor]
- `0x8986c` CREATE VIEW [dbo].[V_NotaCreditoProveedor] AS SELECT dbo.T_NotaCreditoProveedor.IdNotaCreditoProveedor, dbo.T_NotaCreditoProveedor.NroNotaCreditoProveedor, dbo.
- `0x9b534` CREATE VIEW [dbo].[V_ArqueoTotalGral] AS SELECT dbo.T_Arqueo.IdArqueo, SUM(dbo.V_FacturaCliente.TotalGral) AS TotalGral
- `0x9b914` CREATE VIEW [dbo].[V_Arqueo] AS SELECT dbo.T_Arqueo.IdArqueo, dbo.T_Arqueo.NroArqueo, dbo.T_Arqueo.FechaHoraApertura, dbo.T_Arqueo.FechaHoraCierre, dbo.S_Usuari
- `0x9c5c0` CREATE NONCLUSTERED INDEX IX_T_FacturaCliente_IdArqueo ON dbo.T_FacturaCliente (IdArqueo)
- `0x9c990` CREATE NONCLUSTERED INDEX IX_T_OtroEgreso_IdArqueo ON dbo.T_OtroEgreso (IdArqueo)
- `0x9ce60` CREATE NONCLUSTERED INDEX IX_T_FacturaClienteDetalle_IdFacturaCliente ON dbo.T_FacturaClienteDetalle (IdFacturaCliente)
- `0x9cff0` CREATE VIEW dbo.V_FacturaCliente AS
- `0x9d164` CREATE NONCLUSTERED INDEX IX_M_TipoEgreso_IdTipoGrupoEgreso ON dbo.M_TipoEgreso (IdTipoGrupoEgreso)
- `0x9d430` CREATE NONCLUSTERED INDEX IX_M_ProveedorEgreso_IdProveedorEgreso ON dbo.M_ProveedorEgreso (IdProveedorEgreso)
- `0x9db34` CREATE VIEW dbo.V_OtroEgreso AS
- `0x9e0ec` CREATE VIEW dbo.V_ArqueoIE AS
- `0x9e760` CREATE FUNCTION dbo.fn_ArqueoIE (@IdArqueo INT) RETURNS TABLE AS RETURN (
- `0xa57c4` DROP VIEW V_TransferenciaDetalle
- `0xa9e6c` CREATE VIEW [dbo].[V_PresupuestoDetalle] AS
- `0xb8f6c` CREATE VIEW [dbo].[V_FacturaClienteVendedor] AS SELECT 'F' AS Tipo, dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_Factura
- `0xb990c` CREATE VIEW [dbo].[V_NotaCreditoClienteVendedor] AS SELECT 'N' AS Tipo, dbo.T_NotaCreditoCliente.IdNotaCreditoCliente, dbo.T_NotaCreditoCliente.NroNotaCreditoCl
- `0xba198` CREATE VIEW [dbo].[V_FactClieVend-NotaCredClieVend] AS SELECT * From dbo.V_FacturaClienteVendedor
- `0xbd048` CREATE VIEW [dbo].[V_DepositoProducto]
- `0xbd09c` CREATE VIEW [dbo].[V_DepositoProducto] AS SELECT dbo.M_DepositoProducto.IdDepositoProducto, dbo.M_DepositoProducto.IdDeposito, dbo.M_Deposito.Descripcion AS Dep
- `0xbd5d4` CREATE VIEW [dbo].[V_FacturaProveedorDetalle]
- `0xbe198` CREATE VIEW [dbo].[V_FacturaProveedorDetalle] AS SELECT dbo.T_FacturaProveedorDetalle.IdFacturaProveedorDetalle, dbo.T_FacturaProveedor.IdFacturaProveedor, dbo.
- `0xbea3c` DROP VIEW [dbo].[V_FacturaProveedorDetalle]
