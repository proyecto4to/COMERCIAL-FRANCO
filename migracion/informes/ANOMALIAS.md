# Registro de anomalías de los datos heredados

Generado el 29/11/2026, 8:09:29 p. m.

Ninguna anomalía se corrigió en silencio: cada una figura aquí con su tratamiento. El detalle por registro (solo identificadores técnicos) está en la tabla `migracion.anomalias`.

## Anomalías anotadas registro por registro

| Tipo | Entidad | Registros | Tratamiento | Descripción |
| --- | --- | ---: | --- | --- |
| b.cantidad_atipica | ajuste_items | 27 | conservado | Línea con 10.000 unidades o más: probable error de carga (un código o un precio escrito como cantidad). Decisión D-05. |
| b.cantidad_atipica | compra_items | 2 | conservado | Línea con 10.000 unidades o más: probable error de carga (un código o un precio escrito como cantidad). Decisión D-05. |
| b.cantidad_atipica | venta_items | 1 | conservado | Línea con 10.000 unidades o más: probable error de carga (un código o un precio escrito como cantidad). Decisión D-05. |
| b.cero_a_nulo | ventas | 15 | corregido: 0 → NULL (reversible con este registro) | El origen tenía 0 («sin valor») donde el modelo nuevo usa NULL; cada registro queda anotado para poder revertirlo. |
| b.cobro_sin_lineas | ventas | 5 | conservado (decisión D-08) | Venta pendiente sin líneas pero con cobros: el sistema anterior le daba saldo nulo (no sumaba); el nuevo muestra el saldo a favor. Decisión D-08. |
| b.fecha_fuera_de_rango | ajustes_stock | 22 | conservado | Fecha de documento anterior a 2011 o posterior al respaldo (11/06/2022): probable error de tipeo o del reloj del equipo. |
| b.fecha_fuera_de_rango | cobros | 4 | conservado | Fecha de documento anterior a 2011 o posterior al respaldo (11/06/2022): probable error de tipeo o del reloj del equipo. |
| b.fecha_fuera_de_rango | compras | 28 | conservado | Fecha de documento anterior a 2011 o posterior al respaldo (11/06/2022): probable error de tipeo o del reloj del equipo. |
| b.fecha_fuera_de_rango | presupuestos | 2 | conservado | Fecha de documento anterior a 2011 o posterior al respaldo (11/06/2022): probable error de tipeo o del reloj del equipo. |
| b.fecha_fuera_de_rango | ventas | 169 | conservado | Fecha de documento anterior a 2011 o posterior al respaldo (11/06/2022): probable error de tipeo o del reloj del equipo. |
| b.nulo_original | productos | 12 | conservado: este NULL ya era NULL en el origen | Registros que ya eran NULL en el origen, en una columna cuyos demás NULL provienen de un 0 («sin valor»): permite revertir la transformación. |
| b.nulo_original | venta_items | 407 | conservado: este NULL ya era NULL en el origen | Registros que ya eran NULL en el origen, en una columna cuyos demás NULL provienen de un 0 («sin valor»): permite revertir la transformación. |
| b.saldo_recibo_anulado | ventas | 1 | conservado (decisión D-08) | Venta pendiente con importes de recibos anulados: el sistema anterior los descontaba del saldo; el nuevo no. Decisión D-08. |
| b.stock_negativo | productos | 66 | conservado | Producto con stock negativo en el sistema anterior. |
| b.turno_abierto_heredado | turnos_caja | 3 | conservado | Turno de caja que quedó abierto en el sistema anterior: debe cerrarse en el corte. |
| b.usuario_inactivado | usuarios | 1 | marcado | Cuenta del proveedor del sistema anterior («Servicio Tecnico»): inactiva hasta que el negocio decida (D-01). |

## Anomalías y transformaciones agregadas

| Tipo | Entidad | Tratamiento | Detalle |
| --- | --- | --- | --- |
| b.cero_a_nulo | cobro_aplicaciones | corregido: 0 → NULL (reversible) | 7.145 filas con 0 («sin valor») pasaron a NULL (t_pagoclientefactura.idfacturaclientecuota → app.cobro_aplicaciones.cuota_id). El origen no tiene NULL en esa columna: valor original = COALESCE(destino, 0). |
| b.cero_a_nulo | productos | corregido: 0 → NULL (reversible) | 68 filas con 0 («sin valor») pasaron a NULL (m_producto.idmarca → app.productos.marca_id). El origen no tiene NULL en esa columna: valor original = COALESCE(destino, 0). |
| b.cero_a_nulo | productos | corregido: 0 → NULL (reversible) | 7 filas con 0 («sin valor») pasaron a NULL (m_producto.idtipoproducto → app.productos.rubro_id). El origen no tiene NULL en esa columna: valor original = COALESCE(destino, 0). |
| b.cero_a_nulo | ventas | corregido: 0 → NULL (reversible) | 54.673 filas con 0 («sin valor») pasaron a NULL (t_facturacliente.idrepartidor → app.ventas.repartidor_id). El origen no tiene NULL en esa columna: valor original = COALESCE(destino, 0). |
| b.documento_sin_lineas | compras | conservado | 116 compras sin líneas (V_FacturaProveedor no las muestra). Total = 0. |
| b.documento_sin_lineas | ventas | conservado | 13.046 ventas sin líneas (anulada: 21, cobrada: 12.615, pendiente: 410). Total = 0, igual que en el sistema anterior. |
| b.fk_no_valida | nota_credito_items | conservado: FK NOT VALID (igual controla todo dato nuevo) | nota_credito_items_impuesto_fk: 1 filas apuntan a 1 valores inexistentes de app.impuestos.id (columna impuesto_id) |
| b.fk_no_valida | nota_credito_items | conservado: FK NOT VALID (igual controla todo dato nuevo) | nota_credito_items_producto_fk: 1 filas apuntan a 1 valores inexistentes de app.productos.id (columna producto_id) |
| b.fk_no_valida | presupuestos | conservado: FK NOT VALID (igual controla todo dato nuevo) | presupuestos_cliente_fk: 1 filas apuntan a 1 valores inexistentes de app.clientes.id (columna cliente_id) |
| b.numeracion_historica | ventas | conservado | 33.329 ventas con número ≤ 0 (serie negativa, decreciente) y 16.750 con número ≥ 1.000.000 (serie 10.000.000+). El sistema anterior no documenta su significado. Se conservan sin cambios; app.v_ventas.serie_historica las distingue (decisión D-03). |

```sql
-- Detalle de un tipo de anomalía
SELECT entidad, registro_id, detalle, tratamiento FROM migracion.anomalias WHERE tipo = 'b.fecha_fuera_de_rango' ORDER BY entidad, registro_id::bigint;
```
