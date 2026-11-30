-- 0005 · Soporte para la operación diaria de la API: timbrado del comprobante, numeración atómica y vistas de consulta.

-- Timbrado: número de 8 dígitos y vigencia desde/hasta (el sistema anterior solo guardaba «válido hasta»).
ALTER TABLE app.timbrados ADD COLUMN numero text CHECK (numero ~ '^[0-9]{8}$'), ADD COLUMN vigente_desde date;
-- Cada factura nueva guarda el timbrado con que se emitió (no cambia si después se carga otro).
ALTER TABLE app.ventas ADD COLUMN timbrado_id integer;
ALTER TABLE app.ventas ADD CONSTRAINT ventas_timbrado_fk FOREIGN KEY (timbrado_id) REFERENCES app.timbrados(id);

-- Contadores de numeración (recibos, presupuestos, ajustes, turnos). Se inicializan con el máximo histórico + 1
-- en el primer uso y avanzan con bloqueo de fila: dos cajas a la vez nunca obtienen el mismo número.
CREATE TABLE app.contadores (clave text PRIMARY KEY, valor bigint NOT NULL);

-- Saldo de cada venta pendiente. Regla del sistema anterior (V_FacturaClienteSaldo): total − importes aplicados.
-- Diferencia deliberada: un recibo ANULADO no descuenta saldo (documentada en la matriz de equivalencia).
CREATE VIEW app.v_saldos_venta AS
SELECT v.id AS venta_id, v.cliente_id, v.fecha, v.total,
       COALESCE(sum(a.importe) FILTER (WHERE c.id IS NOT NULL AND NOT c.anulado), 0) AS cobrado,
       v.total - COALESCE(sum(a.importe) FILTER (WHERE c.id IS NOT NULL AND NOT c.anulado), 0) AS saldo
FROM app.ventas v
LEFT JOIN app.cobro_aplicaciones a ON a.venta_id = v.id
LEFT JOIN app.cobros c ON c.id = a.cobro_id
WHERE v.estado = 'pendiente'
GROUP BY v.id;

-- Estado de la migración para la pantalla de administración (sin datos personales: conteos y reglas).
CREATE VIEW app.v_migracion_reconciliacion AS
SELECT entidad_origen, entidad_destino, filas_origen, filas_cargadas, filas_reconciliadas, estado, diferencias, registrado FROM migracion.reconciliacion;
CREATE VIEW app.v_migracion_anomalias AS
SELECT tipo, entidad, count(*)::int AS casos, min(tratamiento) AS tratamiento FROM migracion.anomalias GROUP BY 1, 2;

GRANT SELECT, INSERT, UPDATE ON app.contadores TO franco_app;
GRANT SELECT ON app.v_saldos_venta, app.v_migracion_reconciliacion, app.v_migracion_anomalias TO franco_app;
