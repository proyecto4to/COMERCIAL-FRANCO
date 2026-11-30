# ADR-011 · Anulación en lugar de borrado y auditoría de solo inserción

- **Estado:** Aceptada (29/11/2026). El retiro del borrado de documentos es una decisión que el negocio debe confirmar: D-12 en [decisiones-pendientes.md](../decisiones-pendientes.md).

## Contexto

- En el sistema anterior se **borran** documentos en lugar de anularlos: 3.312 facturas y 8.736 líneas borradas (R-008).
- Existen utilidades de borrado masivo («Eliminar Facturas de Venta Hasta la Fecha», «Vaciar Tablas…»; R-007).
- La única huella es `S_RegistroBorrado`, con 15.746 registros.

## Decisión

- **El rol `franco_app` no tiene `DELETE`** sobre ningún documento:
  - privilegios: `SELECT`, `INSERT` y `UPDATE` sobre `app`;
  - `DELETE` solo en `app.sesiones` y `app.usuario_roles` (`db/sql/0003`, `0006`).
- Ventas y recibos se **anulan**:
  - una venta se anula con motivo obligatorio y solo si no tiene cobros vigentes; devuelve el stock;
  - un recibo se anula restituyendo cuotas y estados.
- **Auditoría** en `app.auditoria`:
  - la aplicación solo inserta: no tiene `UPDATE` ni `DELETE`;
  - el trigger `app.auditoria_inmutable()` rechaza `UPDATE`, `DELETE` y `TRUNCATE` **incluso para el dueño del esquema**;
  - registra ingresos (también fallidos), cambios de clave, ventas, anulaciones, cobros, caja, compras, ajustes, precios y administración;
  - no guarda claves ni tokens.
- Los 15.746 registros de `S_RegistroBorrado` se migraron a `app.auditoria` con la acción `borrado_legado`.

## Alternativas consideradas

| Alternativa | Motivo para descartarla |
|---|---|
| Mantener el borrado con registro | Repite el riesgo fiscal y de control interno (R-008). |
| Auditoría por triggers en cada tabla | Más completa a nivel de fila, pero ruidosa. La API sabe el porqué (motivo, usuario, IP) y lo registra con contexto. Queda como mejora posible. |

## Consecuencias

- **Positivas:** ningún documento desaparece. Las pruebas verifican que la auditoría no se puede modificar ni borrar (ni la aplicación ni el dueño) y que la aplicación no puede borrar ventas.
- **Negativas:**
  - Corregir errores de carga exige anular y rehacer, o emitir notas de crédito (pendiente: D-07).
  - Para recargar la capa B antes del corte, el motor desactiva los triggers de la auditoría dentro de su transacción. Solo puede hacerlo si **no hay actividad real** (`exigirSinActividad` en `migracion/src/capa_b.ts`).

## Evidencia

`db/sql/0003_app_seguridad.sql`, `db/sql/0006_app_permisos.sql`, `apps/api/src/rutas/ventas.ts`, `apps/api/src/rutas/cobranzas.ts` y las pruebas «la auditoría registra las operaciones y no se puede modificar ni borrar» y «el rol de la aplicación no puede borrar documentos ni ver el esquema de origen».
