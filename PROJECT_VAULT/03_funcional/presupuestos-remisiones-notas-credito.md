---
id: "PV-FUN-DOCUMENTOS"
titulo: "Presupuestos, remisiones y notas de crédito"
tipo: "modulo"
nivel: 2
modulos: ["documentos"]
estado_conocimiento: "MIXTA"
confianza: "media"
resumen: "Presupuestos con fotos y envío por correo (982, usados); notas de crédito casi sin uso (3 cliente, 2 proveedor); remisiones y devoluciones ausentes o vacías en la base de 2022."
fuentes: ["04_datos/tablas/PV-TAB-T_Presupuesto.md", "05_ejecutable/objetos/PV-OBJ-T_Presupuesto.md"]
tags: ["puntov/funcional", "modulo/documentos"]
actualizado: "2026-11-29"
---

# Presupuestos, remisiones y notas de crédito

| Documento | Datos (2022) | Pantallas | Estado |
|---|---|---|---|
| **Presupuesto** | [[PV-TAB-T_Presupuesto\|T_Presupuesto]] 982 (S 943 · N 34 · A 5) y detalle 2.679. Desde nov/2014 | [[PV-OBJ-T_Presupuesto\|T_Presupuesto]] (procedimientos `TotalCuoteo`, `EnviarCorreo`), `T_PresupuestoFoto1/2`, `frmFoto` | VERIFICADA · **en uso** |
| Comanda y pedido | No hay tablas (`T_PresupuestoComanda`, `T_OrdenCompraComanda` ausentes) | Acceso directo «Pres/Coma/Pedi» | VERIFICADA · no usado en la base de 2022 |
| **Nota de crédito a cliente** | [[PV-TAB-T_NotaCreditoCliente\|T_NotaCreditoCliente]] 3 (N 2 · A 1) | [[PV-OBJ-T_NotaCreditoCliente\|T_NotaCreditoCliente]] (`GenerarNotaCreditoElectronica`) | VERIFICADA · casi no se usa |
| Nota de crédito de proveedor | `T_NotaCreditoProveedor` 2 | [[PV-OBJ-T_NotaCreditoProveedor\|T_NotaCreditoProveedor]] | VERIFICADA · casi no se usa |
| Nota de remisión | Sin tablas en la base. El exe trae `CREATE TABLE T_NotaRemision` y su detalle (migración) | [[PV-OBJ-T_NotaRemision\|T_NotaRemision]], `T_NotaRemisionDetalleSerial` | VERIFICADA |
| Devolución de cliente | `T_DevolucionCliente` 0 filas | [[PV-OBJ-T_DevolucionCliente\|T_DevolucionCliente]] | VERIFICADA · no usado |

## Lecturas
- **INFERIDA alta:** las devoluciones y descuentos no pasan por notas de crédito (hay 3 en 11 años). Probablemente se anulan o **borran** las facturas, lo que es coherente con los 3.312 borrados ([[usuarios-permisos-auditoria]]).
- **INFERIDA media:** los presupuestos se usan para cotizar electrodomésticos en cuotas (`TotalCuoteo`) y se envían por correo (CDO/SMTP) o WhatsApp (`wa.me/595`).
- El exe de 2026 genera **notas de crédito electrónicas** (SIFEN) ([[fiscal-paraguay]]).
