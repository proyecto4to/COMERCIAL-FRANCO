# Matriz de equivalencia funcional (AS-IS → TO-BE)

Regla del proyecto: **ninguna función del sistema anterior puede desaparecer sin una decisión autorizada.** Esta matriz lista todas las funciones inventariadas en el PROJECT_VAULT y dice qué pasa con cada una.

**Fuentes AS-IS:**

- módulos de la bóveda: `03_funcional/*.md`;
- menú del ejecutable: `05_ejecutable/menu-principal.md`;
- funciones del ejecutable de 2026 sin tablas en la base de 2022: `05_ejecutable/brecha-exe-vs-base.md`.

**Fuentes TO-BE:** código de `apps/api`, `packages/*` y `db/sql`; pruebas de `apps/api/test/api.test.ts`.

> La columna «Dónde» indica el endpoint de la API (verificado con pruebas de integración) y la pantalla de `apps/web`. Las pantallas están terminadas; el flujo principal y la accesibilidad se verificaron con pruebas E2E ([pruebas.md](pruebas.md)).

**Estados:**

| Estado | Significado |
|---|---|
| ✅ **Equivalente** | Misma función y misma regla |
| ⬆️ **Mejorada** | Misma función, más control o seguridad |
| ◐ **Parcial** | Existe, pero falta una parte (se indica cuál) |
| ⏳ **Pendiente de implementación** | Se conserva, pero todavía no está construida |
| ❓ **Pendiente de decisión** | El negocio debe decidir (D-xx en [decisiones-pendientes.md](decisiones-pendientes.md)) |
| ⛔ **Retirada — requiere autorización expresa** | No se replica por seguridad o integridad. Volver a incorporarla exige una autorización escrita del dueño |
| ➖ **No aplica** | Rubro de otros clientes, o función sin tablas ni datos en la base de 2022. Los datos que hubiera se conservan |

## 1. Ventas y facturación

| Función AS-IS | Estado | Dónde (TO-BE) | Evidencia y observaciones |
|---|---|---|---|
| Factura de venta contado (`C`) y crédito (`R`) | ✅ | `POST /api/ventas` · Ventas › Nueva venta | Pruebas «factura de contado…» y «venta a crédito con plan de cuotas…» |
| Total = Σ cantidad × precio; una anulada vale 0 | ✅ | `app.v_ventas.total_vigente` | Control de negocio: 54.673 ventas, 0 diferencias |
| Estados cobrada / pendiente / anulada | ✅ | `ventas.estado` | `S_Diccionario`: S/Cancelado, N/No cancelado, A/Anulado |
| Congelar el costo (`PrecioCompra`) en cada línea | ✅ | `venta_items.costo_unitario` | `crearVenta` en `apps/api/src/rutas/ventas.ts` |
| Precios con IVA incluido (10 %, 5 %, exentas) | ✅ | `packages/dominio/src/iva.ts` · detalle e impresión | Regla de `V_FacturaClienteIVA105`; prueba de liquidación |
| Hasta 20 ítems por factura (`CantidadItemFact`) | ✅ | `empresa.items_por_factura` · `validarVenta` | Configurable en Administración › Empresa |
| Numeración sin repetidos | ⬆️ | `puntos_expedicion.proximo_numero` con bloqueo de fila | Prueba «numera sin repetir con ventas simultáneas» |
| Numeración histórica (series negativa, 10.000.000+ y normal) | ✅ conservada | `app.v_ventas.serie_historica` | D-03 sobre su significado |
| Registro del arqueo y la caja en cada factura | ⬆️ | Turno abierto obligatorio para vender | Prueba «no permite vender sin turno abierto» |
| Precio de venta mínimo y autorización (clave de administrador `ClSeAdmi`) | ◐ | `validarVenta` + permiso `productos.precios`; queda `autorizado_por` | Diferencia: autoriza el usuario que factura si tiene el permiso, no un segundo usuario con su clave (D-19) |
| Anular factura (`Ctrl+A`) | ⬆️ | `POST /api/ventas/:id/anular` · Detalle de venta | Motivo obligatorio; **solo mientras su turno de caja siga abierto**; no se anula con cobros vigentes; devuelve el stock. Pruebas de anulación |
| **Borrar facturas** y «Borrar x Periodo» | ⛔ | — | Se anula en lugar de borrar ([ADR-011](adr/ADR-011-anulacion-auditoria.md); R-008). D-12 |
| Imprimir y cerrar la venta (`F8`) | ◐ | Impresión desde el navegador (`@media print`, formato 001-001-0000123 con timbrado) | PENDIENTE: probar con las impresoras del comercio |
| Nota interna no fiscal (`F9`) | ❓ | — | Relación con `TipoImpresion='N'` y las series históricas (U-008). D-03 |
| Atajos `F5`, `F3`, `Ctrl+M`, `F11`, `F12`, `F7`, `Ctrl+V` | ◐ | Atajos nuevos previstos: F2 buscar producto, F9 confirmar, Esc cancelar; lector de barras + Enter | PENDIENTE: verificar en la interfaz final, y si existe el cálculo del vuelto (`Ctrl+V`) |
| Buscar o agregar cliente desde la venta (`F3`, `Ctrl+M`) | ◐ | Buscador de clientes · `POST/PUT /api/clientes` | PENDIENTE: verificar el alta rápida desde la pantalla de venta |
| Info. Stock, Info. Ventas, Info. Cuotas en la venta | ◐ | Stock en el buscador de productos; cuenta del cliente (`GET /api/clientes/:id/cuenta`) | — |
| Precio con interés en ventas a crédito (`PrecioUnitarioInteres`) | ❓ | Plan de cuotas sin recargo (`generarPlan`) | El algoritmo anterior es desconocido (U-011). D-10 |
| Vendedor en la factura y comisiones | ◐ | `ventas.vendedor_id`; informe de ventas por vendedor | El cálculo de comisiones no está implementado (⏳). Vendedor 0 = «sin vendedor», igual que antes |
| Repartidor en la factura | ➖ | Columna conservada (`ventas.repartidor_id`, todo NULL) | 0 repartidores en 11 años |
| Préstamos | ➖ | — | Tablas ausentes en la base de 2022 |
| Factura electrónica SIFEN (ECDC, `FE_CDC`, tipos de pago, QR, inutilización) | ❓ | — | Solo existe en el ejecutable de 2026, sin datos en 2022 (U-001). D-17 |
| Producto compuesto, combo, comandas, mascota, consulta, avisos | ➖ | — | Rubros de otros clientes o sin tablas (`03_funcional/rubros-no-usados.md`) |

## 2. Créditos, cuotas y cobranzas

| Función AS-IS | Estado | Dónde (TO-BE) | Evidencia y observaciones |
|---|---|---|---|
| Plan de cuotas de la venta a crédito | ◐ | `generarPlan` (mensual, el resto va a la última) | Regla nueva y explícita, porque la anterior es desconocida (U-011). D-10 |
| Días de atraso | ✅ | `interesesCuota` · `GET /api/clientes/:id/cuenta` | Regla de `V_FacturaClienteCuotaDiasAtraso` |
| Interés moratorio 3 % fijo y punitorio 0,2 % diario sobre el monto de la cuota | ✅ | `packages/dominio/src/cuotas.ts` | Regla de `V_FacturaClienteCuotaIntereses`; prueba unitaria. D-09 confirma mantenerla |
| Recibo de cobro imputado a facturas y cuotas | ⬆️ | `POST /api/cobros` · Cobranzas | Imputación automática a la cuota más antigua y actualización de cuotas y estado. Prueba «cobra en parte, cobra el resto…» |
| Anular recibo | ⬆️ | `POST /api/cobros/:id/anular` | Restituye cuotas y estado de la venta; **solo mientras su turno siga abierto** |
| Saldos por cobrar (`V_FacturaClienteSaldo`) | ✅ con diferencia documentada | `app.v_saldos_venta` | Un recibo anulado no descuenta. Las ventas sin líneas con cobros muestran saldo a favor. D-08 |
| Estado de cuenta del cliente (pendientes, canceladas, con o sin utilidad) | ◐ | Cuenta del cliente · informe de cuentas por cobrar con antigüedad | Las variantes «con utilidad» y «canceladas» no tienen un informe dedicado (⏳) |
| Créditos no cancelados por fecha de vencimiento (2 informes) | ◐ | Deudores (`GET /api/cobranzas/deudores`) y cuotas vencidas | PENDIENTE: un listado dedicado por vencimiento |
| Cheques recibidos (`T_PagoClienteCheque`, 0 filas) | ⏳ | Datos migrados (`app.cobro_cheques`) | Registrar cheques en el cobro no está implementado |
| Notas de crédito aplicadas a cobros (0 filas) | ❓ | Datos migrados (`app.cobro_notas_credito`) | D-07 |
| Cuotas pendientes de facturas ya cobradas o anuladas (273 heredadas) | ✅ conservadas | Se muestran solo las cuotas de ventas pendientes | U-014 resuelta en la bóveda. D-16 |

## 3. Compras, proveedores y pagos

| Función AS-IS | Estado | Dónde (TO-BE) | Evidencia y observaciones |
|---|---|---|---|
| Factura de compra contado o crédito | ✅ | `POST /api/compras` · Compras | Suma stock. Prueba «registra una compra…» |
| La compra actualiza el costo del producto | ✅ (último costo) | `actualizarPrecioCompra` (activado por defecto) | El algoritmo anterior (¿último o promedio?) es desconocido (U-017). D-14 |
| Anular compra (`F4`) | ✅ | `POST /api/compras/:id/anular` · Detalle de compra | Motivo obligatorio; devuelve el stock; no se anula con pagos aplicados; auditada |
| Proveedores: alta, edición, búsqueda | ✅ | `/api/proveedores` | — |
| Pagos a proveedores en efectivo | ✅ | `POST /api/pagos-proveedor` (desde la caja del turno) | Prueba «paga la compra a crédito desde la caja» |
| Cheques emitidos (`T_PagoProveedorCheque`, 32) | ◐ | Datos migrados (`app.pago_proveedor_cheques`) | Registrar cheques nuevos no está implementado (⏳) |
| Notas de crédito de proveedor (2) | ❓ | Datos migrados (`app.notas_credito_proveedor`) | D-07 |
| Modificar el costo por número de factura y fechas | ⏳ | — | — |
| Órdenes de compra y de pago, importación | ➖ | — | Tablas ausentes en la base de 2022 |

## 4. Productos, precios y stock

| Función AS-IS | Estado | Dónde (TO-BE) | Evidencia y observaciones |
|---|---|---|---|
| Maestro de productos (código de barras, precios, mínimo, IVA, marca, rubro, estado) | ✅ | `/api/productos` · Productos | Cambiar precios exige el permiso `productos.precios` |
| Productos activos e inactivos (`TipoEstado` A/I) | ✅ | `productos.activo` | Un producto inactivo no se vende (prueba) |
| Stock en `M_Producto.CantidadActual` | ⬆️ | Libro `app.movimientos_stock` + `stock_actual` | [ADR-009](adr/ADR-009-libro-de-stock.md); controles de stock sin diferencias |
| Ajustes positivos y negativos con motivo | ✅ | `POST /api/ajustes` | El motivo debe coincidir con el signo (prueba) |
| Aumentar y disminuir precios (incluida la fórmula del precio mínimo) | ⬆️ | `POST /api/productos/precios` | Por rubro, marca o lista; con redondeo; queda auditado |
| Movimiento de stock por producto | ◐ | `GET /api/productos/:id/movimientos` | Desde el corte. Antes del corte, solo el saldo inicial |
| Stock histórico, movimiento completo 2011–2022 | ➖ | — | No se puede reconstruir: solo 1.417 de 4.010 productos cierran (VQ-03) |
| Stock negativo (permitido) | ✅ | Aviso al vender | D-11 si se quiere bloquear |
| Bloquear o desbloquear stock | ❓ | — | D-11 |
| Excel de balanza → productos | ⏳ | — | — |
| Generar código de barras | ⏳ | — | — |
| Listas de precios, stock valorizado, códigos de barra (informes `Inf_S`) | ◐ | `GET /api/informes/stock` (valorizado, bajo mínimo, por rubro) con CSV | La lista de precios por marca y tipo no tiene formato dedicado (⏳) |
| Lista de precios multimoneda | ❓ | — | D-13 |
| Inventario, transferencias, producción, depósitos, lotes | ➖ | — | Tablas ausentes en la base de 2022 |

## 5. Caja

| Función AS-IS | Estado | Dónde (TO-BE) | Evidencia y observaciones |
|---|---|---|---|
| Arqueo: apertura y cierre del turno, un turno activo por usuario | ⬆️ | `/api/caja/turno/abrir`, `/cerrar` · Caja | Conteo por denominaciones y diferencia; índice único de turno abierto. Pruebas de turno y cierre |
| Cálculo del arqueo (contado − egresos, `V_ArqueoIE`) | ⬆️ | `resumirTurno`: muestra `esperadoSistemaAnterior` y `esperadoEnCaja` (más apertura y cobros, menos pagos) | D-06 sobre qué cálculo manda (U-016) |
| Otros egresos con IVA (exento, 5 %, 10 %), tipo y beneficiario | ✅ | `POST /api/caja/egresos` | Prueba «registra un egreso…» |
| Ingresos y egresos varios (`T_EgresoIngreso`, 0 filas) | ➖ | Datos conservados (`app.movimientos_caja`) | Sin uso en 11 años |
| Informes de ingresos y egresos (`V_Ingreso*`, `V_Egreso*`) | ⬆️ | `GET /api/informes/caja` | 4 de esas vistas están rotas en el origen y fallan en el sistema anterior |
| Turnos abiertos heredados (3) | ✅ conservados | Se cierran en el corte | [transicion.md](transicion.md) |

## 6. Presupuestos, remisiones, notas de crédito y devoluciones

| Función AS-IS | Estado | Dónde (TO-BE) | Evidencia y observaciones |
|---|---|---|---|
| Presupuesto (alta, detalle, listado) | ✅ | `/api/presupuestos` | — |
| Convertir el presupuesto en factura | ✅ | `POST /api/presupuestos/:id/convertir` | Una sola vez (prueba) |
| Cuotas en el presupuesto (`TotalCuoteo`) | ◐ | Datos migrados (`presupuesto_items.cantidad_cuotas` y `monto_cuota`) | El alta nueva no incluye cuotas (⏳) |
| Fotos del presupuesto | ⏳ | — | — |
| Enviar el presupuesto por correo (SMTP) o WhatsApp | ❓ | — | Requiere Internet y credenciales de correo. D-20 |
| Notas de crédito a clientes (3 en 11 años) | ❓ | Datos migrados (`app.notas_credito`, `nota_credito_items`) | Sin pantalla de consulta ni emisión en esta versión. D-07 |
| Devoluciones de clientes (0) | ❓ | Datos migrados (vacías) | D-07 |
| Notas de remisión | ➖ | — | Sin tablas en la base de 2022 |
| Comandas y pedidos | ➖ | — | Sin tablas |

## 7. Fiscal Paraguay

| Función AS-IS | Estado | Dónde (TO-BE) | Evidencia y observaciones |
|---|---|---|---|
| Liquidación del IVA | ✅ | `liquidarIva` · libro IVA ventas (`GET /api/informes/iva`) | La prueba de informes verifica que el libro IVA y el informe de ventas den el mismo total |
| Timbrado (`M_Timbrado`, vacío en 2022) | ⬆️ | Administración › Timbrados; la vigencia y el rango se validan al facturar | Prueba «rechaza facturar con timbrado vencido». D-02 |
| Modificar el número de facturas 001-005 (punto de expedición) | ⬆️ | Administración › Puntos de expedición (`PUT /api/admin/puntos-expedicion/:id`) | Queda auditado; activar exige un timbrado vigente |
| RG 90/2021 | ❓ | — | El libro IVA es la base. D-17 |
| Factura electrónica SIFEN | ❓ | — | D-17 |
| Actualizar o importar el RUC de la DNIT | ⏳ | El dígito verificador del RUC se valida (aviso) | Importar el padrón requiere el archivo público de la DNIT |

## 8. Usuarios, permisos y auditoría

| Función AS-IS | Estado | Dónde (TO-BE) | Evidencia y observaciones |
|---|---|---|---|
| Ingreso con número de usuario y clave en texto plano | ⬆️ | Usuario + clave con scrypt, bloqueo, límite de frecuencia y cambio obligatorio | [ADR-008](adr/ADR-008-sesiones-scrypt-csrf.md); pruebas de autenticación |
| Cambio de clave | ✅ | `POST /api/auth/cambiar-clave` | Mínimo 10 caracteres, sin contener el usuario |
| Cambiar de usuario sin cerrar el programa | ✅ | Salir e ingresar | — |
| Usuarios del sistema | ⬆️ | Administración › Usuarios (`/api/admin/usuarios`) | Alta con clave temporal, restablecimiento y protección contra autobloqueo (prueba) |
| Permisos por formulario (`S_Permiso`, 2 permisos) | ⬆️ | Roles y permisos (3 roles, 20 permisos) | Los permisos viejos se conservan en `app.legado_permisos` |
| Registros borrados (`S_RegistroBorrado`) | ⬆️ | Auditoría de solo inserción (`/api/admin/auditoria`) | 15.746 registros migrados (`borrado_legado`) |
| Bloquear y desbloquear informes | ✅ | Permiso `informes.ver` | — |
| Cuenta de soporte del proveedor anterior (IdUsuario 0) | ❓ | Migrada **inactiva** | D-01 |

## 9. Administración, utilidades y soporte técnico

| Función AS-IS | Estado | Dónde (TO-BE) | Evidencia y observaciones |
|---|---|---|---|
| Copia de seguridad de la base (`Ctrl+F1`) | ⬆️ | `ops/respaldo.ps1 respaldar` (con huella SHA-256 y retención de 30), `verificar` (prueba de recuperación) y `restaurar -Confirmar` · [manual-tecnico.md](manual-tecnico.md#7-respaldo-y-restauración) | Prueba de recuperación real superada: 133 tablas y 635.117 filas idénticas tras restaurar. Se ejecuta en el servidor, no desde la interfaz |
| Restaurar, crear o borrar la base desde el menú | ⛔ | — | Operación de servidor, no de la aplicación (R-007). La restauración se documenta para el técnico |
| Parámetros (`S_Parametro`) | ◐ | Administración › Empresa | Razón social, RUC, teléfono, dirección, ítems y copias. El resto queda en `parametros_legado` |
| Diccionario, formularios y reportes del sistema | ➖ | Conservados en `app.legado_*` | Eran metadatos de la interfaz anterior |
| Establecer cotizaciones del día (multimoneda) | ❓ | — | Tabla `T_Cotizacion` ausente; parámetro sin definir. D-13 |
| Configurar impresora | ➖ | Configuración del navegador o del sistema operativo | — |
| Calculadora, ventanas y fondo | ➖ | — | Herramientas del sistema operativo o de la interfaz MDI |
| Activación y licencia por equipo | ➖ | — | Era la licencia del proveedor anterior (R-017) |
| **Vaciar tablas maestras** | ⛔ | — | Borrado masivo (R-007). D-12 |
| **Vaciar tablas de transacción** | ⛔ | — | Borrado masivo (R-007). D-12 |
| **Eliminar facturas de venta hasta la fecha** | ⛔ | — | Borrado masivo de documentos fiscales (R-007, R-008). D-12 |
| **Activar sistema** | ⛔ | — | Mecanismo de licencia del proveedor (U-005) |
| **Modificar IVA de vista** | ⛔ | — | Las tasas viven en `app.impuestos` y la regla, en código probado; cambiarlas en caliente rompe la trazabilidad fiscal. D-12 |
| **Consola SQL** (`AccesoLoginEJECTUASQL`) | ⛔ | — | SQL arbitrario contra la base de producción (R-006, R-007) |
| Módulo auxiliar 1 | ⛔ | — | Función desconocida dentro del submenú de soporte (U-005) |
| Pasar SentSQL a minúsculas | ➖ | — | Mantenimiento de metadatos del sistema anterior |
| Insertar TotalGral en la cabecera de la factura | ✅ automática | `ventas.total` se calcula siempre | — |
| Crear y eliminar `V_ProductoPrVentPrComp` | ➖ | — | Mantenimiento de vistas del sistema anterior |
| Bloquear o desbloquear stock | ❓ | — | D-11 |

## 10. Informes y gráficos (187 `.rpt` ausentes)

| Grupo AS-IS (menú «Informes») | Estado | Dónde (TO-BE) | Observaciones |
|---|---|---|---|
| 1–2. Compras por proveedor, fechas y producto; estadísticas | ◐ | `GET /api/compras` con filtros | PENDIENTE: informe agregado de compras (⏳) |
| 3. Ventas: 26 variantes estadísticas | ◐ | `GET /api/informes/ventas` agrupado por día, mes, producto, rubro, vendedor o cliente | Las variantes por marca, tipo de cliente, repartidor, ciudad y la unión con notas de crédito no tienen formato dedicado (⏳). Las de raza y propietario: ➖ |
| 4. Ventas detalladas; notas de crédito pendientes y canceladas | ◐ | `GET /api/ventas` + detalle | Notas de crédito: D-07 |
| 5. Estado de cuenta de clientes | ◐ | Cuenta del cliente · cuentas por cobrar | Ver sección 2 |
| 6. Gráficos de ventas | ✅ | Tablero: ventas de los últimos 30 días | — |
| 7. Cheques de clientes y bancos | ⏳ | — | Sin registro nuevo de cheques |
| 8. Listas de precios, stock valorizado, códigos, multimoneda, movimiento e histórico | ◐ | `GET /api/informes/stock` | Ver sección 4 |
| 9. Ajustes negativos y positivos | ✅ | `GET /api/ajustes` | — |
| 10–11. Ingresos y egresos | ⬆️ | `GET /api/informes/caja` | — |
| 12. Vendedores, clientes y comisiones | ◐ | Ventas por vendedor o cliente | Comisiones: ⏳ |
| 13. Central de I.A. (inseminación) | ➖ | — | Rubro ajeno |
| Libro IVA ventas | ⬆️ nuevo | `GET /api/informes/iva` | Base para la RG 90 (D-17) |

Los cálculos de los `.rpt` no pueden verificarse sin los archivos (U-004). Los informes nuevos se apoyan en las reglas verificadas de las vistas. La exportación CSV y la impresión las ofrece la interfaz (PENDIENTE: verificar).

## 11. Catálogos

| Catálogo | Estado | Observaciones |
|---|---|---|
| Marcas, rubros, ciudades, bancos, vendedores, tipos de cliente, grupos y tipos de egreso, beneficiarios, motivos de ajuste | ✅ | Administración → Catálogos (`/admin/catalogos`) · `GET/POST/PUT /api/catalogos/:tipo`, con permiso por catálogo y auditoría. No se borran registros: un vendedor que ya no trabaja se marca inactivo |
| Cadenas, zonas de venta, repartidores, tipos de envase (todos vacíos) | ➖ | Datos conservados |
| Agenda (`M_Agenda`, 0) | ➖ | `app.legado_agenda` |
| Rubros de otros clientes (`M_Raza` 13, `M_Propietario` 0) | ➖ | `app.legado_razas`, `app.legado_propietarios` |

## Resumen

**Equivalentes o mejoradas** (con prueba automática o control de migración): facturación contado y crédito, anulación, IVA, cuotas e intereses, cobros, caja con egresos, compras, pagos a proveedores, ajustes, presupuestos, usuarios y auditoría, catálogos, anulación de compras (devuelve el stock) y cierre administrativo de turnos de otros usuarios.

**Pendientes de implementación:**

- cheques nuevos (recibidos y emitidos);
- comisiones;
- informes dedicados (compras agregadas, estado de cuenta con utilidad, listas de precios);
- fotos de presupuestos;
- Excel de balanza y códigos de barras;
- importación del RUC;
- costo por factura.

**Pendientes de decisión:** D-01 a D-20.

**Retiradas por seguridad, que solo vuelven con autorización expresa:**

- borrado de facturas;
- vaciado de tablas;
- eliminación masiva de facturas;
- activación;
- modificación del IVA de vista;
- consola SQL;
- módulo auxiliar;
- crear, restaurar o borrar la base desde el menú.
