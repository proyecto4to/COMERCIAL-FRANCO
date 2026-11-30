# Informe final: reingeniería de PuntoV → Franco Gestión

**Fecha:** 2026-11-30 · **Estado:** construido y verificado en la PC de desarrollo; **no reemplaza a PuntoV** hasta un corte autorizado.

## 1. Qué se pidió y qué se hizo

Reconstruir el sistema de gestión de Comercial Franco con tecnología actual, migrando el 100 % de los datos de forma verificable, sin tocar el sistema original y sin perder funciones sin una decisión autorizada.

| Entregable | Resultado | Dónde |
|---|---|---|
| Migración en dos capas | Capa A, réplica fiel: **61/61 tablas idénticas** por SHA-256 fila por fila (315.258 filas). Capa B, modelo nuevo: **60/60 entidades** reconciliadas ida y vuelta; se mapearon las 552 columnas | [migracion.md](migracion.md), `migracion/informes/` |
| Vistas del sistema anterior | **57 equivalentes**. **4 rotas** en el propio SQL Server, excluidas con evidencia | `migracion/informes/MATRIZ_RECONCILIACION.md` |
| Controles de negocio | **8/8**: totales de facturas y compras, stock, saldos, cuotas, cobros y egresos, contra las vistas heredadas | ídem |
| Anomalías del dato heredado | Registradas, **ninguna corregida en silencio**. Las transformaciones 0 → NULL son reversibles | `migracion/informes/ANOMALIAS.md` |
| API | Fastify 5 + Node 24, con 15 módulos: ventas, cobranzas, caja, compras, stock, presupuestos, informes, catálogos y administración | `apps/api/` |
| Interfaz web | React 19, design system propio, accesible (WCAG 2.2 AA), lector de barras y atajos | `apps/web/` |
| Arquitectura y decisiones técnicas | 12 ADR y matriz comparativa | [arquitectura.md](arquitectura.md), [adr/](adr/README.md) |
| Equivalencia funcional | Función por función, con estado y evidencia; las utilidades destructivas quedan retiradas y requieren autorización | [equivalencia-funcional.md](equivalencia-funcional.md) |
| Seguridad | Modelo de amenazas STRIDE (29 amenazas), controles con pruebas, `npm audit` sin vulnerabilidades y **revisión independiente** | [seguridad/](seguridad/modelo-amenazas.md) |
| Pruebas | **80 automáticas**: 26 del dominio, 42 de la API y 12 de migración. **5 E2E** en Chrome con axe. Todas en verde | [pruebas.md](pruebas.md) |
| Rendimiento | Con los mismos datos, entre 1,4 y ~630 veces más rápido en 7 de 8 operaciones; facturar tarda 35 ms | [rendimiento.md](rendimiento.md) |
| Operación | Respaldo con **recuperación probada** (133 tablas y 635.120 filas idénticas) y restauración atómica probada; servicio de Windows listo; CI | [manual-tecnico.md](manual-tecnico.md), [devsecops.md](devsecops.md) |
| Transición y vuelta atrás | Ensayo, operación en paralelo, criterios para pasar o no, corte y **rollback a PuntoV** | [transicion.md](transicion.md) |
| Manuales | Técnico y de usuario (por tarea) | [manual-tecnico.md](manual-tecnico.md), [manual-usuario.md](manual-usuario.md) |
| Conocimiento | PROJECT_VAULT: carpeta `11_modernizacion` (TO-BE) y hallazgos AS-IS Q-17 a Q-21. La bóveda valida sin errores | Bóveda de Obsidian |

## 2. Restricciones respetadas

- **El original quedó intacto.** La base PUNTOV solo se leyó; la guarda rechaza todo lo que no sea una consulta pura. La carpeta y el ejecutable del comercio no se modificaron. El sistema nuevo vive en un directorio y en una base propios.
- **Ninguna contraseña en texto plano.** Las claves heredadas llegaron como hash scrypt y el cambio en el primer ingreso es obligatorio.
- **Ninguna corrección silenciosa.** Cada anomalía figura en el registro con su tratamiento.
- **Ninguna función desapareció sin estar listada.** Lo no implementado figura como pendiente o como decisión.
- **Sin datos personales** en informes, documentación ni bóveda: solo conteos e identificadores técnicos.
- **No se reemplazó producción ni se redirigió a nadie.** El servicio de Windows está escrito pero no se instaló.

## 3. Revisión independiente

Un agente sin el contexto de la construcción revisó el código en solo lectura.

**Hallazgos:** 0 críticos ni altos; **5 medios y 8 bajos**, todos con un escenario concreto. Se corrigieron con pruebas nuevas, entre ellos:
- el permiso propio para el crédito y el control del límite;
- las anulaciones, solo mientras el turno siga abierto, con una copia del arqueo guardada al cerrar;
- las carreras al cerrar la caja;
- los números de factura inmutables;
- la restauración atómica.

Quedan 4 riesgos residuales documentados (L-25 a L-28). Al probar las correcciones apareció un defecto previo (la edición de clientes respondía 500), que se corrigió.

Detalle en [seguridad/informe-seguridad.md](seguridad/informe-seguridad.md).

## 4. Qué falta para el corte

| Bloqueante o prioritario | Quién |
|---|---|
| **D-02:** timbrado vigente y próximo número del punto 001-001 (nace inactivo) | Dueño + contador |
| **D-18:** respaldo **actual** de la base del comercio (todo se probó con datos hasta jun/2022); volver a correr `npm run migracion:todo` y revisar la matriz | Dueño + técnico |
| Decisiones de prioridad alta: D-01, D-06, D-08, D-10, D-12, D-15 y D-17 ([decisiones-pendientes.md](decisiones-pendientes.md)) | Dueño + contador |
| Prueba en el servidor, la red y las **impresoras** reales del comercio (L-13, L-14) | Técnico |
| Instalar el servicio y el respaldo programado en el servidor definitivo, con una cuenta sin privilegios | Técnico |
| HTTPS en la LAN (D-15), firewall y capacitación del personal | Técnico + dueño |

## 5. Limitaciones conocidas

El registro completo está en [limitaciones.md](limitaciones.md), L-01 a L-28. Las principales:

- No hay código fuente del sistema anterior, faltan los informes `.rpt` y el plan de cuotas original es desconocido.
- Factura electrónica (SIFEN) y RG 90 fuera de esta versión (D-17).
- Pendientes de implementación:
  - emisión de notas de crédito y devoluciones (D-07);
  - cheques nuevos;
  - comisiones;
  - informes dedicados.
- Las cifras de rendimiento son de laboratorio, medidas en una notebook con poca RAM.

## 6. Cómo seguir

```powershell
pwsh -File ops/postgres-local.ps1 -Accion start      # PostgreSQL de Franco Gestión (127.0.0.1:55432)
npm test                                             # 80 pruebas
npm run web:build; npm run e2e                       # interfaz + 5 E2E con accesibilidad
npm run migracion:reconciliar                        # vuelve a verificar la migración y regenera los informes
npm run api                                          # API + web en http://<servidor>:8080
```
