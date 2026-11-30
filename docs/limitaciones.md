# Registro de limitaciones conocidas

Lo que **no** se pudo hacer, verificar o garantizar, con su causa y su efecto. Ninguna de estas limitaciones se presenta en otra parte como resuelta.

## 1. Sobre el sistema anterior (fuentes)

| # | Limitación | Causa | Efecto |
|---|---|---|---|
| L-01 | No hay código fuente de PuntoV (VB6 compilado a nativo) | No se entregó | Las reglas internas que no están en vistas ni datos son **desconocidas** (U-011): precio con interés, plan de cuotas, actualización de costo y stock, impresión. Donde hizo falta se definió una regla explícita y se registró como decisión (D-10, D-14) |
| L-02 | Faltan 9 OCX, los 187 informes `.rpt` y `CopiaSegRestaurar.exe` | No están en la carpeta analizada (U-004, R-011) | PuntoV no se pudo ejecutar para observarlo. **Los informes `.rpt` no se reproducen uno a uno.** Los informes nuevos se basan en las reglas verificadas de las vistas |
| L-03 | Los datos cubren del 24/02/2011 al 11/06/2022 (respaldo analizado) | Es el único respaldo disponible | La base real de 2026 puede tener otros datos, columnas o tablas (U-001, R-012). **La migración debe repetirse con un respaldo actual** (D-18) |
| L-04 | El ejecutable de 2026 nombra hasta 231 objetos que no existen en la base de 2022: RG 90, factura electrónica, depósitos, cotizaciones, otros rubros | Funciones posteriores o de otros clientes | No se migraron ni se implementaron. Están listadas en [equivalencia-funcional.md](equivalencia-funcional.md) |
| L-05 | El significado de varios códigos no está verificado: `TipoEstado` de recibos (U-015), vendedores (D-04), series de numeración (D-03), `TipoImpresion` (U-008) | Sin documentación ni código | Se conservan tal cual en columnas `*_legado`. No se interpretaron |
| L-06 | Cuatro vistas del origen están **rotas en el propio SQL Server**: `V_Egreso`, `V_EgresoOtroEgreso`, `V_Ingreso` y `V_IngresoEgreso` | Definición inválida en el origen | No hay resultados contra los cuales comparar. Sus informes no funcionan ni en PuntoV |

## 2. Sobre la migración

| # | Limitación | Efecto |
|---|---|---|
| L-07 | El historial de stock anterior al corte **no se puede reconstruir**: solo cierran 1.417 de 4.010 productos (VQ-03) | El libro de stock arranca con un saldo inicial igual a `CantidadActual` |
| L-08 | La equivalencia de las vistas se probó con agregados (filas, no nulos y sumas por columna), no fila por fila | Una diferencia que compense sumas exactas no se detectaría (improbable) |
| L-09 | Los errores de carga heredados se **conservan**: fechas imposibles (incluido el año 8400), cantidades de 806.127 unidades, 13.046 ventas sin líneas | Los informes históricos los incluyen tal cual. La corrección es una decisión (D-05, D-21) |
| L-10 | No se sabe si el sistema anterior comparaba las claves sin distinguir mayúsculas | Un usuario migrado podría no entrar con su clave escrita distinto. Se recomienda restablecer todas las claves en el corte |
| L-11 | Las horas heredadas no tienen zona horaria y se interpretan como hora de Asunción, con su horario de verano histórico | En la auditoría heredada (`borrado_legado`), una hora dentro de un cambio de horario podría desplazarse. La verificación de multiconjunto dio coincidencia total en los datos actuales |

## 3. Sobre el sistema nuevo

| # | Limitación | Estado |
|---|---|---|
| L-12 | **Factura electrónica SIFEN no implementada**; **RG 90 pendiente** | Decisión D-17 |
| L-13 | Impresión del comprobante desde el navegador **no probada con las impresoras del comercio**. Impresoras fiscales y ticketeras **no probadas** | PENDIENTE |
| L-14 | **Prueba en el hardware y la red real del comercio pendiente**: varias cajas a la vez en la LAN real, PC modestas | PENDIENTE. La concurrencia de la numeración sí está probada (6 ventas simultáneas) |
| L-15 | Pruebas E2E y de accesibilidad de la interfaz | RESUELTA: 5 pruebas E2E en Chrome con axe (WCAG 2.2 AA), sin violaciones graves ([pruebas.md](pruebas.md)) |
| L-16 | Línea base y mediciones de rendimiento | RESUELTA: [rendimiento.md](rendimiento.md) |
| L-17 | Funciones pendientes de implementación: cheques nuevos, comisiones, informes dedicados, fotos de presupuestos, Excel de balanza, códigos de barras, importación del RUC, costo por factura, **cierre por un administrador de turnos de otros usuarios** | Listadas en [equivalencia-funcional.md](equivalencia-funcional.md) |
| L-18 | Notas de crédito y devoluciones: migradas, sin pantalla de consulta ni emisión | Decisión D-07 |
| L-19 | Un solo servidor, sin alta disponibilidad. Arranque automático, alertas de monitoreo y copia externa cifrada **pendientes** | El respaldo y la prueba de recuperación sí están probados ([manual-tecnico.md](manual-tecnico.md)) |
| L-20 | HTTP por defecto en la LAN (sin TLS) | Decisión D-15; riesgo residual en el [modelo de amenazas](seguridad/modelo-amenazas.md) |
| L-21 | El pipeline de CI (`.github/workflows/ci.yml`) **todavía no se ejecutó** en GitHub | PENDIENTE |
| L-22 | Resultado de `npm audit` | RESUELTA: 0 vulnerabilidades en 203 dependencias, el 2026-11-30 ([informe-seguridad.md](seguridad/informe-seguridad.md)) |
| L-23 | El manual de usuario no tiene capturas y debe verificarse contra la interfaz final | PENDIENTE |
| L-24 | La licencia del software propio no está definida (`UNLICENSED`) | Decisión del dueño |
| L-25 | La guarda de solo lectura del origen es de código. La protección de fondo no se aplicó para no modificar la base restaurada: un login con solo `db_datareader`, o `ALTER DATABASE PUNTOV SET READ_ONLY` | Recomendado antes de volver a migrar con el respaldo del corte (revisión, hallazgo 6) |
| L-26 | Desde la LAN se puede bloquear una cuenta ajena con 5 intentos cada 15 minutos (el bloqueo es por usuario, no por equipo) | Riesgo residual aceptado para una red interna; mitigable con HTTPS y bloqueo por usuario y equipo (hallazgo 7) |
| L-27 | Si el producto no tiene precio mínimo, se puede vender por debajo del precio de lista sin autorización (el precio 0 sí la exige) | Decisión D-19 (hallazgo 11) |
| L-28 | Una venta o un recibo de un turno ya cerrado no se anula: falta la nota de crédito (D-07); mientras tanto, el reintegro se registra como egreso del turno actual | Pendiente de decisión D-07 (hallazgo 2) |

## 4. Fuera del alcance (riesgos del sistema anterior)

Las credenciales de terceros embebidas en el ejecutable y en un archivo de la carpeta (R-001, R-002) y el posible SQL Server expuesto a Internet (R-005) **siguen vigentes mientras se use PuntoV**. Corregirlos implica modificar la instalación actual, por lo que requiere la autorización del dueño. No se tocó nada del sistema original.
