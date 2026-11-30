# Registro de decisiones pendientes del negocio

Estas decisiones **no las toma el equipo técnico**. El sistema quedó preparado para cualquiera de las opciones, y mientras tanto aplica la que se marca como **vigente**. La matriz de equivalencia ([equivalencia-funcional.md](equivalencia-funcional.md)) y el registro de anomalías citan estos códigos.

Quién decide:

- **Dueño:** el dueño del comercio.
- **Contador:** el asesor contable o fiscal.
- **Técnico:** el responsable técnico de Franco Gestión.

| Código | Tema | Vigente hoy | Decide | Prioridad para el corte |
|---|---|---|---|---|
| D-01 | Cuenta del proveedor anterior | Inactiva | Dueño | Alta |
| D-02 | Timbrado y número inicial del punto 001-001 | Punto **inactivo** | Dueño + Contador | **Bloqueante** |
| D-03 | Series de numeración histórica y «nota interna» | Se conservan sin interpretar | Dueño + Contador | Media |
| D-04 | Estado de los vendedores | Todos activos | Dueño | Baja |
| D-05 | Líneas con cantidades atípicas | Se conservan | Dueño + Contador | Media |
| D-06 | Cálculo del arqueo | Se muestran los dos | Dueño | Alta |
| D-07 | Notas de crédito y devoluciones | Migradas, sin emisión | Dueño + Contador | Media |
| D-08 | Regla de saldos | Un recibo anulado no descuenta | Dueño + Contador | Alta |
| D-09 | Intereses por atraso | 3 % + 0,2 % diario | Dueño | Media |
| D-10 | Plan de cuotas y precio con interés | Cuotas iguales mensuales, sin recargo | Dueño | Alta |
| D-11 | Stock negativo | Se permite con aviso | Dueño | Baja |
| D-12 | Funciones destructivas del sistema anterior | Retiradas | Dueño | Alta |
| D-13 | Multimoneda | No implementada | Dueño | Baja |
| D-14 | Costo al comprar | Último costo | Dueño + Contador | Media |
| D-15 | HTTPS en la LAN | HTTP | Técnico + Dueño | Alta |
| D-16 | Cuotas heredadas de ventas ya cobradas o anuladas | Ocultas | Dueño | Baja |
| D-17 | Factura electrónica (SIFEN) y RG 90 | Fuera de esta versión | Dueño + Contador | Alta (según la obligación fiscal vigente) |
| D-18 | Respaldo actual para el corte | Datos hasta jun/2022 | Dueño + Técnico | **Bloqueante** |
| D-19 | Autorización de precio bajo el mínimo | Por permiso del usuario | Dueño | Media |
| D-20 | Envío de presupuestos por correo o WhatsApp | No implementado | Dueño | Baja |
| D-21 | Corrección de datos heredados con errores | Nada se corrige | Dueño + Contador | Media |

---

## D-01 · Cuenta del proveedor anterior (IdUsuario 0, «Servicio Tecnico»)

- **Contexto:** es la cuenta de soporte del proveedor de PuntoV, creada el 10/02/2009 (bóveda: `01_contexto/actores-y-roles.md`). Hizo algunos arqueos. Con el sistema nuevo, ese proveedor no da soporte.
- **Vigente:** migrada **inactiva** (anomalía `b.usuario_inactivado`). Sus registros históricos se conservan.
- **Opciones:**
  - (a) dejarla inactiva;
  - (b) activarla con clave nueva para el técnico actual;
  - (c) renombrarla.
- **Recomendación:** (a). El técnico usa su propia cuenta con rol administrador.

## D-02 · Timbrado y próximo número del punto de expedición 001-001 (bloqueante)

- **Contexto:**
  - `M_Timbrado` está vacía en el respaldo.
  - Los números históricos forman tres series sin explicación (D-03).
  - Emitir una factura con un número o un timbrado equivocado es un problema fiscal.
- **Vigente:** el punto 001-001 nace **inactivo** (`db/sql/0004_app_integridad.sql`). La API no factura sin un timbrado vigente y un número dentro del rango.
- **Acción:** cargar en Administración › Timbrados el timbrado vigente (8 dígitos, vigencia desde/hasta, rango de números). Luego asignarlo al punto, fijar el próximo número y activarlo.
- **Decide:** el dueño con el contador, mirando los talonarios o la constancia de timbrado.

## D-03 · Series de numeración histórica y comprobante interno

- **Contexto:**
  - 33.329 ventas tienen número ≤ 0: una serie negativa que decrece, de −6.086 en 2011 a −33.526 en 2022.
  - 16.750 tienen número ≥ 1.000.000: una serie que crece de 10.001.751 a 10.018.504; además hay 3 con prefijo 1.
  - El resto (1 a 334.862) es la serie normal.
  - No hay repetidos dentro de la caja 001.
  - El sistema anterior tenía «F9 = Imprimir Nota Interna» (U-008).
- **Vigente:** los números se conservan sin cambios. `app.v_ventas.serie_historica` los clasifica y la interfaz los muestra con su serie.
- **Preguntas al dueño:**
  - ¿la serie negativa son ventas sin comprobante fiscal?
  - ¿la serie 10.000.000+ es otro talonario o formato?
  - ¿se necesita un comprobante interno no fiscal en el sistema nuevo?
- **Recomendación:** si existe la necesidad, crear un tipo de documento «nota interna» con numeración propia separada de la fiscal. No reutilizar números negativos.

## D-04 · Estado de los vendedores (`M_Vendedor.TipoEstado`)

- **Contexto:** `S_Diccionario` describe el código como «S/Cancelado, N/No Cancelado», lo que no tiene sentido para un vendedor. En los datos hay 1 «N» y 3 nulos.
- **Vigente:** todos activos; el código queda en `vendedores.estado_legado`.
- **Opciones:**
  - (a) dejar todos activos;
  - (b) desactivar al vendedor con «N».
- **Recomendación:** que el dueño indique qué vendedores siguen trabajando.

## D-05 · Líneas con cantidades atípicas (posibles errores de carga)

- **Contexto:** hay 30 líneas con 10.000 unidades o más: 27 de ajustes, 2 de compras y 1 de venta. Una compra de 2017 tiene una cantidad de 806.127 a 809.216 Gs y suma **652.330 millones de Gs**; otra repite el precio como cantidad (bóveda: `03_funcional/compras-y-proveedores.md`). Esto distorsiona los totales de compras y los informes.
- **Vigente:** se conservan (anomalía `b.cantidad_atipica`).
- **Opciones:**
  - (a) dejarlas y excluirlas de los informes con un filtro;
  - (b) corregir cada caso con documentos nuevos y auditados (nota de crédito o ajuste);
  - (c) corregir el dato en la base: **no recomendado**, porque rompe la trazabilidad con el original.
- **Recomendación:** (b), revisando caso por caso con el contador.

## D-06 · Cálculo del arqueo de caja

- **Contexto:** el arqueo del sistema anterior (`V_ArqueoIE`) suma las facturas de contado y resta los egresos. Los cobros de recibos no entran, y no se sabe cómo se rendían (U-016).
- **Vigente:** el cierre muestra los dos cálculos:
  - `esperadoSistemaAnterior` = contado − egresos;
  - `esperadoEnCaja` = apertura + contado + cobros en efectivo − egresos − pagos a proveedores. La diferencia de cierre se calcula contra este valor.
- **Recomendación:** adoptar `esperadoEnCaja`, que refleja el efectivo físico, y explicarlo a las cajeras antes del corte.

## D-07 · Notas de crédito y devoluciones

> **Actualización (2026-11-30, revisión independiente):** las ventas y los recibos se anulan **solo mientras su turno de caja siga abierto**. Después, la única forma de revertir una venta es esta nota de crédito, o un reintegro registrado como egreso del turno actual. Eso sube la prioridad de esta decisión.

- **Contexto:** en 11 años hubo 3 notas de crédito a clientes, 2 de proveedores y 0 devoluciones. Las correcciones se hacían anulando o **borrando** facturas (R-008, U-009). Como el sistema nuevo no borra ([ADR-011](adr/ADR-011-anulacion-auditoria.md)), puede hacer falta otro mecanismo de corrección parcial.
- **Vigente:** los datos están migrados (`app.notas_credito`, `app.notas_credito_proveedor`, `app.devoluciones`). Esta versión no tiene pantalla de consulta ni de emisión.
- **Opciones:**
  - (a) implementar la emisión de notas de crédito: devuelve stock y reduce el saldo;
  - (b) corregir solo por anulación total y nueva factura.
- **Recomendación:** (a), con consulta de las notas históricas incluida.

## D-08 · Regla de saldos por cobrar

- **Contexto:** en el sistema anterior, `V_FacturaClienteSaldo`:
  - descuenta también los importes de recibos **anulados**;
  - da saldo nulo, que no suma, a las ventas sin líneas que tienen cobros.

  En el respaldo hay 1 venta del primer caso (400.000 Gs de diferencia) y 5 del segundo, que suman 910.000 Gs en cobros.
- **Vigente en el sistema nuevo** (`app.v_saldos_venta`):
  - un recibo anulado **no** descuenta;
  - las ventas sin líneas con cobros muestran saldo negativo, es decir a favor del cliente.

  El informe de cuentas por cobrar suma solo los saldos positivos e informa aparte los saldos a favor.
- **Recomendación:** confirmar la regla nueva y revisar los 6 casos con el dueño. Anomalías: `b.saldo_recibo_anulado` y `b.cobro_sin_lineas`.

## D-09 · Intereses por atraso

- **Contexto:** el sistema anterior calcula, sobre el **monto** de la cuota (verificado en `V_FacturaClienteCuotaIntereses`):
  - moratorio de 3 % fijo si la cuota está vencida;
  - punitorio de 0,2 % por día de atraso.
- **Vigente:** se mantiene igual (`packages/dominio/src/cuotas.ts`). En el cobro, los intereses se sugieren y se pueden editar.
- **Decisión:** confirmar que se mantiene la regla, o fijar otra que cumpla la normativa vigente sobre intereses.

## D-10 · Plan de cuotas y precio con interés

- **Contexto:** el sistema anterior tenía `PrecioUnitarioInteres` y un plan de cuotas calculado en código nativo, que es desconocido (U-011).
- **Vigente:** cuotas iguales mensuales; el redondeo va a la última cuota. Sin recargo automático. Si no se indica el plan, se genera una cuota a los días de la condición de venta (30).
- **Opciones:**
  - (a) mantenerlo;
  - (b) agregar un recargo porcentual por cantidad de cuotas;
  - (c) definir una tabla de financiación.
- **Recomendación:** que el dueño indique cómo calcula hoy el precio en cuotas, con un ejemplo real, para replicarlo exacto.

## D-11 · Stock negativo

- **Contexto:** el sistema anterior lo permitía (66 productos negativos) y tenía «Bloquear o Desbloquear Stock».
- **Vigente:** se permite y se avisa al vender.
- **Opciones:**
  - (a) mantener el aviso;
  - (b) bloquear la venta sin stock, con autorización para casos especiales.

## D-12 · Funciones destructivas del sistema anterior

- **Contexto:** desde el menú de PuntoV se podía:
  - borrar facturas;
  - vaciar tablas maestras y de transacción;
  - eliminar facturas hasta una fecha;
  - modificar el IVA de las vistas;
  - restaurar, crear o borrar la base;
  - ejecutar SQL arbitrario (R-007, R-008).
- **Vigente:** **retiradas**. No existen en el sistema nuevo.
- **Decisión:** el dueño debe confirmar por escrito el retiro. Volver a incorporar cualquiera de ellas exige una **autorización expresa** y un diseño con anulación, respaldo previo y auditoría.

## D-13 · Multimoneda y cotizaciones

- **Contexto:** el sistema anterior tenía la utilidad «Establecer Cotizaciones del Día» y una lista de precios multimoneda, pero la tabla `T_Cotizacion` no está en la base y el parámetro está sin definir.
- **Vigente:** solo guaraníes.
- **Decisión:** ¿se vende en otra moneda? Si no, se cierra.

## D-14 · Costo al comprar

- **Contexto:** no se sabe si el sistema anterior usaba el último costo o el promedio (U-017).
- **Vigente:** al registrar una compra se actualiza `precio_compra` con el precio de la compra (**último costo**). La opción se puede desactivar por compra.
- **Decide:** dueño y contador. El costo promedio ponderado cambia la valuación del stock y los márgenes.

## D-15 · HTTPS en la red local

- **Contexto:** sin certificado, la cookie de sesión y los datos viajan sin cifrar dentro de la LAN.
- **Vigente:** HTTP. El servidor admite HTTPS con `TLS_CERT` y `TLS_KEY`; en ese caso la cookie es `Secure` y se activa HSTS.
- **Recomendación:** emitir un certificado con una CA interna, instalar la CA en las PC del comercio y activar HTTPS antes del corte.

## D-16 · Cuotas heredadas de ventas ya cobradas o anuladas

- **Contexto:** 273 cuotas siguen «pendientes» aunque su factura figura cobrada (247) o anulada (26). El sistema anterior no actualizaba las cuotas (U-014).
- **Vigente:** se conservan; la interfaz muestra solo las cuotas de ventas pendientes, así que no generan deuda ni intereses.
- **Opción:** marcarlas como pagadas o anuladas con un documento de regularización auditado.

## D-17 · Factura electrónica (SIFEN) y RG 90

- **Contexto:** el ejecutable de 2026 tiene funciones de SIFEN y RG 90 que no existen en la base de 2022. No se sabe si el comercio ya factura electrónicamente (U-001).
- **Vigente:** fuera del alcance de esta versión. El libro IVA ventas es la base para la RG 90.
- **Decisión:** según la obligación vigente del contribuyente. Si aplica, es un proyecto propio: certificado, firma y envío a SIFEN, con eventos de inutilización.

## D-18 · Respaldo actual para el corte (bloqueante)

- **Contexto:** toda la migración se probó con el respaldo del 11/06/2022. Para el corte hacen falta los datos de hoy, y la base actual puede tener columnas o tablas nuevas.
- **Acción:** obtener un respaldo `.bak` actual (`Ctrl+F1` en PuntoV, o por SQL Server), restaurarlo en un SQL Server de prueba y volver a ejecutar la migración ([transicion.md](transicion.md)).

## D-19 · Autorización de precio bajo el mínimo

- **Contexto:** en el sistema anterior un administrador autorizaba con su clave en la caja (`ClSeAdmi`).
- **Vigente:** solo puede vender bajo el mínimo un usuario con el permiso `productos.precios`, y queda registrado en `autorizado_por`. Un cajero no puede.
- **Opción:** autorización en el momento por un segundo usuario, ingresando su usuario y clave en la venta.

## D-20 · Envío de presupuestos por correo o WhatsApp

- **Contexto:** el sistema anterior enviaba presupuestos por correo (SMTP) o generaba un enlace de WhatsApp.
- **Vigente:** no implementado.
- **Opción:** generar un PDF imprimible y un enlace `wa.me` sin credenciales. El correo requiere configurar una cuenta SMTP.

## D-21 · Corrección de datos heredados con errores

- **Contexto:** hay 225 documentos con fechas fuera del período del respaldo (incluido el año 8400), 13.046 ventas sin líneas y 3 claves foráneas huérfanas (ver [migracion.md](migracion.md)).
- **Vigente:** nada se corrige; todo queda registrado.
- **Recomendación:** no tocar los datos históricos. Si algún informe fiscal los necesita corregidos, hacerlo con documentos de regularización auditados.
