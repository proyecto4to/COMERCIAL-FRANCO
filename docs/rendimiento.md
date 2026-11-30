# Rendimiento: línea base del sistema anterior frente al nuevo

**Medido el 2026-11-30** con `npm run rendimiento` (`migracion/src/rendimiento.ts`). Los datos crudos están en `migracion/informes/rendimiento.json`.

## Cómo se midió

- **Mismos datos y mismo equipo:** el respaldo de PUNTOV (54.673 facturas, 164.869 líneas) en el SQL Server Express local y su migración a PostgreSQL 18. El equipo es una notebook AMD Ryzen 5 3450U (8 hilos) con 10,6 GB de RAM utilizable, y Node 24.18.
- **Sistema anterior:** se mide solo la consulta SQL equivalente sobre sus propias vistas (`V_FacturaCliente`, `V_FacturaClienteIVA105`, `V_FacturaClientePago`…), en modo solo lectura. No incluye el tiempo del programa VB6 ni de los informes `.rpt`.
- **Sistema nuevo:** se mide la **API completa de punta a punta**: HTTP, sesión y permisos, validación con Zod, SQL y serialización JSON. La comparación favorece al sistema anterior, porque al nuevo se le cuenta más trabajo.
- Cada operación tiene una repetición de calentamiento y luego 15 mediciones (50 en la facturación). Se informan la **mediana** y el **percentil 95** en milisegundos.
- Para leer como un usuario sin conocer ni tocar ninguna clave, la medición crea una sesión técnica temporal y la elimina al terminar. Se verificó que no quedan sesiones ni cambios en los usuarios.

## Resultados

| Operación | Anterior: mediana / p95 (ms) | Nuevo: mediana / p95 (ms) | Diferencia |
|---|---:|---:|---|
| Ventas de un mes agrupadas por día | 8.375,7 / 13.606,3 | **13,3 / 20,6** | ~630 veces más rápido |
| Libro IVA ventas de un mes | 177,4 / 196,8 | **34,0 / 46,3** | ~5 veces |
| Ventas de un año agrupadas por producto | 142,4 / 151,7 | 195,4 / 314,8 | **Más lento** en esta corrida (en la anterior: 121 frente a 112). Ver «Variación» |
| Búsqueda de producto por descripción | 47,3 / 143,7 | **34,7 / 73,0** | ~1,4 veces |
| Cuentas por cobrar por cliente | 119,8 / 242,1 | **48,4 / 54,2** | ~2,5 veces |
| Detalle de una factura | 24,2 / 28,7 | **17,7 / 20,0** | ~1,4 veces |
| Listado de ventas (página de 50) | 397,4 / 1.300,3 | **14,6 / 19,6** | ~27 veces |
| Tablero de inicio (8 indicadores + 30 días) | — (no existe) | 42,4 / 48,1 | — |
| Facturar una venta de contado de 3 líneas (escritura completa) | — | 34,5 / 42,9 | — |
| Ráfaga de 20 ventas simultáneas (tiempo total) | — | 2.200 | 20 facturas con numeración correlativa sin repetir |
| Inicio de sesión (scrypt N=2^15) | — | 217,6 / 248,6 | Costo deliberado contra la fuerza bruta |

**Qué escribe una facturación:** turno, numeración con bloqueo, timbrado, venta, líneas, cuotas, movimientos de stock y auditoría, todo en una transacción. Las 20 ventas simultáneas se serializan en el número del punto de expedición, que es lo correcto para no repetir comprobantes; en promedio son unos 110 ms por venta bajo contención.

## Optimización aplicada durante la medición

La primera corrida mostró el listado de ventas en **199 ms**. La paginación calculaba el total con `count(*) OVER ()`, y eso obliga a PostgreSQL a materializar las 54.673 filas antes de cortar la página. Con el conteo en una consulta aparte (`apps/api/src/db.ts`, función `paginar`), la página usa el índice por fecha: **14,6 ms** de punta a punta y 11 ms solo de SQL.

## Variación entre corridas

El equipo de desarrollo tiene la RAM al límite: 1,4 GB libres con el editor abierto. El SQL Server Express sufrió presión de memoria; en una corrida previa devolvió el error 802 y la medición se repitió con reintentos.

- **Ventas del año por producto:** dio 121/243 frente a 112/175 en la primera corrida, con el sistema nuevo apenas más rápido, y 142/152 frente a 195/315 en la segunda, con el nuevo más lento. Es una agregación de unas 45.000 líneas que devuelve hasta 1.000 filas en JSON. Su costo está en transferir y serializar, no en el motor.
- **Ráfaga de 20 ventas simultáneas:** tardó 982 ms en la primera corrida y 2.200 ms en la segunda.

Las cifras son una **línea base de laboratorio**. PENDIENTE: medir en el servidor y la red reales del comercio, con varias cajas a la vez (L-14 en [limitaciones.md](limitaciones.md)).

## Cómo repetir

```powershell
npm run rendimiento   # requiere el SQL Server con PUNTOV montado (solo lectura) y la base franco migrada
```
