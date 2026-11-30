# Plan de transición: corte, operación en paralelo y rollback

> **Nada de este plan se ejecuta sin la autorización expresa y por escrito del dueño del comercio.** El sistema productivo (PuntoV y su base) no se reemplaza, no se modifica y no se redirige a ningún usuario sin esa autorización. Hasta entonces, Franco Gestión se usa solo en ensayos.

## 1. Principios

1. **El original queda intacto.** La migración trabaja sobre una copia restaurada del respaldo de PUNTOV, y el motor solo ejecuta `SELECT`/`WITH` ([migracion.md](migracion.md)).
2. **Todo paso es reversible** mientras PuntoV siga instalado y con su base. No se desinstala PuntoV hasta el fin del período de estabilización.
3. **Cada fase tiene su criterio de salida.** Si no se cumple, no se avanza.
4. **Las operaciones fiscales no se duplican.** Un mismo número de comprobante nunca se emite en los dos sistemas.

## 2. Prerrequisitos (lista de control)

| # | Prerrequisito | Estado al 30/11/2026 |
|---|---|---|
| 1 | **D-18:** respaldo actual de la base del comercio | PENDIENTE (todo se probó con el respaldo de jun/2022) |
| 2 | **D-02:** timbrado vigente y próximo número del punto 001-001 | PENDIENTE (el punto nace inactivo) |
| 3 | Decisiones de prioridad alta: D-01, D-06, D-08, D-10, D-12, D-15 y D-17 si aplica ([decisiones-pendientes.md](decisiones-pendientes.md)) | PENDIENTE |
| 4 | Servidor definitivo: Windows, Node 24, PostgreSQL 18, disco cifrado, UPS | PENDIENTE |
| 5 | Respaldo y prueba de recuperación **en el servidor definitivo** (`ops/respaldo.ps1 respaldar` y `verificar`) | Probado en la PC de desarrollo: 133 tablas y 635.117 filas idénticas. PENDIENTE en el servidor |
| 6 | Arranque automático de la API como servicio, con una cuenta sin privilegios | PENDIENTE |
| 7 | HTTPS con CA interna (D-15) y firewall: 8080 solo en la red privada, 55432 cerrado | PENDIENTE |
| 8 | Pruebas en verde: 80 automáticas + E2E + accesibilidad; `npm audit` sin altas | 80 en verde, 5 E2E con axe en verde y `npm audit` con 0 vulnerabilidades (2026-11-30) |
| 9 | Impresión del comprobante probada en las impresoras del comercio | PENDIENTE |
| 10 | Capacitación del personal ([manual-usuario.md](manual-usuario.md)) | PENDIENTE |
| 11 | Alta y edición de catálogos | Resuelto: Administración → Catálogos (`/admin/catalogos`) |

## 3. Fases

### Fase 1 · Ensayo general (sin afectar al comercio)

1. Con autorización, obtener un respaldo `.bak` actual de PUNTOV. El respaldo no modifica la base. Hacerlo con `Ctrl+F1` en PuntoV o con un `BACKUP DATABASE … COPY_ONLY` del SQL Server, para no alterar la cadena de respaldos del comercio.
2. Restaurarlo en un **SQL Server de prueba** (Express alcanza) en el servidor nuevo, con otro nombre de base o en otra instancia. **Nunca** conectar el motor al SQL Server de producción del comercio.
3. En Franco Gestión, sobre una base nueva:

   ```powershell
   pwsh -File ops/postgres-local.ps1 -Accion init   # o start, si el clúster ya existe
   npm run db:migrar
   npm run migracion:todo
   ```

4. Revisar `migracion/informes/MATRIZ_RECONCILIACION.md` y `ANOMALIAS.md`. Si el respaldo de 2026 trae columnas o tablas nuevas, `validarMapeo` **detiene la capa B**. Es esperable: se mapean en `migracion/src/capa_b.ts`, se agregan sus pruebas y se repite.
5. Simular un día de trabajo con datos reales en la base de ensayo:
   - abrir un turno;
   - hacer ventas de contado y a crédito;
   - registrar un cobro;
   - registrar un egreso;
   - cerrar la caja.
6. **Criterio de salida:**
   - capa A idéntica al 100 %;
   - capa B reconciliada al 100 %;
   - 8 de 8 controles de negocio sin diferencias sin explicar;
   - anomalías nuevas revisadas con el dueño;
   - día simulado sin errores.

### Fase 2 · Operación en paralelo (recomendado: 3 a 5 días hábiles)

**Objetivo:** comprobar con la operación real que los totales del día coinciden, **sin emitir comprobantes fiscales desde Franco Gestión**.

1. PuntoV sigue siendo el sistema oficial: emite facturas y numera.
2. Al final de cada día, un responsable carga en Franco Gestión, sobre la base de ensayo, las mismas ventas, cobros y egresos. Usa un punto de expedición **de prueba**, con un timbrado ficticio y una numeración que no se confunda con la fiscal.
3. Se comparan, por día:
   - total vendido de contado y a crédito;
   - cobros;
   - egresos;
   - arqueo, con los dos cálculos (D-06);
   - stock de una muestra de productos.
4. **Criterio de salida:** 3 días consecutivos con diferencias = 0, o todas explicadas y aceptadas por el dueño.

La base del paralelo **no** pasa a producción. Se respalda como evidencia (`ops/respaldo.ps1 respaldar`) y se descarta. La carga definitiva se hace limpia, desde el respaldo final. El motor se niega a recargar una base con actividad, y eso protege contra un descarte accidental.

### Fase 3 · Corte

Requiere la **autorización escrita del dueño**, con fecha y hora del corte.

| Momento | Paso | Responsable |
|---|---|---|
| D−7 | Comunicar la fecha al personal; terminar la capacitación | Dueño |
| D−1 | Verificar el respaldo del servidor nuevo (`ops/respaldo.ps1 verificar`) y las pruebas | Técnico |
| D, al cierre | **Congelamiento:** cerrar todos los turnos en PuntoV; no registrar nada más en PuntoV | Cajeras + dueño |
| D, al cierre | Respaldo final de PUNTOV (`COPY_ONLY`). Guardar el `.bak` en dos lugares | Técnico |
| D, noche | Restaurar el `.bak` en el SQL Server de prueba. Crear la base `franco` limpia. `npm run db:migrar`; `npm run migracion:todo` | Técnico |
| D, noche | Revisar la matriz y las anomalías. **Decisión go/no-go** (sección 4) | Técnico + dueño |
| D, noche | Configurar en Franco Gestión: empresa, timbrado y punto 001-001 con el **número siguiente al último emitido en PuntoV**, impresora y HTTPS | Técnico + dueño |
| D, noche | Usuarios: restablecer **todas** las claves migradas (`node --env-file=.env apps/api/src/cli-admin.ts restablecer <usuario>`), asignar roles (cajeras: `cajero`) y entregar las claves temporales en persona | Técnico + dueño |
| D, noche | Cerrar los 3 turnos abiertos heredados (anomalía `b.turno_abierto_heredado`). Se cierran desde Caja → Historial de turnos → «Turnos abiertos»: es un cierre administrativo, con motivo, que queda en la auditoría | Supervisor |
| D, noche | Respaldo inicial de `franco` (`ops/respaldo.ps1 respaldar`) | Técnico |
| D+1, apertura | Arrancar la API. Cada usuario ingresa y cambia su clave, y abre su turno | Personal |
| D+1 a D+30 | **Estabilización:** respaldo diario, verificación semanal, revisión diaria del arqueo. PuntoV queda instalado y **sin uso**, disponible para el rollback y para consultas | Técnico + dueño |

## 4. Criterios de aceptación (go / no-go)

Se pasa a producción solo si se cumplen **todos**:

1. Migración del respaldo final:
   - capa A idéntica (todas las tablas);
   - capa B reconciliada (todas las entidades);
   - 8 de 8 controles sin diferencias sin explicar;
   - anomalías nuevas revisadas.
2. D-02 y D-18 resueltas, y las decisiones de prioridad alta tomadas.
3. Pruebas automáticas, E2E y accesibilidad en verde; `npm audit` sin vulnerabilidades altas.
4. Respaldo y prueba de recuperación correctos en el servidor definitivo.
5. Paralelo con diferencias = 0, o explicadas, durante 3 días consecutivos.
6. Impresión del comprobante aprobada por el dueño (y por el contador, si corresponde).
7. **Autorización escrita del dueño.**

## 5. Rollback (volver a PuntoV)

**Cuándo:**

- defecto grave que impida facturar o cobrar, o que dé totales incorrectos;
- pérdida o corrupción de datos;
- en ambos casos, sin solución en el mismo día.

Decide el dueño.

**Por qué es posible:** PuntoV y su base **nunca se modificaron**. Volver atrás significa volver a usar PuntoV tal como quedó en el congelamiento.

**Pasos:**

1. Detener la API de Franco Gestión para que nadie siga registrando.
2. Respaldar la base `franco` (`ops/respaldo.ps1 respaldar`) como evidencia de lo operado.
3. Listar todo lo registrado en Franco Gestión desde el corte, con los informes y la auditoría (`GET /api/admin/auditoria` desde la fecha del corte):
   - ventas con su número fiscal;
   - cobros;
   - egresos;
   - compras;
   - ajustes;
   - presupuestos.
4. Volver a cargar esas operaciones en PuntoV, en orden, en lo posible el mismo día. **Las facturas ya emitidas por Franco Gestión no se vuelven a emitir:** se registran en PuntoV como lo indique el contador (por ejemplo, como comprobantes ya emitidos), y PuntoV debe continuar la numeración **después del último número usado** en Franco Gestión, para no repetir números del timbrado.
5. Ajustar el stock en PuntoV con las compras y ajustes registrados durante el período.
6. Comunicar al personal la vuelta a PuntoV.
7. Analizar la causa, corregir, y repetir el corte desde la Fase 1 con un respaldo nuevo.

**Rollback dentro de Franco Gestión** (por ejemplo, si falla una carga en el servidor nuevo antes de abrir): `pwsh -File ops/respaldo.ps1 restaurar -Archivo <respaldo> -Confirmar`. El comando reemplaza la base `franco` por el respaldo elegido y antes guarda un respaldo de seguridad del estado actual. Solo con autorización.

**Ventana de rollback:** los 30 días de estabilización. Al terminar, con la autorización del dueño, se archivan el `.bak` final de PUNTOV y la carpeta del sistema anterior; no se borran. PuntoV puede quedar instalado solo para consultas.

## 6. Comunicación

| A quién | Qué | Cuándo |
|---|---|---|
| Dueño | Este plan, las decisiones pendientes y la matriz de reconciliación del ensayo | Antes de la Fase 1 y en cada criterio de salida |
| Contador | Timbrado, numeración, IVA, notas de crédito (D-07) y factura electrónica (D-17) | Antes del corte |
| Cajeras y administración | Capacitación con el [manual de usuario](manual-usuario.md), fecha del corte, entrega de claves temporales y a quién llamar | D−7 y D |
| Todos | Fin de la estabilización: PuntoV pasa a ser solo de consulta | D+30 |

**Soporte durante la estabilización:** el técnico responsable queda disponible en el horario de apertura y de cierre de caja. Las incidencias se registran con fecha, usuario y pantalla, sin claves ni datos de clientes.
