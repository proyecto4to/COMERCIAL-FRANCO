-- Capa B · sentencias de carga generadas por migracion/src/capa_b.ts

-- Ciudades: origen.m_ciudad → app.ciudades
INSERT INTO app.ciudades (id, nombre, departamento, pais, creado_por, creado_en)
SELECT o.idciudad,
       o.descripcion,
       o.departamento,
       o.pais,
       o.idusuario,
       o.fechareg
FROM origen.m_ciudad o;

-- Bancos: origen.m_banco → app.bancos
INSERT INTO app.bancos (id, nombre, ruc, direccion, telefonos, creado_por, creado_en)
SELECT o.idbanco,
       o.descripcion,
       o.ruc,
       o.direccion,
       o.telefonos,
       o.idusuario,
       o.fechareg
FROM origen.m_banco o;

-- Marcas: origen.m_marca → app.marcas
INSERT INTO app.marcas (id, nombre, creado_por, creado_en)
SELECT o.idmarca,
       o.descripcion,
       o.idusuario,
       o.fechareg
FROM origen.m_marca o;

-- Rubros: origen.m_tipoproducto → app.rubros
INSERT INTO app.rubros (id, nombre, creado_por, creado_en)
SELECT o.idtipoproducto,
       o.descripcion,
       o.idusuario,
       o.fechareg
FROM origen.m_tipoproducto o;

-- Tipos de envase: origen.m_tipoenvase → app.tipos_envase
INSERT INTO app.tipos_envase (id, nombre, creado_por, creado_en)
SELECT o.idtipoenvase,
       o.descripcion,
       o.idusuario,
       o.fechareg
FROM origen.m_tipoenvase o;

-- Impuestos: origen.m_impuesto → app.impuestos
INSERT INTO app.impuestos (id, nombre, tipo, tasa, creado_por, creado_en)
SELECT o.idimpuesto,
       o.descripcion,
       CASE o.tipoimpuesto WHEN 'G' THEN 'gravado' WHEN 'E' THEN 'exento' END,
       (o.porcrecargo)::text::numeric,
       o.idusuario,
       o.fechareg
FROM origen.m_impuesto o;

-- Condiciones de venta: origen.m_condicionventa → app.condiciones_venta
INSERT INTO app.condiciones_venta (id, nombre, tipo, dias, porcentaje_aumento, vencimiento_fijo, creado_por, creado_en)
SELECT o.idcondicionventa,
       o.descripcion,
       CASE o.tipofactura WHEN 'C' THEN 'contado' WHEN 'R' THEN 'credito' END,
       o.cantidaddias,
       o.porcaumento,
       o.fechavenc,
       o.idusuario,
       o.fechareg
FROM origen.m_condicionventa o;

-- Tipos de cliente: origen.m_tipocliente → app.tipos_cliente
INSERT INTO app.tipos_cliente (id, nombre, porcentaje_aumento, creado_por, creado_en)
SELECT o.idtipocliente,
       o.descripcion,
       o.aumentar,
       o.idusuario,
       o.fechareg
FROM origen.m_tipocliente o;

-- Vendedores: origen.m_vendedor → app.vendedores
INSERT INTO app.vendedores (id, nombre, fecha_nacimiento, direccion, telefonos, comision, estado_legado, activo, ciudad_id, email, creado_por, creado_en)
SELECT o.idvendedor,
       o.descripcion,
       o.fechanac,
       o.direccion,
       o.telefonos,
       (o.comision)::text::numeric,
       o.tipoestado,
       true,
       o.idciudad,
       o.email,
       o.idusuario,
       o.fechareg
FROM origen.m_vendedor o;

-- Repartidores: origen.m_repartidor → app.repartidores
INSERT INTO app.repartidores (id, nombre, direccion, telefonos, ciudad_id, email, comision, creado_por, creado_en)
SELECT o.idrepartidor,
       o.descripcion,
       o.direccion,
       o.telefonos,
       o.idciudad,
       o.email,
       (o.comision)::text::numeric,
       o.idusuario,
       o.fechareg
FROM origen.m_repartidor o;

-- Zonas de venta: origen.m_zonaventa → app.zonas_venta
INSERT INTO app.zonas_venta (id, nombre, creado_por, creado_en)
SELECT o.idzonaventa,
       o.descripcion,
       o.idusuario,
       o.fechareg
FROM origen.m_zonaventa o;

-- Cadenas: origen.m_cadena → app.cadenas
INSERT INTO app.cadenas (id, nombre, creado_por, creado_en)
SELECT o.idcadena,
       o.descripcion,
       o.idusuario,
       o.fechareg
FROM origen.m_cadena o;

-- Motivos de ajuste positivo: origen.m_tipoajustepositivo → app.motivos_ajuste
INSERT INTO app.motivos_ajuste (id, signo, origen_tabla, nombre, origen_id, creado_por, creado_en)
SELECT o.idtipoajustepositivo,
       1,
       'M_TipoAjustePositivo',
       o.descripcion,
       o.idtipoajustepositivo,
       o.idusuario,
       o.fechareg
FROM origen.m_tipoajustepositivo o;

-- Motivos de ajuste negativo: origen.m_tipoajustenegativo → app.motivos_ajuste
INSERT INTO app.motivos_ajuste (id, signo, origen_tabla, nombre, origen_id, creado_por, creado_en)
SELECT o.idtipoajustenegativo + 1000,
       -1,
       'M_TipoAjusteNegativo',
       o.descripcion,
       o.idtipoajustenegativo,
       o.idusuario,
       o.fechareg
FROM origen.m_tipoajustenegativo o;

-- Grupos de egreso: origen.m_tipogrupoegreso → app.grupos_egreso
INSERT INTO app.grupos_egreso (id, nombre, creado_por, creado_en)
SELECT o.idtipogrupoegreso,
       o.descripcion,
       o.idusuario,
       o.fechareg
FROM origen.m_tipogrupoegreso o;

-- Tipos de egreso: origen.m_tipoegreso → app.tipos_egreso
INSERT INTO app.tipos_egreso (id, nombre, grupo_id, creado_por, creado_en)
SELECT o.idtipoegreso,
       o.descripcion,
       o.idtipogrupoegreso,
       o.idusuario,
       o.fechareg
FROM origen.m_tipoegreso o;

-- Beneficiarios de egresos: origen.m_proveedoregreso → app.beneficiarios_egreso
INSERT INTO app.beneficiarios_egreso (id, nombre, ruc, direccion, telefono, fax, fecha_incorporacion_texto, contacto, codigo_interno, ciudad_legado, email, web, creado_por, creado_en)
SELECT o.idproveedoregreso,
       o.descripcion,
       o.ruc,
       o.direccion,
       o.telefono,
       o.fax,
       o.fechaincorporacion,
       o.nombrecontacto,
       o.codigointerno,
       o.idciudad,
       o.correoelectronico,
       o.web,
       o.idusuario,
       o.fechareg
FROM origen.m_proveedoregreso o;

-- Tipos de movimiento de caja: origen.m_tipoegresoingreso → app.tipos_movimiento_caja
INSERT INTO app.tipos_movimiento_caja (id, nombre, creado_por, creado_en)
SELECT o.idtipoegresoingreso,
       o.descripcion,
       o.idusuario,
       o.fechareg
FROM origen.m_tipoegresoingreso o;

-- Timbrados: origen.m_timbrado → app.timbrados
INSERT INTO app.timbrados (id, descripcion, valido_hasta, cantidad_talonarios, numero_desde, numero_hasta, creado_por, creado_en)
SELECT o.idtimbrado,
       o.descripcion,
       o.validohasta,
       o.cantidadtalonarios,
       o.nrofacturadesde,
       o.nrofacturahasta,
       o.idusuario,
       o.fechareg
FROM origen.m_timbrado o;

-- Clientes: origen.m_cliente → app.clientes
INSERT INTO app.clientes (id, nombre, ruc, direccion, telefono, codeudor_nombre, codeudor_telefono, codeudor_direccion, referencia1, referencia2, observaciones, comentario, ciudad_id, credito_monto, credito_fecha, credito_obs, codigo_interno, contacto, suspendido_legado, suspendido, suspendido_obs, cadena_id, vendedor_id, repartidor_id, zona_venta_id, limite_credito, tipo_cliente_id, creado_por, creado_en)
SELECT o.idcliente,
       o.descripcion,
       o.ruc,
       o.direccion,
       o.telefono,
       o.descripcioncodeudor,
       o.telefonocodeudor,
       o.direccioncodeudor,
       o.descripcionreferencia1,
       o.descripcionreferencia2,
       o.obs,
       o.comentario,
       o.idciudad,
       (o.creditomonto)::text::numeric,
       o.creditofecha,
       o.creditoobs,
       o.codigointerno,
       o.nombrecontacto,
       o.tiposuspendido,
       COALESCE(o.tiposuspendido = 'S', false),
       o.suspendidoobs,
       o.idcadena,
       o.idvendedor,
       o.idrepartidor,
       o.idzonaventa,
       (o.limitecredito)::text::numeric,
       o.idtipocliente,
       o.idusuario,
       o.fechareg
FROM origen.m_cliente o;

-- Proveedores: origen.m_proveedor → app.proveedores
INSERT INTO app.proveedores (id, nombre, ruc, direccion, telefono, fax, fecha_incorporacion_texto, contacto, codigo_interno, ciudad_legado, email, web, creado_por, creado_en)
SELECT o.idproveedor,
       o.descripcion,
       o.ruc,
       o.direccion,
       o.telefono,
       o.fax,
       o.fechaincorporacion,
       o.nombrecontacto,
       o.codigointerno,
       o.idciudad,
       o.correoelectronico,
       o.web,
       o.idusuario,
       o.fechareg
FROM origen.m_proveedor o;

-- Productos: origen.m_producto → app.productos
INSERT INTO app.productos (id, codigo_barras, descripcion, precio_venta, precio_compra, precio_venta_minimo, impuesto_id, marca_id, rubro_id, tipo_envase_id, stock_minimo, estado_legado, activo, comision_vendedor, comision_repartidor, unidades_por_caja, unidad_medida_legado, total_vendido_legado, stock_actual, creado_por, creado_en)
SELECT o.idproducto,
       o.codigobarra,
       o.descripcion,
       (o.precioventa)::text::numeric,
       (o.preciocompra)::text::numeric,
       (o.precioventaminimo)::text::numeric,
       o.idimpuesto,
       NULLIF(o.idmarca, 0),
       NULLIF(o.idtipoproducto, 0),
       NULLIF(o.idtipoenvase, 0),
       (o.cantidadminima)::text::numeric,
       o.tipoestado,
       o.tipoestado IS DISTINCT FROM 'I',
       (o.comisionvendedor)::text::numeric,
       (o.comisionrepartido)::text::numeric,
       o.cantidadporcaja,
       o.idunidadmedida,
       (o.totalvend)::text::numeric,
       0,
       o.idusuario,
       o.fechareg
FROM origen.m_producto o;

-- Turnos de caja (arqueos): origen.t_arqueo → app.turnos_caja
INSERT INTO app.turnos_caja (id, numero, apertura, cierre, usuario_id, monto_apertura, observaciones, estado, creado_por, creado_en)
SELECT o.idarqueo,
       o.nroarqueo,
       o.fechahoraapertura,
       o.fechahoracierre,
       o.idusuarioarqueo,
       o.montoapertura,
       o.obs,
       CASE o.tipoestado WHEN 'C' THEN 'cerrado' WHEN 'A' THEN 'abierto' END,
       o.idusuario,
       o.fechareg
FROM origen.t_arqueo o;

-- Ventas (facturas): origen.t_facturacliente → app.ventas
INSERT INTO app.ventas (id, numero, condicion, fecha, cliente_id, condicion_venta_id, vendedor_id, repartidor_id, estado, fecha_cancelacion, fecha_vencimiento, nota_remision_numero, observaciones, seleccion_legado, timbrado_legado_id, cotizacion_legado_id, impresa, cantidad_cuotas, caja, turno_caja_id, total, creado_por, creado_en)
SELECT o.idfacturacliente,
       o.nrofacturacliente,
       CASE o.tipofactura WHEN 'C' THEN 'contado' WHEN 'R' THEN 'credito' END,
       o.fecha,
       o.idcliente,
       o.idcondicionventa,
       o.idvendedor,
       NULLIF(o.idrepartidor, 0),
       CASE o.tipoestado WHEN 'S' THEN 'cobrada' WHEN 'N' THEN 'pendiente' WHEN 'A' THEN 'anulada' END,
       o.fechacanc,
       o.fechavenc,
       o.nronotaremision,
       o.obs,
       o.tiposeleccion,
       o.idtimbrado,
       o.idcotizacion,
       CASE o.tipoimpresion WHEN 'S' THEN true WHEN 'N' THEN false END,
       o.cantidadcuota,
       o.tipocaja,
       NULLIF(o.idarqueo, 0),
       0,
       o.idusuario,
       o.fechareg
FROM origen.t_facturacliente o;

-- Líneas de venta: origen.t_facturaclientedetalle → app.venta_items
INSERT INTO app.venta_items (id, venta_id, producto_id, cantidad, impuesto_id, precio_unitario, precio_lista, costo_unitario, autorizado_por, tipo_entrada_legado, remision_item_id, nro_pe, creado_por, creado_en)
SELECT o.idfacturaclientedetalle,
       o.idfacturacliente,
       o.idproducto,
       (o.cantidad)::text::numeric,
       o.idimpuesto,
       (o.preciounitario)::text::numeric,
       (o.precioventa)::text::numeric,
       (o.preciocompra)::text::numeric,
       NULLIF(o.idadministrador, 0),
       o.tipoentrada,
       o.idnotaremisiondetalle,
       o.nrope,
       o.idusuario,
       o.fechareg
FROM origen.t_facturaclientedetalle o;

-- Cuotas: origen.t_facturaclientecuota → app.cuotas
INSERT INTO app.cuotas (id, venta_id, numero, vencimiento, monto, saldo, pago_parcial, estado, creado_por, creado_en)
SELECT o.idfacturaclientecuota,
       o.idfacturacliente,
       o.nrocuota,
       o.fecha,
       (o.montocuota)::text::numeric,
       (o.saldocuota)::text::numeric,
       (o.pagoparcial)::text::numeric,
       CASE o.tipoestado WHEN 'S' THEN 'pagada' WHEN 'N' THEN 'pendiente' END,
       o.idusuario,
       o.fechareg
FROM origen.t_facturaclientecuota o;

-- Cobros (recibos): origen.t_pagocliente → app.cobros
INSERT INTO app.cobros (id, numero_recibo, cliente_id, fecha, monto_efectivo, monto_credito, monto_acreditar, monto_debitar, estado_legado, anulado, impreso, descripcion, creado_por, creado_en)
SELECT o.idpagocliente,
       o.nrorecibo,
       o.idcliente,
       o.fecha,
       (o.montoefectivo)::text::numeric,
       (o.montocredito)::text::numeric,
       (o.montoacreditar)::text::numeric,
       (o.montoadebitar)::text::numeric,
       o.tipoestado,
       COALESCE(o.tipoestado = 'A', false),
       CASE o.tipoimpresion WHEN 'S' THEN true WHEN 'N' THEN false END,
       o.descripcion,
       o.idusuario,
       o.fechareg
FROM origen.t_pagocliente o;

-- Aplicaciones de cobros: origen.t_pagoclientefactura → app.cobro_aplicaciones
INSERT INTO app.cobro_aplicaciones (id, cobro_id, venta_id, importe, cuota_id, interes_moratorio, interes_punitorio, creado_por, creado_en)
SELECT o.idpagoclientefactura,
       o.idpagocliente,
       o.idfacturacliente,
       (o.importe)::text::numeric,
       NULLIF(o.idfacturaclientecuota, 0),
       (o.interesmoratorio)::text::numeric,
       (o.interespunitorio)::text::numeric,
       o.idusuario,
       o.fechareg
FROM origen.t_pagoclientefactura o;

-- Cheques recibidos: origen.t_pagoclientecheque → app.cobro_cheques
INSERT INTO app.cobro_cheques (id, cobro_id, banco_id, nro_cuenta, nro_cheque, vencimiento, librador, monto, estado_legado, creado_por, creado_en)
SELECT o.idpagoclientecheque,
       o.idpagocliente,
       o.idbanco,
       o.nrocuenta,
       o.nrocheque,
       o.fechavenc,
       o.librador,
       (o.montocheque)::text::numeric,
       o.tipoestado,
       o.idusuario,
       o.fechareg
FROM origen.t_pagoclientecheque o;

-- Notas de crédito a clientes: origen.t_notacreditocliente → app.notas_credito
INSERT INTO app.notas_credito (id, numero, fecha, cliente_id, venta_id, estado_legado, anulada, fecha_cancelacion, creado_por, creado_en)
SELECT o.idnotacreditocliente,
       o.nronotacreditocliente,
       o.fecha,
       o.idcliente,
       o.idfacturacliente,
       o.tipoestado,
       COALESCE(o.tipoestado = 'A', false),
       o.fechacanc,
       o.idusuario,
       o.fechareg
FROM origen.t_notacreditocliente o;

-- Líneas de notas de crédito a clientes: origen.t_notacreditoclientedetalle → app.nota_credito_items
INSERT INTO app.nota_credito_items (id, nota_credito_id, cantidad, producto_id, precio_unitario, impuesto_id, creado_por, creado_en)
SELECT o.idnotacreditoclientedetalle,
       o.idnotacreditocliente,
       (o.cantidad)::text::numeric,
       o.idproducto,
       (o.preciounitario)::text::numeric,
       o.idimpuesto,
       o.idusuario,
       o.fechareg
FROM origen.t_notacreditoclientedetalle o;

-- Notas de crédito aplicadas a cobros: origen.t_pagoclientenotacredito → app.cobro_notas_credito
INSERT INTO app.cobro_notas_credito (id, cobro_id, nota_credito_id, creado_por, creado_en)
SELECT o.idpagoclientenotacredito,
       o.idpagocliente,
       o.idnotacreditocliente,
       o.idusuario,
       o.fechareg
FROM origen.t_pagoclientenotacredito o;

-- Devoluciones: origen.t_devolucioncliente → app.devoluciones
INSERT INTO app.devoluciones (id, numero, fecha, cliente_id, vendedor_id, observaciones, creado_por, creado_en)
SELECT o.iddevolucioncliente,
       o.nrodevolucioncliente,
       o.fecha,
       o.idcliente,
       o.idvendedor,
       o.obs,
       o.idusuario,
       o.fechareg
FROM origen.t_devolucioncliente o;

-- Líneas de devolución: origen.t_devolucionclientedetalle → app.devolucion_items
INSERT INTO app.devolucion_items (id, devolucion_id, cantidad, producto_id, precio_unitario, precio_lista, costo_unitario, producto_cambio_id, precio_unitario_cambio, precio_lista_cambio, costo_unitario_cambio, autorizado_por, creado_por, creado_en)
SELECT o.iddevolucionclientedetalle,
       o.iddevolucioncliente,
       o.cantidad,
       o.idproducto,
       (o.preciounitario)::text::numeric,
       (o.precioventa)::text::numeric,
       (o.preciocompra)::text::numeric,
       o.idproductoc,
       (o.preciounitarioc)::text::numeric,
       (o.precioventac)::text::numeric,
       (o.preciocomprac)::text::numeric,
       o.idadministrador,
       o.idusuario,
       o.fechareg
FROM origen.t_devolucionclientedetalle o;

-- Compras: origen.t_facturaproveedor → app.compras
INSERT INTO app.compras (id, numero, condicion, fecha, proveedor_id, condicion_venta_id, estado, fecha_cancelacion, observaciones, total, creado_por, creado_en)
SELECT o.idfacturaproveedor,
       o.nrofacturaproveedor,
       CASE o.tipofactura WHEN 'C' THEN 'contado' WHEN 'R' THEN 'credito' END,
       o.fecha,
       o.idproveedor,
       o.idcondicionventa,
       CASE o.tipoestado WHEN 'S' THEN 'pagada' WHEN 'N' THEN 'pendiente' WHEN 'A' THEN 'anulada' END,
       o.fechacanc,
       o.obs,
       0,
       o.idusuario,
       o.fechareg
FROM origen.t_facturaproveedor o;

-- Líneas de compra: origen.t_facturaproveedordetalle → app.compra_items
INSERT INTO app.compra_items (id, compra_id, cantidad, producto_id, precio_unitario, impuesto_id, creado_por, creado_en)
SELECT o.idfacturaproveedordetalle,
       o.idfacturaproveedor,
       (o.cantidad)::text::numeric,
       o.idproducto,
       (o.preciounitario)::text::numeric,
       o.idimpuesto,
       o.idusuario,
       o.fechareg
FROM origen.t_facturaproveedordetalle o;

-- Pagos a proveedores: origen.t_pagoproveedor → app.pagos_proveedor
INSERT INTO app.pagos_proveedor (id, numero_recibo, proveedor_id, fecha, monto_efectivo, monto_credito, monto_acreditar, monto_debitar, turno_caja_id, creado_por, creado_en)
SELECT o.idpagoproveedor,
       o.nrorecibo,
       o.idproveedor,
       o.fecha,
       (o.montoefectivo)::text::numeric,
       (o.montocredito)::text::numeric,
       (o.montoacreditar)::text::numeric,
       (o.montoadebitar)::text::numeric,
       o.idarqueo,
       o.idusuario,
       o.fechareg
FROM origen.t_pagoproveedor o;

-- Aplicaciones de pagos a proveedores: origen.t_pagoproveedorfactura → app.pago_proveedor_aplicaciones
INSERT INTO app.pago_proveedor_aplicaciones (id, pago_id, compra_id, importe, creado_por, creado_en)
SELECT o.idpagoproveedorfactura,
       o.idpagoproveedor,
       o.idfacturaproveedor,
       (o.importe)::text::numeric,
       o.idusuario,
       o.fechareg
FROM origen.t_pagoproveedorfactura o;

-- Cheques emitidos: origen.t_pagoproveedorcheque → app.pago_proveedor_cheques
INSERT INTO app.pago_proveedor_cheques (id, pago_id, banco_id, nro_cuenta, nro_cheque, vencimiento, librador, monto, estado_legado, creado_por, creado_en)
SELECT o.idpagoproveedorcheque,
       o.idpagoproveedor,
       o.idbanco,
       o.nrocuenta,
       o.nrocheque,
       o.fechavenc,
       o.librador,
       (o.montocheque)::text::numeric,
       o.tipoestado,
       o.idusuario,
       o.fechareg
FROM origen.t_pagoproveedorcheque o;

-- Notas de crédito de proveedores: origen.t_notacreditoproveedor → app.notas_credito_proveedor
INSERT INTO app.notas_credito_proveedor (id, numero, fecha, proveedor_id, compra_id, estado_legado, fecha_cancelacion, creado_por, creado_en)
SELECT o.idnotacreditoproveedor,
       o.nronotacreditoproveedor,
       o.fecha,
       o.idproveedor,
       o.idfacturaproveedor,
       o.tipoestado,
       o.fechacanc,
       o.idusuario,
       o.fechareg
FROM origen.t_notacreditoproveedor o;

-- Líneas de notas de crédito de proveedores: origen.t_notacreditoproveedordetalle → app.nota_credito_proveedor_items
INSERT INTO app.nota_credito_proveedor_items (id, nota_credito_id, producto_id, cantidad, precio_unitario, impuesto_id, creado_por, creado_en)
SELECT o.idnotacreditoproveedordetalle,
       o.idnotacreditoproveedor,
       o.idproducto,
       (o.cantidad)::text::numeric,
       (o.preciounitario)::text::numeric,
       o.idimpuesto,
       o.idusuario,
       o.fechareg
FROM origen.t_notacreditoproveedordetalle o;

-- Notas de crédito aplicadas a pagos: origen.t_pagoproveedornotacredito → app.pago_proveedor_notas_credito
INSERT INTO app.pago_proveedor_notas_credito (id, pago_id, nota_credito_id, creado_por, creado_en)
SELECT o.idpagoproveedornotacredito,
       o.idpagoproveedor,
       o.idnotacreditoproveedor,
       o.idusuario,
       o.fechareg
FROM origen.t_pagoproveedornotacredito o;

-- Ajustes positivos: origen.t_ajustepositivo → app.ajustes_stock
INSERT INTO app.ajustes_stock (id, signo, origen_tabla, numero, fecha, motivo_id, descripcion, origen_id, creado_por, creado_en)
SELECT o.idajustepositivo,
       1,
       'T_AjustePositivo',
       o.nroajustepositivo,
       o.fecha,
       o.idtipoajustepositivo,
       o.descripcion,
       o.idajustepositivo,
       o.idusuario,
       o.fechareg
FROM origen.t_ajustepositivo o;

-- Ajustes negativos: origen.t_ajustenegativo → app.ajustes_stock
INSERT INTO app.ajustes_stock (id, signo, origen_tabla, numero, fecha, motivo_id, descripcion, origen_id, creado_por, creado_en)
SELECT o.idajustenegativo + 1000000,
       -1,
       'T_AjusteNegativo',
       o.nroajustenegativo,
       o.fecha,
       o.idtipoajustenegativo + 1000,
       o.descripcion,
       o.idajustenegativo,
       o.idusuario,
       o.fechareg
FROM origen.t_ajustenegativo o;

-- Líneas de ajuste positivo: origen.t_ajustepositivodetalle → app.ajuste_items
INSERT INTO app.ajuste_items (id, origen_tabla, ajuste_id, cantidad, producto_id, precio_unitario, impuesto_id, origen_id, creado_por, creado_en)
SELECT o.idajustepositivodetalle,
       'T_AjustePositivoDetalle',
       o.idajustepositivo,
       o.cantidad,
       o.idproducto,
       (o.preciounitario)::text::numeric,
       o.idimpuesto,
       o.idajustepositivodetalle,
       o.idusuario,
       o.fechareg
FROM origen.t_ajustepositivodetalle o;

-- Líneas de ajuste negativo: origen.t_ajustenegativodetalle → app.ajuste_items
INSERT INTO app.ajuste_items (id, origen_tabla, ajuste_id, cantidad, producto_id, precio_unitario, impuesto_id, origen_id, creado_por, creado_en)
SELECT o.idajustenegativodetalle + 1000000,
       'T_AjusteNegativoDetalle',
       o.idajustenegativo + 1000000,
       o.cantidad,
       o.idproducto,
       (o.preciounitario)::text::numeric,
       o.idimpuesto,
       o.idajustenegativodetalle,
       o.idusuario,
       o.fechareg
FROM origen.t_ajustenegativodetalle o;

-- Otros egresos: origen.t_otroegreso → app.egresos
INSERT INTO app.egresos (id, numero_comprobante, fecha, beneficiario_id, tipo_egreso_id, monto_exento, monto_gravado5, monto_gravado10, observaciones, estado_legado, anulado, turno_caja_id, creado_por, creado_en)
SELECT o.idotroegreso,
       (o.nrocomprobante)::text::numeric,
       o.fecha,
       o.idproveedoregreso,
       o.idtipoegreso,
       (o.totale)::text::numeric,
       (o.total5)::text::numeric,
       (o.total10)::text::numeric,
       o.obs,
       o.tipoestado,
       COALESCE(o.tipoestado = 'A', false),
       o.idarqueo,
       o.idusuario,
       o.fechareg
FROM origen.t_otroegreso o;

-- Movimientos de caja: origen.t_egresoingreso → app.movimientos_caja
INSERT INTO app.movimientos_caja (id, numero_comprobante, fecha, tipo_id, descripcion, estado_legado, monto, observaciones, creado_por, creado_en)
SELECT o.idegresoingreso,
       o.nrocomprobante,
       o.fecha,
       o.idtipoegresoingreso,
       o.descripcion,
       o.tipoestado,
       (o.monto)::text::numeric,
       o.obs,
       o.idusuario,
       o.fechareg
FROM origen.t_egresoingreso o;

-- Presupuestos: origen.t_presupuesto → app.presupuestos
INSERT INTO app.presupuestos (id, numero, fecha, cliente_id, vendedor_id, estado_legado, observaciones, creado_por, creado_en)
SELECT o.idpresupuesto,
       o.nropresupuesto,
       o.fecha,
       o.idcliente,
       o.idvendedor,
       o.tipoestado,
       o.obs,
       o.idusuario,
       o.fechareg
FROM origen.t_presupuesto o;

-- Líneas de presupuesto: origen.t_presupuestodetalle → app.presupuesto_items
INSERT INTO app.presupuesto_items (id, presupuesto_id, cantidad, producto_id, impuesto_id, precio_unitario, cantidad_cuotas, monto_cuota, precio_lista, costo_unitario, observaciones, creado_por, creado_en)
SELECT o.idpresupuestodetalle,
       o.idpresupuesto,
       (o.cantidad)::text::numeric,
       o.idproducto,
       o.idimpuesto,
       (o.preciounitario)::text::numeric,
       o.cantidadcuota,
       (o.montocuota)::text::numeric,
       (o.precioventa)::text::numeric,
       (o.preciocompra)::text::numeric,
       o.obsdetalle2,
       o.idusuario,
       o.fechareg
FROM origen.t_presupuestodetalle o;

-- Empresa y parámetros: origen.s_parametro → app.empresa
INSERT INTO app.empresa (id, razon_social, ruc, telefono, direccion, proveedor_software, telefono_proveedor_software, moneda, iva_general, items_por_factura, copias_factura, decimales_factura, decimales_cantidad, factura_rapida, usa_multimoneda, usa_repartidor, codigo_barras_con_precio, timbrado_legado_id, parametros_legado, creado_por, creado_en)
SELECT 1,
       o.compania,
       o.ruc,
       o.telefono,
       o.direccion,
       o.empresasoftware,
       o.telefonoempsoft,
       o.moneda,
       o.iva,
       o.cantidaditemfact,
       o.factcantimpr,
       o.factdecimal,
       o.cantdecimal,
       CASE o.factrapida WHEN 'S' THEN true WHEN 'N' THEN false END,
       CASE o.utilizamultimoneda WHEN 'S' THEN true WHEN 'N' THEN false END,
       CASE o.utilizarepartidor WHEN 'S' THEN true WHEN 'N' THEN false END,
       CASE o.factbarrprve WHEN 'S' THEN true WHEN 'N' THEN false END,
       o.idtimbrado,
       jsonb_build_object('ultimaverifact', o.ultimaverifact, 'ultimaverifdb', o.ultimaverifdb, 'estafechahora', o.estafechahora, 'montocompra', o.montocompra),
       o.idusuario,
       o.fechareg
FROM origen.s_parametro o;

-- Usuarios: origen.s_usuario → app.usuarios
INSERT INTO app.usuarios (id, usuario, nombre, password_hash, debe_cambiar_clave, activo, tipo_legado, administrador_legado_id, creado_en)
SELECT o.idusuario,
       CASE WHEN length(o.login_base) < 3 THEN 'usuario' || o.idusuario WHEN o.repeticiones > 1 THEN left(o.login_base, 30) || '.' || o.idusuario ELSE left(o.login_base, 40) END,
       o.descripcion,
       o.claveseguridad,
       true,
       o.idusuario <> 0,
       o.tipo,
       o.idadm,
       o.fechareg
FROM (SELECT u.*, trim(both '.' from regexp_replace(lower(app.unaccent('app.unaccent'::regdictionary, coalesce(u.descripcion::text COLLATE "C", ''))), '[^a-z0-9]+', '.', 'g')) AS login_base, count(*) OVER (PARTITION BY trim(both '.' from regexp_replace(lower(app.unaccent('app.unaccent'::regdictionary, coalesce(u.descripcion::text COLLATE "C", ''))), '[^a-z0-9]+', '.', 'g'))) AS repeticiones FROM origen.s_usuario u) o;

-- Registro de borrados: origen.s_registroborrado → app.auditoria
INSERT INTO app.auditoria (accion, ocurrido_en, usuario_id, entidad, entidad_id, datos)
SELECT 'borrado_legado',
       o.fechahora AT TIME ZONE 'America/Asuncion',
       o.idusuario,
       o.nombretabla,
       o.contcampo_0,
       jsonb_build_object('contcampo_0', o.contcampo_0, 'contcampo_1', o.contcampo_1, 'contcampo_2', o.contcampo_2, 'contcampo_3', o.contcampo_3)
FROM origen.s_registroborrado o;

-- Razas (rubro sin uso): origen.m_raza → app.legado_razas
INSERT INTO app.legado_razas (id, nombre, creado_por, creado_en)
SELECT o.idraza,
       o.descripcion,
       o.idusuario,
       o.fechareg
FROM origen.m_raza o;

-- Propietarios (sin uso): origen.m_propietario → app.legado_propietarios
INSERT INTO app.legado_propietarios (id, nombre, creado_por, creado_en)
SELECT o.idpropietario,
       o.descripcion,
       o.idusuario,
       o.fechareg
FROM origen.m_propietario o;

-- Agenda (sin uso): origen.m_agenda → app.legado_agenda
INSERT INTO app.legado_agenda (id, nombre, contacto, telefono_particular, telefono_oficina, celular, email, direccion, observacion, creado_por, creado_en)
SELECT o.idagenda,
       o.descripcion,
       o.nombrecontacto,
       o.telelineabajapart,
       o.teleflineabajaoff,
       o.telefcelular,
       o.email,
       o.direccion,
       o.observacion,
       o.idusuario,
       o.fechareg
FROM origen.m_agenda o;

-- Diccionario de grillas: origen.s_diccionario → app.legado_diccionario
INSERT INTO app.legado_diccionario (id, tabla, columna, alias, tipo, sql_auxiliar, sql_pivot, ancho, alto, grupo, notas, formato_numero, agrupar, ordenar, tipo_orden, creado_por, creado_en)
SELECT o.iddiccionario,
       o.tabla,
       o.columna,
       o.alias,
       o.tipo,
       o.sqlaux,
       o.sqlpivot,
       o.ancho,
       o.alto,
       o.grupo,
       o.notas,
       o.numformato,
       o.agrupar,
       o.ordenar,
       o.tipoorden,
       o.idusuario,
       o.fechareg
FROM origen.s_diccionario o;

-- Reportes configurables: origen.s_reporte → app.legado_reportes
INSERT INTO app.legado_reportes (id, nombre, titulo, tipo, sql1, sql2, fecha_visible, nombre_sql1, nombre_sql2, posicion, creado_por, creado_en)
SELECT o.idreporte,
       o.nombrereporte,
       o.tituloreporte,
       o.tiporeporte,
       o.sentenciasql1,
       o.sentenciasql2,
       o.tipofechavisible,
       o.nombresql1,
       o.nombresql2,
       o.posicion,
       o.idusuario,
       o.fechareg
FROM origen.s_reporte o;

-- Formularios (menú): origen.s_formulario → app.legado_formularios
INSERT INTO app.legado_formularios (id, nombre, titulo, tipo_modulo, visible, posicion, creado_por, creado_en)
SELECT o.idformulario,
       o.nombreformulario,
       o.tituloformulario,
       o.tipomodulo,
       o.visible,
       o.posicion,
       o.idusuario,
       o.fechareg
FROM origen.s_formulario o;

-- Permisos del sistema anterior: origen.s_permiso → app.legado_permisos
INSERT INTO app.legado_permisos (id, usuario_id, formulario_id, tipo_permiso, administrador_id, creado_en)
SELECT o.idpermiso,
       o.idusuario,
       o.idformulario,
       o.tipopermiso,
       o.idadm,
       o.fechareg
FROM origen.s_permiso o;
