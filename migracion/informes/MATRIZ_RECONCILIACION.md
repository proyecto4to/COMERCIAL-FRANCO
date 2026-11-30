# Matriz de reconciliación de la migración

Generado: 29/11/2026, 8:09:29 p. m. · ejecución 19. Fuente: `migracion.puntos_control`, `migracion.reconciliacion` y `migracion.anomalias` en la base `franco`.

## Veredicto

- **Capa A (réplica fiel del origen):** 61 de 61 tablas idénticas por huella SHA-256 fila por fila · 315.258 de 315.258 filas.
- **Vistas:** 57 equivalentes (filas, no nulos y sumas por columna) · 4 excluidas porque ya fallan en el SQL Server de origen.
- **Capa B (modelo nuevo):** 60 de 60 entidades reconciliadas ida y vuelta (4 con una transformación 0 → NULL registrada y reversible).
- **Controles de negocio:** 8 de 8 sin diferencias.
- **Integridad referencial:** 81 FK validadas · 3 NOT VALID por datos heredados (registradas como anomalías; controlan todo dato nuevo).
- **Tablas excluidas de la capa B:** 1 (dtproperties): siguen completas en la capa A.

## Por tabla del origen

| Tabla origen | Filas origen | Capa A | Destino capa B | Filas destino | Reconciliadas | Estado capa B |
| --- | ---: | --- | --- | ---: | ---: | --- |
| dtproperties | 13 | ✅ idéntica | (excluida de la capa B) | — | — | ➖ excluida con justificación |
| M_Agenda | 0 | ✅ idéntica | app.legado_agenda | 0 | 0 | ✅ exacta |
| M_Banco | 23 | ✅ idéntica | app.bancos | 23 | 23 | ✅ exacta |
| M_Cadena | 0 | ✅ idéntica | app.cadenas | 0 | 0 | ✅ exacta |
| M_Ciudad | 293 | ✅ idéntica | app.ciudades | 293 | 293 | ✅ exacta |
| M_Cliente | 1.081 | ✅ idéntica | app.clientes | 1.081 | 1.081 | ✅ exacta |
| M_CondicionVenta | 2 | ✅ idéntica | app.condiciones_venta | 2 | 2 | ✅ exacta |
| M_Impuesto | 3 | ✅ idéntica | app.impuestos | 3 | 3 | ✅ exacta |
| M_Marca | 130 | ✅ idéntica | app.marcas | 130 | 130 | ✅ exacta |
| M_Producto | 4.010 | ✅ idéntica | app.productos | 4.010 | 4.010 | ✅ exacta (con transformación registrada) |
| M_Propietario | 0 | ✅ idéntica | app.legado_propietarios | 0 | 0 | ✅ exacta |
| M_Proveedor | 70 | ✅ idéntica | app.proveedores | 70 | 70 | ✅ exacta |
| M_ProveedorEgreso | 27 | ✅ idéntica | app.beneficiarios_egreso | 27 | 27 | ✅ exacta |
| M_Raza | 13 | ✅ idéntica | app.legado_razas | 13 | 13 | ✅ exacta |
| M_Repartidor | 0 | ✅ idéntica | app.repartidores | 0 | 0 | ✅ exacta |
| M_Timbrado | 0 | ✅ idéntica | app.timbrados | 0 | 0 | ✅ exacta |
| M_TipoAjusteNegativo | 4 | ✅ idéntica | app.motivos_ajuste | 4 | 4 | ✅ exacta |
| M_TipoAjustePositivo | 3 | ✅ idéntica | app.motivos_ajuste | 3 | 3 | ✅ exacta |
| M_TipoCliente | 2 | ✅ idéntica | app.tipos_cliente | 2 | 2 | ✅ exacta |
| M_TipoEgreso | 30 | ✅ idéntica | app.tipos_egreso | 30 | 30 | ✅ exacta |
| M_TipoEgresoIngreso | 0 | ✅ idéntica | app.tipos_movimiento_caja | 0 | 0 | ✅ exacta |
| M_TipoEnvase | 0 | ✅ idéntica | app.tipos_envase | 0 | 0 | ✅ exacta |
| M_TipoGrupoEgreso | 4 | ✅ idéntica | app.grupos_egreso | 4 | 4 | ✅ exacta |
| M_TipoProducto | 18 | ✅ idéntica | app.rubros | 18 | 18 | ✅ exacta |
| M_Vendedor | 4 | ✅ idéntica | app.vendedores | 4 | 4 | ✅ exacta |
| M_ZonaVenta | 0 | ✅ idéntica | app.zonas_venta | 0 | 0 | ✅ exacta |
| S_Diccionario | 640 | ✅ idéntica | app.legado_diccionario | 640 | 640 | ✅ exacta |
| S_Formulario | 20 | ✅ idéntica | app.legado_formularios | 20 | 20 | ✅ exacta |
| S_Parametro | 1 | ✅ idéntica | app.empresa | 1 | 1 | ✅ exacta |
| S_Permiso | 2 | ✅ idéntica | app.legado_permisos | 2 | 2 | ✅ exacta |
| S_RegistroBorrado | 15.746 | ✅ idéntica | app.auditoria | 15.746 | 15.746 | ✅ exacta |
| S_Reporte | 0 | ✅ idéntica | app.legado_reportes | 0 | 0 | ✅ exacta |
| S_Usuario | 5 | ✅ idéntica | app.usuarios | 5 | 5 | ✅ exacta |
| T_AjusteNegativo | 5.193 | ✅ idéntica | app.ajustes_stock | 5.193 | 5.193 | ✅ exacta |
| T_AjusteNegativoDetalle | 8.097 | ✅ idéntica | app.ajuste_items | 8.097 | 8.097 | ✅ exacta |
| T_AjustePositivo | 1.986 | ✅ idéntica | app.ajustes_stock | 1.986 | 1.986 | ✅ exacta |
| T_AjustePositivoDetalle | 2.814 | ✅ idéntica | app.ajuste_items | 2.814 | 2.814 | ✅ exacta |
| T_Arqueo | 1.635 | ✅ idéntica | app.turnos_caja | 1.635 | 1.635 | ✅ exacta |
| T_DevolucionCliente | 0 | ✅ idéntica | app.devoluciones | 0 | 0 | ✅ exacta |
| T_DevolucionClienteDetalle | 0 | ✅ idéntica | app.devolucion_items | 0 | 0 | ✅ exacta |
| T_EgresoIngreso | 0 | ✅ idéntica | app.movimientos_caja | 0 | 0 | ✅ exacta |
| T_FacturaCliente | 54.673 | ✅ idéntica | app.ventas | 54.673 | 54.673 | ✅ exacta (con transformación registrada) |
| T_FacturaClienteCuota | 2.012 | ✅ idéntica | app.cuotas | 2.012 | 2.012 | ✅ exacta |
| T_FacturaClienteDetalle | 164.869 | ✅ idéntica | app.venta_items | 164.869 | 164.869 | ✅ exacta (con transformación registrada) |
| T_FacturaProveedor | 3.564 | ✅ idéntica | app.compras | 3.564 | 3.564 | ✅ exacta |
| T_FacturaProveedorDetalle | 26.523 | ✅ idéntica | app.compra_items | 26.523 | 26.523 | ✅ exacta |
| T_NotaCreditoCliente | 3 | ✅ idéntica | app.notas_credito | 3 | 3 | ✅ exacta |
| T_NotaCreditoClienteDetalle | 3 | ✅ idéntica | app.nota_credito_items | 3 | 3 | ✅ exacta |
| T_NotaCreditoProveedor | 2 | ✅ idéntica | app.notas_credito_proveedor | 2 | 2 | ✅ exacta |
| T_NotaCreditoProveedorDetalle | 0 | ✅ idéntica | app.nota_credito_proveedor_items | 0 | 0 | ✅ exacta |
| T_OtroEgreso | 858 | ✅ idéntica | app.egresos | 858 | 858 | ✅ exacta |
| T_PagoCliente | 8.347 | ✅ idéntica | app.cobros | 8.347 | 8.347 | ✅ exacta |
| T_PagoClienteCheque | 0 | ✅ idéntica | app.cobro_cheques | 0 | 0 | ✅ exacta |
| T_PagoClienteFactura | 8.740 | ✅ idéntica | app.cobro_aplicaciones | 8.740 | 8.740 | ✅ exacta (con transformación registrada) |
| T_PagoClienteNotaCredito | 0 | ✅ idéntica | app.cobro_notas_credito | 0 | 0 | ✅ exacta |
| T_PagoProveedor | 36 | ✅ idéntica | app.pagos_proveedor | 36 | 36 | ✅ exacta |
| T_PagoProveedorCheque | 32 | ✅ idéntica | app.pago_proveedor_cheques | 32 | 32 | ✅ exacta |
| T_PagoProveedorFactura | 66 | ✅ idéntica | app.pago_proveedor_aplicaciones | 66 | 66 | ✅ exacta |
| T_PagoProveedorNotaCredito | 0 | ✅ idéntica | app.pago_proveedor_notas_credito | 0 | 0 | ✅ exacta |
| T_Presupuesto | 982 | ✅ idéntica | app.presupuestos | 982 | 982 | ✅ exacta |
| T_PresupuestoDetalle | 2.679 | ✅ idéntica | app.presupuesto_items | 2.679 | 2.679 | ✅ exacta |

## Capa B: detalle por entidad

| Entidad | Origen → destino | Filas | Emparejadas | Columnas verificadas | Transformaciones | Diferencias |
| --- | --- | ---: | ---: | ---: | --- | --- |
| Ciudades | m_ciudad → ciudades | 293 | 293 | 6 | — | ninguna |
| Bancos | m_banco → bancos | 23 | 23 | 7 | — | ninguna |
| Marcas | m_marca → marcas | 130 | 130 | 4 | — | ninguna |
| Rubros | m_tipoproducto → rubros | 18 | 18 | 4 | — | ninguna |
| Tipos de envase | m_tipoenvase → tipos_envase | 0 | 0 | 4 | — | ninguna |
| Impuestos | m_impuesto → impuestos | 3 | 3 | 6 | tipo, tasa | ninguna |
| Condiciones de venta | m_condicionventa → condiciones_venta | 2 | 2 | 8 | tipo | ninguna |
| Tipos de cliente | m_tipocliente → tipos_cliente | 2 | 2 | 5 | — | ninguna |
| Vendedores | m_vendedor → vendedores | 4 | 4 | 12 | activo | ninguna |
| Repartidores | m_repartidor → repartidores | 0 | 0 | 9 | — | ninguna |
| Zonas de venta | m_zonaventa → zonas_venta | 0 | 0 | 4 | — | ninguna |
| Cadenas | m_cadena → cadenas | 0 | 0 | 4 | — | ninguna |
| Motivos de ajuste positivo | m_tipoajustepositivo → motivos_ajuste | 3 | 3 | 5 | — | ninguna |
| Motivos de ajuste negativo | m_tipoajustenegativo → motivos_ajuste | 4 | 4 | 5 | — | ninguna |
| Grupos de egreso | m_tipogrupoegreso → grupos_egreso | 4 | 4 | 4 | — | ninguna |
| Tipos de egreso | m_tipoegreso → tipos_egreso | 30 | 30 | 5 | — | ninguna |
| Beneficiarios de egresos | m_proveedoregreso → beneficiarios_egreso | 27 | 27 | 14 | ciudad_legado | ninguna |
| Tipos de movimiento de caja | m_tipoegresoingreso → tipos_movimiento_caja | 0 | 0 | 4 | — | ninguna |
| Timbrados | m_timbrado → timbrados | 0 | 0 | 8 | — | ninguna |
| Clientes | m_cliente → clientes | 1.081 | 1.081 | 29 | suspendido | ninguna |
| Proveedores | m_proveedor → proveedores | 70 | 70 | 14 | ciudad_legado | ninguna |
| Productos | m_producto → productos | 4.010 | 4.010 | 21 | impuesto_id, marca_id, rubro_id, tipo_envase_id, activo, stock_actual | ninguna |
| Turnos de caja (arqueos) | t_arqueo → turnos_caja | 1.635 | 1.635 | 10 | estado | ninguna |
| Ventas (facturas) | t_facturacliente → ventas | 54.673 | 54.673 | 22 | condicion, repartidor_id, estado, impresa, turno_caja_id, total | ninguna |
| Líneas de venta | t_facturaclientedetalle → venta_items | 164.869 | 164.869 | 14 | autorizado_por | ninguna |
| Cuotas | t_facturaclientecuota → cuotas | 2.012 | 2.012 | 10 | estado | ninguna |
| Cobros (recibos) | t_pagocliente → cobros | 8.347 | 8.347 | 14 | anulado, impreso | ninguna |
| Aplicaciones de cobros | t_pagoclientefactura → cobro_aplicaciones | 8.740 | 8.740 | 9 | cuota_id | ninguna |
| Cheques recibidos | t_pagoclientecheque → cobro_cheques | 0 | 0 | 11 | — | ninguna |
| Notas de crédito a clientes | t_notacreditocliente → notas_credito | 3 | 3 | 10 | anulada | ninguna |
| Líneas de notas de crédito a clientes | t_notacreditoclientedetalle → nota_credito_items | 3 | 3 | 8 | — | ninguna |
| Notas de crédito aplicadas a cobros | t_pagoclientenotacredito → cobro_notas_credito | 0 | 0 | 5 | — | ninguna |
| Devoluciones | t_devolucioncliente → devoluciones | 0 | 0 | 8 | — | ninguna |
| Líneas de devolución | t_devolucionclientedetalle → devolucion_items | 0 | 0 | 14 | — | ninguna |
| Compras | t_facturaproveedor → compras | 3.564 | 3.564 | 11 | condicion, estado, total | ninguna |
| Líneas de compra | t_facturaproveedordetalle → compra_items | 26.523 | 26.523 | 8 | — | ninguna |
| Pagos a proveedores | t_pagoproveedor → pagos_proveedor | 36 | 36 | 11 | — | ninguna |
| Aplicaciones de pagos a proveedores | t_pagoproveedorfactura → pago_proveedor_aplicaciones | 66 | 66 | 6 | — | ninguna |
| Cheques emitidos | t_pagoproveedorcheque → pago_proveedor_cheques | 32 | 32 | 11 | — | ninguna |
| Notas de crédito de proveedores | t_notacreditoproveedor → notas_credito_proveedor | 2 | 2 | 9 | — | ninguna |
| Líneas de notas de crédito de proveedores | t_notacreditoproveedordetalle → nota_credito_proveedor_items | 0 | 0 | 8 | — | ninguna |
| Notas de crédito aplicadas a pagos | t_pagoproveedornotacredito → pago_proveedor_notas_credito | 0 | 0 | 5 | — | ninguna |
| Ajustes positivos | t_ajustepositivo → ajustes_stock | 1.986 | 1.986 | 8 | — | ninguna |
| Ajustes negativos | t_ajustenegativo → ajustes_stock | 5.193 | 5.193 | 8 | motivo_id | ninguna |
| Líneas de ajuste positivo | t_ajustepositivodetalle → ajuste_items | 2.814 | 2.814 | 9 | — | ninguna |
| Líneas de ajuste negativo | t_ajustenegativodetalle → ajuste_items | 8.097 | 8.097 | 9 | ajuste_id | ninguna |
| Otros egresos | t_otroegreso → egresos | 858 | 858 | 14 | anulado | ninguna |
| Movimientos de caja | t_egresoingreso → movimientos_caja | 0 | 0 | 10 | — | ninguna |
| Presupuestos | t_presupuesto → presupuestos | 982 | 982 | 9 | — | ninguna |
| Líneas de presupuesto | t_presupuestodetalle → presupuesto_items | 2.679 | 2.679 | 13 | — | ninguna |
| Empresa y parámetros | s_parametro → empresa | 1 | 1 | 20 | factura_rapida, usa_multimoneda, usa_repartidor, codigo_barras_con_precio, parametros_legado | ninguna |
| Usuarios | s_usuario → usuarios | 5 | 5 | 8 | usuario, password_hash, debe_cambiar_clave, activo | ninguna |
| Registro de borrados | s_registroborrado → auditoria | 15.746 | 15.746 | 7 | ocurrido_en, entidad_id, datos | ninguna |
| Razas (rubro sin uso) | m_raza → legado_razas | 13 | 13 | 4 | — | ninguna |
| Propietarios (sin uso) | m_propietario → legado_propietarios | 0 | 0 | 4 | — | ninguna |
| Agenda (sin uso) | m_agenda → legado_agenda | 0 | 0 | 11 | — | ninguna |
| Diccionario de grillas | s_diccionario → legado_diccionario | 640 | 640 | 17 | — | ninguna |
| Reportes configurables | s_reporte → legado_reportes | 0 | 0 | 12 | — | ninguna |
| Formularios (menú) | s_formulario → legado_formularios | 20 | 20 | 8 | — | ninguna |
| Permisos del sistema anterior | s_permiso → legado_permisos | 2 | 2 | 6 | — | ninguna |

## Controles de negocio

| Control | Revisadas | Diferencias | Detalle |
| --- | ---: | ---: | --- |
| Total vigente de cada venta = V_FacturaCliente.TotalGral (anulada = 0) | 54.673 | ✅ 0 | Σ destino 3682534554 · Σ origen 3682534554 · máx. diferencia 0.000000 |
| Total de cada compra = V_FacturaProveedor.TotalGral (compras con líneas) | 3.448 | ✅ 0 | Σ destino 655295121178 · Σ origen 655295121178 |
| Stock de cada producto = M_Producto.CantidadActual | 4.010 | ✅ 0 | Σ destino 56973 · Σ origen 56973 |
| Libro de stock: saldo de cada producto = suma de sus movimientos | 4.010 | ✅ 0 | 2787 productos con saldo inicial |
| Saldo de cada venta pendiente = V_FacturaClienteSaldo.Saldo | 1.144 | ✅ 0 | Σ destino 109694540 · Σ origen 110204540 · diferencias explicadas por anomalías registradas: 6 |
| Saldo pendiente total de cuotas | 2.012 | ✅ 0 | Σ destino 134458391 · Σ origen 134458391 |
| Importe total aplicado en cobros | 8.740 | ✅ 0 | Σ destino 1208772218 · Σ origen 1208772218 |
| Egresos: Σ exento + 5 % + 10 % | 858 | ✅ 0 | Σ destino 204823942 |

## Integridad referencial (capa B)

| Tabla | FK | Estado | Detalle |
| --- | --- | --- | --- |
| app.ajuste_items | ajuste_items_ajuste_fk | ✅ validada |  |
| app.ajuste_items | ajuste_items_impuesto_fk | ✅ validada |  |
| app.ajuste_items | ajuste_items_producto_fk | ✅ validada |  |
| app.ajustes_stock | ajustes_stock_motivo_fk | ✅ validada |  |
| app.clientes | clientes_cadena_fk | ✅ validada |  |
| app.clientes | clientes_ciudad_fk | ✅ validada |  |
| app.clientes | clientes_repartidor_fk | ✅ validada |  |
| app.clientes | clientes_tipo_fk | ✅ validada |  |
| app.clientes | clientes_vendedor_fk | ✅ validada |  |
| app.clientes | clientes_zona_fk | ✅ validada |  |
| app.cobro_aplicaciones | cobro_aplicaciones_cobro_fk | ✅ validada |  |
| app.cobro_aplicaciones | cobro_aplicaciones_cuota_fk | ✅ validada |  |
| app.cobro_aplicaciones | cobro_aplicaciones_venta_fk | ✅ validada |  |
| app.cobro_cheques | cobro_cheques_banco_fk | ✅ validada |  |
| app.cobro_cheques | cobro_cheques_cobro_fk | ✅ validada |  |
| app.cobro_notas_credito | cobro_notas_credito_cobro_fk | ✅ validada |  |
| app.cobro_notas_credito | cobro_notas_credito_nota_fk | ✅ validada |  |
| app.cobros | cobros_cliente_fk | ✅ validada |  |
| app.cobros | cobros_turno_fk | ✅ validada |  |
| app.compra_items | compra_items_compra_fk | ✅ validada |  |
| app.compra_items | compra_items_impuesto_fk | ✅ validada |  |
| app.compra_items | compra_items_producto_fk | ✅ validada |  |
| app.compras | compras_condicion_fk | ✅ validada |  |
| app.compras | compras_proveedor_fk | ✅ validada |  |
| app.cuotas | cuotas_venta_fk | ✅ validada |  |
| app.devolucion_items | devolucion_items_cambio_fk | ✅ validada |  |
| app.devolucion_items | devolucion_items_devolucion_fk | ✅ validada |  |
| app.devolucion_items | devolucion_items_producto_fk | ✅ validada |  |
| app.devoluciones | devoluciones_cliente_fk | ✅ validada |  |
| app.devoluciones | devoluciones_vendedor_fk | ✅ validada |  |
| app.egresos | egresos_beneficiario_fk | ✅ validada |  |
| app.egresos | egresos_tipo_fk | ✅ validada |  |
| app.egresos | egresos_turno_fk | ✅ validada |  |
| app.movimientos_caja | movimientos_caja_tipo_fk | ✅ validada |  |
| app.movimientos_stock | movimientos_stock_producto_id_fkey | ✅ validada |  |
| app.nota_credito_items | nota_credito_items_impuesto_fk | ⚠️ NOT VALID | nota_credito_items_impuesto_fk: 1 filas apuntan a 1 valores inexistentes de app.impuestos.id (columna impuesto_id) |
| app.nota_credito_items | nota_credito_items_nota_fk | ✅ validada |  |
| app.nota_credito_items | nota_credito_items_producto_fk | ⚠️ NOT VALID | nota_credito_items_producto_fk: 1 filas apuntan a 1 valores inexistentes de app.productos.id (columna producto_id) |
| app.nota_credito_proveedor_items | nc_proveedor_items_impuesto_fk | ✅ validada |  |
| app.nota_credito_proveedor_items | nc_proveedor_items_nota_fk | ✅ validada |  |
| app.nota_credito_proveedor_items | nc_proveedor_items_producto_fk | ✅ validada |  |
| app.notas_credito | notas_credito_cliente_fk | ✅ validada |  |
| app.notas_credito | notas_credito_venta_fk | ✅ validada |  |
| app.notas_credito_proveedor | notas_credito_proveedor_compra_fk | ✅ validada |  |
| app.notas_credito_proveedor | notas_credito_proveedor_proveedor_fk | ✅ validada |  |
| app.pago_proveedor_aplicaciones | pago_proveedor_aplicaciones_compra_fk | ✅ validada |  |
| app.pago_proveedor_aplicaciones | pago_proveedor_aplicaciones_pago_fk | ✅ validada |  |
| app.pago_proveedor_cheques | pago_proveedor_cheques_banco_fk | ✅ validada |  |
| app.pago_proveedor_cheques | pago_proveedor_cheques_pago_fk | ✅ validada |  |
| app.pago_proveedor_notas_credito | pago_proveedor_nc_nota_fk | ✅ validada |  |
| app.pago_proveedor_notas_credito | pago_proveedor_nc_pago_fk | ✅ validada |  |
| app.pagos_proveedor | pagos_proveedor_proveedor_fk | ✅ validada |  |
| app.pagos_proveedor | pagos_proveedor_turno_fk | ✅ validada |  |
| app.presupuesto_items | presupuesto_items_impuesto_fk | ✅ validada |  |
| app.presupuesto_items | presupuesto_items_presupuesto_fk | ✅ validada |  |
| app.presupuesto_items | presupuesto_items_producto_fk | ✅ validada |  |
| app.presupuestos | presupuestos_cliente_fk | ⚠️ NOT VALID | presupuestos_cliente_fk: 1 filas apuntan a 1 valores inexistentes de app.clientes.id (columna cliente_id) |
| app.presupuestos | presupuestos_vendedor_fk | ✅ validada |  |
| app.presupuestos | presupuestos_venta_fk | ✅ validada |  |
| app.productos | productos_envase_fk | ✅ validada |  |
| app.productos | productos_impuesto_fk | ✅ validada |  |
| app.productos | productos_marca_fk | ✅ validada |  |
| app.productos | productos_rubro_fk | ✅ validada |  |
| app.puntos_expedicion | puntos_expedicion_timbrado_id_fkey | ✅ validada |  |
| app.repartidores | repartidores_ciudad_fk | ✅ validada |  |
| app.rol_permisos | rol_permisos_permiso_fkey | ✅ validada |  |
| app.rol_permisos | rol_permisos_rol_id_fkey | ✅ validada |  |
| app.sesiones | sesiones_usuario_id_fkey | ✅ validada |  |
| app.tipos_egreso | tipos_egreso_grupo_fk | ✅ validada |  |
| app.turnos_caja | turnos_caja_punto_expedicion_id_fkey | ✅ validada |  |
| app.turnos_caja | turnos_caja_usuario_fk | ✅ validada |  |
| app.usuario_roles | usuario_roles_rol_id_fkey | ✅ validada |  |
| app.usuario_roles | usuario_roles_usuario_id_fkey | ✅ validada |  |
| app.vendedores | vendedores_ciudad_fk | ✅ validada |  |
| app.venta_items | venta_items_impuesto_fk | ✅ validada |  |
| app.venta_items | venta_items_producto_fk | ✅ validada |  |
| app.venta_items | venta_items_venta_fk | ✅ validada |  |
| app.ventas | ventas_cliente_fk | ✅ validada |  |
| app.ventas | ventas_condicion_fk | ✅ validada |  |
| app.ventas | ventas_punto_expedicion_id_fkey | ✅ validada |  |
| app.ventas | ventas_repartidor_fk | ✅ validada |  |
| app.ventas | ventas_timbrado_fk | ✅ validada |  |
| app.ventas | ventas_turno_fk | ✅ validada |  |
| app.ventas | ventas_vendedor_fk | ✅ validada |  |

## Vistas del origen

| Vista | Filas origen | Filas destino | Estado |
| --- | ---: | ---: | --- |
| V_Arqueo | 1.635 | 1.635 | ✅ |
| V_ArqueoIE | 55.531 | 55.531 | ✅ |
| V_Cuota | 2.012 | 2.012 | ✅ |
| V_DevolucionClienteDetalle | 0 | 0 | ✅ |
| V_Egreso | — | — | ⚠️ excluida: rota en el origen ([Microsoft][ODBC Driver 17 for SQL Server][SQL Server]Invalid column name 'Descripcion'.) |
| V_EgresoFacturaProveedor | 834 | 834 | ✅ |
| V_EgresoOtroEgreso | — | — | ⚠️ excluida: rota en el origen ([Microsoft][ODBC Driver 17 for SQL Server][SQL Server]Invalid column name 'Descripcion'.) |
| V_EgresoPagoProveedorCheque | 32 | 32 | ✅ |
| V_EgresoPagoProveedorEfectivo | 36 | 36 | ✅ |
| V_EgresoPagoProveedorNotaCredito | 0 | 0 | ✅ |
| V_FacturaCliente | 54.673 | 54.673 | ✅ |
| V_FacturaClienteCuota | 2.144 | 2.144 | ✅ |
| V_FacturaClienteCuotaDiasAtraso | 535 | 535 | ✅ |
| V_FacturaClienteCuotaIntereses | 535 | 535 | ✅ |
| V_FacturaClienteDetalle | 164.869 | 164.869 | ✅ |
| V_FacturaClienteDetalleP | 164.869 | 164.869 | ✅ |
| V_FacturaClienteIVA | 41.627 | 41.627 | ✅ |
| V_FacturaClienteIVA105 | 150.834 | 150.834 | ✅ |
| V_FacturaClientePago | 1.144 | 1.144 | ✅ |
| V_FacturaClienteProducto | 159.668 | 159.668 | ✅ |
| V_FacturaClienteSaldo | 1.144 | 1.144 | ✅ |
| V_FacturaNotaCreditoIG | 41.629 | 41.629 | ✅ |
| V_FacturaNotaCreditoOtroEgreso | 42.487 | 42.487 | ✅ |
| V_FacturaProveedor | 3.448 | 3.448 | ✅ |
| V_FacturaProveedorDetalle | 26.523 | 26.523 | ✅ |
| V_FacturaProveedorPago | 1.011 | 1.011 | ✅ |
| V_FacturaProveedorSaldo | 3.448 | 3.448 | ✅ |
| V_FiltroEspecialAjustePositivo | 2.812 | 2.812 | ✅ |
| V_FiltroEspecialFacturaCliente | 164.869 | 164.869 | ✅ |
| V_FiltroEspecialFacturaProveedor | 26.523 | 26.523 | ✅ |
| V_FiltroEspecialPagoCliente | 8.740 | 8.740 | ✅ |
| V_FiltroEspecialPagoProveedor | 66 | 66 | ✅ |
| V_Ingreso | — | — | ⚠️ excluida: rota en el origen ([Microsoft][ODBC Driver 17 for SQL Server][SQL Server]All queries combined using a UNION, INTERSECT or EXCEPT operator must have an equal number of expressions in their target lists.) |
| V_IngresoDevolucionCliente | 0 | 0 | ✅ |
| V_IngresoEgreso | — | — | ⚠️ excluida: rota en el origen ([Microsoft][ODBC Driver 17 for SQL Server][SQL Server]All queries combined using a UNION, INTERSECT or EXCEPT operator must have an equal number of expressions in their target lists.) |
| V_IngresoFacturaCliente | 47.810 | 47.810 | ✅ |
| V_IngresoPagoClienteCheque | 0 | 0 | ✅ |
| V_IngresoPagoClienteEfectivo | 8.347 | 8.347 | ✅ |
| V_IngresoPagoClienteNotaCredito | 0 | 0 | ✅ |
| V_NotaCreditoCliente | 2 | 2 | ✅ |
| V_NotaCreditoClienteIVA | 2 | 2 | ✅ |
| V_NotaCreditoClienteIVA105 | 2 | 2 | ✅ |
| V_NotaCreditoClienteProducto | 3 | 3 | ✅ |
| V_NotaCreditoProveedor | 0 | 0 | ✅ |
| V_OtroEgreso | 858 | 858 | ✅ |
| V_OtroEgresoIG | 858 | 858 | ✅ |
| V_PagoClienteCheque | 0 | 0 | ✅ |
| V_PagoClienteCompleto | 17.087 | 17.087 | ✅ |
| V_PagoClienteCQ | 0 | 0 | ✅ |
| V_PagoClienteEF | 8.347 | 8.347 | ✅ |
| V_PagoClienteFactura | 8.740 | 8.740 | ✅ |
| V_PagoClienteFacturaA | 8.740 | 8.740 | ✅ |
| V_PagoClienteFC | 8.740 | 8.740 | ✅ |
| V_PagoClienteNC | 0 | 0 | ✅ |
| V_PagoClienteNotaCredito | 0 | 0 | ✅ |
| V_PagoProveedorFactura | 66 | 66 | ✅ |
| V_PagoProveedorFacturaA | 66 | 66 | ✅ |
| V_PagoProveedorNotaCredito | 0 | 0 | ✅ |
| V_TipoEgreso | 8 | 8 | ✅ |
| V_UnionFacturaNotaCreditoIVA | 41.629 | 41.629 | ✅ |
| V_UnionFacturaNotaCreditoProducto | 159.671 | 159.671 | ✅ |

## Cómo se verificó

- **Capa A:** huella SHA-256 de cada fila con normalización idéntica en SQL Server y PostgreSQL (fechas a milisegundos, binarios en hexadecimal, flotantes con su representación exacta más corta), comparada por rangos de clave o como multiconjunto.
- **Capa B:** cada valor del destino se reconvierte al formato del origen (códigos invertidos, montos a flotante, texto en intercalación binaria) y se compara fila por fila con el original. Las columnas nuevas o derivadas se verifican con su regla.
- **Controles de negocio:** totales de facturas contra las vistas del sistema anterior, stock contra `CantidadActual`, saldos de cuotas, cobros y egresos.
- **Reproducir:** `npm run migracion:reconciliar` vuelve a verificar la capa B y regenera estos informes.
