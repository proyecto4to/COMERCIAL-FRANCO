-- 0004 · Integridad referencial de la capa B y vistas de negocio.
-- Sobre una base vacía todas las FK nacen validadas. El motor de migración las quita antes de cargar y las vuelve a
-- crear después: si el dato heredado las viola, quedan NOT VALID (siguen controlando todo dato nuevo) y la violación
-- se registra en migracion.anomalias. Nunca se borra ni se corrige un dato para que una FK valide.

ALTER TABLE app.tipos_egreso ADD CONSTRAINT tipos_egreso_grupo_fk FOREIGN KEY (grupo_id) REFERENCES app.grupos_egreso(id);
ALTER TABLE app.vendedores ADD CONSTRAINT vendedores_ciudad_fk FOREIGN KEY (ciudad_id) REFERENCES app.ciudades(id);
ALTER TABLE app.repartidores ADD CONSTRAINT repartidores_ciudad_fk FOREIGN KEY (ciudad_id) REFERENCES app.ciudades(id);

ALTER TABLE app.clientes
  ADD CONSTRAINT clientes_ciudad_fk FOREIGN KEY (ciudad_id) REFERENCES app.ciudades(id),
  ADD CONSTRAINT clientes_cadena_fk FOREIGN KEY (cadena_id) REFERENCES app.cadenas(id),
  ADD CONSTRAINT clientes_vendedor_fk FOREIGN KEY (vendedor_id) REFERENCES app.vendedores(id),
  ADD CONSTRAINT clientes_repartidor_fk FOREIGN KEY (repartidor_id) REFERENCES app.repartidores(id),
  ADD CONSTRAINT clientes_zona_fk FOREIGN KEY (zona_venta_id) REFERENCES app.zonas_venta(id),
  ADD CONSTRAINT clientes_tipo_fk FOREIGN KEY (tipo_cliente_id) REFERENCES app.tipos_cliente(id);

ALTER TABLE app.productos
  ADD CONSTRAINT productos_impuesto_fk FOREIGN KEY (impuesto_id) REFERENCES app.impuestos(id),
  ADD CONSTRAINT productos_marca_fk FOREIGN KEY (marca_id) REFERENCES app.marcas(id),
  ADD CONSTRAINT productos_rubro_fk FOREIGN KEY (rubro_id) REFERENCES app.rubros(id),
  ADD CONSTRAINT productos_envase_fk FOREIGN KEY (tipo_envase_id) REFERENCES app.tipos_envase(id);

ALTER TABLE app.turnos_caja ADD CONSTRAINT turnos_caja_usuario_fk FOREIGN KEY (usuario_id) REFERENCES app.usuarios(id);

ALTER TABLE app.ventas
  ADD CONSTRAINT ventas_cliente_fk FOREIGN KEY (cliente_id) REFERENCES app.clientes(id),
  ADD CONSTRAINT ventas_condicion_fk FOREIGN KEY (condicion_venta_id) REFERENCES app.condiciones_venta(id),
  ADD CONSTRAINT ventas_vendedor_fk FOREIGN KEY (vendedor_id) REFERENCES app.vendedores(id),
  ADD CONSTRAINT ventas_repartidor_fk FOREIGN KEY (repartidor_id) REFERENCES app.repartidores(id),
  ADD CONSTRAINT ventas_turno_fk FOREIGN KEY (turno_caja_id) REFERENCES app.turnos_caja(id);
ALTER TABLE app.venta_items
  ADD CONSTRAINT venta_items_venta_fk FOREIGN KEY (venta_id) REFERENCES app.ventas(id),
  ADD CONSTRAINT venta_items_producto_fk FOREIGN KEY (producto_id) REFERENCES app.productos(id),
  ADD CONSTRAINT venta_items_impuesto_fk FOREIGN KEY (impuesto_id) REFERENCES app.impuestos(id);
ALTER TABLE app.cuotas ADD CONSTRAINT cuotas_venta_fk FOREIGN KEY (venta_id) REFERENCES app.ventas(id);

ALTER TABLE app.cobros
  ADD CONSTRAINT cobros_cliente_fk FOREIGN KEY (cliente_id) REFERENCES app.clientes(id),
  ADD CONSTRAINT cobros_turno_fk FOREIGN KEY (turno_caja_id) REFERENCES app.turnos_caja(id);
ALTER TABLE app.cobro_aplicaciones
  ADD CONSTRAINT cobro_aplicaciones_cobro_fk FOREIGN KEY (cobro_id) REFERENCES app.cobros(id),
  ADD CONSTRAINT cobro_aplicaciones_venta_fk FOREIGN KEY (venta_id) REFERENCES app.ventas(id),
  ADD CONSTRAINT cobro_aplicaciones_cuota_fk FOREIGN KEY (cuota_id) REFERENCES app.cuotas(id);
ALTER TABLE app.cobro_cheques
  ADD CONSTRAINT cobro_cheques_cobro_fk FOREIGN KEY (cobro_id) REFERENCES app.cobros(id),
  ADD CONSTRAINT cobro_cheques_banco_fk FOREIGN KEY (banco_id) REFERENCES app.bancos(id);
ALTER TABLE app.notas_credito
  ADD CONSTRAINT notas_credito_cliente_fk FOREIGN KEY (cliente_id) REFERENCES app.clientes(id),
  ADD CONSTRAINT notas_credito_venta_fk FOREIGN KEY (venta_id) REFERENCES app.ventas(id);
ALTER TABLE app.nota_credito_items
  ADD CONSTRAINT nota_credito_items_nota_fk FOREIGN KEY (nota_credito_id) REFERENCES app.notas_credito(id),
  ADD CONSTRAINT nota_credito_items_producto_fk FOREIGN KEY (producto_id) REFERENCES app.productos(id),
  ADD CONSTRAINT nota_credito_items_impuesto_fk FOREIGN KEY (impuesto_id) REFERENCES app.impuestos(id);
ALTER TABLE app.cobro_notas_credito
  ADD CONSTRAINT cobro_notas_credito_cobro_fk FOREIGN KEY (cobro_id) REFERENCES app.cobros(id),
  ADD CONSTRAINT cobro_notas_credito_nota_fk FOREIGN KEY (nota_credito_id) REFERENCES app.notas_credito(id);
ALTER TABLE app.devoluciones
  ADD CONSTRAINT devoluciones_cliente_fk FOREIGN KEY (cliente_id) REFERENCES app.clientes(id),
  ADD CONSTRAINT devoluciones_vendedor_fk FOREIGN KEY (vendedor_id) REFERENCES app.vendedores(id);
ALTER TABLE app.devolucion_items
  ADD CONSTRAINT devolucion_items_devolucion_fk FOREIGN KEY (devolucion_id) REFERENCES app.devoluciones(id),
  ADD CONSTRAINT devolucion_items_producto_fk FOREIGN KEY (producto_id) REFERENCES app.productos(id),
  ADD CONSTRAINT devolucion_items_cambio_fk FOREIGN KEY (producto_cambio_id) REFERENCES app.productos(id);

ALTER TABLE app.compras
  ADD CONSTRAINT compras_proveedor_fk FOREIGN KEY (proveedor_id) REFERENCES app.proveedores(id),
  ADD CONSTRAINT compras_condicion_fk FOREIGN KEY (condicion_venta_id) REFERENCES app.condiciones_venta(id);
ALTER TABLE app.compra_items
  ADD CONSTRAINT compra_items_compra_fk FOREIGN KEY (compra_id) REFERENCES app.compras(id),
  ADD CONSTRAINT compra_items_producto_fk FOREIGN KEY (producto_id) REFERENCES app.productos(id),
  ADD CONSTRAINT compra_items_impuesto_fk FOREIGN KEY (impuesto_id) REFERENCES app.impuestos(id);
ALTER TABLE app.pagos_proveedor
  ADD CONSTRAINT pagos_proveedor_proveedor_fk FOREIGN KEY (proveedor_id) REFERENCES app.proveedores(id),
  ADD CONSTRAINT pagos_proveedor_turno_fk FOREIGN KEY (turno_caja_id) REFERENCES app.turnos_caja(id);
ALTER TABLE app.pago_proveedor_aplicaciones
  ADD CONSTRAINT pago_proveedor_aplicaciones_pago_fk FOREIGN KEY (pago_id) REFERENCES app.pagos_proveedor(id),
  ADD CONSTRAINT pago_proveedor_aplicaciones_compra_fk FOREIGN KEY (compra_id) REFERENCES app.compras(id);
ALTER TABLE app.pago_proveedor_cheques
  ADD CONSTRAINT pago_proveedor_cheques_pago_fk FOREIGN KEY (pago_id) REFERENCES app.pagos_proveedor(id),
  ADD CONSTRAINT pago_proveedor_cheques_banco_fk FOREIGN KEY (banco_id) REFERENCES app.bancos(id);
ALTER TABLE app.notas_credito_proveedor
  ADD CONSTRAINT notas_credito_proveedor_proveedor_fk FOREIGN KEY (proveedor_id) REFERENCES app.proveedores(id),
  ADD CONSTRAINT notas_credito_proveedor_compra_fk FOREIGN KEY (compra_id) REFERENCES app.compras(id);
ALTER TABLE app.nota_credito_proveedor_items
  ADD CONSTRAINT nc_proveedor_items_nota_fk FOREIGN KEY (nota_credito_id) REFERENCES app.notas_credito_proveedor(id),
  ADD CONSTRAINT nc_proveedor_items_producto_fk FOREIGN KEY (producto_id) REFERENCES app.productos(id),
  ADD CONSTRAINT nc_proveedor_items_impuesto_fk FOREIGN KEY (impuesto_id) REFERENCES app.impuestos(id);
ALTER TABLE app.pago_proveedor_notas_credito
  ADD CONSTRAINT pago_proveedor_nc_pago_fk FOREIGN KEY (pago_id) REFERENCES app.pagos_proveedor(id),
  ADD CONSTRAINT pago_proveedor_nc_nota_fk FOREIGN KEY (nota_credito_id) REFERENCES app.notas_credito_proveedor(id);

ALTER TABLE app.ajustes_stock ADD CONSTRAINT ajustes_stock_motivo_fk FOREIGN KEY (motivo_id) REFERENCES app.motivos_ajuste(id);
ALTER TABLE app.ajuste_items
  ADD CONSTRAINT ajuste_items_ajuste_fk FOREIGN KEY (ajuste_id) REFERENCES app.ajustes_stock(id),
  ADD CONSTRAINT ajuste_items_producto_fk FOREIGN KEY (producto_id) REFERENCES app.productos(id),
  ADD CONSTRAINT ajuste_items_impuesto_fk FOREIGN KEY (impuesto_id) REFERENCES app.impuestos(id);

ALTER TABLE app.egresos
  ADD CONSTRAINT egresos_beneficiario_fk FOREIGN KEY (beneficiario_id) REFERENCES app.beneficiarios_egreso(id),
  ADD CONSTRAINT egresos_tipo_fk FOREIGN KEY (tipo_egreso_id) REFERENCES app.tipos_egreso(id),
  ADD CONSTRAINT egresos_turno_fk FOREIGN KEY (turno_caja_id) REFERENCES app.turnos_caja(id);
ALTER TABLE app.movimientos_caja ADD CONSTRAINT movimientos_caja_tipo_fk FOREIGN KEY (tipo_id) REFERENCES app.tipos_movimiento_caja(id);
ALTER TABLE app.presupuestos
  ADD CONSTRAINT presupuestos_cliente_fk FOREIGN KEY (cliente_id) REFERENCES app.clientes(id),
  ADD CONSTRAINT presupuestos_vendedor_fk FOREIGN KEY (vendedor_id) REFERENCES app.vendedores(id),
  ADD CONSTRAINT presupuestos_venta_fk FOREIGN KEY (venta_id) REFERENCES app.ventas(id);
ALTER TABLE app.presupuesto_items
  ADD CONSTRAINT presupuesto_items_presupuesto_fk FOREIGN KEY (presupuesto_id) REFERENCES app.presupuestos(id),
  ADD CONSTRAINT presupuesto_items_producto_fk FOREIGN KEY (producto_id) REFERENCES app.productos(id),
  ADD CONSTRAINT presupuesto_items_impuesto_fk FOREIGN KEY (impuesto_id) REFERENCES app.impuestos(id);

-- Numeración: los documentos nuevos se numeran por punto de expedición sin repetir. Los históricos (sin punto)
-- conservan su número original, incluidas las series negativa y 10.000.000+ del sistema anterior.
CREATE UNIQUE INDEX ventas_numero_por_punto ON app.ventas (punto_expedicion_id, numero) WHERE punto_expedicion_id IS NOT NULL;

-- Punto de expedición inicial: nace INACTIVO. Antes de facturar, un administrador debe cargar el timbrado vigente y
-- confirmar el próximo número (decisión de negocio; el sistema no lo adivina a partir de las series históricas).
INSERT INTO app.puntos_expedicion (establecimiento, punto, descripcion, proximo_numero, activo)
VALUES ('001', '001', 'Caja 001 (configurar timbrado y número antes de usar)', 1, false);

-- Total vigente con la regla del sistema anterior (V_FacturaCliente): una factura anulada vale 0.
CREATE VIEW app.v_ventas AS
SELECT v.*, CASE WHEN v.estado = 'anulada' THEN 0 ELSE v.total END AS total_vigente,
       CASE WHEN v.numero <= 0 THEN 'negativa' WHEN v.numero >= 1000000 THEN 'millon' ELSE 'normal' END AS serie_historica
FROM app.ventas v;
COMMENT ON VIEW app.v_ventas IS 'Ventas con total vigente (anulada = 0) y serie de numeración histórica';

GRANT SELECT ON app.v_ventas TO franco_app;
GRANT SELECT, INSERT, UPDATE ON ALL TABLES IN SCHEMA app TO franco_app;
REVOKE UPDATE ON app.auditoria, app.movimientos_stock FROM franco_app;
