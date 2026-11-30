---
id: "PV-TOBE-MIG"
titulo: "Migración de datos: resultados verificados"
tipo: "migracion"
nivel: 2
modulos: ["todos"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Capa A: 61/61 tablas idénticas por SHA-256 (315.258 filas). Vistas: 57 equivalentes y 4 rotas en el origen. Capa B: 60/60 entidades reconciliadas ida y vuelta. Controles de negocio: 8/8. Anomalías registradas, nunca corregidas."
fuentes: ["04_datos/calidad-de-datos.md", "04_datos/INDICE_DATOS.md"]
tags: ["puntov/tobe", "puntov/datos"]
actualizado: "2026-11-30"
---

# Migración de datos: resultados verificados

Volver a [[modernizacion]]. Fuente: los informes generados `migracion/informes/MATRIZ_RECONCILIACION.md`, `ANOMALIAS.md` y `MAPEO_CAPA_A_B.md`, y `docs/migracion.md`.

| Etapa | Resultado | Cómo se verificó |
|---|---|---|
| Capa A (réplica fiel en `origen`) | **61/61 tablas idénticas** · 315.258 filas | Huella SHA-256 fila por fila, con la misma normalización en SQL Server y en PostgreSQL |
| Vistas | **57 equivalentes** · **4 rotas en el origen**, que se excluyen con evidencia (Q-17) | Filas, no nulos y sumas por columna, contra SQL Server |
| Capa B (modelo nuevo en `app`) | **60/60 entidades** · 315.245 filas · carga en una transacción de unos 12 s | Ida y vuelta: cada valor se reconvierte al formato original y se compara |
| Controles de negocio | **8/8 sin diferencias sin explicar** | Contra las vistas heredadas: total de cada factura, compras, stock, saldos de facturas y cuotas, cobros y egresos |
| Integridad referencial | 84 FK: 81 validadas y 3 NOT VALID (1 fila huérfana cada una, registrada) | La FK igual controla todo dato nuevo |

**Cobertura:**
- Se mapearon las 552 columnas del origen.
- Una sola tabla quedó fuera de la capa B: `dtproperties`, que son metadatos del diseñador de SQL Server; sigue completa en la capa A.

**Anomalías registradas** (en la tabla `migracion.anomalias`, sin datos personales):

| Tipo | Casos | Tratamiento |
|---|---|---|
| Facturas sin líneas | 13.046 ventas · 116 compras | Conservadas (Q-07) |
| Series de numeración | 33.329 ventas con número ≤ 0 · 16.750 con número ≥ 1.000.000 | Conservadas; decisión D-03 (Q-19) |
| Fechas fuera del período del respaldo | 169 ventas · 28 compras · 22 ajustes · 4 cobros · 2 presupuestos | Conservadas (Q-01) |
| Cantidades atípicas (≥ 10.000 unidades) | 2 compras · 1 venta · 27 ajustes | Conservadas; decisión D-05 (Q-02, Q-03, Q-20) |
| Stock negativo | 66 productos | Conservado (Q-06) |
| 0 usado como «sin valor» que pasó a NULL | p. ej. 54.673 repartidores y 7.145 cuotas | Corregido y **reversible**: el registro permite reconstruir el valor original (Q-21) |
| Saldos que la vista heredada calcula distinto | 6 ventas | Explicadas; decisión D-08 (Q-18) |
| Turnos abiertos heredados · cuenta del proveedor anterior | 3 · 1 | Los turnos se cierran en el corte; la cuenta queda inactiva (D-01) |

**Reejecutar:**
- `npm run migracion:todo` hace todo: capa A, vistas, capa B y reconciliación;
- `npm run migracion:reconciliar` solo verifica y regenera los informes.
- La carga de la capa B se niega a correr si la base ya tiene actividad real, para no destruir datos nuevos.
