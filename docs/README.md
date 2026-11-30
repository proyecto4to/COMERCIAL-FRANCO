# Documentación de Franco Gestión

Franco Gestión es la reconstrucción moderna del sistema de gestión **PuntoV** de Comercial Franco (VB6 + SQL Server 2008, sin código fuente). Esta carpeta documenta la reingeniería: por qué se eligió cada tecnología, cómo está construido el sistema nuevo, cómo se migraron y verificaron los datos, qué funciones del sistema anterior tienen equivalente y qué decisiones siguen abiertas.

> **AS-IS y TO-BE.** El conocimiento del sistema anterior (AS-IS) vive en el PROJECT_VAULT (`COMERCIAL-FRANCO\PROJECT_VAULT`). Esta carpeta describe el sistema nuevo (TO-BE) y cita la bóveda cuando se apoya en ella.
> **El sistema original no se modificó.** PuntoV, su base y su carpeta se usaron solo en lectura. Nada de esta documentación autoriza reemplazar producción ni redirigir usuarios. Para eso hace falta la autorización expresa del dueño (ver [transicion.md](transicion.md)).

## Cómo leerla

| Si querés… | Leé |
|---|---|
| Ver qué se entregó, con qué evidencia y qué falta para el corte (**empezar acá**) | [informe-final.md](informe-final.md) |
| Entender el sistema en 10 minutos | [arquitectura.md](arquitectura.md) |
| Saber por qué se eligió cada tecnología | [adr/](adr/) y [adr/matriz-comparativa.md](adr/matriz-comparativa.md) |
| Confiar (o no) en los datos migrados | [migracion.md](migracion.md) y los informes de `migracion/informes/` |
| Saber si una función del sistema viejo sigue existiendo | [equivalencia-funcional.md](equivalencia-funcional.md) |
| Ver qué tiene que decidir el negocio | [decisiones-pendientes.md](decisiones-pendientes.md) |
| Revisar la seguridad | [seguridad/modelo-amenazas.md](seguridad/modelo-amenazas.md) y [seguridad/informe-seguridad.md](seguridad/informe-seguridad.md) |
| Instalar, operar, respaldar | [manual-tecnico.md](manual-tecnico.md) |
| Usar el sistema en el mostrador | [manual-usuario.md](manual-usuario.md) |
| Planificar el cambio de sistema (y la vuelta atrás) | [transicion.md](transicion.md) |
| Saber cómo se prueba | [pruebas.md](pruebas.md) y [devsecops.md](devsecops.md) |
| Ver la línea base y las mediciones de rendimiento | [rendimiento.md](rendimiento.md) |
| Conocer los límites de lo hecho | [limitaciones.md](limitaciones.md) |

## Índice

- [arquitectura.md](arquitectura.md): contexto, contenedores, módulos, flujo de una venta, modelo de datos, seguridad en capas y despliegue.
- [migracion.md](migracion.md): estrategia en dos capas, verificación, cifras reales y cómo volver a ejecutarla.
- [equivalencia-funcional.md](equivalencia-funcional.md): matriz AS-IS → TO-BE de todas las funciones inventariadas.
- [decisiones-pendientes.md](decisiones-pendientes.md): registro de decisiones del negocio (D-01 en adelante).
- [adr/](adr/): registros de decisión de arquitectura ADR-001 a ADR-012 y matriz comparativa.
- [seguridad/modelo-amenazas.md](seguridad/modelo-amenazas.md): STRIDE sobre activos y flujos reales.
- [seguridad/informe-seguridad.md](seguridad/informe-seguridad.md): controles implementados con su evidencia.
- [devsecops.md](devsecops.md): integración continua, dependencias, licencias y secretos (`.github/workflows/ci.yml`).
- [pruebas.md](pruebas.md): estrategia y comandos de prueba (80 pruebas automáticas en verde).
- [rendimiento.md](rendimiento.md): línea base del sistema anterior y mediciones del nuevo (lo redacta el agente principal).
- [transicion.md](transicion.md): plan de corte, operación en paralelo, criterios de aceptación y rollback.
- [manual-tecnico.md](manual-tecnico.md): instalación desde cero, configuración, respaldo, monitoreo y problemas conocidos.
- [manual-usuario.md](manual-usuario.md): guía por tarea para el personal del comercio.
- [limitaciones.md](limitaciones.md): registro de limitaciones conocidas.

## Convenciones

- **VERIFICADO** = comprobado con datos, código o pruebas que se pueden volver a ejecutar. **INFERIDO** = deducido con evidencia indirecta. **PENDIENTE** = falta evidencia o trabajo; nunca se presenta como hecho.
- Las cifras de migración salen de los informes generados por el motor (`npm run migracion:reconciliar`). Si se vuelve a migrar, las cifras se regeneran.
- No se incluyen datos personales: ni nombres de personas, ni RUC o CI de personas, ni teléfonos, ni direcciones IP, ni contraseñas.
