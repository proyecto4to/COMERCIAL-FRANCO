-- Capa A · vistas traducidas de T-SQL (generado por migracion/src/vistas.ts)

CREATE VIEW origen."v_arqueo" AS
SELECT     T_Arqueo.IdArqueo, T_Arqueo.NroArqueo, T_Arqueo.FechaHoraApertura, T_Arqueo.FechaHoraCierre, T_Arqueo.IdUsuarioArqueo, 
                      S_Usuario.Descripcion, T_Arqueo.MontoApertura, T_Arqueo.Obs, T_Arqueo.TipoEstado
FROM         T_Arqueo LEFT OUTER JOIN
                      S_Usuario ON T_Arqueo.IdUsuarioArqueo = S_Usuario.IdUsuario;

CREATE VIEW origen."v_otroegreso" AS
SELECT      T_OtroEgreso.IdOtroEgreso, T_OtroEgreso.NroComprobante, T_OtroEgreso.Fecha, M_ProveedorEgreso.IdProveedorEgreso, 
                      M_ProveedorEgreso.Descripcion AS Proveedor, M_ProveedorEgreso.RUC, M_TipoEgreso.IdTipoGrupoEgreso, 
                      M_TipoGrupoEgreso.Descripcion AS TipoGrupoEgreso, T_OtroEgreso.IdTipoEgreso, M_TipoEgreso.Descripcion AS TipoEgreso, T_OtroEgreso.TotalE, 
                      T_OtroEgreso.Total5, T_OtroEgreso.Total10, T_OtroEgreso.TotalE + T_OtroEgreso.Total5 + T_OtroEgreso.Total10 AS TotalGral, 
                      T_OtroEgreso.Obs, T_OtroEgreso.TipoEstado, T_OtroEgreso.IdArqueo, T_OtroEgreso.IdUsuario, T_OtroEgreso.FechaReg
FROM         M_ProveedorEgreso INNER JOIN
                      T_OtroEgreso ON M_ProveedorEgreso.IdProveedorEgreso = T_OtroEgreso.IdProveedorEgreso LEFT OUTER JOIN
                      M_TipoGrupoEgreso RIGHT OUTER JOIN
                      M_TipoEgreso ON M_TipoGrupoEgreso.IdTipoGrupoEgreso = M_TipoEgreso.IdTipoGrupoEgreso ON 
                      T_OtroEgreso.IdTipoEgreso = M_TipoEgreso.IdTipoEgreso
ORDER BY T_OtroEgreso.Fecha DESC;

CREATE VIEW origen."v_facturacliente" AS
SELECT     T_FacturaCliente.IdFacturaCliente, T_FacturaCliente.NroFacturaCliente, T_FacturaCliente.TipoFactura, T_FacturaCliente.Fecha, T_FacturaCliente.TipoEstado, 
                      T_FacturaCliente.IdCliente, CASE WHEN T_FacturaCliente.TipoEstado = 'A' THEN 0 ELSE SUM(T_FacturaClienteDetalle.Cantidad * T_FacturaClienteDetalle.PrecioUnitario) 
                      END AS TotalGral, T_FacturaCliente.FechaCanc, T_FacturaCliente.IdCondicionVenta, T_FacturaCliente.CantidadCuota, M_Cliente.Descripcion, M_Cliente.RUC, 
                      T_FacturaCliente.Obs, T_FacturaCliente.IdArqueo, T_FacturaCliente.TipoImpresion, T_FacturaCliente.IdUsuario, T_FacturaCliente.FechaReg
FROM         T_FacturaCliente INNER JOIN
                      M_Cliente ON T_FacturaCliente.IdCliente = M_Cliente.IdCliente LEFT OUTER JOIN
                      T_FacturaClienteDetalle ON T_FacturaCliente.IdFacturaCliente = T_FacturaClienteDetalle.IdFacturaCliente
GROUP BY T_FacturaCliente.IdCliente, T_FacturaCliente.Fecha, T_FacturaCliente.TipoFactura, T_FacturaCliente.NroFacturaCliente, T_FacturaCliente.IdFacturaCliente, 
                      T_FacturaCliente.TipoEstado, T_FacturaCliente.FechaCanc, T_FacturaCliente.IdCondicionVenta, T_FacturaCliente.CantidadCuota, T_FacturaCliente.IdArqueo, 
                      M_Cliente.Descripcion, T_FacturaCliente.Obs, M_Cliente.RUC, T_FacturaCliente.TipoImpresion, T_FacturaCliente.IdUsuario, T_FacturaCliente.FechaReg;

CREATE VIEW origen."v_arqueoie" AS
SELECT     'E' AS TipoArqueo, IdArqueo, IdOtroEgreso, NroComprobante, Fecha, Proveedor, RUC, TotalGral * - 1 AS TotalFactura, TotalGral * - 1 AS TotalGral, 'C' AS TipoFactura, 
                      Obs, TipoEstado, 'S' AS TipoImpresion, IdUsuario
FROM         V_OtroEgreso
UNION ALL
SELECT     'I' AS TipoArqueo, IdArqueo, IdFacturaCliente, NroFacturaCliente, Fecha, Descripcion, RUC, TotalGral AS TotalFactura, 
                      CASE WHEN V_FacturaCliente.TipoFactura = 'C' THEN V_FacturaCliente.TotalGral ELSE 0 END AS TotalGral, TipoFactura, Obs, TipoEstado, TipoImpresion, 
                      IdUsuario
FROM         V_FacturaCliente;

CREATE VIEW origen."v_cuota" AS
SELECT     T_FacturaClienteCuota.IdFacturaClienteCuota, T_FacturaClienteCuota.IdFacturaCliente, T_FacturaCliente.NroFacturaCliente, T_FacturaCliente.IdCliente, 
                      T_FacturaClienteCuota.NroCuota, T_FacturaClienteCuota.Fecha, T_FacturaClienteCuota.MontoCuota, T_FacturaClienteCuota.SaldoCuota, T_FacturaClienteCuota.PagoParcial, 
                      T_FacturaClienteCuota.TipoEstado, T_FacturaClienteCuota.FechaReg AS Descripcion
FROM         T_FacturaCliente INNER JOIN
                      T_FacturaClienteCuota ON T_FacturaCliente.IdFacturaCliente = T_FacturaClienteCuota.IdFacturaCliente;

CREATE VIEW origen."v_devolucionclientedetalle" AS
SELECT     T_DevolucionCliente.IdDevolucionCliente, T_DevolucionCliente.NroDevolucionCliente, T_DevolucionCliente.Fecha, 
                      T_DevolucionCliente.IdCliente, 
                      T_DevolucionClienteDetalle.Cantidad * T_DevolucionClienteDetalle.PrecioUnitario - T_DevolucionClienteDetalle.Cantidad * T_DevolucionClienteDetalle.PrecioUnitarioC
                       AS TotalGral
FROM         T_DevolucionCliente INNER JOIN
                      T_DevolucionClienteDetalle ON T_DevolucionCliente.IdDevolucionCliente = T_DevolucionClienteDetalle.IdDevolucionCliente CROSS JOIN
                      V_FacturaCliente;

CREATE VIEW origen."v_facturaproveedor" AS
SELECT      T_FacturaProveedor.IdFacturaProveedor, T_FacturaProveedor.NroFacturaProveedor, T_FacturaProveedor.TipoFactura, 
                      T_FacturaProveedor.Fecha, T_FacturaProveedor.TipoEstado, T_FacturaProveedor.IdProveedor, 
                      SUM(T_FacturaProveedorDetalle.Cantidad * T_FacturaProveedorDetalle.PrecioUnitario) AS TotalGral, T_FacturaProveedor.FechaCanc, 
                      T_FacturaProveedor.IdCondicionVenta
FROM         T_FacturaProveedor INNER JOIN
                      T_FacturaProveedorDetalle ON T_FacturaProveedor.IdFacturaProveedor = T_FacturaProveedorDetalle.IdFacturaProveedor
GROUP BY T_FacturaProveedor.IdProveedor, T_FacturaProveedor.Fecha, T_FacturaProveedor.TipoFactura, 
                      T_FacturaProveedor.NroFacturaProveedor, T_FacturaProveedor.IdFacturaProveedor, T_FacturaProveedor.TipoEstado, 
                      T_FacturaProveedor.FechaCanc, T_FacturaProveedor.IdCondicionVenta
ORDER BY T_FacturaProveedor.IdFacturaProveedor;

CREATE VIEW origen."v_egresofacturaproveedor" AS
SELECT     'E' AS TipoTransaccion, 'CC' AS TipoEgreso, V_FacturaProveedor.NroFacturaProveedor, V_FacturaProveedor.FechaCanc, '0' AS NroAuxiliar, 
                      M_Proveedor.Descripcion, V_FacturaProveedor.TipoEstado, V_FacturaProveedor.TotalGral
FROM         V_FacturaProveedor INNER JOIN
                      M_Proveedor ON V_FacturaProveedor.IdProveedor = M_Proveedor.IdProveedor
WHERE     (V_FacturaProveedor.TipoFactura = 'C') AND (V_FacturaProveedor.TipoEstado = 'S');

CREATE VIEW origen."v_egresopagoproveedorcheque" AS
SELECT     'E' AS TipoTransaccion, 'PC' AS TipoEgreso, T_PagoProveedor.NroRecibo, T_PagoProveedor.Fecha, 
                      T_PagoProveedorCheque.NroCheque, M_Proveedor.Descripcion, T_PagoProveedorCheque.TipoEstado, 
                      T_PagoProveedorCheque.MontoCheque
FROM         T_PagoProveedor INNER JOIN
                      T_PagoProveedorCheque ON T_PagoProveedor.IdPagoProveedor = T_PagoProveedorCheque.IdPagoProveedor INNER JOIN
                      M_Proveedor ON T_PagoProveedor.IdProveedor = M_Proveedor.IdProveedor;

CREATE VIEW origen."v_egresopagoproveedorefectivo" AS
SELECT     'E' AS TipoTransaccion, 'PE' AS TipoEgreso, T_PagoProveedor.NroRecibo, T_PagoProveedor.Fecha, '0' AS NroAuxiliar, 
                      M_Proveedor.Descripcion, 'S' AS TipoEstado, T_PagoProveedor.MontoEfectivo
FROM         T_PagoProveedor INNER JOIN
                      M_Proveedor ON T_PagoProveedor.IdProveedor = M_Proveedor.IdProveedor;

CREATE VIEW origen."v_notacreditoproveedor" AS
SELECT     T_NotaCreditoProveedor.IdNotaCreditoProveedor, T_NotaCreditoProveedor.NroNotaCreditoProveedor, T_NotaCreditoProveedor.Fecha, 
                      T_NotaCreditoProveedor.IdProveedor, T_NotaCreditoProveedor.TipoEstado, 
                      SUM(T_NotaCreditoProveedorDetalle.Cantidad * T_NotaCreditoProveedorDetalle.PrecioUnitario) AS TotalGral
FROM         T_NotaCreditoProveedor INNER JOIN
                      T_NotaCreditoProveedorDetalle ON 
                      T_NotaCreditoProveedor.IdNotaCreditoProveedor = T_NotaCreditoProveedorDetalle.IdNotaCreditoProveedor
GROUP BY T_NotaCreditoProveedor.IdProveedor, T_NotaCreditoProveedor.Fecha, T_NotaCreditoProveedor.NroNotaCreditoProveedor, 
                      T_NotaCreditoProveedor.IdNotaCreditoProveedor, T_NotaCreditoProveedor.TipoEstado;

CREATE VIEW origen."v_egresopagoproveedornotacredito" AS
SELECT     'I' AS TipoTransaccion, 'PN' AS TipoIngreso, T_PagoProveedor.NroRecibo, T_PagoProveedor.Fecha, 
                      V_NotaCreditoProveedor.NroNotaCreditoProveedor, M_Proveedor.Descripcion, V_NotaCreditoProveedor.TipoEstado, 
                      V_NotaCreditoProveedor.TotalGral
FROM         T_PagoProveedor INNER JOIN
                      M_Proveedor ON T_PagoProveedor.IdProveedor = M_Proveedor.IdProveedor INNER JOIN
                      T_PagoProveedorNotaCredito ON T_PagoProveedor.IdPagoProveedor = T_PagoProveedorNotaCredito.IdPagoProveedor INNER JOIN
                      V_NotaCreditoProveedor ON T_PagoProveedorNotaCredito.IdNotaCreditoProveedor = V_NotaCreditoProveedor.IdNotaCreditoProveedor;

CREATE VIEW origen."v_facturaclientecuota" AS
SELECT     T_FacturaClienteCuota.IdFacturaClienteCuota, T_PagoClienteFactura.IdPagoClienteFactura, T_FacturaCliente.IdFacturaCliente, 
                      T_FacturaCliente.NroFacturaCliente, M_Cliente.Descripcion, T_FacturaClienteCuota.NroCuota, T_FacturaClienteCuota.Fecha, 
                      T_FacturaClienteCuota.MontoCuota, T_FacturaClienteCuota.SaldoCuota, T_FacturaClienteCuota.PagoParcial, T_FacturaClienteCuota.TipoEstado, 
                      T_PagoClienteFactura.IdPagoCliente, T_PagoCliente.NroRecibo, T_PagoCliente.Fecha AS FechaRec
FROM         T_FacturaCliente INNER JOIN
                      T_PagoClienteFactura ON T_FacturaCliente.IdFacturaCliente = T_PagoClienteFactura.IdFacturaCliente INNER JOIN
                      M_Cliente ON T_FacturaCliente.IdCliente = M_Cliente.IdCliente INNER JOIN
                      T_PagoCliente ON T_PagoClienteFactura.IdPagoCliente = T_PagoCliente.IdPagoCliente RIGHT OUTER JOIN
                      T_FacturaClienteCuota ON T_PagoClienteFactura.IdFacturaClienteCuota = T_FacturaClienteCuota.IdFacturaClienteCuota;

CREATE VIEW origen."v_facturaclientecuotadiasatraso" AS
SELECT     IdFacturaClienteCuota, (CAST(LOCALTIMESTAMP AS date) - CAST(Fecha AS date)) AS DiasAtraso
FROM         T_FacturaClienteCuota
WHERE     (TipoEstado = 'N') AND ((CAST(LOCALTIMESTAMP AS date) - CAST(Fecha AS date)) > 0);

CREATE VIEW origen."v_facturaclientecuotaintereses" AS
SELECT      V_FacturaClienteCuotaDiasAtraso.IdFacturaClienteCuota, T_FacturaClienteCuota.IdFacturaCliente, T_FacturaClienteCuota.NroCuota, 
                      T_FacturaClienteCuota.Fecha, T_FacturaClienteCuota.MontoCuota, T_FacturaClienteCuota.SaldoCuota, T_FacturaClienteCuota.PagoParcial, 
                      V_FacturaClienteCuotaDiasAtraso.DiasAtraso, T_FacturaClienteCuota.MontoCuota * 0.03 AS InteresMoratorio, 
                      T_FacturaClienteCuota.MontoCuota * 0.002 * V_FacturaClienteCuotaDiasAtraso.DiasAtraso AS InteresPunitorio
FROM         T_FacturaClienteCuota RIGHT OUTER JOIN
                      V_FacturaClienteCuotaDiasAtraso ON T_FacturaClienteCuota.IdFacturaClienteCuota = V_FacturaClienteCuotaDiasAtraso.IdFacturaClienteCuota
ORDER BY V_FacturaClienteCuotaDiasAtraso.DiasAtraso;

CREATE VIEW origen."v_facturaclientedetalle" AS
SELECT     T_FacturaCliente.NroFacturaCliente, T_FacturaCliente.TipoFactura, T_FacturaCliente.Fecha, T_FacturaCliente.IdCliente, 
                      T_FacturaCliente.IdVendedor, T_FacturaClienteDetalle.Cantidad, T_FacturaClienteDetalle.IdProducto, 
                      T_FacturaClienteDetalle.IdImpuesto, T_FacturaClienteDetalle.PrecioVenta, T_FacturaClienteDetalle.IdFacturaClienteDetalle, 
                      T_FacturaClienteDetalle.PrecioUnitario, T_FacturaClienteDetalle.PrecioCompra, T_FacturaCliente.TipoEstado
FROM         T_FacturaCliente INNER JOIN
                      T_FacturaClienteDetalle ON T_FacturaCliente.IdFacturaCliente = T_FacturaClienteDetalle.IdFacturaCliente;

CREATE VIEW origen."v_facturaclientedetallep" AS
SELECT     T_FacturaClienteDetalle.IdFacturaClienteDetalle, T_FacturaClienteDetalle.IdFacturaCliente, T_FacturaClienteDetalle.Cantidad,   M_Producto.Descripcion AS DescripcionProducto, M_Impuesto.Descripcion AS DescripcionImpuesto, T_FacturaClienteDetalle.PrecioUnitario,   T_FacturaClienteDetalle.Cantidad * T_FacturaClienteDetalle.PrecioUnitario AS TotalGral, T_FacturaClienteDetalle.IdNotaRemisionDetalle,   T_FacturaClienteDetalle.IdProducto , T_FacturaClienteDetalle.IdUsuario, T_FacturaClienteDetalle.FechaReg   FROM         T_FacturaClienteDetalle INNER JOIN   M_Producto ON T_FacturaClienteDetalle.IdProducto = M_Producto.IdProducto INNER JOIN  M_Impuesto ON T_FacturaClienteDetalle.IdImpuesto = M_Impuesto.IdImpuesto;

CREATE VIEW origen."v_facturaclienteiva105" AS
SELECT     T_FacturaCliente.IdFacturaCliente, T_FacturaCliente.NroFacturaCliente, T_FacturaCliente.TipoFactura, T_FacturaCliente.Fecha,  T_FacturaCliente.TipoEstado, T_FacturaCliente.IdCliente, M_Cliente.IdTipoCliente, T_FacturaCliente.IdVendedor, SUM(T_FacturaClienteDetalle.Cantidad * T_FacturaClienteDetalle.PrecioUnitario) AS TotalGral, (CASE T_FacturaClienteDetalle.IdImpuesto WHEN 1 THEN SUM(T_FacturaClienteDetalle.Cantidad * (T_FacturaClienteDetalle.PrecioUnitario / 1.1)) ELSE 0 END) AS TotalGral10 , (CASE T_FacturaClienteDetalle.IdImpuesto WHEN 3 THEN SUM(T_FacturaClienteDetalle.Cantidad * (T_FacturaClienteDetalle.PrecioUnitario / 1.05)) ELSE 0 END) AS TotalGral5 , (CASE T_FacturaClienteDetalle.IdImpuesto WHEN 2 THEN SUM(T_FacturaClienteDetalle.Cantidad * T_FacturaClienteDetalle.PrecioUnitario) ELSE 0 END) AS TotalGralE , (CASE T_FacturaClienteDetalle.IdImpuesto WHEN 1 THEN SUM(T_FacturaClienteDetalle.Cantidad * (T_FacturaClienteDetalle.PrecioCompra / 1.1)) WHEN 3 THEN SUM(T_FacturaClienteDetalle.Cantidad * (T_FacturaClienteDetalle.PrecioCompra / 1.05)) WHEN 2 THEN SUM(T_FacturaClienteDetalle.Cantidad * T_FacturaClienteDetalle.PrecioCompra) ELSE 0 END) AS TotalCosto FROM         T_FacturaCliente INNER JOIN T_FacturaClienteDetalle ON T_FacturaCliente.IdFacturaCliente = T_FacturaClienteDetalle.IdFacturaCliente LEFT OUTER JOIN M_Cliente ON T_FacturaCliente.IdCliente = M_Cliente.IdCliente GROUP BY T_FacturaCliente.IdCliente, T_FacturaCliente.Fecha, T_FacturaCliente.TipoFactura, T_FacturaCliente.NroFacturaCliente, T_FacturaCliente.IdFacturaCliente, T_FacturaCliente.TipoEstado, M_Cliente.IdTipoCliente, T_FacturaCliente.IdVendedor, T_FacturaClienteDetalle.Cantidad * T_FacturaClienteDetalle.PrecioUnitario, T_FacturaClienteDetalle.IdImpuesto;

CREATE VIEW origen."v_facturaclienteiva" AS
SELECT     IdFacturaCliente, NroFacturaCliente, TipoFactura, Fecha, TipoEstado, IdCliente, IdTipoCliente, IdVendedor, SUM(TotalGral) AS TotalGral, 
                      SUM(TotalGral10) AS TotalGral10, SUM(TotalGral5) AS TotalGral5, SUM(TotalGralE) AS TotalGralE, SUM(TotalCosto) AS TotalCosto
FROM         V_FacturaClienteIVA105
GROUP BY IdFacturaCliente, NroFacturaCliente, TipoFactura, Fecha, TipoEstado, IdCliente, IdTipoCliente, IdVendedor;

CREATE VIEW origen."v_facturaclientesaldo" AS
SELECT     V_FacturaCliente.IdFacturaCliente, V_FacturaCliente.TotalGral, SUM(T_PagoClienteFactura.Importe) AS TotalPagado, 
                      (CASE WHEN V_FacturaCliente.TotalGral - SUM(T_PagoClienteFactura.Importe) IS NULL 
                      THEN V_FacturaCliente.TotalGral ELSE V_FacturaCliente.TotalGral - SUM(T_PagoClienteFactura.Importe) END) AS Saldo
FROM         T_PagoClienteFactura RIGHT OUTER JOIN
                      V_FacturaCliente ON T_PagoClienteFactura.IdFacturaCliente = V_FacturaCliente.IdFacturaCliente
WHERE     V_FacturaCliente.TipoEstado = 'N'
GROUP BY V_FacturaCliente.IdFacturaCliente, V_FacturaCliente.TotalGral;

CREATE VIEW origen."v_facturaclientepago" AS
SELECT     V_FacturaCliente.IdFacturaCliente, V_FacturaCliente.NroFacturaCliente, V_FacturaCliente.Fecha, V_FacturaCliente.TotalGral, 
                      V_FacturaClienteSaldo.Saldo, V_FacturaCliente.IdCliente, V_FacturaCliente.CantidadCuota
FROM         V_FacturaCliente INNER JOIN
                      V_FacturaClienteSaldo ON V_FacturaCliente.IdFacturaCliente = V_FacturaClienteSaldo.IdFacturaCliente
WHERE     (V_FacturaCliente.TipoEstado <> 'S') AND (V_FacturaCliente.TipoEstado <> 'A');

CREATE VIEW origen."v_facturaclienteproducto" AS
SELECT     T_FacturaClienteDetalle.IdProducto, T_FacturaCliente.Fecha, T_FacturaCliente.TipoEstado, SUM(T_FacturaClienteDetalle.Cantidad) 
                      AS Cantidad, SUM(T_FacturaClienteDetalle.Cantidad * T_FacturaClienteDetalle.PrecioUnitario) AS TotalGral, 
                      (CASE T_FacturaClienteDetalle.IdImpuesto WHEN 2 THEN SUM(T_FacturaClienteDetalle.Cantidad * (T_FacturaClienteDetalle.PrecioUnitario
                       / 1.1)) ELSE 0 END) AS TotalGral10 , 
                      (CASE T_FacturaClienteDetalle.IdImpuesto WHEN 3 THEN SUM(T_FacturaClienteDetalle.Cantidad * (T_FacturaClienteDetalle.PrecioUnitario
                       / 1.5)) ELSE 0 END) AS TotalGral5 , 
                      (CASE T_FacturaClienteDetalle.IdImpuesto WHEN 1 THEN SUM(T_FacturaClienteDetalle.Cantidad * T_FacturaClienteDetalle.PrecioUnitario)
                       ELSE 0 END) AS TotalGralE , 
                      (CASE T_FacturaClienteDetalle.IdImpuesto WHEN 2 THEN SUM(T_FacturaClienteDetalle.Cantidad * (T_FacturaClienteDetalle.PrecioCompra
                       / 1.1)) WHEN 3 THEN SUM(T_FacturaClienteDetalle.Cantidad * (T_FacturaClienteDetalle.PrecioCompra / 1.5)) 
                      WHEN 1 THEN SUM(T_FacturaClienteDetalle.Cantidad * T_FacturaClienteDetalle.PrecioCompra) ELSE 0 END) AS TotalCosto
FROM         T_FacturaCliente INNER JOIN
                      T_FacturaClienteDetalle ON T_FacturaCliente.IdFacturaCliente = T_FacturaClienteDetalle.IdFacturaCliente
GROUP BY T_FacturaClienteDetalle.IdProducto, T_FacturaCliente.Fecha, T_FacturaCliente.TipoEstado, T_FacturaClienteDetalle.IdImpuesto;

CREATE VIEW origen."v_notacreditoclienteiva105" AS
SELECT     T_NotaCreditoCliente.IdNotaCreditoCliente, T_NotaCreditoCliente.NroNotaCreditoCliente, 'N' AS TipoFactura, T_NotaCreditoCliente.Fecha,  T_NotaCreditoCliente.TipoEstado, T_NotaCreditoCliente.IdCliente, M_Cliente.IdTipoCliente, T_FacturaCliente.IdVendedor, SUM(T_NotaCreditoClienteDetalle.Cantidad * T_NotaCreditoClienteDetalle.PrecioUnitario) * - 1 AS TotalGral, (CASE T_NotaCreditoClienteDetalle.IdImpuesto WHEN 1 THEN SUM(T_NotaCreditoClienteDetalle.Cantidad * (T_NotaCreditoClienteDetalle.PrecioUnitario / 1.1)) * - 1 ELSE 0 END) AS TotalGral10 , (CASE T_NotaCreditoClienteDetalle.IdImpuesto WHEN 3 THEN SUM(T_NotaCreditoClienteDetalle.Cantidad * (T_NotaCreditoClienteDetalle.PrecioUnitario / 1.05)) * - 1 ELSE 0 END) AS TotalGral5 , (CASE T_NotaCreditoClienteDetalle.IdImpuesto WHEN 2 THEN SUM(T_NotaCreditoClienteDetalle.Cantidad * T_NotaCreditoClienteDetalle.PrecioUnitario) * - 1 ELSE 0 END) AS TotalGralE , (CASE T_NotaCreditoClienteDetalle.IdImpuesto WHEN 1 THEN SUM(T_NotaCreditoClienteDetalle.Cantidad * (T_FacturaClienteDetalle.PrecioCompra / 1.1)) * - 1 WHEN 3 THEN SUM(T_NotaCreditoClienteDetalle.Cantidad * (T_FacturaClienteDetalle.PrecioCompra / 1.05)) * - 1 WHEN 2 THEN SUM(T_NotaCreditoClienteDetalle.Cantidad * T_FacturaClienteDetalle.PrecioCompra) * - 1 ELSE 0 END) AS TotalCosto FROM         T_NotaCreditoCliente INNER JOIN T_NotaCreditoClienteDetalle ON T_NotaCreditoCliente.IdNotaCreditoCliente = T_NotaCreditoClienteDetalle.IdNotaCreditoCliente LEFT OUTER JOIN T_FacturaClienteDetalle ON T_NotaCreditoClienteDetalle.IdProducto = T_FacturaClienteDetalle.IdProducto AND T_NotaCreditoCliente.IdFacturaCliente = T_FacturaClienteDetalle.IdFacturaCliente LEFT OUTER JOIN M_Cliente ON T_NotaCreditoCliente.IdCliente = M_Cliente.IdCliente LEFT OUTER JOIN T_FacturaCliente ON T_NotaCreditoCliente.IdFacturaCliente = T_FacturaCliente.IdFacturaCliente GROUP BY T_NotaCreditoCliente.IdCliente, T_NotaCreditoCliente.Fecha, T_NotaCreditoCliente.NroNotaCreditoCliente, T_NotaCreditoCliente.IdNotaCreditoCliente, T_NotaCreditoCliente.TipoEstado, M_Cliente.IdTipoCliente, T_FacturaCliente.IdVendedor, T_NotaCreditoClienteDetalle.IdImpuesto;

CREATE VIEW origen."v_notacreditoclienteiva" AS
SELECT     IdNotaCreditoCliente, NroNotaCreditoCliente, TipoFactura, Fecha, TipoEstado, IdCliente, IdTipoCliente, IdVendedor, SUM(TotalGral) AS TotalGral, 
                      SUM(TotalGral10) AS TotalGral10, SUM(TotalGral5) AS TotalGral5, SUM(TotalGralE) AS TotalGralE, SUM(TotalCosto) AS TotalCosto
FROM         V_NotaCreditoClienteIVA105
GROUP BY IdNotaCreditoCliente, NroNotaCreditoCliente, TipoFactura, Fecha, TipoEstado, IdCliente, IdTipoCliente, IdVendedor;

CREATE VIEW origen."v_unionfacturanotacreditoiva" AS
SELECT     V_FacturaClienteIVA.*
FROM         V_FacturaClienteIVA
UNION ALL
SELECT     V_NotaCreditoClienteIVA.*
FROM         V_NotaCreditoClienteIVA;

CREATE VIEW origen."v_facturanotacreditoig" AS
SELECT     V_UnionFacturaNotaCreditoIVA.IdFacturaCliente, V_UnionFacturaNotaCreditoIVA.NroFacturaCliente, 
                      V_UnionFacturaNotaCreditoIVA.TipoFactura, V_UnionFacturaNotaCreditoIVA.Fecha, V_UnionFacturaNotaCreditoIVA.TipoEstado, 
                      M_Cliente.Descripcion, V_UnionFacturaNotaCreditoIVA.TotalGral, V_UnionFacturaNotaCreditoIVA.TotalGral10, 
                      V_UnionFacturaNotaCreditoIVA.TotalGral5, V_UnionFacturaNotaCreditoIVA.TotalGralE, V_UnionFacturaNotaCreditoIVA.TotalCosto
FROM         V_UnionFacturaNotaCreditoIVA LEFT OUTER JOIN
                      M_Cliente ON V_UnionFacturaNotaCreditoIVA.IdCliente = M_Cliente.IdCliente;

CREATE VIEW origen."v_otroegresoig" AS
SELECT     IdOtroEgreso, NroComprobante, 'E' AS TipoFactura, Fecha, TipoEstado, Proveedor, TotalGral * - 1 AS TotalGral, Total10 / 1.1 * - 1 AS Total10, 
                      Total5 / 1.05 * - 1 AS Total5, TotalE * - 1 AS TotalE, 0 AS CostoTotal
FROM         V_OtroEgreso;

CREATE VIEW origen."v_facturanotacreditootroegreso" AS
SELECT     IdOtroEgreso, NroComprobante, TipoFactura, Fecha, TipoEstado, Proveedor, TotalGral, Total10, Total5, TotalE, CostoTotal
FROM         V_OtroEgresoIG
UNION ALL
SELECT     IdFacturaCliente, NroFacturaCliente, TipoFactura, Fecha, TipoEstado, Descripcion, TotalGral, TotalGral10, TotalGral5, TotalGralE, TotalCosto
FROM         V_FacturaNotaCreditoIG;

CREATE VIEW origen."v_facturaproveedordetalle" AS
SELECT     T_FacturaProveedor.NroFacturaProveedor, T_FacturaProveedor.TipoFactura, T_FacturaProveedor.Fecha, 
                      T_FacturaProveedor.IdProveedor, T_FacturaProveedorDetalle.Cantidad, T_FacturaProveedorDetalle.IdProducto, 
                      T_FacturaProveedorDetalle.IdImpuesto, T_FacturaProveedorDetalle.PrecioUnitario, 
                      T_FacturaProveedorDetalle.IdFacturaProveedorDetalle, T_FacturaProveedor.TipoEstado
FROM         T_FacturaProveedor INNER JOIN
                      T_FacturaProveedorDetalle ON T_FacturaProveedor.IdFacturaProveedor = T_FacturaProveedorDetalle.IdFacturaProveedor;

CREATE VIEW origen."v_facturaproveedorsaldo" AS
SELECT     V_FacturaProveedor.IdFacturaProveedor, V_FacturaProveedor.TotalGral, SUM(T_PagoProveedorFactura.Importe) AS TotalPagado, 
                      (CASE WHEN V_FacturaProveedor.TotalGral - SUM(T_PagoProveedorFactura.Importe) IS NULL 
                      THEN V_FacturaProveedor.TotalGral ELSE V_FacturaProveedor.TotalGral - SUM(T_PagoProveedorFactura.Importe) END) AS Saldo
FROM         T_PagoProveedorFactura RIGHT OUTER JOIN
                      V_FacturaProveedor ON T_PagoProveedorFactura.IdFacturaProveedor = V_FacturaProveedor.IdFacturaProveedor
GROUP BY V_FacturaProveedor.IdFacturaProveedor, V_FacturaProveedor.TotalGral;

CREATE VIEW origen."v_facturaproveedorpago" AS
SELECT     V_FacturaProveedor.IdFacturaProveedor, V_FacturaProveedor.NroFacturaProveedor, V_FacturaProveedor.Fecha, V_FacturaProveedor.TotalGral, V_FacturaProveedorSaldo.Saldo , V_FacturaProveedor.IdProveedor FROM         V_FacturaProveedor INNER JOIN  V_FacturaProveedorSaldo ON V_FacturaProveedor.IdFacturaProveedor = V_FacturaProveedorSaldo.IdFacturaProveedor WHERE     (V_FacturaProveedor.TipoEstado <> 'S') AND (V_FacturaProveedor.TipoEstado <> 'A');

CREATE VIEW origen."v_filtroespecialajustepositivo" AS
SELECT     T_AjustePositivo.IdAjustePositivo, T_AjustePositivo.NroAjustePositivo, T_AjustePositivo.Fecha, M_TipoAjustePositivo.Descripcion, 
                      T_AjustePositivo.Descripcion AS DescripcionAjustePositivo, T_AjustePositivoDetalle.Cantidad, M_Producto.CodigoBarra, 
                      M_Producto.Descripcion AS DescripcionProducto, T_AjustePositivoDetalle.PrecioUnitario, T_AjustePositivo.FechaReg
FROM         T_AjustePositivo INNER JOIN
                      T_AjustePositivoDetalle ON T_AjustePositivo.IdAjustePositivo = T_AjustePositivoDetalle.IdAjustePositivo INNER JOIN
                      M_Producto ON T_AjustePositivoDetalle.IdProducto = M_Producto.IdProducto LEFT OUTER JOIN
                      M_TipoAjustePositivo ON T_AjustePositivo.IdTipoAjustePositivo = M_TipoAjustePositivo.IdTipoAjustePositivo
GROUP BY T_AjustePositivo.IdAjustePositivo, T_AjustePositivo.NroAjustePositivo, T_AjustePositivo.Fecha, M_TipoAjustePositivo.Descripcion, 
                      T_AjustePositivo.Descripcion, T_AjustePositivoDetalle.Cantidad, M_Producto.CodigoBarra, M_Producto.Descripcion, 
                      T_AjustePositivoDetalle.PrecioUnitario, T_AjustePositivo.FechaReg;

CREATE VIEW origen."v_filtroespecialfacturacliente" AS
SELECT     T_FacturaCliente.IdFacturaCliente, T_FacturaCliente.NroFacturaCliente, T_FacturaCliente.TipoFactura, T_FacturaCliente.Fecha, 
                      M_Cliente.Descripcion AS Cliente, M_Producto.Descripcion AS Producto, T_FacturaClienteDetalle.Cantidad, T_FacturaClienteDetalle.PrecioUnitario, 
                      CASE T_FacturaCliente.TipoEstado WHEN 'A' THEN 0 ELSE T_FacturaClienteDetalle.Cantidad * T_FacturaClienteDetalle.PrecioUnitario END AS TotalGral, 
                      S_Usuario.Descripcion AS Usuario, M_Vendedor.Descripcion AS Vendedor, M_TipoProducto.Descripcion AS TipoProducto, 
                      M_Marca.Descripcion AS Marca, T_FacturaCliente.TipoEstado, T_FacturaCliente.FechaCanc, T_FacturaCliente.FechaReg, M_Cliente.RUC, 
                      M_Cliente.Telefono, M_Cliente.Direccion, M_CondicionVenta.Descripcion AS CondicionVenta, T_FacturaCliente.CantidadCuota
FROM         T_FacturaCliente INNER JOIN
                      T_FacturaClienteDetalle ON T_FacturaCliente.IdFacturaCliente = T_FacturaClienteDetalle.IdFacturaCliente INNER JOIN
                      M_Cliente ON T_FacturaCliente.IdCliente = M_Cliente.IdCliente INNER JOIN
                      M_Producto ON T_FacturaClienteDetalle.IdProducto = M_Producto.IdProducto LEFT OUTER JOIN
                      M_CondicionVenta ON T_FacturaCliente.IdCondicionVenta = M_CondicionVenta.IdCondicionVenta LEFT OUTER JOIN
                      S_Usuario ON T_FacturaCliente.IdUsuario = S_Usuario.IdUsuario LEFT OUTER JOIN
                      M_Vendedor ON T_FacturaCliente.IdVendedor = M_Vendedor.IdVendedor LEFT OUTER JOIN
                      M_TipoProducto ON M_Producto.IdTipoProducto = M_TipoProducto.IdTipoProducto LEFT OUTER JOIN
                      M_Marca ON M_Producto.IdMarca = M_Marca.IdMarca;

CREATE VIEW origen."v_filtroespecialfacturaproveedor" AS
SELECT     T_FacturaProveedor.IdFacturaProveedor, T_FacturaProveedor.NroFacturaProveedor, T_FacturaProveedor.TipoFactura, T_FacturaProveedor.Fecha, M_Proveedor.Descripcion, M_Producto.Descripcion AS Producto, T_FacturaProveedorDetalle.Cantidad, T_FacturaProveedorDetalle.PrecioUnitario, (CASE T_FacturaProveedor.TipoEstado WHEN 'A' THEN 0 ELSE T_FacturaProveedorDetalle.Cantidad * T_FacturaProveedorDetalle.PrecioUnitario END) AS TotalGral , S_Usuario.Descripcion AS Usuario, M_TipoProducto.Descripcion AS TipoProducto, M_Marca.Descripcion AS Marca, M_CondicionVenta.Descripcion AS CondicionVenta, T_FacturaProveedor.TipoEstado, T_FacturaProveedor.FechaCanc, M_Proveedor.RUC, M_Proveedor.Direccion, M_Proveedor.Telefono, T_FacturaProveedor.IdUsuario, T_FacturaProveedor.FechaReg FROM         T_FacturaProveedor INNER JOIN T_FacturaProveedorDetalle ON T_FacturaProveedor.IdFacturaProveedor = T_FacturaProveedorDetalle.IdFacturaProveedor INNER JOIN M_Producto ON T_FacturaProveedorDetalle.IdProducto = M_Producto.IdProducto INNER JOIN M_Proveedor ON T_FacturaProveedor.IdProveedor = M_Proveedor.IdProveedor INNER JOIN S_Usuario ON T_FacturaProveedor.IdUsuario = S_Usuario.IdUsuario LEFT OUTER JOIN M_TipoProducto ON M_Producto.IdTipoProducto = M_TipoProducto.IdTipoProducto LEFT OUTER JOIN M_Marca ON M_Producto.IdMarca = M_Marca.IdMarca LEFT OUTER JOIN M_CondicionVenta ON T_FacturaProveedor.IdCondicionVenta = M_CondicionVenta.IdCondicionVenta;

CREATE VIEW origen."v_filtroespecialpagocliente" AS
SELECT     T_PagoCliente.IdPagoCliente, T_PagoCliente.NroRecibo, T_PagoCliente.Fecha, M_Cliente.Descripcion AS Cliente, 
                      T_PagoClienteFactura.Importe AS TotalGral, V_FacturaCliente.NroFacturaCliente, V_FacturaCliente.Fecha AS FechaFactura, 
                      V_FacturaCliente.TipoEstado, V_FacturaCliente.TotalGral AS TotalGralFactura, V_FacturaCliente.FechaCanc, T_PagoCliente.IdUsuario, 
                      T_PagoCliente.FechaReg, 1 AS Cantidad, T_PagoClienteFactura.InteresMoratorio, T_PagoClienteFactura.InteresPunitorio
FROM         T_PagoCliente INNER JOIN
                      T_PagoClienteFactura ON T_PagoCliente.IdPagoCliente = T_PagoClienteFactura.IdPagoCliente INNER JOIN
                      M_Cliente ON T_PagoCliente.IdCliente = M_Cliente.IdCliente INNER JOIN
                      V_FacturaCliente ON T_PagoClienteFactura.IdFacturaCliente = V_FacturaCliente.IdFacturaCliente;

CREATE VIEW origen."v_filtroespecialpagoproveedor" AS
SELECT     T_PagoProveedor.IdPagoProveedor, T_PagoProveedor.NroRecibo, T_PagoProveedor.Fecha, M_Proveedor.Descripcion AS Proveedor, T_PagoProveedorFactura.Importe AS TotalGral, V_FacturaProveedor.NroFacturaProveedor, V_FacturaProveedor.Fecha AS FechaFactura, V_FacturaProveedor.TipoEstado, V_FacturaProveedor.TotalGral AS TotalGralFactura, V_FacturaProveedor.FechaCanc, T_PagoProveedor.IdUsuario, T_PagoProveedor.FechaReg, 1 AS Cantidad FROM         T_PagoProveedor INNER JOIN T_PagoProveedorFactura ON T_PagoProveedor.IdPagoProveedor = T_PagoProveedorFactura.IdPagoProveedor INNER JOIN M_Proveedor ON T_PagoProveedor.IdProveedor = M_Proveedor.IdProveedor INNER JOIN V_FacturaProveedor ON T_PagoProveedorFactura.IdFacturaProveedor = V_FacturaProveedor.IdFacturaProveedor;

CREATE VIEW origen."v_ingresodevolucioncliente" AS
SELECT     'I' AS TipoTransaccion, 'DC' AS TipoIngreso, V_DevolucionClienteDetalle.NroDevolucionCliente, V_DevolucionClienteDetalle.Fecha, 
                      '0' AS NroAuxiliar, M_Cliente.Descripcion, 'S' AS TipoEstado, V_DevolucionClienteDetalle.TotalGral
FROM         V_DevolucionClienteDetalle INNER JOIN
                      M_Cliente ON V_DevolucionClienteDetalle.IdCliente = M_Cliente.IdCliente;

CREATE VIEW origen."v_ingresofacturacliente" AS
SELECT     'I' AS TipoTransaccion, 'VC' AS TipoIngreso, V_FacturaCliente.NroFacturaCliente, V_FacturaCliente.FechaCanc, '0' AS NroAuxiliar, 
                      M_Cliente.Descripcion, V_FacturaCliente.TipoEstado, V_FacturaCliente.TotalGral
FROM         V_FacturaCliente INNER JOIN
                      M_Cliente ON V_FacturaCliente.IdCliente = M_Cliente.IdCliente
WHERE     (V_FacturaCliente.TipoFactura = 'C') AND (V_FacturaCliente.TipoEstado = 'S');

CREATE VIEW origen."v_ingresopagoclientecheque" AS
SELECT     'I' AS TipoTransaccion, 'PC' AS TipoIngreso, T_PagoCliente.NroRecibo, T_PagoCliente.Fecha, T_PagoClienteCheque.NroCheque, 
                      M_Cliente.Descripcion, T_PagoClienteCheque.TipoEstado, T_PagoClienteCheque.MontoCheque, T_PagoCliente.IdCliente, 
                      T_PagoClienteCheque.FechaVenc
FROM         T_PagoCliente INNER JOIN
                      T_PagoClienteCheque ON T_PagoCliente.IdPagoCliente = T_PagoClienteCheque.IdPagoCliente INNER JOIN
                      M_Cliente ON T_PagoCliente.IdCliente = M_Cliente.IdCliente;

CREATE VIEW origen."v_ingresopagoclienteefectivo" AS
SELECT     'I' AS TipoTransaccion, 'PE' AS TipoIngreso, T_PagoCliente.NroRecibo, T_PagoCliente.Fecha, '0' AS NroAuxiliar, M_Cliente.Descripcion, 
                      'S' AS TipoEstado, T_PagoCliente.MontoEfectivo
FROM         T_PagoCliente INNER JOIN
                      M_Cliente ON T_PagoCliente.IdCliente = M_Cliente.IdCliente;

CREATE VIEW origen."v_notacreditocliente" AS
SELECT     T_NotaCreditoCliente.IdNotaCreditoCliente, T_NotaCreditoCliente.NroNotaCreditoCliente, T_NotaCreditoCliente.Fecha, 
                      T_NotaCreditoCliente.IdCliente, T_NotaCreditoCliente.TipoEstado, 
                      SUM(T_NotaCreditoClienteDetalle.Cantidad * T_NotaCreditoClienteDetalle.PrecioUnitario) AS TotalGral
FROM         T_NotaCreditoCliente INNER JOIN
                      T_NotaCreditoClienteDetalle ON T_NotaCreditoCliente.IdNotaCreditoCliente = T_NotaCreditoClienteDetalle.IdNotaCreditoCliente
GROUP BY T_NotaCreditoCliente.IdCliente, T_NotaCreditoCliente.Fecha, T_NotaCreditoCliente.NroNotaCreditoCliente, 
                      T_NotaCreditoCliente.IdNotaCreditoCliente, T_NotaCreditoCliente.TipoEstado;

CREATE VIEW origen."v_ingresopagoclientenotacredito" AS
SELECT     'I' AS TipoTransaccion, 'PN' AS TipoIngreso, T_PagoCliente.NroRecibo, T_PagoCliente.Fecha, 
                      V_NotaCreditoCliente.NroNotaCreditoCliente, M_Cliente.Descripcion, V_NotaCreditoCliente.TipoEstado, 
                      V_NotaCreditoCliente.TotalGral
FROM         T_PagoCliente INNER JOIN
                      M_Cliente ON T_PagoCliente.IdCliente = M_Cliente.IdCliente INNER JOIN
                      T_PagoClienteNotaCredito ON T_PagoCliente.IdPagoCliente = T_PagoClienteNotaCredito.IdPagoCliente INNER JOIN
                      V_NotaCreditoCliente ON T_PagoClienteNotaCredito.IdNotaCreditoCliente = V_NotaCreditoCliente.IdNotaCreditoCliente;

CREATE VIEW origen."v_notacreditoclienteproducto" AS
SELECT     T_NotaCreditoClienteDetalle.IdProducto, T_NotaCreditoCliente.Fecha, T_NotaCreditoCliente.TipoEstado, 
                      SUM(T_NotaCreditoClienteDetalle.Cantidad) * - 1 AS Cantidad, 
                      SUM(T_NotaCreditoClienteDetalle.Cantidad * T_NotaCreditoClienteDetalle.PrecioUnitario) * - 1 AS TotalGral, 
                      (CASE T_NotaCreditoClienteDetalle.IdImpuesto WHEN 2 THEN SUM(T_NotaCreditoClienteDetalle.Cantidad * (T_NotaCreditoClienteDetalle.PrecioUnitario
                       / 1.1)) * - 1 ELSE 0 END) AS TotalGral10 , 
                      (CASE T_NotaCreditoClienteDetalle.IdImpuesto WHEN 3 THEN SUM(T_NotaCreditoClienteDetalle.Cantidad * (T_NotaCreditoClienteDetalle.PrecioUnitario
                       / 1.5)) * - 1 ELSE 0 END) AS TotalGral5 , 
                      (CASE T_NotaCreditoClienteDetalle.IdImpuesto WHEN 1 THEN SUM(T_NotaCreditoClienteDetalle.Cantidad * T_NotaCreditoClienteDetalle.PrecioUnitario)
                       * - 1 ELSE 0 END) AS TotalGralE , 
                      (CASE T_NotaCreditoClienteDetalle.IdImpuesto WHEN 2 THEN SUM(T_NotaCreditoClienteDetalle.Cantidad * (T_FacturaClienteDetalle.PrecioCompra
                       / 1.1)) * - 1 WHEN 3 THEN SUM(T_NotaCreditoClienteDetalle.Cantidad * (T_FacturaClienteDetalle.PrecioCompra / 1.5)) 
                      * - 1 WHEN 1 THEN SUM(T_NotaCreditoClienteDetalle.Cantidad * T_FacturaClienteDetalle.PrecioCompra) * - 1 ELSE 0 END) AS TotalCosto
FROM         T_NotaCreditoCliente INNER JOIN
                      T_NotaCreditoClienteDetalle ON 
                      T_NotaCreditoCliente.IdNotaCreditoCliente = T_NotaCreditoClienteDetalle.IdNotaCreditoCliente LEFT OUTER JOIN
                      T_FacturaClienteDetalle ON T_NotaCreditoClienteDetalle.IdProducto = T_FacturaClienteDetalle.IdProducto AND 
                      T_NotaCreditoCliente.IdFacturaCliente = T_FacturaClienteDetalle.IdFacturaCliente LEFT OUTER JOIN
                      M_Cliente ON T_NotaCreditoCliente.IdCliente = M_Cliente.IdCliente
GROUP BY T_NotaCreditoClienteDetalle.IdProducto, T_NotaCreditoCliente.Fecha, T_NotaCreditoCliente.TipoEstado, 
                      T_NotaCreditoClienteDetalle.IdImpuesto;

CREATE VIEW origen."v_pagoclientecheque" AS
SELECT     T_PagoCliente.IdPagoCliente, M_Banco.Descripcion, T_PagoClienteCheque.NroCheque, T_PagoClienteCheque.NroCuenta, 
                      T_PagoClienteCheque.FechaVenc, T_PagoClienteCheque.Librador, T_PagoClienteCheque.MontoCheque, 
                      T_PagoClienteCheque.TipoEstado
FROM         T_PagoClienteCheque INNER JOIN
                      T_PagoCliente ON T_PagoClienteCheque.IdPagoCliente = T_PagoCliente.IdPagoCliente INNER JOIN
                      M_Banco ON T_PagoClienteCheque.IdBanco = M_Banco.IdBanco;

CREATE VIEW origen."v_pagoclientenc" AS
SELECT     'N' AS Tipo, V_NotaCreditoCliente.IdNotaCreditoCliente AS IdTransaccion, T_PagoClienteNotaCredito.IdPagoCliente,  V_NotaCreditoCliente.NroNotaCreditoCliente AS Descripcion, V_NotaCreditoCliente.Fecha, V_NotaCreditoCliente.TotalGral FROM V_NotaCreditoCliente INNER JOIN T_PagoClienteNotaCredito ON V_NotaCreditoCliente.IdNotaCreditoCliente = T_PagoClienteNotaCredito.IdNotaCreditoCliente;

CREATE VIEW origen."v_pagoclienteef" AS
SELECT     'E' AS Tipo, IdPagoCliente AS IdPagoCliente2, IdPagoCliente, NroRecibo, Fecha, MontoEfectivo FROM         T_PagoCliente;

CREATE VIEW origen."v_pagoclientecq" AS
SELECT     'Q' AS Tipo, T_PagoClienteCheque.IdPagoClienteCheque, T_PagoClienteCheque.IdPagoCliente, M_Banco.Descripcion,  T_PagoClienteCheque.FechaVenc , T_PagoClienteCheque.MontoCheque FROM T_PagoClienteCheque INNER JOIN M_Banco ON T_PagoClienteCheque.IdBanco = M_Banco.IdBanco INNER JOIN  T_PagoCliente ON T_PagoClienteCheque.IdPagoCliente = T_PagoCliente.IdPagoCliente;

CREATE VIEW origen."v_pagoclientefactura" AS
SELECT     T_PagoClienteFactura.IdPagoClienteFactura, T_PagoClienteFactura.IdPagoCliente, V_FacturaCliente.IdFacturaCliente, 
                      V_FacturaCliente.NroFacturaCliente, V_FacturaCliente.Fecha, V_FacturaClienteSaldo.TotalGral, V_FacturaClienteSaldo.TotalPagado, 
                      V_FacturaClienteSaldo.Saldo, T_PagoClienteFactura.Importe, T_PagoClienteFactura.IdUsuario, T_PagoClienteFactura.FechaReg, 
                      T_PagoClienteFactura.IdFacturaClienteCuota, T_FacturaClienteCuota.NroCuota, T_FacturaClienteCuota.Fecha AS FechaVencCuota, 
                      T_PagoClienteFactura.InteresMoratorio, T_PagoClienteFactura.InteresPunitorio, T_FacturaClienteCuota.MontoCuota, 
                      T_FacturaClienteCuota.SaldoCuota, T_FacturaClienteCuota.PagoParcial
FROM         V_FacturaCliente INNER JOIN
                      T_PagoClienteFactura ON V_FacturaCliente.IdFacturaCliente = T_PagoClienteFactura.IdFacturaCliente LEFT OUTER JOIN
                      T_FacturaClienteCuota ON T_PagoClienteFactura.IdFacturaClienteCuota = T_FacturaClienteCuota.IdFacturaClienteCuota LEFT OUTER JOIN
                      V_FacturaClienteSaldo ON T_PagoClienteFactura.IdFacturaCliente = V_FacturaClienteSaldo.IdFacturaCliente;

CREATE VIEW origen."v_pagoclientefc" AS
SELECT     'F' AS Tipo, V_PagoClienteFactura.IdPagoClienteFactura, V_PagoClienteFactura.IdPagoCliente, V_PagoClienteFactura.NroFacturaCliente,  V_PagoClienteFactura.Fecha , V_FacturaCliente.TotalGral FROM V_PagoClienteFactura INNER JOIN V_FacturaCliente ON V_PagoClienteFactura.IdFacturaCliente = V_FacturaCliente.IdFacturaCliente;

CREATE VIEW origen."v_pagoclientecompleto" AS
SELECT * From V_PagoClienteNC Union All SELECT     * From V_PagoClienteEF Union All SELECT Tipo, IdPagoClienteCheque, IdPagoCliente, CAST(Descripcion AS integer), FechaVenc, MontoCheque FROM V_PagoClienteCQ Union All SELECT     * FROM         V_PagoClienteFC;

CREATE VIEW origen."v_pagoclientefacturaa" AS
SELECT     T_PagoClienteFactura.IdPagoClienteFactura, T_PagoClienteFactura.IdPagoCliente, V_FacturaCliente.NroFacturaCliente, 
                      V_FacturaCliente.TipoFactura, V_FacturaCliente.Fecha, V_FacturaCliente.IdCliente, V_FacturaCliente.TotalGral
FROM         T_PagoClienteFactura INNER JOIN
                      V_FacturaCliente ON T_PagoClienteFactura.IdFacturaCliente = V_FacturaCliente.IdFacturaCliente;

CREATE VIEW origen."v_pagoclientenotacredito" AS
SELECT     T_PagoClienteNotaCredito.IdPagoClienteNotaCredito, T_PagoClienteNotaCredito.IdPagoCliente, V_NotaCreditoCliente.NroNotaCreditoCliente, V_NotaCreditoCliente.Fecha, 
                      V_NotaCreditoCliente.IdCliente, V_NotaCreditoCliente.TotalGral, V_NotaCreditoCliente.IdNotaCreditoCliente, T_PagoClienteNotaCredito.IdUsuario
FROM         T_PagoClienteNotaCredito INNER JOIN
                      V_NotaCreditoCliente ON T_PagoClienteNotaCredito.IdNotaCreditoCliente = V_NotaCreditoCliente.IdNotaCreditoCliente;

CREATE VIEW origen."v_pagoproveedorfactura" AS
SELECT     T_PagoProveedorFactura.IdPagoProveedorFactura, T_PagoProveedorFactura.IdPagoProveedor, V_FacturaProveedor.IdFacturaProveedor, 
                      V_FacturaProveedor.NroFacturaProveedor, V_FacturaProveedor.Fecha, V_FacturaProveedorSaldo.TotalGral, 
                      V_FacturaProveedorSaldo.TotalPagado, V_FacturaProveedorSaldo.Saldo, T_PagoProveedorFactura.Importe, 
                      T_PagoProveedorFactura.IdUsuario, T_PagoProveedorFactura.FechaReg
FROM         V_FacturaProveedor INNER JOIN
                      T_PagoProveedorFactura ON V_FacturaProveedor.IdFacturaProveedor = T_PagoProveedorFactura.IdFacturaProveedor INNER JOIN
                      V_FacturaProveedorSaldo ON T_PagoProveedorFactura.IdFacturaProveedor = V_FacturaProveedorSaldo.IdFacturaProveedor;

CREATE VIEW origen."v_pagoproveedorfacturaa" AS
SELECT     T_PagoProveedorFactura.IdPagoProveedorFactura, T_PagoProveedorFactura.IdPagoProveedor, 
                      V_FacturaProveedor.NroFacturaProveedor, V_FacturaProveedor.TipoFactura, V_FacturaProveedor.Fecha, 
                      V_FacturaProveedor.IdProveedor, V_FacturaProveedor.TotalGral
FROM         T_PagoProveedorFactura INNER JOIN
                      V_FacturaProveedor ON T_PagoProveedorFactura.IdFacturaProveedor = V_FacturaProveedor.IdFacturaProveedor;

CREATE VIEW origen."v_pagoproveedornotacredito" AS
SELECT     T_PagoProveedorNotaCredito.IdPagoProveedorNotaCredito, T_PagoProveedorNotaCredito.IdPagoProveedor, 
                      V_NotaCreditoProveedor.NroNotaCreditoProveedor, V_NotaCreditoProveedor.Fecha, V_NotaCreditoProveedor.IdProveedor, 
                      V_NotaCreditoProveedor.TotalGral, V_NotaCreditoProveedor.IdNotaCreditoProveedor
FROM         T_PagoProveedorNotaCredito INNER JOIN
                      V_NotaCreditoProveedor ON T_PagoProveedorNotaCredito.IdNotaCreditoProveedor = V_NotaCreditoProveedor.IdNotaCreditoProveedor;

CREATE VIEW origen."v_tipoegreso" AS
SELECT      M_TipoEgreso.IdTipoEgreso, 
                      M_TipoEgreso.Descripcion || '  ==>>  ' || M_TipoGrupoEgreso.Descripcion AS TipoEgreso
FROM         M_TipoGrupoEgreso INNER JOIN
                      M_TipoEgreso ON M_TipoGrupoEgreso.IdTipoGrupoEgreso = M_TipoEgreso.IdTipoGrupoEgreso
ORDER BY M_TipoEgreso.Descripcion || '  ==>>  ' || M_TipoGrupoEgreso.Descripcion;

CREATE VIEW origen."v_unionfacturanotacreditoproducto" AS
SELECT     V_FacturaClienteProducto.*
FROM         V_FacturaClienteProducto
UNION ALL
SELECT     V_NotaCreditoClienteProducto.*
FROM         V_NotaCreditoClienteProducto;
