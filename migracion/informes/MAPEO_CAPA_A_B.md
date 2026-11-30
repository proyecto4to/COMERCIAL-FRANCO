# Mapeo capa A → capa B (columna por columna)

Generado: 29/11/2026, 8:09:29 p. m. a partir de `migracion/src/capa_b.ts` (fuente única: el mismo mapeo que ejecuta la carga).
Capa A = esquema `origen` (réplica fiel de PUNTOV). Capa B = esquema `app` (modelo que usa la aplicación nueva).

- **dtproperties**: excluida de la capa B. Metadatos del diseñador de diagramas de SQL Server (no son datos del negocio). Se conservan completos en la capa A (origen.dtproperties).

## Ciudades: `origen.m_ciudad` → `app.ciudades`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idciudad | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| departamento | character varying | departamento | text | copia |
| pais | character varying | pais | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Bancos: `origen.m_banco` → `app.bancos`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idbanco | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| ruc | character varying | ruc | text | copia |
| direccion | character varying | direccion | text | copia |
| telefonos | character varying | telefonos | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Marcas: `origen.m_marca` → `app.marcas`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idmarca | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Rubros: `origen.m_tipoproducto` → `app.rubros`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idtipoproducto | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Tipos de envase: `origen.m_tipoenvase` → `app.tipos_envase`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idtipoenvase | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Impuestos: `origen.m_impuesto` → `app.impuestos`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idimpuesto | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| tipoimpuesto | character | tipo | text | G → gravado, E → exento |
| porcrecargo | double precision | tasa | numeric | Tasa = PorcRecargo (verificado: 10 / 0 / 5) |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Condiciones de venta: `origen.m_condicionventa` → `app.condiciones_venta`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idcondicionventa | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| tipofactura | character varying | tipo | text | C → contado, R → credito |
| cantidaddias | integer | dias | integer | copia |
| porcaumento | integer | porcentaje_aumento | integer | copia |
| fechavenc | timestamp without time zone | vencimiento_fijo | timestamp without time zone | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Tipos de cliente: `origen.m_tipocliente` → `app.tipos_cliente`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idtipocliente | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| aumentar | integer | porcentaje_aumento | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Vendedores: `origen.m_vendedor` → `app.vendedores`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idvendedor | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| fechanac | timestamp without time zone | fecha_nacimiento | timestamp without time zone | copia |
| direccion | character varying | direccion | text | copia |
| telefonos | character varying | telefonos | text | copia |
| comision | double precision | comision | guaranies | copia |
| tipoestado | character varying | estado_legado | text | copia |
| (nueva) | — | activo | boolean | Todos activos: el significado de TipoEstado en vendedores no está verificado; el código queda en estado_legado (decisión D-04) |
| idciudad | integer | ciudad_id | integer | copia |
| email | character varying | email | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Repartidores: `origen.m_repartidor` → `app.repartidores`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idrepartidor | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| direccion | character varying | direccion | text | copia |
| telefonos | character varying | telefonos | text | copia |
| idciudad | integer | ciudad_id | integer | copia |
| email | character varying | email | text | copia |
| comision | double precision | comision | guaranies | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Zonas de venta: `origen.m_zonaventa` → `app.zonas_venta`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idzonaventa | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Cadenas: `origen.m_cadena` → `app.cadenas`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idcadena | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Motivos de ajuste positivo: `origen.m_tipoajustepositivo` → `app.motivos_ajuste`

> filas identificadas por `origen_tabla = 'M_TipoAjustePositivo'` · valores fijos: signo = 1, origen_tabla = 'M_TipoAjustePositivo'

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idtipoajustepositivo | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| idtipoajustepositivo | integer | origen_id | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Motivos de ajuste negativo: `origen.m_tipoajustenegativo` → `app.motivos_ajuste`

> id destino = id origen + 1.000 (tablas unificadas) · filas identificadas por `origen_tabla = 'M_TipoAjusteNegativo'` · valores fijos: signo = -1, origen_tabla = 'M_TipoAjusteNegativo'

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idtipoajustenegativo | integer | id | integer | + 1.000 |
| descripcion | character varying | nombre | text | copia |
| idtipoajustenegativo | integer | origen_id | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Grupos de egreso: `origen.m_tipogrupoegreso` → `app.grupos_egreso`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idtipogrupoegreso | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Tipos de egreso: `origen.m_tipoegreso` → `app.tipos_egreso`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idtipoegreso | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| idtipogrupoegreso | integer | grupo_id | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Beneficiarios de egresos: `origen.m_proveedoregreso` → `app.beneficiarios_egreso`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idproveedoregreso | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| ruc | character varying | ruc | text | copia |
| direccion | character varying | direccion | text | copia |
| telefono | character varying | telefono | text | copia |
| fax | character varying | fax | text | copia |
| fechaincorporacion | character | fecha_incorporacion_texto | text | copia |
| nombrecontacto | character varying | contacto | text | copia |
| codigointerno | character varying | codigo_interno | text | copia |
| idciudad | character | ciudad_legado | text | char(4) sin relación con M_Ciudad: se conserva como texto |
| correoelectronico | character varying | email | text | copia |
| web | character varying | web | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Tipos de movimiento de caja: `origen.m_tipoegresoingreso` → `app.tipos_movimiento_caja`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idtipoegresoingreso | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Timbrados: `origen.m_timbrado` → `app.timbrados`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idtimbrado | integer | id | integer | clave conservada |
| descripcion | character varying | descripcion | text | copia |
| validohasta | timestamp without time zone | valido_hasta | timestamp without time zone | copia |
| cantidadtalonarios | integer | cantidad_talonarios | integer | copia |
| nrofacturadesde | integer | numero_desde | integer | copia |
| nrofacturahasta | integer | numero_hasta | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Clientes: `origen.m_cliente` → `app.clientes`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idcliente | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| ruc | character varying | ruc | text | copia |
| direccion | character varying | direccion | text | copia |
| telefono | character varying | telefono | text | copia |
| descripcioncodeudor | character | codeudor_nombre | text | copia |
| telefonocodeudor | character | codeudor_telefono | text | copia |
| direccioncodeudor | character | codeudor_direccion | text | copia |
| descripcionreferencia1 | character | referencia1 | text | copia |
| descripcionreferencia2 | character | referencia2 | text | copia |
| obs | character varying | observaciones | text | copia |
| comentario | character varying | comentario | text | copia |
| idciudad | integer | ciudad_id | integer | copia |
| creditomonto | double precision | credito_monto | guaranies | copia |
| creditofecha | timestamp without time zone | credito_fecha | timestamp without time zone | copia |
| creditoobs | character varying | credito_obs | text | copia |
| codigointerno | character varying | codigo_interno | text | copia |
| nombrecontacto | character varying | contacto | text | copia |
| tiposuspendido | character varying | suspendido_legado | text | copia |
| (nueva) | — | suspendido | boolean | S → suspendido; N o vacío → no suspendido (S_Diccionario: S/SUSPENDIDO, N/No SUSPENDIDO) |
| suspendidoobs | text | suspendido_obs | text | copia |
| idcadena | integer | cadena_id | integer | copia |
| idvendedor | integer | vendedor_id | integer | copia |
| idrepartidor | integer | repartidor_id | integer | copia |
| idzonaventa | integer | zona_venta_id | integer | copia |
| limitecredito | double precision | limite_credito | guaranies | copia |
| idtipocliente | integer | tipo_cliente_id | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Proveedores: `origen.m_proveedor` → `app.proveedores`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idproveedor | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| ruc | character varying | ruc | text | copia |
| direccion | character varying | direccion | text | copia |
| telefono | character varying | telefono | text | copia |
| fax | character varying | fax | text | copia |
| fechaincorporacion | character | fecha_incorporacion_texto | text | copia |
| nombrecontacto | character varying | contacto | text | copia |
| codigointerno | character varying | codigo_interno | text | copia |
| idciudad | character | ciudad_legado | text | char(4) sin relación con M_Ciudad: se conserva como texto |
| correoelectronico | character varying | email | text | copia |
| web | character varying | web | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Productos: `origen.m_producto` → `app.productos`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idproducto | integer | id | integer | clave conservada |
| codigobarra | character varying | codigo_barras | text | copia |
| descripcion | character varying | descripcion | text | copia |
| precioventa | double precision | precio_venta | guaranies | copia |
| preciocompra | double precision | precio_compra | guaranies | copia |
| precioventaminimo | double precision | precio_venta_minimo | guaranies | copia |
| idimpuesto | double precision | impuesto_id | integer | Flotante → entero (verificado: solo 1, 2 y 3) |
| idmarca | integer | marca_id | integer | 0 («sin valor») → NULL |
| idtipoproducto | integer | rubro_id | integer | 0 («sin valor») → NULL |
| idtipoenvase | integer | tipo_envase_id | integer | 0 («sin valor») → NULL |
| cantidadminima | double precision | stock_minimo | cantidad | copia |
| tipoestado | character | estado_legado | text | copia |
| (nueva) | — | activo | boolean | A → activo, I → inactivo (S_Diccionario: A/Activo, I/InActivo) |
| comisionvendedor | double precision | comision_vendedor | numeric | copia |
| comisionrepartido | double precision | comision_repartidor | numeric | copia |
| cantidadporcaja | integer | unidades_por_caja | integer | copia |
| idunidadmedida | integer | unidad_medida_legado | integer | copia |
| totalvend | double precision | total_vendido_legado | cantidad | copia |
| cantidadactual | double precision | stock_actual | cantidad | Entra como movimiento «saldo_inicial_migracion» del libro de stock; el saldo resultante es igual a CantidadActual |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Turnos de caja (arqueos): `origen.t_arqueo` → `app.turnos_caja`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idarqueo | integer | id | integer | clave conservada |
| nroarqueo | integer | numero | integer | copia |
| fechahoraapertura | timestamp without time zone | apertura | timestamp without time zone | copia |
| fechahoracierre | timestamp without time zone | cierre | timestamp without time zone | copia |
| idusuarioarqueo | integer | usuario_id | integer | copia |
| montoapertura | integer | monto_apertura | guaranies | copia |
| obs | character varying | observaciones | text | copia |
| tipoestado | character | estado | text | C → cerrado, A → abierto |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Ventas (facturas): `origen.t_facturacliente` → `app.ventas`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idfacturacliente | integer | id | integer | clave conservada |
| nrofacturacliente | integer | numero | integer | copia |
| tipofactura | character | condicion | text | C → contado, R → credito |
| fecha | timestamp without time zone | fecha | timestamp without time zone | copia |
| idcliente | integer | cliente_id | integer | copia |
| idcondicionventa | integer | condicion_venta_id | integer | copia |
| idvendedor | integer | vendedor_id | integer | copia |
| idrepartidor | integer | repartidor_id | integer | 0 («sin valor») → NULL |
| tipoestado | character | estado | text | S → cobrada, N → pendiente, A → anulada |
| fechacanc | timestamp without time zone | fecha_cancelacion | timestamp without time zone | copia |
| fechavenc | timestamp without time zone | fecha_vencimiento | timestamp without time zone | copia |
| nronotaremision | integer | nota_remision_numero | integer | copia |
| obs | character varying | observaciones | text | copia |
| tiposeleccion | character | seleccion_legado | text | copia |
| idtimbrado | integer | timbrado_legado_id | integer | copia |
| idcotizacion | integer | cotizacion_legado_id | integer | copia |
| tipoimpresion | character | impresa | boolean | S → true, N → false |
| cantidadcuota | integer | cantidad_cuotas | integer | copia |
| tipocaja | character | caja | text | copia |
| idarqueo | integer | turno_caja_id | integer | 0 («sin valor») → NULL |
| (nueva) | — | total | guaranies | Σ cantidad × precio unitario de sus líneas (control: igual a V_FacturaCliente.TotalGral) |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Líneas de venta: `origen.t_facturaclientedetalle` → `app.venta_items`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idfacturaclientedetalle | integer | id | integer | clave conservada |
| idfacturacliente | integer | venta_id | integer | copia |
| idproducto | integer | producto_id | integer | copia |
| cantidad | double precision | cantidad | cantidad | copia |
| idimpuesto | integer | impuesto_id | integer | copia |
| preciounitario | double precision | precio_unitario | guaranies | copia |
| precioventa | double precision | precio_lista | guaranies | copia |
| preciocompra | double precision | costo_unitario | guaranies | copia |
| idadministrador | integer | autorizado_por | integer | 0 = sin autorización (INFERIDA: 164.461 líneas con 0 y una sola con valor) |
| tipoentrada | character | tipo_entrada_legado | text | copia |
| idnotaremisiondetalle | integer | remision_item_id | integer | copia |
| nrope | character varying | nro_pe | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Cuotas: `origen.t_facturaclientecuota` → `app.cuotas`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idfacturaclientecuota | integer | id | integer | clave conservada |
| idfacturacliente | integer | venta_id | integer | copia |
| nrocuota | integer | numero | integer | copia |
| fecha | timestamp without time zone | vencimiento | timestamp without time zone | copia |
| montocuota | double precision | monto | guaranies | copia |
| saldocuota | double precision | saldo | guaranies | copia |
| pagoparcial | double precision | pago_parcial | guaranies | copia |
| tipoestado | character | estado | text | S → pagada, N → pendiente |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Cobros (recibos): `origen.t_pagocliente` → `app.cobros`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idpagocliente | integer | id | integer | clave conservada |
| nrorecibo | integer | numero_recibo | integer | copia |
| idcliente | integer | cliente_id | integer | copia |
| fecha | timestamp without time zone | fecha | timestamp without time zone | copia |
| montoefectivo | double precision | monto_efectivo | guaranies | copia |
| montocredito | double precision | monto_credito | guaranies | copia |
| montoacreditar | double precision | monto_acreditar | guaranies | copia |
| montoadebitar | double precision | monto_debitar | guaranies | copia |
| tipoestado | character | estado_legado | text | copia |
| (nueva) | — | anulado | boolean | TipoEstado A → anulado; el código original queda en estado_legado |
| tipoimpresion | character | impreso | boolean | S → true, N → false |
| descripcion | character varying | descripcion | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Aplicaciones de cobros: `origen.t_pagoclientefactura` → `app.cobro_aplicaciones`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idpagoclientefactura | integer | id | integer | clave conservada |
| idpagocliente | integer | cobro_id | integer | copia |
| idfacturacliente | integer | venta_id | integer | copia |
| importe | double precision | importe | guaranies | copia |
| idfacturaclientecuota | integer | cuota_id | integer | 0 («sin valor») → NULL |
| interesmoratorio | double precision | interes_moratorio | guaranies | copia |
| interespunitorio | double precision | interes_punitorio | guaranies | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Cheques recibidos: `origen.t_pagoclientecheque` → `app.cobro_cheques`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idpagoclientecheque | integer | id | integer | clave conservada |
| idpagocliente | integer | cobro_id | integer | copia |
| idbanco | integer | banco_id | integer | copia |
| nrocuenta | character varying | nro_cuenta | text | copia |
| nrocheque | character varying | nro_cheque | text | copia |
| fechavenc | timestamp without time zone | vencimiento | timestamp without time zone | copia |
| librador | character varying | librador | text | copia |
| montocheque | double precision | monto | guaranies | copia |
| tipoestado | character varying | estado_legado | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Notas de crédito a clientes: `origen.t_notacreditocliente` → `app.notas_credito`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idnotacreditocliente | integer | id | integer | clave conservada |
| nronotacreditocliente | integer | numero | integer | copia |
| fecha | timestamp without time zone | fecha | timestamp without time zone | copia |
| idcliente | integer | cliente_id | integer | copia |
| idfacturacliente | integer | venta_id | integer | copia |
| tipoestado | character varying | estado_legado | text | copia |
| (nueva) | — | anulada | boolean | TipoEstado A → anulado; el código original queda en estado_legado |
| fechacanc | timestamp without time zone | fecha_cancelacion | timestamp without time zone | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Líneas de notas de crédito a clientes: `origen.t_notacreditoclientedetalle` → `app.nota_credito_items`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idnotacreditoclientedetalle | integer | id | integer | clave conservada |
| idnotacreditocliente | integer | nota_credito_id | integer | copia |
| cantidad | double precision | cantidad | cantidad | copia |
| idproducto | integer | producto_id | integer | copia |
| preciounitario | double precision | precio_unitario | guaranies | copia |
| idimpuesto | integer | impuesto_id | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Notas de crédito aplicadas a cobros: `origen.t_pagoclientenotacredito` → `app.cobro_notas_credito`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idpagoclientenotacredito | integer | id | integer | clave conservada |
| idpagocliente | integer | cobro_id | integer | copia |
| idnotacreditocliente | integer | nota_credito_id | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Devoluciones: `origen.t_devolucioncliente` → `app.devoluciones`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| iddevolucioncliente | integer | id | integer | clave conservada |
| nrodevolucioncliente | integer | numero | integer | copia |
| fecha | timestamp without time zone | fecha | timestamp without time zone | copia |
| idcliente | integer | cliente_id | integer | copia |
| idvendedor | integer | vendedor_id | integer | copia |
| obs | character varying | observaciones | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Líneas de devolución: `origen.t_devolucionclientedetalle` → `app.devolucion_items`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| iddevolucionclientedetalle | integer | id | integer | clave conservada |
| iddevolucioncliente | integer | devolucion_id | integer | copia |
| cantidad | integer | cantidad | cantidad | copia |
| idproducto | integer | producto_id | integer | copia |
| preciounitario | double precision | precio_unitario | guaranies | copia |
| precioventa | double precision | precio_lista | guaranies | copia |
| preciocompra | double precision | costo_unitario | guaranies | copia |
| idproductoc | integer | producto_cambio_id | integer | copia |
| preciounitarioc | double precision | precio_unitario_cambio | guaranies | copia |
| precioventac | double precision | precio_lista_cambio | guaranies | copia |
| preciocomprac | double precision | costo_unitario_cambio | guaranies | copia |
| idadministrador | integer | autorizado_por | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Compras: `origen.t_facturaproveedor` → `app.compras`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idfacturaproveedor | integer | id | integer | clave conservada |
| nrofacturaproveedor | integer | numero | integer | copia |
| tipofactura | character | condicion | text | C → contado, R → credito |
| fecha | timestamp without time zone | fecha | timestamp without time zone | copia |
| idproveedor | integer | proveedor_id | integer | copia |
| idcondicionventa | integer | condicion_venta_id | integer | copia |
| tipoestado | character | estado | text | S → pagada, N → pendiente, A → anulada |
| fechacanc | timestamp without time zone | fecha_cancelacion | timestamp without time zone | copia |
| obs | character varying | observaciones | text | copia |
| (nueva) | — | total | guaranies | Σ cantidad × precio unitario de sus líneas (control: igual a V_FacturaProveedor.TotalGral) |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Líneas de compra: `origen.t_facturaproveedordetalle` → `app.compra_items`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idfacturaproveedordetalle | integer | id | integer | clave conservada |
| idfacturaproveedor | integer | compra_id | integer | copia |
| cantidad | double precision | cantidad | cantidad | copia |
| idproducto | integer | producto_id | integer | copia |
| preciounitario | double precision | precio_unitario | guaranies | copia |
| idimpuesto | integer | impuesto_id | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Pagos a proveedores: `origen.t_pagoproveedor` → `app.pagos_proveedor`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idpagoproveedor | integer | id | integer | clave conservada |
| nrorecibo | integer | numero_recibo | integer | copia |
| idproveedor | integer | proveedor_id | integer | copia |
| fecha | timestamp without time zone | fecha | timestamp without time zone | copia |
| montoefectivo | double precision | monto_efectivo | guaranies | copia |
| montocredito | double precision | monto_credito | guaranies | copia |
| montoacreditar | double precision | monto_acreditar | guaranies | copia |
| montoadebitar | double precision | monto_debitar | guaranies | copia |
| idarqueo | integer | turno_caja_id | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Aplicaciones de pagos a proveedores: `origen.t_pagoproveedorfactura` → `app.pago_proveedor_aplicaciones`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idpagoproveedorfactura | integer | id | integer | clave conservada |
| idpagoproveedor | integer | pago_id | integer | copia |
| idfacturaproveedor | integer | compra_id | integer | copia |
| importe | double precision | importe | guaranies | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Cheques emitidos: `origen.t_pagoproveedorcheque` → `app.pago_proveedor_cheques`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idpagoproveedorcheque | integer | id | integer | clave conservada |
| idpagoproveedor | integer | pago_id | integer | copia |
| idbanco | integer | banco_id | integer | copia |
| nrocuenta | character varying | nro_cuenta | text | copia |
| nrocheque | character varying | nro_cheque | text | copia |
| fechavenc | timestamp without time zone | vencimiento | timestamp without time zone | copia |
| librador | character varying | librador | text | copia |
| montocheque | double precision | monto | guaranies | copia |
| tipoestado | character varying | estado_legado | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Notas de crédito de proveedores: `origen.t_notacreditoproveedor` → `app.notas_credito_proveedor`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idnotacreditoproveedor | integer | id | integer | clave conservada |
| nronotacreditoproveedor | integer | numero | integer | copia |
| fecha | timestamp without time zone | fecha | timestamp without time zone | copia |
| idproveedor | integer | proveedor_id | integer | copia |
| idfacturaproveedor | integer | compra_id | integer | copia |
| tipoestado | character varying | estado_legado | text | copia |
| fechacanc | timestamp without time zone | fecha_cancelacion | timestamp without time zone | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Líneas de notas de crédito de proveedores: `origen.t_notacreditoproveedordetalle` → `app.nota_credito_proveedor_items`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idnotacreditoproveedordetalle | integer | id | integer | clave conservada |
| idnotacreditoproveedor | integer | nota_credito_id | integer | copia |
| idproducto | integer | producto_id | integer | copia |
| cantidad | double precision | cantidad | cantidad | copia |
| preciounitario | double precision | precio_unitario | guaranies | copia |
| idimpuesto | integer | impuesto_id | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Notas de crédito aplicadas a pagos: `origen.t_pagoproveedornotacredito` → `app.pago_proveedor_notas_credito`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idpagoproveedornotacredito | integer | id | integer | clave conservada |
| idpagoproveedor | integer | pago_id | integer | copia |
| idnotacreditoproveedor | integer | nota_credito_id | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Ajustes positivos: `origen.t_ajustepositivo` → `app.ajustes_stock`

> filas identificadas por `origen_tabla = 'T_AjustePositivo'` · valores fijos: signo = 1, origen_tabla = 'T_AjustePositivo'

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idajustepositivo | integer | id | integer | clave conservada |
| nroajustepositivo | integer | numero | integer | copia |
| fecha | timestamp without time zone | fecha | timestamp without time zone | copia |
| idtipoajustepositivo | integer | motivo_id | integer | copia |
| descripcion | character varying | descripcion | text | copia |
| idajustepositivo | integer | origen_id | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Ajustes negativos: `origen.t_ajustenegativo` → `app.ajustes_stock`

> id destino = id origen + 1.000.000 (tablas unificadas) · filas identificadas por `origen_tabla = 'T_AjusteNegativo'` · valores fijos: signo = -1, origen_tabla = 'T_AjusteNegativo'

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idajustenegativo | integer | id | integer | + 1.000.000 |
| nroajustenegativo | integer | numero | integer | copia |
| fecha | timestamp without time zone | fecha | timestamp without time zone | copia |
| idtipoajustenegativo | integer | motivo_id | integer | +1000: motivos negativos unificados con desplazamiento |
| descripcion | character varying | descripcion | text | copia |
| idajustenegativo | integer | origen_id | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Líneas de ajuste positivo: `origen.t_ajustepositivodetalle` → `app.ajuste_items`

> filas identificadas por `origen_tabla = 'T_AjustePositivoDetalle'` · valores fijos: origen_tabla = 'T_AjustePositivoDetalle'

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idajustepositivodetalle | integer | id | integer | clave conservada |
| idajustepositivo | integer | ajuste_id | integer | copia |
| cantidad | integer | cantidad | cantidad | copia |
| idproducto | integer | producto_id | integer | copia |
| preciounitario | double precision | precio_unitario | guaranies | copia |
| idimpuesto | integer | impuesto_id | integer | copia |
| idajustepositivodetalle | integer | origen_id | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Líneas de ajuste negativo: `origen.t_ajustenegativodetalle` → `app.ajuste_items`

> id destino = id origen + 1.000.000 (tablas unificadas) · filas identificadas por `origen_tabla = 'T_AjusteNegativoDetalle'` · valores fijos: origen_tabla = 'T_AjusteNegativoDetalle'

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idajustenegativodetalle | integer | id | integer | + 1.000.000 |
| idajustenegativo | integer | ajuste_id | integer | +1.000.000: ajustes negativos unificados |
| cantidad | integer | cantidad | cantidad | copia |
| idproducto | integer | producto_id | integer | copia |
| preciounitario | double precision | precio_unitario | guaranies | copia |
| idimpuesto | integer | impuesto_id | integer | copia |
| idajustenegativodetalle | integer | origen_id | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Otros egresos: `origen.t_otroegreso` → `app.egresos`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idotroegreso | integer | id | integer | clave conservada |
| nrocomprobante | double precision | numero_comprobante | numeric | copia |
| fecha | timestamp without time zone | fecha | timestamp without time zone | copia |
| idproveedoregreso | integer | beneficiario_id | integer | copia |
| idtipoegreso | integer | tipo_egreso_id | integer | copia |
| totale | double precision | monto_exento | guaranies | copia |
| total5 | double precision | monto_gravado5 | guaranies | copia |
| total10 | double precision | monto_gravado10 | guaranies | copia |
| obs | character varying | observaciones | text | copia |
| tipoestado | character varying | estado_legado | text | copia |
| (nueva) | — | anulado | boolean | TipoEstado A → anulado; el código original queda en estado_legado |
| idarqueo | integer | turno_caja_id | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Movimientos de caja: `origen.t_egresoingreso` → `app.movimientos_caja`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idegresoingreso | integer | id | integer | clave conservada |
| nrocomprobante | integer | numero_comprobante | integer | copia |
| fecha | timestamp without time zone | fecha | timestamp without time zone | copia |
| idtipoegresoingreso | integer | tipo_id | integer | copia |
| descripcion | character varying | descripcion | text | copia |
| tipoestado | character | estado_legado | text | copia |
| monto | double precision | monto | guaranies | copia |
| obs | character varying | observaciones | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Presupuestos: `origen.t_presupuesto` → `app.presupuestos`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idpresupuesto | integer | id | integer | clave conservada |
| nropresupuesto | integer | numero | integer | copia |
| fecha | timestamp without time zone | fecha | timestamp without time zone | copia |
| idcliente | integer | cliente_id | integer | copia |
| idvendedor | integer | vendedor_id | integer | copia |
| tipoestado | character | estado_legado | text | copia |
| obs | character varying | observaciones | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Líneas de presupuesto: `origen.t_presupuestodetalle` → `app.presupuesto_items`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idpresupuestodetalle | integer | id | integer | clave conservada |
| idpresupuesto | integer | presupuesto_id | integer | copia |
| cantidad | double precision | cantidad | cantidad | copia |
| idproducto | integer | producto_id | integer | copia |
| idimpuesto | integer | impuesto_id | integer | copia |
| preciounitario | double precision | precio_unitario | guaranies | copia |
| cantidadcuota | integer | cantidad_cuotas | integer | copia |
| montocuota | double precision | monto_cuota | guaranies | copia |
| precioventa | double precision | precio_lista | guaranies | copia |
| preciocompra | double precision | costo_unitario | guaranies | copia |
| obsdetalle2 | character varying | observaciones | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Empresa y parámetros: `origen.s_parametro` → `app.empresa`

> valores fijos: id = 1

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| compania | character varying | razon_social | text | copia |
| ruc | character varying | ruc | text | copia |
| telefono | character varying | telefono | text | copia |
| direccion | character varying | direccion | text | copia |
| empresasoftware | character varying | proveedor_software | text | copia |
| telefonoempsoft | character varying | telefono_proveedor_software | text | copia |
| moneda | character varying | moneda | text | copia |
| iva | integer | iva_general | integer | copia |
| cantidaditemfact | integer | items_por_factura | integer | copia |
| factcantimpr | integer | copias_factura | integer | copia |
| factdecimal | integer | decimales_factura | integer | copia |
| cantdecimal | integer | decimales_cantidad | integer | copia |
| factrapida | character | factura_rapida | boolean | S → true, N → false |
| utilizamultimoneda | character | usa_multimoneda | boolean | S → true, N → false |
| utilizarepartidor | character | usa_repartidor | boolean | S → true, N → false |
| factbarrprve | character | codigo_barras_con_precio | boolean | S → true, N → false |
| idtimbrado | integer | timbrado_legado_id | integer | copia |
| ultimaverifact, ultimaverifdb, estafechahora, montocompra | timestamp without time zone, timestamp without time zone, character varying, integer | parametros_legado | jsonb | Parámetros sin uso en el sistema nuevo: se conservan en JSON |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Usuarios: `origen.s_usuario` → `app.usuarios`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idusuario | integer | id | integer | clave conservada |
| (nueva) | — | usuario | text | Nombre de inicio de sesión derivado de la descripción: minúsculas, sin acentos, palabras unidas con punto; único |
| descripcion | character varying | nombre | text | copia |
| claveseguridad | text | password_hash | text | Llega como hash scrypt desde la capa A: la clave en texto plano nunca se copió |
| (nueva) | — | debe_cambiar_clave | boolean | Cambio de clave obligatorio en el primer ingreso |
| (nueva) | — | activo | boolean | La cuenta del proveedor anterior (IdUsuario 0, «Servicio Tecnico») queda inactiva hasta la decisión D-01 |
| tipo | character varying | tipo_legado | text | copia |
| idadm | integer | administrador_legado_id | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Registro de borrados: `origen.s_registroborrado` → `app.auditoria`

> filas identificadas por `accion = 'borrado_legado'` · valores fijos: accion = 'borrado_legado' · sin clave en el origen: se verifica como multiconjunto

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| fechahora | timestamp without time zone | ocurrido_en | timestamp with time zone | Hora local de Asunción → instante con zona horaria |
| idusuario | integer | usuario_id | integer | copia |
| nombretabla | character varying | entidad | text | copia |
| (nueva) | — | entidad_id | text | Copia de ContCampo_0 (identificador del registro borrado) |
| contcampo_0, contcampo_1, contcampo_2, contcampo_3 | character varying, character varying, character varying, character varying | datos | jsonb | Contenido del registro borrado en JSON |

## Razas (rubro sin uso): `origen.m_raza` → `app.legado_razas`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idraza | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Propietarios (sin uso): `origen.m_propietario` → `app.legado_propietarios`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idpropietario | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Agenda (sin uso): `origen.m_agenda` → `app.legado_agenda`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idagenda | integer | id | integer | clave conservada |
| descripcion | character varying | nombre | text | copia |
| nombrecontacto | character varying | contacto | text | copia |
| telelineabajapart | character varying | telefono_particular | text | copia |
| teleflineabajaoff | character varying | telefono_oficina | text | copia |
| telefcelular | character varying | celular | text | copia |
| email | character varying | email | text | copia |
| direccion | character varying | direccion | text | copia |
| observacion | character varying | observacion | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Diccionario de grillas: `origen.s_diccionario` → `app.legado_diccionario`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| iddiccionario | integer | id | integer | clave conservada |
| tabla | character varying | tabla | text | copia |
| columna | character varying | columna | text | copia |
| alias | character varying | alias | text | copia |
| tipo | character varying | tipo | text | copia |
| sqlaux | character varying | sql_auxiliar | text | copia |
| sqlpivot | character varying | sql_pivot | text | copia |
| ancho | integer | ancho | integer | copia |
| alto | integer | alto | integer | copia |
| grupo | integer | grupo | integer | copia |
| notas | character varying | notas | text | copia |
| numformato | integer | formato_numero | integer | copia |
| agrupar | integer | agrupar | integer | copia |
| ordenar | integer | ordenar | integer | copia |
| tipoorden | character varying | tipo_orden | text | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Reportes configurables: `origen.s_reporte` → `app.legado_reportes`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idreporte | integer | id | integer | clave conservada |
| nombrereporte | character varying | nombre | text | copia |
| tituloreporte | character varying | titulo | text | copia |
| tiporeporte | character | tipo | text | copia |
| sentenciasql1 | character varying | sql1 | text | copia |
| sentenciasql2 | character varying | sql2 | text | copia |
| tipofechavisible | character | fecha_visible | text | copia |
| nombresql1 | character varying | nombre_sql1 | text | copia |
| nombresql2 | character varying | nombre_sql2 | text | copia |
| posicion | integer | posicion | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Formularios (menú): `origen.s_formulario` → `app.legado_formularios`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idformulario | integer | id | integer | clave conservada |
| nombreformulario | character varying | nombre | text | copia |
| tituloformulario | character varying | titulo | text | copia |
| tipomodulo | character | tipo_modulo | text | copia |
| visible | character | visible | text | copia |
| posicion | integer | posicion | integer | copia |
| idusuario | integer | creado_por | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |

## Permisos del sistema anterior: `origen.s_permiso` → `app.legado_permisos`

| Columna origen | Tipo origen | Columna destino | Tipo destino | Regla |
| --- | --- | --- | --- | --- |
| idpermiso | integer | id | integer | clave conservada |
| idusuario | integer | usuario_id | integer | copia |
| idformulario | integer | formulario_id | integer | copia |
| tipopermiso | character varying | tipo_permiso | text | copia |
| idadm | integer | administrador_id | integer | copia |
| fechareg | timestamp without time zone | creado_en | timestamp without time zone | copia |
