---
id: "PV-DAT-CODIGOS"
titulo: "Códigos y estados"
tipo: "analisis-datos"
nivel: 2
estado_conocimiento: "MIXTA"
confianza: "media"
resumen: "Diccionario de los códigos de una letra (TipoEstado, TipoFactura, TipoImpresion, etc.) con frecuencia observada y significado verificado o inferido."
fuentes: ["04_datos/_extraccion/perfil_codigos.md", "04_datos/vistas/PV-VIS-V_FacturaCliente.md", "04_datos/vistas/PV-VIS-V_FacturaClienteSaldo.md"]
tags: ["puntov/datos", "glosario"]
actualizado: "2026-11-29"
---

# Códigos y estados

Las frecuencias vienen de `perfil_codigos.md` (VERIFICADAS). El significado se marca como VERIFICADO cuando una vista, un catálogo o un texto del exe lo prueba, e INFERIDO en los demás casos.

| Tabla.columna | Valores (frecuencia) | Significado | Estado · evidencia |
|---|---|---|---|
| `T_FacturaCliente.TipoFactura` | C 47.893 · R 6.780 | C contado · R crédito | VERIFICADO: `M_CondicionVenta` (C «Contado», R «Credito a 30 Dias») |
| `T_FacturaCliente.TipoEstado` | S 53.363 · N 1.144 · A 166 | N pendiente de cobro · A anulada · S cancelada/cobrada | **N:** VERIFICADO (`V_FacturaClienteSaldo` calcula saldo solo para N) · **A:** VERIFICADO (`V_FacturaCliente` pone total 0; atajo «Anular Factura») · **S:** INFERIDO alta (complemento; informes de facturas «Canceladas»). 410 de las N son cabeceras sin detalle, con saldo NULL |
| `T_FacturaCliente.TipoImpresion` | N 34.646 · S 20.027 | S impresa · N no impresa (¿nota interna?) | INFERIDO alta: el procedimiento `VerificarTipoImpresion`; desde 2020 casi todas S |
| `T_FacturaCliente.TipoCaja` | 001 54.673 | Puesto de caja | INFERIDO alta: lo llena una migración del exe (`SET [TipoCaja]='001'`) |
| `T_FacturaCliente.TipoSeleccion` | N 54.673 | Marca de selección temporal para informes | INFERIDO media |
| `T_FacturaClienteDetalle.TipoEntrada` | V 164.869 | V venta | INFERIDO media |
| `T_FacturaClienteCuota.TipoEstado` | S 1.477 · N 535 | S pagada · N pendiente | VERIFICADO: `V_FacturaClienteCuotaDiasAtraso` (N) |
| `T_FacturaProveedor.TipoFactura` | R 2.662 · C 902 | igual que en ventas | VERIFICADO (mismo catálogo) |
| `T_FacturaProveedor.TipoEstado` | S 2.547 · N 1.017 | S pagada · N pendiente | INFERIDO alta (simetría con ventas) |
| `T_PagoCliente.TipoEstado` | S 4.847 · N 3.489 · A 11 | A anulado; S y N desconocidos | DESCONOCIDO ([[UNKNOWNS]] U-015) |
| `T_PagoCliente.TipoImpresion` | N 5.818 · S 2.529 | Recibo impreso o no | INFERIDO alta |
| `T_Arqueo.TipoEstado` | C 1.632 · A 3 | C cerrado · A activo/abierto | INFERIDO media: el mensaje «Usuario con mas de 1 Arqueo Activo» |
| `T_Presupuesto.TipoEstado` | S 943 · N 34 · A 5 | S confirmado o facturado · N pendiente · A anulado | INFERIDO media |
| `T_NotaCreditoCliente.TipoEstado` | N 2 · A 1 | N vigente · A anulada | INFERIDO media |
| `T_OtroEgreso.TipoEstado` | S 858 | Vigente | INFERIDO media |
| `T_PagoProveedorCheque.TipoEstado` | N 32 | Cheque no cobrado/pendiente | INFERIDO baja |
| `M_Producto.TipoEstado` | A 4.009 · I 1 | Activo · Inactivo | INFERIDO alta |
| `M_Cliente.TipoSuspendido` | NULL 1.068 · N 12 · S 1 | Cliente suspendido para crédito | INFERIDO alta (columna `SuspendidoObs`) |
| `M_Impuesto.TipoImpuesto` | G 2 · E 1 | Gravado · Exento | VERIFICADO (catálogo: 10 %, 5 %, EXENTAS) |
| `M_Impuesto.IdImpuesto` | 1, 2, 3 | 1 = 10 % · 2 = exentas · 3 = 5 % | VERIFICADO (`catalogo_M_Impuesto.md` y `V_FacturaClienteIVA105`) |
| `S_Usuario.Tipo` | A 5 | ¿Administrador? | INFERIDO media |
| `S_Formulario.TipoModulo` / `Visible` | M 20 / S 14 · N 6 | Módulo de mantenimiento · visible en el menú | INFERIDO alta |
| `S_Permiso.TipoPermiso` | S 2 | Permitido | INFERIDO media |
| `S_Diccionario.tipo` | I, E… | Tipo de campo en la grilla genérica (I identidad, E editable) | INFERIDO media |
