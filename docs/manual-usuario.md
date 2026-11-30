# Manual de usuario

Guía para el personal de Comercial Franco: caja, administración y dueño.

> Describe los pasos de la versión 1.0. Los nombres exactos de botones y menús pueden cambiar levemente en la pantalla final. PENDIENTE: completar con capturas y verificar contra la interfaz terminada.

**Quién puede hacer qué:**

- **Cajero:** vende, cobra, abre y cierra su caja, y carga clientes y presupuestos.
- **Administrador:** todo lo anterior, más anular, cambiar precios, compras, ajustes, informes y administración.
- **Consulta:** solo mira.

Si una opción no aparece en su menú, su usuario no tiene ese permiso.

## 1. Entrar al sistema

1. Abra el navegador y entre a la dirección que le indicó el encargado (por ejemplo `http://servidor:8080`).
2. Escriba su **usuario** y su **clave**, y presione **Ingresar**.
3. **La primera vez** (o después de que le restablezcan la clave), el sistema le pide una clave nueva:
   - tiene que tener **al menos 10 caracteres**;
   - no puede contener su nombre de usuario;
   - tiene que ser distinta de la anterior.

   Una frase corta y fácil de recordar sirve: por ejemplo, tres palabras con un número.
4. Si se equivoca **5 veces seguidas**, la cuenta se bloquea **15 minutos**. Si no recuerda su clave, pida al administrador que se la restablezca.
5. Al terminar, use **Salir**. Si no hay actividad durante 2 horas, la sesión se cierra sola.

**No comparta su clave.** Todo lo que se hace queda registrado con su usuario.

## 2. Abrir la caja (turno)

Sin turno abierto no se puede vender, cobrar ni registrar egresos.

1. Entre a **Caja**.
2. Presione **Abrir turno** y escriba el **monto de apertura**: el efectivo con que empieza.
3. Confirme. Cada usuario puede tener **un solo** turno abierto.

## 3. Vender al contado

1. Entre a **Ventas › Nueva venta**.
2. Elija el **cliente**. Para ventas sin datos, use el cliente genérico habitual.
3. Agregue productos:
   - **pase el lector de código de barras**: el producto se agrega solo; o
   - presione **F2**, escriba parte del nombre o del código, elija con las flechas y presione **Enter**.
4. Ajuste la **cantidad**: admite hasta 3 decimales, por ejemplo 1,250 kg. Si el precio queda **por debajo del mínimo**, el sistema avisa y la venta necesita un usuario autorizado.
5. Revise el total y el IVA, que se calculan solos. El precio ya incluye el IVA.
6. Elija la condición **Contado** y el **punto de expedición**.
7. Presione **F9** (o **Confirmar**). El sistema muestra el número de factura, por ejemplo `001-001-0000123`. Con **Esc** cancela la venta sin guardarla.

Si un producto queda con stock negativo, aparece un **aviso**. La venta se registra igual y conviene avisar al encargado.

## 4. Vender a crédito

1. Haga los pasos 1 a 5 de la venta al contado.
2. Elija una condición de **crédito**.
3. Indique la **cantidad de cuotas** y la fecha del **primer vencimiento**; la vista previa muestra las cuotas. Las cuotas son iguales y mensuales, y la diferencia por redondeo va en la última.
4. Confirme con **F9**.

A un cliente **suspendido** no se le puede vender a crédito.

## 5. Imprimir el comprobante

1. Al confirmar la venta, o desde **Ventas** › abrir la venta, presione **Imprimir**.
2. Elija la impresora en la ventana del navegador y confirme.

PENDIENTE: el formato está por aprobar con las impresoras del comercio.

## 6. Anular una venta (administrador)

1. Entre a **Ventas**, busque la venta y ábrala.
2. Presione **Anular** y escriba el **motivo**: es obligatorio.
3. Confirme. La venta queda **anulada** (no se borra) y el stock vuelve.

Una venta con cobros registrados no se puede anular: primero hay que anular los recibos.

> **Importante:** una venta o un recibo se puede anular **solo mientras su turno de caja siga abierto**. Si el turno ya se cerró, consulte al administrador: el reintegro se registra como egreso del turno actual.

## 7. Cobrar cuotas

1. Entre a **Cobranzas** y busque al cliente: la lista muestra a los deudores.
2. Se ven las ventas pendientes y las cuotas, con los **días de atraso** y los **intereses**:
   - moratorio: 3 % de la cuota si está vencida;
   - punitorio: 0,2 % de la cuota por cada día de atraso.

   Los intereses se sugieren y se pueden corregir.
3. Indique el **importe** que paga el cliente. Si no elige una cuota, el pago se aplica a la **más antigua** primero.
4. Confirme. Se genera el **recibo** con su número. Cuando la venta queda saldada, pasa a **cobrada**.

Para anular un recibo, un administrador lo busca en la lista de recibos y presiona **Anular** con un motivo. Las cuotas vuelven a quedar pendientes.

## 8. Registrar un egreso de caja

1. Entre a **Caja › Egresos › Nuevo**.
2. Elija el **beneficiario** y el **tipo de egreso**.
3. Escriba el importe en la casilla que corresponde: **exento**, **5 %** o **10 %**. Agregue el número de comprobante y una observación si corresponde.
4. Confirme. El egreso se descuenta del turno abierto.

## 9. Cerrar la caja

1. Entre a **Caja** y presione **Cerrar turno**.
2. Cuente el efectivo y escriba **cuántos billetes y monedas** hay de cada valor: 100.000 · 50.000 · 20.000 · 10.000 · 5.000 · 2.000 · 1.000 · 500 · 100 · 50.
3. El sistema muestra:
   - lo **esperado en caja**: apertura + ventas de contado + cobros − egresos − pagos a proveedores;
   - el cálculo del **sistema anterior**, como referencia;
   - la **diferencia**: positiva es sobrante, negativa es faltante.
4. Agregue una observación si hay diferencia y confirme. El turno queda **cerrado**.

### Cerrar el turno de otro cajero (supervisor)

Si un cajero se retiró sin cerrar su turno, o quedaron turnos abiertos del sistema anterior:

1. Entre a **Caja → Historial de turnos**. Arriba aparece **Turnos abiertos**, de todas las fechas.
2. Pulse **Cerrar** en el turno, escriba el motivo y confirme con **Cerrar turno**.
3. El turno se cierra sin conteo de efectivo y queda registrado en la auditoría con su usuario y el motivo.

## 10. Presupuestos

1. Entre a **Presupuestos › Nuevo**, elija el cliente y el vendedor, y agregue los productos como en una venta.
2. Guarde. El presupuesto tiene su propio número.
3. Para venderlo, abra el presupuesto y presione **Convertir en venta**. Elija la condición y el punto de expedición, y las cuotas si es a crédito. Necesita el turno abierto. Un presupuesto se convierte **una sola vez**.

## 11. Compras y pagos a proveedores (administrador)

**Registrar una compra:**

1. Entre a **Compras › Nueva**.
2. Elija el **proveedor** y escriba el **número de factura** y la **fecha**.
3. Elija **contado** o **crédito**.
4. Cargue las líneas: producto, cantidad y precio.
5. Deje marcada **Actualizar precio de compra** si quiere que el costo del producto pase a ser el de esta compra.
6. Confirme. El stock aumenta.

**Pagar una compra a crédito:**

1. Entre a **Compras › Pagos a proveedores › Nuevo**.
2. Elija el proveedor y las compras que paga, con el importe de cada una.
3. Confirme. El pago sale de la caja de su turno. Cuando una compra queda saldada, pasa a **pagada**.

Los **proveedores** se cargan y editan en **Compras › Proveedores**.

### Anular una compra cargada por error (supervisor)

1. Abra la compra desde **Compras**.
2. Pulse **Anular**, escriba el motivo y confirme con **Anular compra**.
3. El stock de sus productos se descuenta. Si algún producto queda con stock negativo, el sistema avisa.
4. Una compra con pagos aplicados no se puede anular.

## 12. Ajustes de stock (administrador)

1. Entre a **Productos › Ajustes › Nuevo**.
2. Elija **positivo** (entra mercadería) o **negativo** (sale: rotura, vencimiento, consumo). El motivo tiene que coincidir con ese tipo.
3. Escriba la **descripción** (es obligatoria), cargue los productos y las cantidades, y confirme.

## 13. Clientes y productos

- **Clientes:** en **Clientes** puede:
  - buscar por nombre, RUC o número;
  - crear un cliente o editarlo;
  - ver su **cuenta**: deuda, cuotas e intereses.

  Si el RUC tiene un dígito verificador incorrecto, el sistema **avisa**, pero deja guardar.
- **Productos:** en **Productos** puede:
  - buscar por descripción o código;
  - crear un producto o editarlo;
  - ver sus **movimientos de stock**.

  Los productos bajo el mínimo y los de stock negativo se resaltan.
- **Cambio de precios en lote (administrador):** en **Productos › Cambio de precios**:
  1. Elija un rubro, una marca o una lista de productos.
  2. Indique el **porcentaje** (negativo para bajar), el redondeo y si se aplica al precio de venta, al mínimo o a ambos.
  3. Revise la vista previa y confirme. El cambio queda registrado.

> La **suspensión** de un cliente y su **límite de crédito** los cambia solo un usuario con el permiso de crédito (administrador). Una venta a crédito que supere el límite se rechaza.

## 14. Informes

1. Entre a **Informes** y elija uno:
   - ventas por día, mes, producto, rubro, vendedor o cliente;
   - libro IVA ventas;
   - cuentas por cobrar con antigüedad;
   - stock valorizado;
   - caja.
2. Indique el rango de fechas y presione **Ver**.
3. Para llevarlo a una planilla, presione **Exportar CSV**: es un archivo que abre Excel. También puede **Imprimir**.

Las ventas **anuladas** no suman en los informes. Los datos anteriores al cambio de sistema están incluidos y conservan sus números originales; hay números negativos o de más de un millón, que eran series del sistema anterior.

## 15. Administración (administrador)

- **Usuarios:**
  - crear un usuario con una **clave temporal**: la persona la cambia al entrar;
  - asignar roles;
  - desactivar a quien ya no trabaja;
  - **restablecer clave** si alguien la olvidó.

  Nadie puede quitarse a sí mismo el rol de administrador.
- **Timbrados:** cargar cada timbrado nuevo con sus **8 dígitos**, la vigencia y el rango de números.
- **Puntos de expedición:** asignar el timbrado vigente, fijar el **próximo número** y activar. Sin timbrado vigente no se puede facturar.
- **Empresa:** datos del comercio y cantidad máxima de líneas por factura (20 por defecto).
- **Auditoría:** quién hizo qué y cuándo. No se puede modificar ni borrar.

### Catálogos

En **Administración → Catálogos** se agregan y corrigen marcas, rubros, ciudades, tipos de cliente, vendedores, bancos, grupos y tipos de egreso, beneficiarios de egresos y motivos de ajuste.

1. Elija el catálogo en la lista.
2. Pulse **Agregar**, o **Editar** en una fila.
3. Complete los datos y pulse **Guardar**.

Los registros no se borran: un vendedor que ya no trabaja se marca como inactivo.

## 16. Mensajes frecuentes

| Mensaje | Qué hacer |
|---|---|
| «Usuario o clave incorrectos, o cuenta bloqueada temporalmente» | Revise mayúsculas y minúsculas. Tras 5 intentos, espere 15 minutos o pida que le restablezcan la clave |
| «Debe cambiar su clave antes de continuar» | Cambie la clave temporal (sección 1) |
| «Abra un turno de caja antes de operar» | Caja › Abrir turno |
| «Precio por debajo del mínimo: requiere autorización» | Use el precio de lista o pida a un administrador |
| «El cliente está suspendido para ventas a crédito» | Venda al contado o consulte con administración |
| «El punto de expedición no existe o está inactivo» o un mensaje sobre el timbrado | Avise al administrador: falta cargar o renovar el timbrado |
| «La venta tiene cobros aplicados: anule primero los recibos» | Un administrador anula los recibos y después la venta |
| «No tiene permiso para esta operación» | Su usuario no tiene ese permiso. Consulte al administrador |
