---
id: "PV-RSK-DEUDA"
titulo: "Deuda técnica"
tipo: "riesgo"
nivel: 2
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "18 ítems de deuda técnica de PuntoV (plataforma, datos, código, operación) con evidencia y su efecto sobre un eventual reemplazo."
tags: ["puntov/riesgo", "deuda-tecnica"]
actualizado: "2026-11-29"
---

# Deuda técnica

| ID | Deuda | Evidencia | Efecto | Estado |
|---|---|---|---|---|
| DT-01 | **Visual Basic 6**: IDE sin soporte desde 2008, solo 32 bits | Cabecera VB6 | Pocos desarrolladores; sin evolución | VERIFICADA |
| DT-02 | **Crystal Reports 8** (Seagate, circa 2000) con 187 `.rpt` externos | Rutas `Seagate Software`, `Crystl32.OCX` | Runtime antiguo y de pago; informes frágiles | VERIFICADA |
| DT-03 | **Janus GridEX 2000**, componente discontinuado y de pago | `GridEX20.ocx` | Sin reemplazo directo | VERIFICADA |
| DT-04 | Proveedores OLE DB obsoletos (SQLNCLI, SQLNCLI10, SQLNCLI11) como opción por defecto (`SQLSERVER2005`) | [[configuracion-abase-ini]] | Falla en equipos nuevos | VERIFICADA |
| DT-05 | **SQL concatenado** (864 fragmentos) | [[sql-embebido]] | Inyección, errores con comillas y fechas | VERIFICADA |
| DT-06 | Importes en **`float`** (49 columnas) | `columnas.md` | Redondeos en totales | VERIFICADA |
| DT-07 | Integridad referencial débil: 15 FK declaradas frente a 123 relaciones implícitas | [[modelo-de-datos]] | Huérfanos y facturas sin detalle | VERIFICADA |
| DT-08 | **11 vistas** con definición guardada bajo otro nombre (`VIEW1`, otra vista) | VQ-01 | No se pueden recrear desde el script. Peor: algunas, al re-ejecutarse, **pisarían otra vista** (p. ej. `V_PagoClienteFacturaA` contiene `CREATE VIEW V_PagoClienteNotaCredito`) | VERIFICADA |
| DT-09 | Restos de SQL 2000: `dtproperties` y 30 procedimientos `dt_*` | [[procedimientos-heredados-dt]] | Ruido | VERIFICADA |
| DT-10 | Stock desnormalizado (`CantidadActual`) que no se reconstruye desde los movimientos | VQ-03 | Inventario inauditable | VERIFICADA |
| DT-11 | Compatibilidad 100 tras subir a SQL 2022 | `base.md` | Funciones modernas restringidas | VERIFICADA (de la copia) |
| DT-12 | Claves en texto plano y comparadas en SQL | [[seguridad]] | R-003 y R-006 | VERIFICADA |
| DT-13 | Migraciones mixtas: el exe (`ModificarTablas`, 71 `CREATE VIEW`) más scripts manuales del soporte (`RG90_Completo.txt`) | [[brecha-exe-vs-base]] | Bases de clientes en versiones distintas | VERIFICADA |
| DT-14 | **Monolito multirrubro**: decenas de tablas, vistas y pantallas de otros rubros dentro del mismo exe (parte de los hasta 231 objetos ausentes en la base) | [[rubros-no-usados]] | Complejidad y superficie de errores | INFERIDA alta |
| DT-15 | Tablas sin PK: `M_ZonaVenta`, `S_Parametro`, `S_RegistroBorrado` | `indices.md` | Duplicados posibles | VERIFICADA |
| DT-16 | Credenciales en el binario | R-001, R-004 | Exposición | VERIFICADA |
| DT-17 | Columnas de auditoría (`FechaReg`) sin completar | `completitud.md` | Trazabilidad débil | VERIFICADA |
| DT-18 | Lógica repetida por formulario (`cmdC_Click`, `DesplegarCompleto`, `ActualizarTotales` en más de 30 formularios) | [[INDICE_EJECUTABLE]] | Copiar y pegar; cambios costosos | INFERIDA media |

## Lectura para un reemplazo (PROPUESTA)
Lo que conviene **conservar** como requisito: reglas de IVA, cuotas e intereses, arqueo, auditoría de borrados, numeración y timbrado, atajos de teclado de la factura, informes más usados.
Lo que conviene **no repetir**: DT-05, DT-06, DT-07, DT-10, DT-12, la mezcla de servicios con ventas (Pagoexpress) y el monolito multirrubro.
