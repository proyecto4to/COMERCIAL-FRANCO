# ADR-009 · Stock como libro de movimientos

- **Estado:** Aceptada (29/11/2026)

## Contexto

En el sistema anterior el stock vive en `M_Producto.CantidadActual` y lo modifica el ejecutable. Con las tablas disponibles **no se puede reconstruir**: solo 1.417 de 4.010 productos coinciden con compras − ventas + ajustes (bóveda: `03_funcional/productos-y-stock.md`, VQ-03). Además, hay 66 productos con stock negativo.

## Decisión

- Tabla `app.movimientos_stock`, de **solo inserción para la aplicación** (sin `UPDATE`), con estos tipos:
  - `saldo_inicial_migracion`;
  - `venta` y `anulacion_venta`;
  - `compra` y `anulacion_compra`;
  - `ajuste_positivo` y `ajuste_negativo`;
  - `nota_credito` y `devolucion`.
- Un trigger (`app.aplicar_movimiento_stock`) suma cada movimiento a `app.productos.stock_actual`.
- Cada movimiento guarda `documento_tipo`, `documento_id` y el usuario.
- En la migración, **cada producto con stock distinto de cero recibe un movimiento `saldo_inicial_migracion` igual a `CantidadActual`** (2.787 productos). El historial anterior no se reinventa.
- El stock negativo se permite **con aviso**, como en el sistema anterior. Si se bloquea, es una decisión del negocio: D-11 en [decisiones-pendientes.md](../decisiones-pendientes.md).

## Alternativas consideradas

| Alternativa | Motivo para descartarla |
|---|---|
| Seguir con un contador en el producto | Repite el problema: un número que nadie puede explicar. |
| Reconstruir el historial desde los documentos viejos | Imposible de verificar: no cierra en 2.593 productos. |
| Calcular el stock siempre como suma, sin columna | Lecturas más caras en el buscador del punto de venta. El trigger mantiene la columna coherente con el libro. |

## Consecuencias

- **Positivas:** a partir del corte, cada unidad tiene explicación. Dos controles de negocio lo verifican, ambos con 4.010 productos y 0 diferencias:
  - «Stock de cada producto = `M_Producto.CantidadActual`»;
  - «Libro de stock: saldo = suma de sus movimientos».
- **Negativas:** el historial anterior al corte queda resumido en un solo movimiento por producto. Los informes de «stock histórico» del sistema viejo no tienen equivalente exacto para 2011–2022 (ver [equivalencia-funcional.md](../equivalencia-funcional.md)).

## Evidencia

`db/sql/0002_app_modelo.sql`, `packages/dominio/src/stock.ts`, `apps/api/src/rutas/ventas.ts` (`registrarMovimientos`) y `migracion/informes/MATRIZ_RECONCILIACION.md` (controles de negocio).
