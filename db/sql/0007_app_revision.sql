-- 0007 · Correcciones de la revisión independiente de seguridad y corrección (2026-11-30).

-- Hallazgo 1: suspender clientes y fijar límites de crédito deja de estar al alcance de la caja.
INSERT INTO app.permisos (codigo, modulo, descripcion) VALUES ('clientes.credito', 'clientes', 'Suspender clientes y fijar límites de crédito');
INSERT INTO app.rol_permisos SELECT r.id, 'clientes.credito' FROM app.roles r WHERE r.codigo = 'administrador';

-- Hallazgo 2: las cuotas de una venta anulada se cierran como «anulada» (antes quedaban pendientes con saldo).
ALTER TABLE app.cuotas DROP CONSTRAINT cuotas_estado_check;
ALTER TABLE app.cuotas ADD CONSTRAINT cuotas_estado_check CHECK (estado IN ('pendiente', 'pagada', 'anulada'));

-- Hallazgo 2: al cerrar un turno se guarda una copia del arqueo; un turno cerrado ya no cambia.
ALTER TABLE app.turnos_caja ADD COLUMN resumen_cierre jsonb;
COMMENT ON COLUMN app.turnos_caja.resumen_cierre IS 'Copia del arqueo al cerrar (apertura, ventas, cobros, egresos, pagos, esperado). Los turnos cerrados se informan con esta copia';

-- Hallazgo 4: cada factura guarda el establecimiento con que se emitió (el punto ya queda en «caja»).
ALTER TABLE app.ventas ADD COLUMN establecimiento char(3);
COMMENT ON COLUMN app.ventas.establecimiento IS 'Establecimiento del comprobante al emitirlo; con «caja» (punto) forma 001-001-0000123 aunque después se edite el punto de expedición';
