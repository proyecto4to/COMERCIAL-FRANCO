---
id: "PV-GRAFO-DATOS"
titulo: "Grafo de conocimiento: datos"
tipo: "datos"
nivel: 4
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "587 nodos y 2619 aristas con tipo, estado y evidencia. Representación programática de [[GRAFO]]."
generado_por: "herramientas/construir_grafo.md"
actualizado: "2026-11-29"
tags: ["puntov/datos-maquina"]
---

# Grafo de conocimiento: datos

Evidencia o datos de máquina generados automáticamente. **No editar a mano**: se regeneran con la herramienta indicada en `generado_por`. Los datos están en el bloque de código de abajo.

```json
{
 "generado": "2026-11-29T16:22:02",
 "descripcion": "Grafo de conocimiento de PuntoV/Comercial Franco. Aristas con estado y evidencia. Ver 08_grafo/GRAFO.md.",
 "estadisticas": {
  "nodos": 587,
  "aristas": 2619,
  "nodos_por_tipo": {
   "artefacto": 7,
   "base_de_datos": 1,
   "servidor_externo": 1,
   "servicio_externo": 1,
   "modulo": 11,
   "tabla": 60,
   "vista": 61,
   "formulario": 98,
   "modulo_codigo": 7,
   "control_usuario": 1,
   "clase": 3,
   "componente": 9,
   "libreria_api": 12,
   "riesgo": 17,
   "nota": 298
  },
  "aristas_por_tipo": {
   "contiene": 231,
   "configura_conexion": 3,
   "lee_configuracion": 1,
   "se_conecta": 1,
   "versiona": 3,
   "credencial_embebida": 1,
   "usa_http": 1,
   "referencia_implicita": 123,
   "referencia_fk": 15,
   "lee": 168,
   "incluye": 238,
   "opera_sobre": 13,
   "requiere": 15,
   "llama_api": 12,
   "referencia_sql": 90,
   "afecta": 31,
   "enlaza": 1426,
   "documenta": 247
  },
  "top_dependidos": [
   {
    "id": "tab:S_Usuario",
    "grado_entrada": 67
   },
   {
    "id": "tab:M_Cliente",
    "grado_entrada": 23
   },
   {
    "id": "tab:T_FacturaCliente",
    "grado_entrada": 19
   },
   {
    "id": "tab:M_Producto",
    "grado_entrada": 17
   },
   {
    "id": "tab:T_PagoCliente",
    "grado_entrada": 16
   },
   {
    "id": "tab:M_Impuesto",
    "grado_entrada": 13
   },
   {
    "id": "tab:M_Proveedor",
    "grado_entrada": 13
   },
   {
    "id": "vis:V_FacturaCliente",
    "grado_entrada": 13
   },
   {
    "id": "tab:T_FacturaClienteDetalle",
    "grado_entrada": 12
   },
   {
    "id": "tab:T_PagoProveedor",
    "grado_entrada": 12
   },
   {
    "id": "tab:T_FacturaClienteCuota",
    "grado_entrada": 11
   },
   {
    "id": "tab:T_FacturaProveedor",
    "grado_entrada": 11
   },
   {
    "id": "tab:T_NotaCreditoCliente",
    "grado_entrada": 10
   },
   {
    "id": "vis:V_FacturaProveedor",
    "grado_entrada": 10
   },
   {
    "id": "tab:M_Ciudad",
    "grado_entrada": 9
   }
  ]
 },
 "nodos": [
  {
   "id": "art:exe",
   "tipo": "artefacto",
   "nombre": "PuntoV.exe",
   "grado_entrada": 8,
   "grado_salida": 230
  },
  {
   "id": "art:rar",
   "tipo": "artefacto",
   "nombre": "BaseDeDatos.rar",
   "grado_entrada": 2,
   "grado_salida": 1
  },
  {
   "id": "art:ini",
   "tipo": "artefacto",
   "nombre": "aBase.ini",
   "grado_entrada": 2,
   "grado_salida": 1
  },
  {
   "id": "art:ini-local",
   "tipo": "artefacto",
   "nombre": "Sin confirmar 484255.crdownload",
   "grado_entrada": 0,
   "grado_salida": 1
  },
  {
   "id": "art:ini-remoto",
   "tipo": "artefacto",
   "nombre": "Sin confirmar 513077.crdownload",
   "grado_entrada": 3,
   "grado_salida": 1
  },
  {
   "id": "art:repo",
   "tipo": "artefacto",
   "nombre": "COMERCIAL-FRANCO/ (git)",
   "grado_entrada": 3,
   "grado_salida": 3
  },
  {
   "id": "art:prototipo",
   "tipo": "artefacto",
   "nombre": "HTML_FRANCO/Caja Comercial Franco.html",
   "grado_entrada": 0,
   "grado_salida": 0
  },
  {
   "id": "bd:PUNTOV",
   "tipo": "base_de_datos",
   "nombre": "PUNTOV (SQL Server, respaldo 2022-06-11)",
   "grado_entrada": 7,
   "grado_salida": 121
  },
  {
   "id": "ext:DAVORIO",
   "tipo": "servidor_externo",
   "nombre": "SQL Server remoto ajeno (base DAVORIO, IP redactada)",
   "grado_entrada": 2,
   "grado_salida": 0
  },
  {
   "id": "ext:servicios-web",
   "tipo": "servicio_externo",
   "nombre": "api.qrserver.com · zxing.org · wa.me",
   "grado_entrada": 1,
   "grado_salida": 0
  },
  {
   "id": "mod:ventas",
   "tipo": "modulo",
   "nombre": "Ventas y facturación",
   "nota": "03_funcional/ventas-y-facturacion",
   "grado_entrada": 0,
   "grado_salida": 33
  },
  {
   "id": "mod:cobranzas",
   "tipo": "modulo",
   "nombre": "Créditos, cuotas y cobranzas",
   "nota": "03_funcional/creditos-y-cobranzas",
   "grado_entrada": 0,
   "grado_salida": 25
  },
  {
   "id": "mod:compras",
   "tipo": "modulo",
   "nombre": "Compras, proveedores y pagos",
   "nota": "03_funcional/compras-y-proveedores",
   "grado_entrada": 0,
   "grado_salida": 26
  },
  {
   "id": "mod:stock",
   "tipo": "modulo",
   "nombre": "Productos, precios y stock",
   "nota": "03_funcional/productos-y-stock",
   "grado_entrada": 0,
   "grado_salida": 23
  },
  {
   "id": "mod:caja",
   "tipo": "modulo",
   "nombre": "Caja: arqueo, ingresos y egresos",
   "nota": "03_funcional/caja-y-arqueo",
   "grado_entrada": 0,
   "grado_salida": 33
  },
  {
   "id": "mod:documentos",
   "tipo": "modulo",
   "nombre": "Presupuestos, remisiones y notas de crédito",
   "nota": "03_funcional/presupuestos-remisiones-notas-credito",
   "grado_entrada": 0,
   "grado_salida": 15
  },
  {
   "id": "mod:fiscal",
   "tipo": "modulo",
   "nombre": "Fiscal Paraguay: IVA, timbrado, RG 90 y factura electrónica",
   "nota": "03_funcional/fiscal-paraguay",
   "grado_entrada": 0,
   "grado_salida": 7
  },
  {
   "id": "mod:seguridad",
   "tipo": "modulo",
   "nombre": "Usuarios, permisos y auditoría",
   "nota": "03_funcional/usuarios-permisos-auditoria",
   "grado_entrada": 0,
   "grado_salida": 9
  },
  {
   "id": "mod:administracion",
   "tipo": "modulo",
   "nombre": "Administración, utilidades y soporte técnico",
   "nota": "03_funcional/administracion-y-utilidades",
   "grado_entrada": 0,
   "grado_salida": 49
  },
  {
   "id": "mod:informes",
   "tipo": "modulo",
   "nombre": "Informes y gráficos",
   "nota": "03_funcional/informes",
   "grado_entrada": 0,
   "grado_salida": 11
  },
  {
   "id": "mod:rubros",
   "tipo": "modulo",
   "nombre": "Rubros de otros clientes del producto (no usados por Franco)",
   "nota": "03_funcional/rubros-no-usados",
   "grado_entrada": 0,
   "grado_salida": 7
  },
  {
   "id": "tab:M_Agenda",
   "tipo": "tabla",
   "nombre": "M_Agenda",
   "filas": 0,
   "nota": "04_datos/tablas/PV-TAB-M_Agenda.md",
   "grado_entrada": 3,
   "grado_salida": 1
  },
  {
   "id": "tab:M_Banco",
   "tipo": "tabla",
   "nombre": "M_Banco",
   "filas": 23,
   "nota": "04_datos/tablas/PV-TAB-M_Banco.md",
   "grado_entrada": 8,
   "grado_salida": 1
  },
  {
   "id": "tab:M_Cadena",
   "tipo": "tabla",
   "nombre": "M_Cadena",
   "filas": 0,
   "nota": "04_datos/tablas/PV-TAB-M_Cadena.md",
   "grado_entrada": 5,
   "grado_salida": 1
  },
  {
   "id": "tab:M_Ciudad",
   "tipo": "tabla",
   "nombre": "M_Ciudad",
   "filas": 293,
   "nota": "04_datos/tablas/PV-TAB-M_Ciudad.md",
   "grado_entrada": 9,
   "grado_salida": 1
  },
  {
   "id": "tab:M_Cliente",
   "tipo": "tabla",
   "nombre": "M_Cliente",
   "filas": 1081,
   "nota": "04_datos/tablas/PV-TAB-M_Cliente.md",
   "grado_entrada": 23,
   "grado_salida": 7
  },
  {
   "id": "tab:M_CondicionVenta",
   "tipo": "tabla",
   "nombre": "M_CondicionVenta",
   "filas": 2,
   "nota": "04_datos/tablas/PV-TAB-M_CondicionVenta.md",
   "grado_entrada": 8,
   "grado_salida": 1
  },
  {
   "id": "tab:M_Impuesto",
   "tipo": "tabla",
   "nombre": "M_Impuesto",
   "filas": 3,
   "nota": "04_datos/tablas/PV-TAB-M_Impuesto.md",
   "grado_entrada": 13,
   "grado_salida": 1
  },
  {
   "id": "tab:M_Marca",
   "tipo": "tabla",
   "nombre": "M_Marca",
   "filas": 130,
   "nota": "04_datos/tablas/PV-TAB-M_Marca.md",
   "grado_entrada": 7,
   "grado_salida": 1
  },
  {
   "id": "tab:M_Producto",
   "tipo": "tabla",
   "nombre": "M_Producto",
   "filas": 4010,
   "nota": "04_datos/tablas/PV-TAB-M_Producto.md",
   "grado_entrada": 17,
   "grado_salida": 5
  },
  {
   "id": "tab:M_Propietario",
   "tipo": "tabla",
   "nombre": "M_Propietario",
   "filas": 0,
   "nota": "04_datos/tablas/PV-TAB-M_Propietario.md",
   "grado_entrada": 4,
   "grado_salida": 1
  },
  {
   "id": "tab:M_Proveedor",
   "tipo": "tabla",
   "nombre": "M_Proveedor",
   "filas": 70,
   "nota": "04_datos/tablas/PV-TAB-M_Proveedor.md",
   "grado_entrada": 13,
   "grado_salida": 2
  },
  {
   "id": "tab:M_ProveedorEgreso",
   "tipo": "tabla",
   "nombre": "M_ProveedorEgreso",
   "filas": 27,
   "nota": "04_datos/tablas/PV-TAB-M_ProveedorEgreso.md",
   "grado_entrada": 6,
   "grado_salida": 2
  },
  {
   "id": "tab:M_Raza",
   "tipo": "tabla",
   "nombre": "M_Raza",
   "filas": 13,
   "nota": "04_datos/tablas/PV-TAB-M_Raza.md",
   "grado_entrada": 4,
   "grado_salida": 1
  },
  {
   "id": "tab:M_Repartidor",
   "tipo": "tabla",
   "nombre": "M_Repartidor",
   "filas": 0,
   "nota": "04_datos/tablas/PV-TAB-M_Repartidor.md",
   "grado_entrada": 6,
   "grado_salida": 2
  },
  {
   "id": "tab:M_Timbrado",
   "tipo": "tabla",
   "nombre": "M_Timbrado",
   "filas": 0,
   "nota": "04_datos/tablas/PV-TAB-M_Timbrado.md",
   "grado_entrada": 5,
   "grado_salida": 1
  },
  {
   "id": "tab:M_TipoAjusteNegativo",
   "tipo": "tabla",
   "nombre": "M_TipoAjusteNegativo",
   "filas": 4,
   "nota": "04_datos/tablas/PV-TAB-M_TipoAjusteNegativo.md",
   "grado_entrada": 5,
   "grado_salida": 1
  },
  {
   "id": "tab:M_TipoAjustePositivo",
   "tipo": "tabla",
   "nombre": "M_TipoAjustePositivo",
   "filas": 3,
   "nota": "04_datos/tablas/PV-TAB-M_TipoAjustePositivo.md",
   "grado_entrada": 6,
   "grado_salida": 1
  },
  {
   "id": "tab:M_TipoCliente",
   "tipo": "tabla",
   "nombre": "M_TipoCliente",
   "filas": 2,
   "nota": "04_datos/tablas/PV-TAB-M_TipoCliente.md",
   "grado_entrada": 5,
   "grado_salida": 1
  },
  {
   "id": "tab:M_TipoEgreso",
   "tipo": "tabla",
   "nombre": "M_TipoEgreso",
   "filas": 30,
   "nota": "04_datos/tablas/PV-TAB-M_TipoEgreso.md",
   "grado_entrada": 7,
   "grado_salida": 2
  },
  {
   "id": "tab:M_TipoEgresoIngreso",
   "tipo": "tabla",
   "nombre": "M_TipoEgresoIngreso",
   "filas": 0,
   "nota": "04_datos/tablas/PV-TAB-M_TipoEgresoIngreso.md",
   "grado_entrada": 5,
   "grado_salida": 1
  },
  {
   "id": "tab:M_TipoEnvase",
   "tipo": "tabla",
   "nombre": "M_TipoEnvase",
   "filas": 0,
   "nota": "04_datos/tablas/PV-TAB-M_TipoEnvase.md",
   "grado_entrada": 4,
   "grado_salida": 1
  },
  {
   "id": "tab:M_TipoGrupoEgreso",
   "tipo": "tabla",
   "nombre": "M_TipoGrupoEgreso",
   "filas": 4,
   "nota": "04_datos/tablas/PV-TAB-M_TipoGrupoEgreso.md",
   "grado_entrada": 7,
   "grado_salida": 1
  },
  {
   "id": "tab:M_TipoProducto",
   "tipo": "tabla",
   "nombre": "M_TipoProducto",
   "filas": 18,
   "nota": "04_datos/tablas/PV-TAB-M_TipoProducto.md",
   "grado_entrada": 7,
   "grado_salida": 1
  },
  {
   "id": "tab:M_Vendedor",
   "tipo": "tabla",
   "nombre": "M_Vendedor",
   "filas": 4,
   "nota": "04_datos/tablas/PV-TAB-M_Vendedor.md",
   "grado_entrada": 9,
   "grado_salida": 2
  },
  {
   "id": "tab:M_ZonaVenta",
   "tipo": "tabla",
   "nombre": "M_ZonaVenta",
   "filas": 0,
   "nota": "04_datos/tablas/PV-TAB-M_ZonaVenta.md",
   "grado_entrada": 5,
   "grado_salida": 1
  },
  {
   "id": "tab:S_Diccionario",
   "tipo": "tabla",
   "nombre": "S_Diccionario",
   "filas": 640,
   "nota": "04_datos/tablas/PV-TAB-S_Diccionario.md",
   "grado_entrada": 4,
   "grado_salida": 1
  },
  {
   "id": "tab:S_Formulario",
   "tipo": "tabla",
   "nombre": "S_Formulario",
   "filas": 20,
   "nota": "04_datos/tablas/PV-TAB-S_Formulario.md",
   "grado_entrada": 5,
   "grado_salida": 1
  },
  {
   "id": "tab:S_Parametro",
   "tipo": "tabla",
   "nombre": "S_Parametro",
   "filas": 1,
   "nota": "04_datos/tablas/PV-TAB-S_Parametro.md",
   "grado_entrada": 4,
   "grado_salida": 2
  },
  {
   "id": "tab:S_Permiso",
   "tipo": "tabla",
   "nombre": "S_Permiso",
   "filas": 2,
   "nota": "04_datos/tablas/PV-TAB-S_Permiso.md",
   "grado_entrada": 4,
   "grado_salida": 2
  },
  {
   "id": "tab:S_RegistroBorrado",
   "tipo": "tabla",
   "nombre": "S_RegistroBorrado",
   "filas": 15746,
   "nota": "04_datos/tablas/PV-TAB-S_RegistroBorrado.md",
   "grado_entrada": 5,
   "grado_salida": 1
  },
  {
   "id": "tab:S_Reporte",
   "tipo": "tabla",
   "nombre": "S_Reporte",
   "filas": 0,
   "nota": "04_datos/tablas/PV-TAB-S_Reporte.md",
   "grado_entrada": 4,
   "grado_salida": 1
  },
  {
   "id": "tab:S_Usuario",
   "tipo": "tabla",
   "nombre": "S_Usuario",
   "filas": 5,
   "nota": "04_datos/tablas/PV-TAB-S_Usuario.md",
   "grado_entrada": 67,
   "grado_salida": 0
  },
  {
   "id": "tab:T_AjusteNegativo",
   "tipo": "tabla",
   "nombre": "T_AjusteNegativo",
   "filas": 5193,
   "nota": "04_datos/tablas/PV-TAB-T_AjusteNegativo.md",
   "grado_entrada": 6,
   "grado_salida": 2
  },
  {
   "id": "tab:T_AjusteNegativoDetalle",
   "tipo": "tabla",
   "nombre": "T_AjusteNegativoDetalle",
   "filas": 8097,
   "nota": "04_datos/tablas/PV-TAB-T_AjusteNegativoDetalle.md",
   "grado_entrada": 4,
   "grado_salida": 4
  },
  {
   "id": "tab:T_AjustePositivo",
   "tipo": "tabla",
   "nombre": "T_AjustePositivo",
   "filas": 1986,
   "nota": "04_datos/tablas/PV-TAB-T_AjustePositivo.md",
   "grado_entrada": 7,
   "grado_salida": 2
  },
  {
   "id": "tab:T_AjustePositivoDetalle",
   "tipo": "tabla",
   "nombre": "T_AjustePositivoDetalle",
   "filas": 2814,
   "nota": "04_datos/tablas/PV-TAB-T_AjustePositivoDetalle.md",
   "grado_entrada": 5,
   "grado_salida": 4
  },
  {
   "id": "tab:T_Arqueo",
   "tipo": "tabla",
   "nombre": "T_Arqueo",
   "filas": 1635,
   "nota": "04_datos/tablas/PV-TAB-T_Arqueo.md",
   "grado_entrada": 9,
   "grado_salida": 1
  },
  {
   "id": "tab:T_DevolucionCliente",
   "tipo": "tabla",
   "nombre": "T_DevolucionCliente",
   "filas": 0,
   "nota": "04_datos/tablas/PV-TAB-T_DevolucionCliente.md",
   "grado_entrada": 7,
   "grado_salida": 3
  },
  {
   "id": "tab:T_DevolucionClienteDetalle",
   "tipo": "tabla",
   "nombre": "T_DevolucionClienteDetalle",
   "filas": 0,
   "nota": "04_datos/tablas/PV-TAB-T_DevolucionClienteDetalle.md",
   "grado_entrada": 5,
   "grado_salida": 3
  },
  {
   "id": "tab:T_EgresoIngreso",
   "tipo": "tabla",
   "nombre": "T_EgresoIngreso",
   "filas": 0,
   "nota": "04_datos/tablas/PV-TAB-T_EgresoIngreso.md",
   "grado_entrada": 3,
   "grado_salida": 2
  },
  {
   "id": "tab:T_FacturaCliente",
   "tipo": "tabla",
   "nombre": "T_FacturaCliente",
   "filas": 54673,
   "nota": "04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "grado_entrada": 19,
   "grado_salida": 7
  },
  {
   "id": "tab:T_FacturaClienteCuota",
   "tipo": "tabla",
   "nombre": "T_FacturaClienteCuota",
   "filas": 2012,
   "nota": "04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "grado_entrada": 11,
   "grado_salida": 2
  },
  {
   "id": "tab:T_FacturaClienteDetalle",
   "tipo": "tabla",
   "nombre": "T_FacturaClienteDetalle",
   "filas": 164869,
   "nota": "04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "grado_entrada": 12,
   "grado_salida": 4
  },
  {
   "id": "tab:T_FacturaProveedor",
   "tipo": "tabla",
   "nombre": "T_FacturaProveedor",
   "filas": 3564,
   "nota": "04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "grado_entrada": 11,
   "grado_salida": 3
  },
  {
   "id": "tab:T_FacturaProveedorDetalle",
   "tipo": "tabla",
   "nombre": "T_FacturaProveedorDetalle",
   "filas": 26523,
   "nota": "04_datos/tablas/PV-TAB-T_FacturaProveedorDetalle.md",
   "grado_entrada": 8,
   "grado_salida": 4
  },
  {
   "id": "tab:T_NotaCreditoCliente",
   "tipo": "tabla",
   "nombre": "T_NotaCreditoCliente",
   "filas": 3,
   "nota": "04_datos/tablas/PV-TAB-T_NotaCreditoCliente.md",
   "grado_entrada": 10,
   "grado_salida": 3
  },
  {
   "id": "tab:T_NotaCreditoClienteDetalle",
   "tipo": "tabla",
   "nombre": "T_NotaCreditoClienteDetalle",
   "filas": 3,
   "nota": "04_datos/tablas/PV-TAB-T_NotaCreditoClienteDetalle.md",
   "grado_entrada": 7,
   "grado_salida": 4
  },
  {
   "id": "tab:T_NotaCreditoProveedor",
   "tipo": "tabla",
   "nombre": "T_NotaCreditoProveedor",
   "filas": 2,
   "nota": "04_datos/tablas/PV-TAB-T_NotaCreditoProveedor.md",
   "grado_entrada": 8,
   "grado_salida": 3
  },
  {
   "id": "tab:T_NotaCreditoProveedorDetalle",
   "tipo": "tabla",
   "nombre": "T_NotaCreditoProveedorDetalle",
   "filas": 0,
   "nota": "04_datos/tablas/PV-TAB-T_NotaCreditoProveedorDetalle.md",
   "grado_entrada": 5,
   "grado_salida": 4
  },
  {
   "id": "tab:T_OtroEgreso",
   "tipo": "tabla",
   "nombre": "T_OtroEgreso",
   "filas": 858,
   "nota": "04_datos/tablas/PV-TAB-T_OtroEgreso.md",
   "grado_entrada": 7,
   "grado_salida": 4
  },
  {
   "id": "tab:T_PagoCliente",
   "tipo": "tabla",
   "nombre": "T_PagoCliente",
   "filas": 8347,
   "nota": "04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "grado_entrada": 16,
   "grado_salida": 2
  },
  {
   "id": "tab:T_PagoClienteCheque",
   "tipo": "tabla",
   "nombre": "T_PagoClienteCheque",
   "filas": 0,
   "nota": "04_datos/tablas/PV-TAB-T_PagoClienteCheque.md",
   "grado_entrada": 7,
   "grado_salida": 3
  },
  {
   "id": "tab:T_PagoClienteFactura",
   "tipo": "tabla",
   "nombre": "T_PagoClienteFactura",
   "filas": 8740,
   "nota": "04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "grado_entrada": 9,
   "grado_salida": 4
  },
  {
   "id": "tab:T_PagoClienteNotaCredito",
   "tipo": "tabla",
   "nombre": "T_PagoClienteNotaCredito",
   "filas": 0,
   "nota": "04_datos/tablas/PV-TAB-T_PagoClienteNotaCredito.md",
   "grado_entrada": 7,
   "grado_salida": 3
  },
  {
   "id": "tab:T_PagoProveedor",
   "tipo": "tabla",
   "nombre": "T_PagoProveedor",
   "filas": 36,
   "nota": "04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "grado_entrada": 12,
   "grado_salida": 3
  },
  {
   "id": "tab:T_PagoProveedorCheque",
   "tipo": "tabla",
   "nombre": "T_PagoProveedorCheque",
   "filas": 32,
   "nota": "04_datos/tablas/PV-TAB-T_PagoProveedorCheque.md",
   "grado_entrada": 5,
   "grado_salida": 3
  },
  {
   "id": "tab:T_PagoProveedorFactura",
   "tipo": "tabla",
   "nombre": "T_PagoProveedorFactura",
   "filas": 66,
   "nota": "04_datos/tablas/PV-TAB-T_PagoProveedorFactura.md",
   "grado_entrada": 8,
   "grado_salida": 3
  },
  {
   "id": "tab:T_PagoProveedorNotaCredito",
   "tipo": "tabla",
   "nombre": "T_PagoProveedorNotaCredito",
   "filas": 0,
   "nota": "04_datos/tablas/PV-TAB-T_PagoProveedorNotaCredito.md",
   "grado_entrada": 6,
   "grado_salida": 3
  },
  {
   "id": "tab:T_Presupuesto",
   "tipo": "tabla",
   "nombre": "T_Presupuesto",
   "filas": 982,
   "nota": "04_datos/tablas/PV-TAB-T_Presupuesto.md",
   "grado_entrada": 6,
   "grado_salida": 3
  },
  {
   "id": "tab:T_PresupuestoDetalle",
   "tipo": "tabla",
   "nombre": "T_PresupuestoDetalle",
   "filas": 2679,
   "nota": "04_datos/tablas/PV-TAB-T_PresupuestoDetalle.md",
   "grado_entrada": 4,
   "grado_salida": 4
  },
  {
   "id": "vis:V_Arqueo",
   "tipo": "vista",
   "nombre": "V_Arqueo",
   "nota": "04_datos/vistas/PV-VIS-V_Arqueo.md",
   "grado_entrada": 4,
   "grado_salida": 2
  },
  {
   "id": "vis:V_ArqueoIE",
   "tipo": "vista",
   "nombre": "V_ArqueoIE",
   "nota": "04_datos/vistas/PV-VIS-V_ArqueoIE.md",
   "grado_entrada": 4,
   "grado_salida": 2
  },
  {
   "id": "vis:V_Cuota",
   "tipo": "vista",
   "nombre": "V_Cuota",
   "nota": "04_datos/vistas/PV-VIS-V_Cuota.md",
   "grado_entrada": 4,
   "grado_salida": 2
  },
  {
   "id": "vis:V_DevolucionClienteDetalle",
   "tipo": "vista",
   "nombre": "V_DevolucionClienteDetalle",
   "nota": "04_datos/vistas/PV-VIS-V_DevolucionClienteDetalle.md",
   "grado_entrada": 4,
   "grado_salida": 3
  },
  {
   "id": "vis:V_Egreso",
   "tipo": "vista",
   "nombre": "V_Egreso",
   "nota": "04_datos/vistas/PV-VIS-V_Egreso.md",
   "grado_entrada": 4,
   "grado_salida": 5
  },
  {
   "id": "vis:V_EgresoFacturaProveedor",
   "tipo": "vista",
   "nombre": "V_EgresoFacturaProveedor",
   "nota": "04_datos/vistas/PV-VIS-V_EgresoFacturaProveedor.md",
   "grado_entrada": 4,
   "grado_salida": 2
  },
  {
   "id": "vis:V_EgresoOtroEgreso",
   "tipo": "vista",
   "nombre": "V_EgresoOtroEgreso",
   "nota": "04_datos/vistas/PV-VIS-V_EgresoOtroEgreso.md",
   "grado_entrada": 4,
   "grado_salida": 1
  },
  {
   "id": "vis:V_EgresoPagoProveedorCheque",
   "tipo": "vista",
   "nombre": "V_EgresoPagoProveedorCheque",
   "nota": "04_datos/vistas/PV-VIS-V_EgresoPagoProveedorCheque.md",
   "grado_entrada": 4,
   "grado_salida": 3
  },
  {
   "id": "vis:V_EgresoPagoProveedorEfectivo",
   "tipo": "vista",
   "nombre": "V_EgresoPagoProveedorEfectivo",
   "nota": "04_datos/vistas/PV-VIS-V_EgresoPagoProveedorEfectivo.md",
   "grado_entrada": 4,
   "grado_salida": 2
  },
  {
   "id": "vis:V_EgresoPagoProveedorNotaCredito",
   "tipo": "vista",
   "nombre": "V_EgresoPagoProveedorNotaCredito",
   "nota": "04_datos/vistas/PV-VIS-V_EgresoPagoProveedorNotaCredito.md",
   "grado_entrada": 4,
   "grado_salida": 4
  },
  {
   "id": "vis:V_FacturaCliente",
   "tipo": "vista",
   "nombre": "V_FacturaCliente",
   "nota": "04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "grado_entrada": 13,
   "grado_salida": 3
  },
  {
   "id": "vis:V_FacturaClienteCuota",
   "tipo": "vista",
   "nombre": "V_FacturaClienteCuota",
   "nota": "04_datos/vistas/PV-VIS-V_FacturaClienteCuota.md",
   "grado_entrada": 4,
   "grado_salida": 5
  },
  {
   "id": "vis:V_FacturaClienteCuotaDiasAtraso",
   "tipo": "vista",
   "nombre": "V_FacturaClienteCuotaDiasAtraso",
   "nota": "04_datos/vistas/PV-VIS-V_FacturaClienteCuotaDiasAtraso.md",
   "grado_entrada": 4,
   "grado_salida": 1
  },
  {
   "id": "vis:V_FacturaClienteCuotaIntereses",
   "tipo": "vista",
   "nombre": "V_FacturaClienteCuotaIntereses",
   "nota": "04_datos/vistas/PV-VIS-V_FacturaClienteCuotaIntereses.md",
   "grado_entrada": 3,
   "grado_salida": 2
  },
  {
   "id": "vis:V_FacturaClienteDetalle",
   "tipo": "vista",
   "nombre": "V_FacturaClienteDetalle",
   "nota": "04_datos/vistas/PV-VIS-V_FacturaClienteDetalle.md",
   "grado_entrada": 4,
   "grado_salida": 2
  },
  {
   "id": "vis:V_FacturaClienteDetalleP",
   "tipo": "vista",
   "nombre": "V_FacturaClienteDetalleP",
   "nota": "04_datos/vistas/PV-VIS-V_FacturaClienteDetalleP.md",
   "grado_entrada": 4,
   "grado_salida": 3
  },
  {
   "id": "vis:V_FacturaClienteIVA",
   "tipo": "vista",
   "nombre": "V_FacturaClienteIVA",
   "nota": "04_datos/vistas/PV-VIS-V_FacturaClienteIVA.md",
   "grado_entrada": 5,
   "grado_salida": 1
  },
  {
   "id": "vis:V_FacturaClienteIVA105",
   "tipo": "vista",
   "nombre": "V_FacturaClienteIVA105",
   "nota": "04_datos/vistas/PV-VIS-V_FacturaClienteIVA105.md",
   "grado_entrada": 6,
   "grado_salida": 3
  },
  {
   "id": "vis:V_FacturaClientePago",
   "tipo": "vista",
   "nombre": "V_FacturaClientePago",
   "nota": "04_datos/vistas/PV-VIS-V_FacturaClientePago.md",
   "grado_entrada": 4,
   "grado_salida": 2
  },
  {
   "id": "vis:V_FacturaClienteProducto",
   "tipo": "vista",
   "nombre": "V_FacturaClienteProducto",
   "nota": "04_datos/vistas/PV-VIS-V_FacturaClienteProducto.md",
   "grado_entrada": 4,
   "grado_salida": 2
  },
  {
   "id": "vis:V_FacturaClienteSaldo",
   "tipo": "vista",
   "nombre": "V_FacturaClienteSaldo",
   "nota": "04_datos/vistas/PV-VIS-V_FacturaClienteSaldo.md",
   "grado_entrada": 6,
   "grado_salida": 2
  },
  {
   "id": "vis:V_FacturaNotaCreditoIG",
   "tipo": "vista",
   "nombre": "V_FacturaNotaCreditoIG",
   "nota": "04_datos/vistas/PV-VIS-V_FacturaNotaCreditoIG.md",
   "grado_entrada": 4,
   "grado_salida": 2
  },
  {
   "id": "vis:V_FacturaNotaCreditoOtroEgreso",
   "tipo": "vista",
   "nombre": "V_FacturaNotaCreditoOtroEgreso",
   "nota": "04_datos/vistas/PV-VIS-V_FacturaNotaCreditoOtroEgreso.md",
   "grado_entrada": 3,
   "grado_salida": 2
  },
  {
   "id": "vis:V_FacturaProveedor",
   "tipo": "vista",
   "nombre": "V_FacturaProveedor",
   "nota": "04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "grado_entrada": 10,
   "grado_salida": 2
  },
  {
   "id": "vis:V_FacturaProveedorDetalle",
   "tipo": "vista",
   "nombre": "V_FacturaProveedorDetalle",
   "nota": "04_datos/vistas/PV-VIS-V_FacturaProveedorDetalle.md",
   "grado_entrada": 4,
   "grado_salida": 2
  },
  {
   "id": "vis:V_FacturaProveedorPago",
   "tipo": "vista",
   "nombre": "V_FacturaProveedorPago",
   "nota": "04_datos/vistas/PV-VIS-V_FacturaProveedorPago.md",
   "grado_entrada": 4,
   "grado_salida": 2
  },
  {
   "id": "vis:V_FacturaProveedorSaldo",
   "tipo": "vista",
   "nombre": "V_FacturaProveedorSaldo",
   "nota": "04_datos/vistas/PV-VIS-V_FacturaProveedorSaldo.md",
   "grado_entrada": 6,
   "grado_salida": 2
  },
  {
   "id": "vis:V_FiltroEspecialAjustePositivo",
   "tipo": "vista",
   "nombre": "V_FiltroEspecialAjustePositivo",
   "nota": "04_datos/vistas/PV-VIS-V_FiltroEspecialAjustePositivo.md",
   "grado_entrada": 4,
   "grado_salida": 4
  },
  {
   "id": "vis:V_FiltroEspecialFacturaCliente",
   "tipo": "vista",
   "nombre": "V_FiltroEspecialFacturaCliente",
   "nota": "04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "grado_entrada": 4,
   "grado_salida": 9
  },
  {
   "id": "vis:V_FiltroEspecialFacturaProveedor",
   "tipo": "vista",
   "nombre": "V_FiltroEspecialFacturaProveedor",
   "nota": "04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "grado_entrada": 4,
   "grado_salida": 8
  },
  {
   "id": "vis:V_FiltroEspecialPagoCliente",
   "tipo": "vista",
   "nombre": "V_FiltroEspecialPagoCliente",
   "nota": "04_datos/vistas/PV-VIS-V_FiltroEspecialPagoCliente.md",
   "grado_entrada": 4,
   "grado_salida": 4
  },
  {
   "id": "vis:V_FiltroEspecialPagoProveedor",
   "tipo": "vista",
   "nombre": "V_FiltroEspecialPagoProveedor",
   "nota": "04_datos/vistas/PV-VIS-V_FiltroEspecialPagoProveedor.md",
   "grado_entrada": 4,
   "grado_salida": 4
  },
  {
   "id": "vis:V_Ingreso",
   "tipo": "vista",
   "nombre": "V_Ingreso",
   "nota": "04_datos/vistas/PV-VIS-V_Ingreso.md",
   "grado_entrada": 4,
   "grado_salida": 5
  },
  {
   "id": "vis:V_IngresoDevolucionCliente",
   "tipo": "vista",
   "nombre": "V_IngresoDevolucionCliente",
   "nota": "04_datos/vistas/PV-VIS-V_IngresoDevolucionCliente.md",
   "grado_entrada": 4,
   "grado_salida": 2
  },
  {
   "id": "vis:V_IngresoEgreso",
   "tipo": "vista",
   "nombre": "V_IngresoEgreso",
   "nota": "04_datos/vistas/PV-VIS-V_IngresoEgreso.md",
   "grado_entrada": 3,
   "grado_salida": 2
  },
  {
   "id": "vis:V_IngresoFacturaCliente",
   "tipo": "vista",
   "nombre": "V_IngresoFacturaCliente",
   "nota": "04_datos/vistas/PV-VIS-V_IngresoFacturaCliente.md",
   "grado_entrada": 4,
   "grado_salida": 2
  },
  {
   "id": "vis:V_IngresoPagoClienteCheque",
   "tipo": "vista",
   "nombre": "V_IngresoPagoClienteCheque",
   "nota": "04_datos/vistas/PV-VIS-V_IngresoPagoClienteCheque.md",
   "grado_entrada": 4,
   "grado_salida": 3
  },
  {
   "id": "vis:V_IngresoPagoClienteEfectivo",
   "tipo": "vista",
   "nombre": "V_IngresoPagoClienteEfectivo",
   "nota": "04_datos/vistas/PV-VIS-V_IngresoPagoClienteEfectivo.md",
   "grado_entrada": 4,
   "grado_salida": 2
  },
  {
   "id": "vis:V_IngresoPagoClienteNotaCredito",
   "tipo": "vista",
   "nombre": "V_IngresoPagoClienteNotaCredito",
   "nota": "04_datos/vistas/PV-VIS-V_IngresoPagoClienteNotaCredito.md",
   "grado_entrada": 4,
   "grado_salida": 4
  },
  {
   "id": "vis:V_NotaCreditoCliente",
   "tipo": "vista",
   "nombre": "V_NotaCreditoCliente",
   "nota": "04_datos/vistas/PV-VIS-V_NotaCreditoCliente.md",
   "grado_entrada": 7,
   "grado_salida": 2
  },
  {
   "id": "vis:V_NotaCreditoClienteIVA",
   "tipo": "vista",
   "nombre": "V_NotaCreditoClienteIVA",
   "nota": "04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA.md",
   "grado_entrada": 5,
   "grado_salida": 1
  },
  {
   "id": "vis:V_NotaCreditoClienteIVA105",
   "tipo": "vista",
   "nombre": "V_NotaCreditoClienteIVA105",
   "nota": "04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA105.md",
   "grado_entrada": 6,
   "grado_salida": 5
  },
  {
   "id": "vis:V_NotaCreditoClienteProducto",
   "tipo": "vista",
   "nombre": "V_NotaCreditoClienteProducto",
   "nota": "04_datos/vistas/PV-VIS-V_NotaCreditoClienteProducto.md",
   "grado_entrada": 4,
   "grado_salida": 4
  },
  {
   "id": "vis:V_NotaCreditoProveedor",
   "tipo": "vista",
   "nombre": "V_NotaCreditoProveedor",
   "nota": "04_datos/vistas/PV-VIS-V_NotaCreditoProveedor.md",
   "grado_entrada": 6,
   "grado_salida": 2
  },
  {
   "id": "vis:V_OtroEgreso",
   "tipo": "vista",
   "nombre": "V_OtroEgreso",
   "nota": "04_datos/vistas/PV-VIS-V_OtroEgreso.md",
   "grado_entrada": 6,
   "grado_salida": 4
  },
  {
   "id": "vis:V_OtroEgresoIG",
   "tipo": "vista",
   "nombre": "V_OtroEgresoIG",
   "nota": "04_datos/vistas/PV-VIS-V_OtroEgresoIG.md",
   "grado_entrada": 4,
   "grado_salida": 1
  },
  {
   "id": "vis:V_PagoClienteCQ",
   "tipo": "vista",
   "nombre": "V_PagoClienteCQ",
   "nota": "04_datos/vistas/PV-VIS-V_PagoClienteCQ.md",
   "grado_entrada": 5,
   "grado_salida": 3
  },
  {
   "id": "vis:V_PagoClienteCheque",
   "tipo": "vista",
   "nombre": "V_PagoClienteCheque",
   "nota": "04_datos/vistas/PV-VIS-V_PagoClienteCheque.md",
   "grado_entrada": 4,
   "grado_salida": 3
  },
  {
   "id": "vis:V_PagoClienteCompleto",
   "tipo": "vista",
   "nombre": "V_PagoClienteCompleto",
   "nota": "04_datos/vistas/PV-VIS-V_PagoClienteCompleto.md",
   "grado_entrada": 4,
   "grado_salida": 4
  },
  {
   "id": "vis:V_PagoClienteEF",
   "tipo": "vista",
   "nombre": "V_PagoClienteEF",
   "nota": "04_datos/vistas/PV-VIS-V_PagoClienteEF.md",
   "grado_entrada": 5,
   "grado_salida": 1
  },
  {
   "id": "vis:V_PagoClienteFC",
   "tipo": "vista",
   "nombre": "V_PagoClienteFC",
   "nota": "04_datos/vistas/PV-VIS-V_PagoClienteFC.md",
   "grado_entrada": 5,
   "grado_salida": 2
  },
  {
   "id": "vis:V_PagoClienteFactura",
   "tipo": "vista",
   "nombre": "V_PagoClienteFactura",
   "nota": "04_datos/vistas/PV-VIS-V_PagoClienteFactura.md",
   "grado_entrada": 5,
   "grado_salida": 4
  },
  {
   "id": "vis:V_PagoClienteFacturaA",
   "tipo": "vista",
   "nombre": "V_PagoClienteFacturaA",
   "nota": "04_datos/vistas/PV-VIS-V_PagoClienteFacturaA.md",
   "grado_entrada": 3,
   "grado_salida": 2
  },
  {
   "id": "vis:V_PagoClienteNC",
   "tipo": "vista",
   "nombre": "V_PagoClienteNC",
   "nota": "04_datos/vistas/PV-VIS-V_PagoClienteNC.md",
   "grado_entrada": 5,
   "grado_salida": 2
  },
  {
   "id": "vis:V_PagoClienteNotaCredito",
   "tipo": "vista",
   "nombre": "V_PagoClienteNotaCredito",
   "nota": "04_datos/vistas/PV-VIS-V_PagoClienteNotaCredito.md",
   "grado_entrada": 4,
   "grado_salida": 2
  },
  {
   "id": "vis:V_PagoProveedorFactura",
   "tipo": "vista",
   "nombre": "V_PagoProveedorFactura",
   "nota": "04_datos/vistas/PV-VIS-V_PagoProveedorFactura.md",
   "grado_entrada": 4,
   "grado_salida": 3
  },
  {
   "id": "vis:V_PagoProveedorFacturaA",
   "tipo": "vista",
   "nombre": "V_PagoProveedorFacturaA",
   "nota": "04_datos/vistas/PV-VIS-V_PagoProveedorFacturaA.md",
   "grado_entrada": 3,
   "grado_salida": 2
  },
  {
   "id": "vis:V_PagoProveedorNotaCredito",
   "tipo": "vista",
   "nombre": "V_PagoProveedorNotaCredito",
   "nota": "04_datos/vistas/PV-VIS-V_PagoProveedorNotaCredito.md",
   "grado_entrada": 4,
   "grado_salida": 2
  },
  {
   "id": "vis:V_TipoEgreso",
   "tipo": "vista",
   "nombre": "V_TipoEgreso",
   "nota": "04_datos/vistas/PV-VIS-V_TipoEgreso.md",
   "grado_entrada": 3,
   "grado_salida": 2
  },
  {
   "id": "vis:V_UnionFacturaNotaCreditoIVA",
   "tipo": "vista",
   "nombre": "V_UnionFacturaNotaCreditoIVA",
   "nota": "04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoIVA.md",
   "grado_entrada": 6,
   "grado_salida": 2
  },
  {
   "id": "vis:V_UnionFacturaNotaCreditoProducto",
   "tipo": "vista",
   "nombre": "V_UnionFacturaNotaCreditoProducto",
   "nota": "04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoProducto.md",
   "grado_entrada": 3,
   "grado_salida": 2
  },
  {
   "id": "obj:MenuPrin",
   "tipo": "formulario",
   "nombre": "MenuPrin",
   "controles": 64,
   "procedimientos": 53,
   "nota": "05_ejecutable/objetos/PV-OBJ-MenuPrin.md",
   "grado_entrada": 4,
   "grado_salida": 0
  },
  {
   "id": "obj:ModuloPrincipal",
   "tipo": "modulo_codigo",
   "nombre": "ModuloPrincipal",
   "controles": 0,
   "procedimientos": 131,
   "nota": "05_ejecutable/objetos/PV-OBJ-ModuloPrincipal.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:ClSeAdmi",
   "tipo": "formulario",
   "nombre": "ClSeAdmi",
   "controles": 5,
   "procedimientos": 6,
   "nota": "05_ejecutable/objetos/PV-OBJ-ClSeAdmi.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:ClSeCamb",
   "tipo": "formulario",
   "nombre": "ClSeCamb",
   "controles": 8,
   "procedimientos": 4,
   "nota": "05_ejecutable/objetos/PV-OBJ-ClSeCamb.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:InfoComuFech",
   "tipo": "formulario",
   "nombre": "InfoComuFech",
   "controles": 8,
   "procedimientos": 5,
   "nota": "05_ejecutable/objetos/PV-OBJ-InfoComuFech.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:AumeDismPrecios",
   "tipo": "formulario",
   "nombre": "AumeDismPrecios",
   "controles": 8,
   "procedimientos": 3,
   "nota": "05_ejecutable/objetos/PV-OBJ-AumeDismPrecios.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:PantInic",
   "tipo": "formulario",
   "nombre": "PantInic",
   "controles": 12,
   "procedimientos": 4,
   "nota": "05_ejecutable/objetos/PV-OBJ-PantInic.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:AccesoLogin",
   "tipo": "formulario",
   "nombre": "AccesoLogin",
   "controles": 15,
   "procedimientos": 20,
   "nota": "05_ejecutable/objetos/PV-OBJ-AccesoLogin.md",
   "grado_entrada": 4,
   "grado_salida": 0
  },
  {
   "id": "obj:InfoPartFech",
   "tipo": "formulario",
   "nombre": "InfoPartFech",
   "controles": 11,
   "procedimientos": 6,
   "nota": "05_ejecutable/objetos/PV-OBJ-InfoPartFech.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:EstaFeHr",
   "tipo": "formulario",
   "nombre": "EstaFeHr",
   "controles": 6,
   "procedimientos": 4,
   "nota": "05_ejecutable/objetos/PV-OBJ-EstaFeHr.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:New_Funciones",
   "tipo": "modulo_codigo",
   "nombre": "New_Funciones",
   "controles": 0,
   "procedimientos": 30,
   "nota": "05_ejecutable/objetos/PV-OBJ-New_Funciones.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:JanusCADTbar",
   "tipo": "control_usuario",
   "nombre": "JanusCADTbar",
   "controles": 5,
   "procedimientos": 14,
   "nota": "05_ejecutable/objetos/PV-OBJ-JanusCADTbar.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:ModuloAuxiliar",
   "tipo": "modulo_codigo",
   "nombre": "ModuloAuxiliar",
   "controles": 0,
   "procedimientos": 35,
   "nota": "05_ejecutable/objetos/PV-OBJ-ModuloAuxiliar.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:frmFind",
   "tipo": "formulario",
   "nombre": "frmFind",
   "controles": 8,
   "procedimientos": 7,
   "nota": "05_ejecutable/objetos/PV-OBJ-frmFind.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:frmColor",
   "tipo": "formulario",
   "nombre": "frmColor",
   "controles": 3,
   "procedimientos": 3,
   "nota": "05_ejecutable/objetos/PV-OBJ-frmColor.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:frmFindForm",
   "tipo": "formulario",
   "nombre": "frmFindForm",
   "controles": 13,
   "procedimientos": 10,
   "nota": "05_ejecutable/objetos/PV-OBJ-frmFindForm.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:frmGroupBy",
   "tipo": "formulario",
   "nombre": "frmGroupBy",
   "controles": 9,
   "procedimientos": 5,
   "nota": "05_ejecutable/objetos/PV-OBJ-frmGroupBy.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:frmPrintPreview",
   "tipo": "formulario",
   "nombre": "frmPrintPreview",
   "controles": 3,
   "procedimientos": 5,
   "nota": "05_ejecutable/objetos/PV-OBJ-frmPrintPreview.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:frmqry",
   "tipo": "formulario",
   "nombre": "frmqry",
   "controles": 24,
   "procedimientos": 18,
   "nota": "05_ejecutable/objetos/PV-OBJ-frmqry.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:frmSort",
   "tipo": "formulario",
   "nombre": "frmSort",
   "controles": 7,
   "procedimientos": 5,
   "nota": "05_ejecutable/objetos/PV-OBJ-frmSort.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:frmSummary",
   "tipo": "formulario",
   "nombre": "frmSummary",
   "controles": 12,
   "procedimientos": 10,
   "nota": "05_ejecutable/objetos/PV-OBJ-frmSummary.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:frmCardView",
   "tipo": "formulario",
   "nombre": "frmCardView",
   "controles": 9,
   "procedimientos": 5,
   "nota": "05_ejecutable/objetos/PV-OBJ-frmCardView.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:frmTableview",
   "tipo": "formulario",
   "nombre": "frmTableview",
   "controles": 12,
   "procedimientos": 6,
   "nota": "05_ejecutable/objetos/PV-OBJ-frmTableview.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:MantDicc",
   "tipo": "formulario",
   "nombre": "MantDicc",
   "controles": 9,
   "procedimientos": 14,
   "nota": "05_ejecutable/objetos/PV-OBJ-MantDicc.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:frmShowfields",
   "tipo": "formulario",
   "nombre": "frmShowfields",
   "controles": 15,
   "procedimientos": 13,
   "nota": "05_ejecutable/objetos/PV-OBJ-frmShowfields.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:AcercaDe",
   "tipo": "formulario",
   "nombre": "AcercaDe",
   "controles": 10,
   "procedimientos": 11,
   "nota": "05_ejecutable/objetos/PV-OBJ-AcercaDe.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:frmBackRest",
   "tipo": "formulario",
   "nombre": "frmBackRest",
   "controles": 24,
   "procedimientos": 9,
   "nota": "05_ejecutable/objetos/PV-OBJ-frmBackRest.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:InfoBarr",
   "tipo": "formulario",
   "nombre": "InfoBarr",
   "controles": 12,
   "procedimientos": 6,
   "nota": "05_ejecutable/objetos/PV-OBJ-InfoBarr.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:InfoPresGraf",
   "tipo": "formulario",
   "nombre": "InfoPresGraf",
   "controles": 10,
   "procedimientos": 5,
   "nota": "05_ejecutable/objetos/PV-OBJ-InfoPresGraf.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:A_ElegirPDesc",
   "tipo": "formulario",
   "nombre": "A_ElegirPDesc",
   "controles": 14,
   "procedimientos": 18,
   "nota": "05_ejecutable/objetos/PV-OBJ-A_ElegirPDesc.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:A_ModifarDicc",
   "tipo": "formulario",
   "nombre": "A_ModifarDicc",
   "controles": 8,
   "procedimientos": 6,
   "nota": "05_ejecutable/objetos/PV-OBJ-A_ModifarDicc.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:M_Tarea",
   "tipo": "formulario",
   "nombre": "M_Tarea",
   "controles": 6,
   "procedimientos": 0,
   "nota": "05_ejecutable/objetos/PV-OBJ-M_Tarea.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:MantGral",
   "tipo": "formulario",
   "nombre": "MantGral",
   "controles": 17,
   "procedimientos": 23,
   "nota": "05_ejecutable/objetos/PV-OBJ-MantGral.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_DevolucionCliente",
   "tipo": "formulario",
   "nombre": "T_DevolucionCliente",
   "controles": 10,
   "procedimientos": 15,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_DevolucionCliente.md",
   "grado_entrada": 3,
   "grado_salida": 1
  },
  {
   "id": "obj:A_ElegirMoviFech",
   "tipo": "formulario",
   "nombre": "A_ElegirMoviFech",
   "controles": 12,
   "procedimientos": 13,
   "nota": "05_ejecutable/objetos/PV-OBJ-A_ElegirMoviFech.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_FacturaCompraCliente",
   "tipo": "formulario",
   "nombre": "T_FacturaCompraCliente",
   "controles": 11,
   "procedimientos": 15,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_FacturaCompraCliente.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:InfoPart3Fech",
   "tipo": "formulario",
   "nombre": "InfoPart3Fech",
   "controles": 11,
   "procedimientos": 5,
   "nota": "05_ejecutable/objetos/PV-OBJ-InfoPart3Fech.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:InfoStockPrecio",
   "tipo": "formulario",
   "nombre": "InfoStockPrecio",
   "controles": 4,
   "procedimientos": 2,
   "nota": "05_ejecutable/objetos/PV-OBJ-InfoStockPrecio.md",
   "grado_entrada": 4,
   "grado_salida": 0
  },
  {
   "id": "obj:T_MultiSeleccionSB",
   "tipo": "formulario",
   "nombre": "T_MultiSeleccionSB",
   "controles": 9,
   "procedimientos": 3,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_MultiSeleccionSB.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_NotaCreditoCliente",
   "tipo": "formulario",
   "nombre": "T_NotaCreditoCliente",
   "controles": 14,
   "procedimientos": 14,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_NotaCreditoCliente.md",
   "grado_entrada": 3,
   "grado_salida": 1
  },
  {
   "id": "obj:T_NotaCreditoProveedor",
   "tipo": "formulario",
   "nombre": "T_NotaCreditoProveedor",
   "controles": 11,
   "procedimientos": 15,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_NotaCreditoProveedor.md",
   "grado_entrada": 3,
   "grado_salida": 1
  },
  {
   "id": "obj:T_PagoCliente2",
   "tipo": "formulario",
   "nombre": "T_PagoCliente2",
   "controles": 19,
   "procedimientos": 19,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_PagoCliente2.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_PagoProveedor",
   "tipo": "formulario",
   "nombre": "T_PagoProveedor",
   "controles": 16,
   "procedimientos": 13,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_PagoProveedor.md",
   "grado_entrada": 3,
   "grado_salida": 1
  },
  {
   "id": "obj:T_ArqueoAD",
   "tipo": "formulario",
   "nombre": "T_ArqueoAD",
   "controles": 8,
   "procedimientos": 9,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_ArqueoAD.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_MultiSeleccion",
   "tipo": "formulario",
   "nombre": "T_MultiSeleccion",
   "controles": 9,
   "procedimientos": 3,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_MultiSeleccion.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_AjustePositivo",
   "tipo": "formulario",
   "nombre": "T_AjustePositivo",
   "controles": 13,
   "procedimientos": 15,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_AjustePositivo.md",
   "grado_entrada": 3,
   "grado_salida": 1
  },
  {
   "id": "obj:M_ProductoCompuesto",
   "tipo": "formulario",
   "nombre": "M_ProductoCompuesto",
   "controles": 11,
   "procedimientos": 6,
   "nota": "05_ejecutable/objetos/PV-OBJ-M_ProductoCompuesto.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:EditarRegistro",
   "tipo": "formulario",
   "nombre": "EditarRegistro",
   "controles": 12,
   "procedimientos": 9,
   "nota": "05_ejecutable/objetos/PV-OBJ-EditarRegistro.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:MantGralRR",
   "tipo": "formulario",
   "nombre": "MantGralRR",
   "controles": 11,
   "procedimientos": 9,
   "nota": "05_ejecutable/objetos/PV-OBJ-MantGralRR.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:V_FiltroEspecial",
   "tipo": "formulario",
   "nombre": "V_FiltroEspecial",
   "controles": 16,
   "procedimientos": 11,
   "nota": "05_ejecutable/objetos/PV-OBJ-V_FiltroEspecial.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:InfoGrafAño",
   "tipo": "formulario",
   "nombre": "InfoGrafAño",
   "controles": 11,
   "procedimientos": 7,
   "nota": "05_ejecutable/objetos/PV-OBJ-InfoGrafAño.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:InfoComu",
   "tipo": "formulario",
   "nombre": "InfoComu",
   "controles": 5,
   "procedimientos": 5,
   "nota": "05_ejecutable/objetos/PV-OBJ-InfoComu.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:NuevoRegistro",
   "tipo": "formulario",
   "nombre": "NuevoRegistro",
   "controles": 9,
   "procedimientos": 5,
   "nota": "05_ejecutable/objetos/PV-OBJ-NuevoRegistro.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_ProductoCosto",
   "tipo": "formulario",
   "nombre": "T_ProductoCosto",
   "controles": 16,
   "procedimientos": 10,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_ProductoCosto.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:CodigoBarra",
   "tipo": "formulario",
   "nombre": "CodigoBarra",
   "controles": 5,
   "procedimientos": 1,
   "nota": "05_ejecutable/objetos/PV-OBJ-CodigoBarra.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:InfoPart2Fech",
   "tipo": "formulario",
   "nombre": "InfoPart2Fech",
   "controles": 12,
   "procedimientos": 5,
   "nota": "05_ejecutable/objetos/PV-OBJ-InfoPart2Fech.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_Importacion",
   "tipo": "formulario",
   "nombre": "T_Importacion",
   "controles": 12,
   "procedimientos": 14,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_Importacion.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:GenerarFacturas",
   "tipo": "formulario",
   "nombre": "GenerarFacturas",
   "controles": 11,
   "procedimientos": 4,
   "nota": "05_ejecutable/objetos/PV-OBJ-GenerarFacturas.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_Produccion",
   "tipo": "formulario",
   "nombre": "T_Produccion",
   "controles": 11,
   "procedimientos": 14,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_Produccion.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_NotaRemision",
   "tipo": "formulario",
   "nombre": "T_NotaRemision",
   "controles": 11,
   "procedimientos": 16,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_NotaRemision.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_FacturaClienteTipoPago",
   "tipo": "formulario",
   "nombre": "T_FacturaClienteTipoPago",
   "controles": 14,
   "procedimientos": 12,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_FacturaClienteTipoPago.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_NotaRemisionDetalleSerial",
   "tipo": "formulario",
   "nombre": "T_NotaRemisionDetalleSerial",
   "controles": 11,
   "procedimientos": 5,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_NotaRemisionDetalleSerial.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_FacturaClienteCuota",
   "tipo": "formulario",
   "nombre": "T_FacturaClienteCuota",
   "controles": 13,
   "procedimientos": 9,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_FacturaClienteCuota.md",
   "grado_entrada": 3,
   "grado_salida": 1
  },
  {
   "id": "obj:T_AjusteNegativo",
   "tipo": "formulario",
   "nombre": "T_AjusteNegativo",
   "controles": 11,
   "procedimientos": 14,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_AjusteNegativo.md",
   "grado_entrada": 3,
   "grado_salida": 1
  },
  {
   "id": "obj:T_Prestamo",
   "tipo": "formulario",
   "nombre": "T_Prestamo",
   "controles": 11,
   "procedimientos": 15,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_Prestamo.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:IngrContraseña",
   "tipo": "formulario",
   "nombre": "IngrContraseña",
   "controles": 0,
   "procedimientos": 3,
   "nota": "05_ejecutable/objetos/PV-OBJ-IngrContraseña.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_FacturaClientePlantillaTexto",
   "tipo": "formulario",
   "nombre": "T_FacturaClientePlantillaTexto",
   "controles": 5,
   "procedimientos": 3,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_FacturaClientePlantillaTexto.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:M_PlantillaTexto",
   "tipo": "formulario",
   "nombre": "M_PlantillaTexto",
   "controles": 5,
   "procedimientos": 2,
   "nota": "05_ejecutable/objetos/PV-OBJ-M_PlantillaTexto.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_OtroEgreso",
   "tipo": "formulario",
   "nombre": "T_OtroEgreso",
   "controles": 16,
   "procedimientos": 9,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_OtroEgreso.md",
   "grado_entrada": 3,
   "grado_salida": 1
  },
  {
   "id": "obj:T_MultiSeleccionCliente",
   "tipo": "formulario",
   "nombre": "T_MultiSeleccionCliente",
   "controles": 7,
   "procedimientos": 2,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_MultiSeleccionCliente.md",
   "grado_entrada": 4,
   "grado_salida": 0
  },
  {
   "id": "obj:T_Arqueo",
   "tipo": "formulario",
   "nombre": "T_Arqueo",
   "controles": 13,
   "procedimientos": 12,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_Arqueo.md",
   "grado_entrada": 3,
   "grado_salida": 1
  },
  {
   "id": "obj:T_OrdenPago",
   "tipo": "formulario",
   "nombre": "T_OrdenPago",
   "controles": 12,
   "procedimientos": 11,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_OrdenPago.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_ResumenCobranza",
   "tipo": "formulario",
   "nombre": "T_ResumenCobranza",
   "controles": 11,
   "procedimientos": 9,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_ResumenCobranza.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_ResumenFactura",
   "tipo": "formulario",
   "nombre": "T_ResumenFactura",
   "controles": 11,
   "procedimientos": 9,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_ResumenFactura.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_Viaje",
   "tipo": "formulario",
   "nombre": "T_Viaje",
   "controles": 11,
   "procedimientos": 12,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_Viaje.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:M_ProductoDetalle",
   "tipo": "formulario",
   "nombre": "M_ProductoDetalle",
   "controles": 11,
   "procedimientos": 10,
   "nota": "05_ejecutable/objetos/PV-OBJ-M_ProductoDetalle.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_LibroBanco",
   "tipo": "formulario",
   "nombre": "T_LibroBanco",
   "controles": 14,
   "procedimientos": 10,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_LibroBanco.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:V_VehiHist",
   "tipo": "formulario",
   "nombre": "V_VehiHist",
   "controles": 8,
   "procedimientos": 8,
   "nota": "05_ejecutable/objetos/PV-OBJ-V_VehiHist.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:AccesoLoginEJECTUASQL",
   "tipo": "formulario",
   "nombre": "AccesoLoginEJECTUASQL",
   "controles": 3,
   "procedimientos": 1,
   "nota": "05_ejecutable/objetos/PV-OBJ-AccesoLoginEJECTUASQL.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:InfoNroDesdeHasta",
   "tipo": "formulario",
   "nombre": "InfoNroDesdeHasta",
   "controles": 10,
   "procedimientos": 5,
   "nota": "05_ejecutable/objetos/PV-OBJ-InfoNroDesdeHasta.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_FacturaClienteDetalleCompuesto",
   "tipo": "formulario",
   "nombre": "T_FacturaClienteDetalleCompuesto",
   "controles": 11,
   "procedimientos": 9,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_FacturaClienteDetalleCompuesto.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_Inventario",
   "tipo": "formulario",
   "nombre": "T_Inventario",
   "controles": 15,
   "procedimientos": 16,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_Inventario.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:Grafico",
   "tipo": "modulo_codigo",
   "nombre": "Grafico",
   "controles": 0,
   "procedimientos": 20,
   "nota": "05_ejecutable/objetos/PV-OBJ-Grafico.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:V_Cocina",
   "tipo": "formulario",
   "nombre": "V_Cocina",
   "controles": 9,
   "procedimientos": 8,
   "nota": "05_ejecutable/objetos/PV-OBJ-V_Cocina.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:Contraseña",
   "tipo": "formulario",
   "nombre": "Contraseña",
   "controles": 0,
   "procedimientos": 4,
   "nota": "05_ejecutable/objetos/PV-OBJ-Contraseña.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_PresupuestoFoto1",
   "tipo": "formulario",
   "nombre": "T_PresupuestoFoto1",
   "controles": 9,
   "procedimientos": 8,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_PresupuestoFoto1.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:DBBynary",
   "tipo": "modulo_codigo",
   "nombre": "DBBynary",
   "controles": 0,
   "procedimientos": 2,
   "nota": "05_ejecutable/objetos/PV-OBJ-DBBynary.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_Transferencia",
   "tipo": "formulario",
   "nombre": "T_Transferencia",
   "controles": 11,
   "procedimientos": 12,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_Transferencia.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:frmGenerarCodigoBarra",
   "tipo": "formulario",
   "nombre": "frmGenerarCodigoBarra",
   "controles": 11,
   "procedimientos": 12,
   "nota": "05_ejecutable/objetos/PV-OBJ-frmGenerarCodigoBarra.md",
   "grado_entrada": 4,
   "grado_salida": 0
  },
  {
   "id": "obj:T_ReciboEquipo",
   "tipo": "formulario",
   "nombre": "T_ReciboEquipo",
   "controles": 13,
   "procedimientos": 12,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_ReciboEquipo.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_OrdenCompra",
   "tipo": "formulario",
   "nombre": "T_OrdenCompra",
   "controles": 12,
   "procedimientos": 12,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_OrdenCompra.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:A_ElegirPDesc2",
   "tipo": "formulario",
   "nombre": "A_ElegirPDesc2",
   "controles": 13,
   "procedimientos": 14,
   "nota": "05_ejecutable/objetos/PV-OBJ-A_ElegirPDesc2.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:EditarTexto",
   "tipo": "formulario",
   "nombre": "EditarTexto",
   "controles": 6,
   "procedimientos": 4,
   "nota": "05_ejecutable/objetos/PV-OBJ-EditarTexto.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_PresupuestoFoto2",
   "tipo": "formulario",
   "nombre": "T_PresupuestoFoto2",
   "controles": 9,
   "procedimientos": 8,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_PresupuestoFoto2.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:frmFoto",
   "tipo": "formulario",
   "nombre": "frmFoto",
   "controles": 9,
   "procedimientos": 8,
   "nota": "05_ejecutable/objetos/PV-OBJ-frmFoto.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_Presupuesto",
   "tipo": "formulario",
   "nombre": "T_Presupuesto",
   "controles": 19,
   "procedimientos": 17,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_Presupuesto.md",
   "grado_entrada": 3,
   "grado_salida": 1
  },
  {
   "id": "obj:cStringBuilder",
   "tipo": "clase",
   "nombre": "cStringBuilder",
   "controles": 1,
   "procedimientos": 18,
   "nota": "05_ejecutable/objetos/PV-OBJ-cStringBuilder.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:cJSONScript",
   "tipo": "clase",
   "nombre": "cJSONScript",
   "controles": 1,
   "procedimientos": 2,
   "nota": "05_ejecutable/objetos/PV-OBJ-cJSONScript.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:JSON",
   "tipo": "modulo_codigo",
   "nombre": "JSON",
   "controles": 0,
   "procedimientos": 19,
   "nota": "05_ejecutable/objetos/PV-OBJ-JSON.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:M_ProductoCombo",
   "tipo": "formulario",
   "nombre": "M_ProductoCombo",
   "controles": 11,
   "procedimientos": 9,
   "nota": "05_ejecutable/objetos/PV-OBJ-M_ProductoCombo.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:ClsQrCode",
   "tipo": "clase",
   "nombre": "ClsQrCode",
   "controles": 1,
   "procedimientos": 47,
   "nota": "05_ejecutable/objetos/PV-OBJ-ClsQrCode.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:MdlWebCam",
   "tipo": "modulo_codigo",
   "nombre": "MdlWebCam",
   "controles": 0,
   "procedimientos": 25,
   "nota": "05_ejecutable/objetos/PV-OBJ-MdlWebCam.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_Cheque",
   "tipo": "formulario",
   "nombre": "T_Cheque",
   "controles": 14,
   "procedimientos": 10,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_Cheque.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_PagoCliente",
   "tipo": "formulario",
   "nombre": "T_PagoCliente",
   "controles": 19,
   "procedimientos": 19,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_PagoCliente.md",
   "grado_entrada": 3,
   "grado_salida": 1
  },
  {
   "id": "obj:A_InputBox1",
   "tipo": "formulario",
   "nombre": "A_InputBox1",
   "controles": 5,
   "procedimientos": 4,
   "nota": "05_ejecutable/objetos/PV-OBJ-A_InputBox1.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_FacturaCliente",
   "tipo": "formulario",
   "nombre": "T_FacturaCliente",
   "controles": 42,
   "procedimientos": 98,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_FacturaCliente.md",
   "grado_entrada": 3,
   "grado_salida": 1
  },
  {
   "id": "obj:A_MsgBox2",
   "tipo": "formulario",
   "nombre": "A_MsgBox2",
   "controles": 3,
   "procedimientos": 2,
   "nota": "05_ejecutable/objetos/PV-OBJ-A_MsgBox2.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:A_InputBox",
   "tipo": "formulario",
   "nombre": "A_InputBox",
   "controles": 5,
   "procedimientos": 5,
   "nota": "05_ejecutable/objetos/PV-OBJ-A_InputBox.md",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "obj:T_FacturaProveedor",
   "tipo": "formulario",
   "nombre": "T_FacturaProveedor",
   "controles": 12,
   "procedimientos": 15,
   "nota": "05_ejecutable/objetos/PV-OBJ-T_FacturaProveedor.md",
   "grado_entrada": 3,
   "grado_salida": 1
  },
  {
   "id": "ocx:comdlg32.ocx",
   "tipo": "componente",
   "nombre": "comdlg32.ocx",
   "grado_entrada": 2,
   "grado_salida": 0
  },
  {
   "id": "ocx:comctl32.ocx",
   "tipo": "componente",
   "nombre": "comctl32.Ocx",
   "grado_entrada": 1,
   "grado_salida": 0
  },
  {
   "id": "ocx:crystl32.ocx",
   "tipo": "componente",
   "nombre": "Crystl32.OCX",
   "grado_entrada": 3,
   "grado_salida": 0
  },
  {
   "id": "ocx:mschrt20.ocx",
   "tipo": "componente",
   "nombre": "MSChrt20.ocx",
   "grado_entrada": 1,
   "grado_salida": 0
  },
  {
   "id": "ocx:mscomct2.ocx",
   "tipo": "componente",
   "nombre": "mscomct2.ocx",
   "grado_entrada": 2,
   "grado_salida": 0
  },
  {
   "id": "ocx:msadodc.ocx",
   "tipo": "componente",
   "nombre": "MSAdoDc.ocx",
   "grado_entrada": 1,
   "grado_salida": 0
  },
  {
   "id": "ocx:msdatlst.ocx",
   "tipo": "componente",
   "nombre": "MSDatLst.Ocx",
   "grado_entrada": 1,
   "grado_salida": 0
  },
  {
   "id": "ocx:gridex20.ocx",
   "tipo": "componente",
   "nombre": "GridEX20.ocx",
   "grado_entrada": 4,
   "grado_salida": 0
  },
  {
   "id": "ocx:mscomctl.ocx",
   "tipo": "componente",
   "nombre": "mscomctl.ocx",
   "grado_entrada": 5,
   "grado_salida": 0
  },
  {
   "id": "api:user32",
   "tipo": "libreria_api",
   "nombre": "user32",
   "grado_entrada": 1,
   "grado_salida": 0
  },
  {
   "id": "api:avicap32",
   "tipo": "libreria_api",
   "nombre": "avicap32",
   "grado_entrada": 1,
   "grado_salida": 0
  },
  {
   "id": "api:msvfw32",
   "tipo": "libreria_api",
   "nombre": "msvfw32",
   "grado_entrada": 1,
   "grado_salida": 0
  },
  {
   "id": "api:gdi32",
   "tipo": "libreria_api",
   "nombre": "gdi32",
   "grado_entrada": 1,
   "grado_salida": 0
  },
  {
   "id": "api:msvbvm60",
   "tipo": "libreria_api",
   "nombre": "msvbvm60",
   "grado_entrada": 1,
   "grado_salida": 0
  },
  {
   "id": "api:oleaut32",
   "tipo": "libreria_api",
   "nombre": "oleaut32",
   "grado_entrada": 1,
   "grado_salida": 0
  },
  {
   "id": "api:olepro32",
   "tipo": "libreria_api",
   "nombre": "olepro32",
   "grado_entrada": 1,
   "grado_salida": 0
  },
  {
   "id": "api:ole32",
   "tipo": "libreria_api",
   "nombre": "ole32",
   "grado_entrada": 1,
   "grado_salida": 0
  },
  {
   "id": "api:kernel32",
   "tipo": "libreria_api",
   "nombre": "kernel32",
   "grado_entrada": 1,
   "grado_salida": 0
  },
  {
   "id": "api:gdiplus",
   "tipo": "libreria_api",
   "nombre": "gdiplus",
   "grado_entrada": 1,
   "grado_salida": 0
  },
  {
   "id": "api:wininet",
   "tipo": "libreria_api",
   "nombre": "wininet",
   "grado_entrada": 1,
   "grado_salida": 0
  },
  {
   "id": "api:advapi32",
   "tipo": "libreria_api",
   "nombre": "advapi32",
   "grado_entrada": 1,
   "grado_salida": 0
  },
  {
   "id": "rsk:R-001",
   "tipo": "riesgo",
   "nombre": "R-001 Credencial sa embebida",
   "nota": "09_riesgos/registro-de-riesgos.md",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "rsk:R-002",
   "tipo": "riesgo",
   "nombre": "R-002 Credenciales de terceros en archivo y git",
   "nota": "09_riesgos/registro-de-riesgos.md",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "rsk:R-003",
   "tipo": "riesgo",
   "nombre": "R-003 Claves débiles en texto plano",
   "nota": "09_riesgos/registro-de-riesgos.md",
   "grado_entrada": 1,
   "grado_salida": 1
  },
  {
   "id": "rsk:R-004",
   "tipo": "riesgo",
   "nombre": "R-004 Contraseña Access embebida",
   "nota": "09_riesgos/registro-de-riesgos.md",
   "grado_entrada": 1,
   "grado_salida": 1
  },
  {
   "id": "rsk:R-005",
   "tipo": "riesgo",
   "nombre": "R-005 SQL Server expuesto con sa",
   "nota": "09_riesgos/registro-de-riesgos.md",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "rsk:R-006",
   "tipo": "riesgo",
   "nombre": "R-006 Inyección SQL",
   "nota": "09_riesgos/registro-de-riesgos.md",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "rsk:R-007",
   "tipo": "riesgo",
   "nombre": "R-007 Operaciones destructivas en menú",
   "nota": "09_riesgos/registro-de-riesgos.md",
   "grado_entrada": 1,
   "grado_salida": 1
  },
  {
   "id": "rsk:R-008",
   "tipo": "riesgo",
   "nombre": "R-008 Borrado en vez de anulación",
   "nota": "09_riesgos/registro-de-riesgos.md",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "rsk:R-009",
   "tipo": "riesgo",
   "nombre": "R-009 TLS sin validar",
   "nota": "09_riesgos/registro-de-riesgos.md",
   "grado_entrada": 1,
   "grado_salida": 1
  },
  {
   "id": "rsk:R-010",
   "tipo": "riesgo",
   "nombre": "R-010 Pila obsoleta",
   "nota": "09_riesgos/registro-de-riesgos.md",
   "grado_entrada": 1,
   "grado_salida": 3
  },
  {
   "id": "rsk:R-011",
   "tipo": "riesgo",
   "nombre": "R-011 Componentes faltantes",
   "nota": "09_riesgos/registro-de-riesgos.md",
   "grado_entrada": 1,
   "grado_salida": 3
  },
  {
   "id": "rsk:R-012",
   "tipo": "riesgo",
   "nombre": "R-012 Base desactualizada",
   "nota": "09_riesgos/registro-de-riesgos.md",
   "grado_entrada": 1,
   "grado_salida": 1
  },
  {
   "id": "rsk:R-013",
   "tipo": "riesgo",
   "nombre": "R-013 Datos personales en OneDrive/GitHub",
   "nota": "09_riesgos/registro-de-riesgos.md",
   "grado_entrada": 1,
   "grado_salida": 3
  },
  {
   "id": "rsk:R-014",
   "tipo": "riesgo",
   "nombre": "R-014 Redistribución de software ajeno",
   "nota": "09_riesgos/registro-de-riesgos.md",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "rsk:R-015",
   "tipo": "riesgo",
   "nombre": "R-015 Calidad de datos",
   "nota": "09_riesgos/registro-de-riesgos.md",
   "grado_entrada": 1,
   "grado_salida": 3
  },
  {
   "id": "rsk:R-016",
   "tipo": "riesgo",
   "nombre": "R-016 Dependencia de proveedor",
   "nota": "09_riesgos/registro-de-riesgos.md",
   "grado_entrada": 1,
   "grado_salida": 1
  },
  {
   "id": "rsk:R-017",
   "tipo": "riesgo",
   "nombre": "R-017 Licencia atada al equipo",
   "nota": "09_riesgos/registro-de-riesgos.md",
   "grado_entrada": 1,
   "grado_salida": 1
  },
  {
   "id": "nota:AGENTS.md",
   "tipo": "nota",
   "nombre": "AGENTS",
   "grado_entrada": 4,
   "grado_salida": 20
  },
  {
   "id": "nota:CHANGELOG.md",
   "tipo": "nota",
   "nombre": "CHANGELOG",
   "grado_entrada": 6,
   "grado_salida": 2
  },
  {
   "id": "nota:CONTEXT_INDEX.md",
   "tipo": "nota",
   "nombre": "CONTEXT_INDEX",
   "grado_entrada": 4,
   "grado_salida": 60
  },
  {
   "id": "nota:COVERAGE.md",
   "tipo": "nota",
   "nombre": "COVERAGE",
   "grado_entrada": 5,
   "grado_salida": 8
  },
  {
   "id": "nota:GLOSSARY.md",
   "tipo": "nota",
   "nombre": "GLOSSARY",
   "grado_entrada": 3,
   "grado_salida": 6
  },
  {
   "id": "nota:Home.md",
   "tipo": "nota",
   "nombre": "Home",
   "grado_entrada": 6,
   "grado_salida": 26
  },
  {
   "id": "nota:MASTER_CONTEXT.md",
   "tipo": "nota",
   "nombre": "MASTER_CONTEXT",
   "grado_entrada": 4,
   "grado_salida": 18
  },
  {
   "id": "nota:PROJECT_STATE.md",
   "tipo": "nota",
   "nombre": "PROJECT_STATE",
   "grado_entrada": 7,
   "grado_salida": 16
  },
  {
   "id": "nota:README.md",
   "tipo": "nota",
   "nombre": "README",
   "grado_entrada": 3,
   "grado_salida": 12
  },
  {
   "id": "nota:SOURCES.md",
   "tipo": "nota",
   "nombre": "SOURCES",
   "grado_entrada": 4,
   "grado_salida": 5
  },
  {
   "id": "nota:UNKNOWNS.md",
   "tipo": "nota",
   "nombre": "UNKNOWNS",
   "grado_entrada": 21,
   "grado_salida": 2
  },
  {
   "id": "nota:01_contexto/actores-y-roles.md",
   "tipo": "nota",
   "nombre": "actores-y-roles",
   "grado_entrada": 4,
   "grado_salida": 1
  },
  {
   "id": "nota:01_contexto/dominio-y-negocio.md",
   "tipo": "nota",
   "nombre": "dominio-y-negocio",
   "grado_entrada": 2,
   "grado_salida": 5
  },
  {
   "id": "nota:01_contexto/inventario-de-artefactos.md",
   "tipo": "nota",
   "nombre": "inventario-de-artefactos",
   "grado_entrada": 5,
   "grado_salida": 5
  },
  {
   "id": "nota:01_contexto/naturaleza-del-proyecto.md",
   "tipo": "nota",
   "nombre": "naturaleza-del-proyecto",
   "grado_entrada": 3,
   "grado_salida": 8
  },
  {
   "id": "nota:02_arquitectura/arquitectura.md",
   "tipo": "nota",
   "nombre": "arquitectura",
   "grado_entrada": 5,
   "grado_salida": 7
  },
  {
   "id": "nota:02_arquitectura/configuracion-abase-ini.md",
   "tipo": "nota",
   "nombre": "configuracion-abase-ini",
   "grado_entrada": 11,
   "grado_salida": 3
  },
  {
   "id": "nota:02_arquitectura/dependencias-y-ejecucion.md",
   "tipo": "nota",
   "nombre": "dependencias-y-ejecucion",
   "grado_entrada": 7,
   "grado_salida": 4
  },
  {
   "id": "nota:02_arquitectura/seguridad.md",
   "tipo": "nota",
   "nombre": "seguridad",
   "grado_entrada": 9,
   "grado_salida": 2
  },
  {
   "id": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "nota",
   "nombre": "administracion-y-utilidades",
   "grado_entrada": 54,
   "grado_salida": 5
  },
  {
   "id": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "nota",
   "nombre": "caja-y-arqueo",
   "grado_entrada": 38,
   "grado_salida": 13
  },
  {
   "id": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "nota",
   "nombre": "compras-y-proveedores",
   "grado_entrada": 28,
   "grado_salida": 10
  },
  {
   "id": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "nota",
   "nombre": "creditos-y-cobranzas",
   "grado_entrada": 31,
   "grado_salida": 12
  },
  {
   "id": "nota:03_funcional/fiscal-paraguay.md",
   "tipo": "nota",
   "nombre": "fiscal-paraguay",
   "grado_entrada": 14,
   "grado_salida": 4
  },
  {
   "id": "nota:03_funcional/informes.md",
   "tipo": "nota",
   "nombre": "informes",
   "grado_entrada": 13,
   "grado_salida": 4
  },
  {
   "id": "nota:03_funcional/mapa-funcional.md",
   "tipo": "nota",
   "nombre": "mapa-funcional",
   "grado_entrada": 5,
   "grado_salida": 11
  },
  {
   "id": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "tipo": "nota",
   "nombre": "presupuestos-remisiones-notas-credito",
   "grado_entrada": 17,
   "grado_salida": 9
  },
  {
   "id": "nota:03_funcional/productos-y-stock.md",
   "tipo": "nota",
   "nombre": "productos-y-stock",
   "grado_entrada": 25,
   "grado_salida": 9
  },
  {
   "id": "nota:03_funcional/rubros-no-usados.md",
   "tipo": "nota",
   "nombre": "rubros-no-usados",
   "grado_entrada": 17,
   "grado_salida": 6
  },
  {
   "id": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "tipo": "nota",
   "nombre": "usuarios-permisos-auditoria",
   "grado_entrada": 16,
   "grado_salida": 6
  },
  {
   "id": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "nota",
   "nombre": "ventas-y-facturacion",
   "grado_entrada": 35,
   "grado_salida": 12
  },
  {
   "id": "nota:04_datos/calidad-de-datos.md",
   "tipo": "nota",
   "nombre": "calidad-de-datos",
   "grado_entrada": 8,
   "grado_salida": 2
  },
  {
   "id": "nota:04_datos/codigos-y-estados.md",
   "tipo": "nota",
   "nombre": "codigos-y-estados",
   "grado_entrada": 5,
   "grado_salida": 1
  },
  {
   "id": "nota:04_datos/INDICE_DATOS.md",
   "tipo": "nota",
   "nombre": "INDICE_DATOS",
   "grado_entrada": 5,
   "grado_salida": 123
  },
  {
   "id": "nota:04_datos/metricas-del-negocio.md",
   "tipo": "nota",
   "nombre": "metricas-del-negocio",
   "grado_entrada": 6,
   "grado_salida": 1
  },
  {
   "id": "nota:04_datos/modelo-de-datos.md",
   "tipo": "nota",
   "nombre": "modelo-de-datos",
   "grado_entrada": 4,
   "grado_salida": 7
  },
  {
   "id": "nota:04_datos/procedimientos-heredados-dt.md",
   "tipo": "nota",
   "nombre": "procedimientos-heredados-dt",
   "grado_entrada": 4,
   "grado_salida": 3
  },
  {
   "id": "nota:05_ejecutable/api-y-componentes.md",
   "tipo": "nota",
   "nombre": "api-y-componentes",
   "grado_entrada": 4,
   "grado_salida": 1
  },
  {
   "id": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "tipo": "nota",
   "nombre": "brecha-exe-vs-base",
   "grado_entrada": 15,
   "grado_salida": 35
  },
  {
   "id": "nota:05_ejecutable/estructura-del-ejecutable.md",
   "tipo": "nota",
   "nombre": "estructura-del-ejecutable",
   "grado_entrada": 4,
   "grado_salida": 9
  },
  {
   "id": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "tipo": "nota",
   "nombre": "INDICE_EJECUTABLE",
   "grado_entrada": 4,
   "grado_salida": 113
  },
  {
   "id": "nota:05_ejecutable/informes-crystal.md",
   "tipo": "nota",
   "nombre": "informes-crystal",
   "grado_entrada": 4,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/mensajes-relevantes.md",
   "tipo": "nota",
   "nombre": "mensajes-relevantes",
   "grado_entrada": 2,
   "grado_salida": 0
  },
  {
   "id": "nota:05_ejecutable/menu-principal.md",
   "tipo": "nota",
   "nombre": "menu-principal",
   "grado_entrada": 9,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/sql-embebido.md",
   "tipo": "nota",
   "nombre": "sql-embebido",
   "grado_entrada": 11,
   "grado_salida": 2
  },
  {
   "id": "nota:06_artefactos/prototipo-caja-html.md",
   "tipo": "nota",
   "nombre": "prototipo-caja-html",
   "grado_entrada": 6,
   "grado_salida": 2
  },
  {
   "id": "nota:06_artefactos/repositorio-git.md",
   "tipo": "nota",
   "nombre": "repositorio-git",
   "grado_entrada": 5,
   "grado_salida": 2
  },
  {
   "id": "nota:07_historia/decisiones.md",
   "tipo": "nota",
   "nombre": "decisiones",
   "grado_entrada": 7,
   "grado_salida": 2
  },
  {
   "id": "nota:07_historia/linea-de-tiempo.md",
   "tipo": "nota",
   "nombre": "linea-de-tiempo",
   "grado_entrada": 3,
   "grado_salida": 2
  },
  {
   "id": "nota:08_grafo/GRAFO.md",
   "tipo": "nota",
   "nombre": "GRAFO",
   "grado_entrada": 3,
   "grado_salida": 1
  },
  {
   "id": "nota:09_riesgos/deuda-tecnica.md",
   "tipo": "nota",
   "nombre": "deuda-tecnica",
   "grado_entrada": 17,
   "grado_salida": 8
  },
  {
   "id": "nota:09_riesgos/registro-de-riesgos.md",
   "tipo": "nota",
   "nombre": "registro-de-riesgos",
   "grado_entrada": 9,
   "grado_salida": 29
  },
  {
   "id": "nota:10_operacion/configuracion-obsidian.md",
   "tipo": "nota",
   "nombre": "configuracion-obsidian",
   "grado_entrada": 2,
   "grado_salida": 1
  },
  {
   "id": "nota:10_operacion/entorno-de-analisis.md",
   "tipo": "nota",
   "nombre": "entorno-de-analisis",
   "grado_entrada": 6,
   "grado_salida": 3
  },
  {
   "id": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "tipo": "nota",
   "nombre": "mantenimiento-de-la-boveda",
   "grado_entrada": 15,
   "grado_salida": 12
  },
  {
   "id": "nota:herramientas/construir_grafo.md",
   "tipo": "nota",
   "nombre": "construir_grafo",
   "grado_entrada": 4,
   "grado_salida": 1
  },
  {
   "id": "nota:herramientas/detectar_cambios.md",
   "tipo": "nota",
   "nombre": "detectar_cambios",
   "grado_entrada": 4,
   "grado_salida": 1
  },
  {
   "id": "nota:herramientas/extraer_bd.md",
   "tipo": "nota",
   "nombre": "extraer_bd",
   "grado_entrada": 6,
   "grado_salida": 1
  },
  {
   "id": "nota:herramientas/extraer_exe.md",
   "tipo": "nota",
   "nombre": "extraer_exe",
   "grado_entrada": 3,
   "grado_salida": 1
  },
  {
   "id": "nota:herramientas/generar_indice.md",
   "tipo": "nota",
   "nombre": "generar_indice",
   "grado_entrada": 4,
   "grado_salida": 1
  },
  {
   "id": "nota:herramientas/generar_notas.md",
   "tipo": "nota",
   "nombre": "generar_notas",
   "grado_entrada": 3,
   "grado_salida": 1
  },
  {
   "id": "nota:herramientas/validar_boveda.md",
   "tipo": "nota",
   "nombre": "validar_boveda",
   "grado_entrada": 4,
   "grado_salida": 1
  },
  {
   "id": "nota:herramientas/verificaciones.md",
   "tipo": "nota",
   "nombre": "verificaciones",
   "grado_entrada": 6,
   "grado_salida": 2
  },
  {
   "id": "nota:validacion/INFORME_VALIDACION.md",
   "tipo": "nota",
   "nombre": "INFORME_VALIDACION",
   "grado_entrada": 2,
   "grado_salida": 8
  },
  {
   "id": "nota:00_sistema/plantillas/Plantilla - Bitacora.md",
   "tipo": "nota",
   "nombre": "Plantilla - Bitacora",
   "grado_entrada": 1,
   "grado_salida": 1
  },
  {
   "id": "nota:00_sistema/plantillas/Plantilla - Decision.md",
   "tipo": "nota",
   "nombre": "Plantilla - Decision",
   "grado_entrada": 1,
   "grado_salida": 1
  },
  {
   "id": "nota:00_sistema/plantillas/Plantilla - Nota de analisis.md",
   "tipo": "nota",
   "nombre": "Plantilla - Nota de analisis",
   "grado_entrada": 1,
   "grado_salida": 0
  },
  {
   "id": "nota:00_sistema/plantillas/Plantilla - Riesgo o hallazgo.md",
   "tipo": "nota",
   "nombre": "Plantilla - Riesgo o hallazgo",
   "grado_entrada": 1,
   "grado_salida": 1
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_Agenda.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_Agenda",
   "grado_entrada": 2,
   "grado_salida": 3
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_Banco.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_Banco",
   "grado_entrada": 5,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_Cadena.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_Cadena",
   "grado_entrada": 2,
   "grado_salida": 3
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_Ciudad.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_Ciudad",
   "grado_entrada": 6,
   "grado_salida": 3
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_Cliente",
   "grado_entrada": 20,
   "grado_salida": 22
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_CondicionVenta.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_CondicionVenta",
   "grado_entrada": 5,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_Impuesto.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_Impuesto",
   "grado_entrada": 10,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_Marca.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_Marca",
   "grado_entrada": 5,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_Producto",
   "grado_entrada": 15,
   "grado_salida": 11
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_Propietario.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_Propietario",
   "grado_entrada": 1,
   "grado_salida": 3
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_Proveedor",
   "grado_entrada": 11,
   "grado_salida": 10
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_ProveedorEgreso.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_ProveedorEgreso",
   "grado_entrada": 3,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_Raza.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_Raza",
   "grado_entrada": 1,
   "grado_salida": 3
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_Repartidor.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_Repartidor",
   "grado_entrada": 3,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_Timbrado.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_Timbrado",
   "grado_entrada": 4,
   "grado_salida": 3
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_TipoAjusteNegativo.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_TipoAjusteNegativo",
   "grado_entrada": 2,
   "grado_salida": 3
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_TipoAjustePositivo.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_TipoAjustePositivo",
   "grado_entrada": 3,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_TipoCliente.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_TipoCliente",
   "grado_entrada": 2,
   "grado_salida": 3
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_TipoEgreso.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_TipoEgreso",
   "grado_entrada": 5,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_TipoEgresoIngreso.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_TipoEgresoIngreso",
   "grado_entrada": 2,
   "grado_salida": 3
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_TipoEnvase.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_TipoEnvase",
   "grado_entrada": 3,
   "grado_salida": 3
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_TipoGrupoEgreso.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_TipoGrupoEgreso",
   "grado_entrada": 5,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_TipoProducto.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_TipoProducto",
   "grado_entrada": 5,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_Vendedor.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_Vendedor",
   "grado_entrada": 6,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-M_ZonaVenta.md",
   "tipo": "nota",
   "nombre": "PV-TAB-M_ZonaVenta",
   "grado_entrada": 2,
   "grado_salida": 3
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-S_Diccionario.md",
   "tipo": "nota",
   "nombre": "PV-TAB-S_Diccionario",
   "grado_entrada": 1,
   "grado_salida": 3
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-S_Formulario.md",
   "tipo": "nota",
   "nombre": "PV-TAB-S_Formulario",
   "grado_entrada": 2,
   "grado_salida": 3
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-S_Parametro.md",
   "tipo": "nota",
   "nombre": "PV-TAB-S_Parametro",
   "grado_entrada": 1,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-S_Permiso.md",
   "tipo": "nota",
   "nombre": "PV-TAB-S_Permiso",
   "grado_entrada": 1,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-S_RegistroBorrado.md",
   "tipo": "nota",
   "nombre": "PV-TAB-S_RegistroBorrado",
   "grado_entrada": 2,
   "grado_salida": 3
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-S_Reporte.md",
   "tipo": "nota",
   "nombre": "PV-TAB-S_Reporte",
   "grado_entrada": 1,
   "grado_salida": 3
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "nota",
   "nombre": "PV-TAB-S_Usuario",
   "grado_entrada": 63,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_AjusteNegativo.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_AjusteNegativo",
   "grado_entrada": 4,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_AjusteNegativoDetalle.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_AjusteNegativoDetalle",
   "grado_entrada": 1,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_AjustePositivo.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_AjustePositivo",
   "grado_entrada": 5,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_AjustePositivoDetalle.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_AjustePositivoDetalle",
   "grado_entrada": 2,
   "grado_salida": 7
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_Arqueo.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_Arqueo",
   "grado_entrada": 7,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_DevolucionCliente.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_DevolucionCliente",
   "grado_entrada": 4,
   "grado_salida": 7
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_DevolucionClienteDetalle.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_DevolucionClienteDetalle",
   "grado_entrada": 2,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_EgresoIngreso.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_EgresoIngreso",
   "grado_entrada": 2,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_FacturaCliente",
   "grado_entrada": 15,
   "grado_salida": 18
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_FacturaClienteCuota",
   "grado_entrada": 9,
   "grado_salida": 10
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_FacturaClienteDetalle",
   "grado_entrada": 10,
   "grado_salida": 14
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_FacturaProveedor",
   "grado_entrada": 9,
   "grado_salida": 9
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedorDetalle.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_FacturaProveedorDetalle",
   "grado_entrada": 5,
   "grado_salida": 9
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoCliente.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_NotaCreditoCliente",
   "grado_entrada": 8,
   "grado_salida": 9
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoClienteDetalle.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_NotaCreditoClienteDetalle",
   "grado_entrada": 4,
   "grado_salida": 9
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedor.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_NotaCreditoProveedor",
   "grado_entrada": 5,
   "grado_salida": 7
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedorDetalle.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_NotaCreditoProveedorDetalle",
   "grado_entrada": 2,
   "grado_salida": 7
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_OtroEgreso.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_OtroEgreso",
   "grado_entrada": 5,
   "grado_salida": 9
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_PagoCliente",
   "grado_entrada": 14,
   "grado_salida": 13
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_PagoClienteCheque.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_PagoClienteCheque",
   "grado_entrada": 4,
   "grado_salida": 8
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_PagoClienteFactura",
   "grado_entrada": 7,
   "grado_salida": 11
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_PagoClienteNotaCredito.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_PagoClienteNotaCredito",
   "grado_entrada": 4,
   "grado_salida": 8
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_PagoProveedor",
   "grado_entrada": 10,
   "grado_salida": 10
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorCheque.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_PagoProveedorCheque",
   "grado_entrada": 2,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorFactura.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_PagoProveedorFactura",
   "grado_entrada": 5,
   "grado_salida": 9
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorNotaCredito.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_PagoProveedorNotaCredito",
   "grado_entrada": 3,
   "grado_salida": 7
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_Presupuesto.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_Presupuesto",
   "grado_entrada": 4,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/tablas/PV-TAB-T_PresupuestoDetalle.md",
   "tipo": "nota",
   "nombre": "PV-TAB-T_PresupuestoDetalle",
   "grado_entrada": 1,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_Arqueo.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_Arqueo",
   "grado_entrada": 4,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_ArqueoIE.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_ArqueoIE",
   "grado_entrada": 4,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_Cuota.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_Cuota",
   "grado_entrada": 3,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_DevolucionClienteDetalle.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_DevolucionClienteDetalle",
   "grado_entrada": 6,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_Egreso.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_Egreso",
   "grado_entrada": 8,
   "grado_salida": 9
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_EgresoFacturaProveedor.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_EgresoFacturaProveedor",
   "grado_entrada": 5,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_EgresoOtroEgreso.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_EgresoOtroEgreso",
   "grado_entrada": 4,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorCheque.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_EgresoPagoProveedorCheque",
   "grado_entrada": 6,
   "grado_salida": 7
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorEfectivo.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_EgresoPagoProveedorEfectivo",
   "grado_entrada": 5,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorNotaCredito.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_EgresoPagoProveedorNotaCredito",
   "grado_entrada": 7,
   "grado_salida": 8
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FacturaCliente",
   "grado_entrada": 14,
   "grado_salida": 14
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuota.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FacturaClienteCuota",
   "grado_entrada": 6,
   "grado_salida": 7
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaDiasAtraso.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FacturaClienteCuotaDiasAtraso",
   "grado_entrada": 5,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaIntereses.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FacturaClienteCuotaIntereses",
   "grado_entrada": 5,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteDetalle.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FacturaClienteDetalle",
   "grado_entrada": 3,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteDetalleP.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FacturaClienteDetalleP",
   "grado_entrada": 4,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FacturaClienteIVA",
   "grado_entrada": 4,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA105.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FacturaClienteIVA105",
   "grado_entrada": 6,
   "grado_salida": 7
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FacturaClientePago.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FacturaClientePago",
   "grado_entrada": 4,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteProducto.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FacturaClienteProducto",
   "grado_entrada": 5,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteSaldo.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FacturaClienteSaldo",
   "grado_entrada": 6,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoIG.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FacturaNotaCreditoIG",
   "grado_entrada": 5,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoOtroEgreso.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FacturaNotaCreditoOtroEgreso",
   "grado_entrada": 4,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FacturaProveedor",
   "grado_entrada": 9,
   "grado_salida": 10
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorDetalle.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FacturaProveedorDetalle",
   "grado_entrada": 3,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorPago.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FacturaProveedorPago",
   "grado_entrada": 3,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorSaldo.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FacturaProveedorSaldo",
   "grado_entrada": 5,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialAjustePositivo.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FiltroEspecialAjustePositivo",
   "grado_entrada": 5,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FiltroEspecialFacturaCliente",
   "grado_entrada": 10,
   "grado_salida": 11
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FiltroEspecialFacturaProveedor",
   "grado_entrada": 9,
   "grado_salida": 10
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoCliente.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FiltroEspecialPagoCliente",
   "grado_entrada": 5,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoProveedor.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_FiltroEspecialPagoProveedor",
   "grado_entrada": 5,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_Ingreso.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_Ingreso",
   "grado_entrada": 8,
   "grado_salida": 9
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_IngresoDevolucionCliente.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_IngresoDevolucionCliente",
   "grado_entrada": 5,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_IngresoEgreso.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_IngresoEgreso",
   "grado_entrada": 4,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_IngresoFacturaCliente.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_IngresoFacturaCliente",
   "grado_entrada": 5,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteCheque.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_IngresoPagoClienteCheque",
   "grado_entrada": 6,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteEfectivo.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_IngresoPagoClienteEfectivo",
   "grado_entrada": 5,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteNotaCredito.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_IngresoPagoClienteNotaCredito",
   "grado_entrada": 7,
   "grado_salida": 8
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoCliente.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_NotaCreditoCliente",
   "grado_entrada": 6,
   "grado_salida": 7
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_NotaCreditoClienteIVA",
   "grado_entrada": 4,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA105.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_NotaCreditoClienteIVA105",
   "grado_entrada": 7,
   "grado_salida": 9
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteProducto.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_NotaCreditoClienteProducto",
   "grado_entrada": 7,
   "grado_salida": 7
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoProveedor.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_NotaCreditoProveedor",
   "grado_entrada": 5,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_OtroEgreso.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_OtroEgreso",
   "grado_entrada": 8,
   "grado_salida": 8
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_OtroEgresoIG.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_OtroEgresoIG",
   "grado_entrada": 4,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCheque.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_PagoClienteCheque",
   "grado_entrada": 4,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCompleto.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_PagoClienteCompleto",
   "grado_entrada": 5,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCQ.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_PagoClienteCQ",
   "grado_entrada": 5,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_PagoClienteEF.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_PagoClienteEF",
   "grado_entrada": 3,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFactura.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_PagoClienteFactura",
   "grado_entrada": 6,
   "grado_salida": 7
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFacturaA.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_PagoClienteFacturaA",
   "grado_entrada": 4,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFC.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_PagoClienteFC",
   "grado_entrada": 4,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_PagoClienteNC.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_PagoClienteNC",
   "grado_entrada": 4,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_PagoClienteNotaCredito.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_PagoClienteNotaCredito",
   "grado_entrada": 3,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFactura.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_PagoProveedorFactura",
   "grado_entrada": 4,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFacturaA.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_PagoProveedorFacturaA",
   "grado_entrada": 4,
   "grado_salida": 5
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorNotaCredito.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_PagoProveedorNotaCredito",
   "grado_entrada": 3,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_TipoEgreso.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_TipoEgreso",
   "grado_entrada": 4,
   "grado_salida": 4
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoIVA.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_UnionFacturaNotaCreditoIVA",
   "grado_entrada": 4,
   "grado_salida": 6
  },
  {
   "id": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoProducto.md",
   "tipo": "nota",
   "nombre": "PV-VIS-V_UnionFacturaNotaCreditoProducto",
   "grado_entrada": 4,
   "grado_salida": 4
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-AccesoLogin.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-AccesoLogin",
   "grado_entrada": 2,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-AccesoLoginEJECTUASQL.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-AccesoLoginEJECTUASQL",
   "grado_entrada": 2,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-AcercaDe.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-AcercaDe",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-AumeDismPrecios.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-AumeDismPrecios",
   "grado_entrada": 2,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-A_ElegirMoviFech.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-A_ElegirMoviFech",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-A_ElegirPDesc.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-A_ElegirPDesc",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-A_ElegirPDesc2.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-A_ElegirPDesc2",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-A_InputBox.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-A_InputBox",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-A_InputBox1.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-A_InputBox1",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-A_ModifarDicc.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-A_ModifarDicc",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-A_MsgBox2.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-A_MsgBox2",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-cJSONScript.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-cJSONScript",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-ClSeAdmi.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-ClSeAdmi",
   "grado_entrada": 2,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-ClSeCamb.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-ClSeCamb",
   "grado_entrada": 2,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-ClsQrCode.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-ClsQrCode",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-CodigoBarra.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-CodigoBarra",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-Contraseña.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-Contraseña",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-cStringBuilder.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-cStringBuilder",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-DBBynary.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-DBBynary",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-EditarRegistro.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-EditarRegistro",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-EditarTexto.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-EditarTexto",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-EstaFeHr.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-EstaFeHr",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-frmBackRest.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-frmBackRest",
   "grado_entrada": 2,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-frmCardView.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-frmCardView",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-frmColor.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-frmColor",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-frmFind.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-frmFind",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-frmFindForm.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-frmFindForm",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-frmFoto.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-frmFoto",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-frmGenerarCodigoBarra.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-frmGenerarCodigoBarra",
   "grado_entrada": 2,
   "grado_salida": 3
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-frmGroupBy.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-frmGroupBy",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-frmPrintPreview.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-frmPrintPreview",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-frmqry.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-frmqry",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-frmShowfields.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-frmShowfields",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-frmSort.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-frmSort",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-frmSummary.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-frmSummary",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-frmTableview.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-frmTableview",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-GenerarFacturas.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-GenerarFacturas",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-Grafico.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-Grafico",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-InfoBarr.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-InfoBarr",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-InfoComu.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-InfoComu",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-InfoComuFech.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-InfoComuFech",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-InfoGrafAño.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-InfoGrafAño",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-InfoNroDesdeHasta.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-InfoNroDesdeHasta",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-InfoPart2Fech.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-InfoPart2Fech",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-InfoPart3Fech.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-InfoPart3Fech",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-InfoPartFech.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-InfoPartFech",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-InfoPresGraf.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-InfoPresGraf",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-InfoStockPrecio.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-InfoStockPrecio",
   "grado_entrada": 1,
   "grado_salida": 3
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-IngrContraseña.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-IngrContraseña",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-JanusCADTbar.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-JanusCADTbar",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-JSON.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-JSON",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-MantDicc.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-MantDicc",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-MantGral.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-MantGral",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-MantGralRR.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-MantGralRR",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-MdlWebCam.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-MdlWebCam",
   "grado_entrada": 2,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-MenuPrin.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-MenuPrin",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-ModuloAuxiliar.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-ModuloAuxiliar",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-ModuloPrincipal.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-ModuloPrincipal",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-M_PlantillaTexto.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-M_PlantillaTexto",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-M_ProductoCombo.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-M_ProductoCombo",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-M_ProductoCompuesto.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-M_ProductoCompuesto",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-M_ProductoDetalle.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-M_ProductoDetalle",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-M_Tarea.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-M_Tarea",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-New_Funciones.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-New_Funciones",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-NuevoRegistro.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-NuevoRegistro",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-PantInic.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-PantInic",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_AjusteNegativo.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_AjusteNegativo",
   "grado_entrada": 2,
   "grado_salida": 3
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_AjustePositivo.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_AjustePositivo",
   "grado_entrada": 2,
   "grado_salida": 3
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_Arqueo.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_Arqueo",
   "grado_entrada": 3,
   "grado_salida": 3
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_ArqueoAD.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_ArqueoAD",
   "grado_entrada": 2,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_Cheque.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_Cheque",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_DevolucionCliente.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_DevolucionCliente",
   "grado_entrada": 3,
   "grado_salida": 3
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaCliente.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_FacturaCliente",
   "grado_entrada": 4,
   "grado_salida": 3
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaClienteCuota.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_FacturaClienteCuota",
   "grado_entrada": 3,
   "grado_salida": 3
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaClienteDetalleCompuesto.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_FacturaClienteDetalleCompuesto",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaClientePlantillaTexto.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_FacturaClientePlantillaTexto",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaClienteTipoPago.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_FacturaClienteTipoPago",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaCompraCliente.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_FacturaCompraCliente",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaProveedor.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_FacturaProveedor",
   "grado_entrada": 3,
   "grado_salida": 3
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_Importacion.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_Importacion",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_Inventario.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_Inventario",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_LibroBanco.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_LibroBanco",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_MultiSeleccion.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_MultiSeleccion",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_MultiSeleccionCliente.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_MultiSeleccionCliente",
   "grado_entrada": 1,
   "grado_salida": 3
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_MultiSeleccionSB.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_MultiSeleccionSB",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaCreditoCliente.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_NotaCreditoCliente",
   "grado_entrada": 3,
   "grado_salida": 3
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaCreditoProveedor.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_NotaCreditoProveedor",
   "grado_entrada": 4,
   "grado_salida": 3
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaRemision.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_NotaRemision",
   "grado_entrada": 2,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaRemisionDetalleSerial.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_NotaRemisionDetalleSerial",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_OrdenCompra.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_OrdenCompra",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_OrdenPago.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_OrdenPago",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_OtroEgreso.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_OtroEgreso",
   "grado_entrada": 3,
   "grado_salida": 3
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_PagoCliente.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_PagoCliente",
   "grado_entrada": 3,
   "grado_salida": 3
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_PagoCliente2.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_PagoCliente2",
   "grado_entrada": 2,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_PagoProveedor.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_PagoProveedor",
   "grado_entrada": 3,
   "grado_salida": 3
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_Prestamo.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_Prestamo",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_Presupuesto.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_Presupuesto",
   "grado_entrada": 3,
   "grado_salida": 3
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_PresupuestoFoto1.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_PresupuestoFoto1",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_PresupuestoFoto2.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_PresupuestoFoto2",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_Produccion.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_Produccion",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_ProductoCosto.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_ProductoCosto",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_ReciboEquipo.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_ReciboEquipo",
   "grado_entrada": 2,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_ResumenCobranza.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_ResumenCobranza",
   "grado_entrada": 2,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_ResumenFactura.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_ResumenFactura",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_Transferencia.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_Transferencia",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-T_Viaje.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-T_Viaje",
   "grado_entrada": 2,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-V_Cocina.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-V_Cocina",
   "grado_entrada": 2,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-V_FiltroEspecial.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-V_FiltroEspecial",
   "grado_entrada": 1,
   "grado_salida": 2
  },
  {
   "id": "nota:05_ejecutable/objetos/PV-OBJ-V_VehiHist.md",
   "tipo": "nota",
   "nombre": "PV-OBJ-V_VehiHist",
   "grado_entrada": 2,
   "grado_salida": 2
  }
 ],
 "aristas": [
  {
   "origen": "art:rar",
   "destino": "bd:PUNTOV",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "7-Zip: PUNTOV_Data.MDF / PUNTOV_Log.LDF"
  },
  {
   "origen": "art:ini",
   "destino": "bd:PUNTOV",
   "tipo": "configura_conexion",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "claves SERVIDOR/CATALOG"
  },
  {
   "origen": "art:ini-local",
   "destino": "bd:PUNTOV",
   "tipo": "configura_conexion",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "claves SERVIDOR/CATALOG"
  },
  {
   "origen": "art:ini-remoto",
   "destino": "bd:PUNTOV",
   "tipo": "configura_conexion",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "claves SERVIDOR/CATALOG"
  },
  {
   "origen": "art:exe",
   "destino": "art:ini",
   "tipo": "lee_configuracion",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "cadena \\aBase.ini @0x794d8"
  },
  {
   "origen": "art:exe",
   "destino": "bd:PUNTOV",
   "tipo": "se_conecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "cadenas Provider=… Initial Catalog=PUNTOV"
  },
  {
   "origen": "art:repo",
   "destino": "art:exe",
   "tipo": "versiona",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "git ls-tree HEAD"
  },
  {
   "origen": "art:repo",
   "destino": "art:rar",
   "tipo": "versiona",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "git ls-tree HEAD"
  },
  {
   "origen": "art:repo",
   "destino": "art:ini-remoto",
   "tipo": "versiona",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "git ls-tree HEAD"
  },
  {
   "origen": "art:exe",
   "destino": "ext:DAVORIO",
   "tipo": "credencial_embebida",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "PuntoV.exe@0xae050"
  },
  {
   "origen": "art:exe",
   "destino": "ext:servicios-web",
   "tipo": "usa_http",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_cadenas.md → urls"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_Agenda",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_Banco",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_Cadena",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_Ciudad",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_Cliente",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_CondicionVenta",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_Impuesto",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_Marca",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_Producto",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_Propietario",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_Proveedor",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_ProveedorEgreso",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_Raza",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_Repartidor",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_Timbrado",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_TipoAjusteNegativo",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_TipoAjustePositivo",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_TipoCliente",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_TipoEgreso",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_TipoEgresoIngreso",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_TipoEnvase",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_TipoGrupoEgreso",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_TipoProducto",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_Vendedor",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:M_ZonaVenta",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:S_Diccionario",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:S_Formulario",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:S_Parametro",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:S_Permiso",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:S_RegistroBorrado",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:S_Reporte",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:S_Usuario",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_AjusteNegativo",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_AjusteNegativoDetalle",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_AjustePositivo",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_AjustePositivoDetalle",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_Arqueo",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_DevolucionCliente",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_DevolucionClienteDetalle",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_EgresoIngreso",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_FacturaCliente",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_FacturaClienteCuota",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_FacturaClienteDetalle",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_FacturaProveedor",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_FacturaProveedorDetalle",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_NotaCreditoCliente",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_NotaCreditoClienteDetalle",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_NotaCreditoProveedor",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_NotaCreditoProveedorDetalle",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_OtroEgreso",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_PagoCliente",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_PagoClienteCheque",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_PagoClienteFactura",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_PagoClienteNotaCredito",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_PagoProveedor",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_PagoProveedorCheque",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_PagoProveedorFactura",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_PagoProveedorNotaCredito",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_Presupuesto",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "tab:T_PresupuestoDetalle",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "filas.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_Arqueo",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_ArqueoIE",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_Cuota",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_DevolucionClienteDetalle",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_Egreso",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_EgresoFacturaProveedor",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_EgresoOtroEgreso",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_EgresoPagoProveedorCheque",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_EgresoPagoProveedorEfectivo",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_EgresoPagoProveedorNotaCredito",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FacturaCliente",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FacturaClienteCuota",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FacturaClienteCuotaDiasAtraso",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FacturaClienteCuotaIntereses",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FacturaClienteDetalle",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FacturaClienteDetalleP",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FacturaClienteIVA",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FacturaClienteIVA105",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FacturaClientePago",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FacturaClienteProducto",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FacturaClienteSaldo",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FacturaNotaCreditoIG",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FacturaNotaCreditoOtroEgreso",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FacturaProveedor",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FacturaProveedorDetalle",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FacturaProveedorPago",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FacturaProveedorSaldo",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FiltroEspecialAjustePositivo",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FiltroEspecialFacturaCliente",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FiltroEspecialFacturaProveedor",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FiltroEspecialPagoCliente",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_FiltroEspecialPagoProveedor",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_Ingreso",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_IngresoDevolucionCliente",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_IngresoEgreso",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_IngresoFacturaCliente",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_IngresoPagoClienteCheque",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_IngresoPagoClienteEfectivo",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_IngresoPagoClienteNotaCredito",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_NotaCreditoCliente",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_NotaCreditoClienteIVA",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_NotaCreditoClienteIVA105",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_NotaCreditoClienteProducto",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_NotaCreditoProveedor",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_OtroEgreso",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_OtroEgresoIG",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_PagoClienteCQ",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_PagoClienteCheque",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_PagoClienteCompleto",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_PagoClienteEF",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_PagoClienteFC",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_PagoClienteFactura",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_PagoClienteFacturaA",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_PagoClienteNC",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_PagoClienteNotaCredito",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_PagoProveedorFactura",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_PagoProveedorFacturaA",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_PagoProveedorNotaCredito",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_TipoEgreso",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_UnionFacturaNotaCreditoIVA",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "bd:PUNTOV",
   "destino": "vis:V_UnionFacturaNotaCreditoProducto",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "objetos.md"
  },
  {
   "origen": "tab:M_Agenda",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_Banco",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_Cadena",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_Ciudad",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_Cliente",
   "destino": "tab:M_Ciudad",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdCiudad = PK destino"
  },
  {
   "origen": "tab:M_Cliente",
   "destino": "tab:M_Cadena",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdCadena = PK destino"
  },
  {
   "origen": "tab:M_Cliente",
   "destino": "tab:M_Vendedor",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdVendedor = PK destino"
  },
  {
   "origen": "tab:M_Cliente",
   "destino": "tab:M_Repartidor",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdRepartidor = PK destino"
  },
  {
   "origen": "tab:M_Cliente",
   "destino": "tab:M_ZonaVenta",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdZonaVenta = PK destino"
  },
  {
   "origen": "tab:M_Cliente",
   "destino": "tab:M_TipoCliente",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdTipoCliente = PK destino"
  },
  {
   "origen": "tab:M_Cliente",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_CondicionVenta",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_Impuesto",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_Marca",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_Producto",
   "destino": "tab:M_Impuesto",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdImpuesto = PK destino"
  },
  {
   "origen": "tab:M_Producto",
   "destino": "tab:M_Marca",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdMarca = PK destino"
  },
  {
   "origen": "tab:M_Producto",
   "destino": "tab:M_TipoProducto",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdTipoProducto = PK destino"
  },
  {
   "origen": "tab:M_Producto",
   "destino": "tab:M_TipoEnvase",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdTipoEnvase = PK destino"
  },
  {
   "origen": "tab:M_Producto",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_Propietario",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_Proveedor",
   "destino": "tab:M_Ciudad",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdCiudad = PK destino"
  },
  {
   "origen": "tab:M_Proveedor",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_ProveedorEgreso",
   "destino": "tab:M_Ciudad",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdCiudad = PK destino"
  },
  {
   "origen": "tab:M_ProveedorEgreso",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_Raza",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_Repartidor",
   "destino": "tab:M_Ciudad",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdCiudad = PK destino"
  },
  {
   "origen": "tab:M_Repartidor",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_Timbrado",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_TipoAjusteNegativo",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_TipoAjustePositivo",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_TipoCliente",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_TipoEgreso",
   "destino": "tab:M_TipoGrupoEgreso",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdTipoGrupoEgreso = PK destino"
  },
  {
   "origen": "tab:M_TipoEgreso",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_TipoEgresoIngreso",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_TipoEnvase",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_TipoGrupoEgreso",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_TipoProducto",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_Vendedor",
   "destino": "tab:M_Ciudad",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdCiudad = PK destino"
  },
  {
   "origen": "tab:M_Vendedor",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:M_ZonaVenta",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:S_Diccionario",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:S_Formulario",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:S_Parametro",
   "destino": "tab:M_Timbrado",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdTimbrado = PK destino"
  },
  {
   "origen": "tab:S_Parametro",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:S_Permiso",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:S_Permiso",
   "destino": "tab:S_Formulario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdFormulario = PK destino"
  },
  {
   "origen": "tab:S_RegistroBorrado",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:S_Reporte",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_AjusteNegativo",
   "destino": "tab:M_TipoAjusteNegativo",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdTipoAjusteNegativo = PK destino"
  },
  {
   "origen": "tab:T_AjusteNegativo",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_AjusteNegativoDetalle",
   "destino": "tab:T_AjusteNegativo",
   "tipo": "referencia_fk",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "claves_foraneas.md (IdAjusteNegativo)"
  },
  {
   "origen": "tab:T_AjusteNegativoDetalle",
   "destino": "tab:M_Producto",
   "tipo": "referencia_fk",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "claves_foraneas.md (IdProducto)"
  },
  {
   "origen": "tab:T_AjusteNegativoDetalle",
   "destino": "tab:M_Impuesto",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdImpuesto = PK destino"
  },
  {
   "origen": "tab:T_AjusteNegativoDetalle",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_AjustePositivo",
   "destino": "tab:M_TipoAjustePositivo",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdTipoAjustePositivo = PK destino"
  },
  {
   "origen": "tab:T_AjustePositivo",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_AjustePositivoDetalle",
   "destino": "tab:T_AjustePositivo",
   "tipo": "referencia_fk",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "claves_foraneas.md (IdAjustePositivo)"
  },
  {
   "origen": "tab:T_AjustePositivoDetalle",
   "destino": "tab:M_Producto",
   "tipo": "referencia_fk",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "claves_foraneas.md (IdProducto)"
  },
  {
   "origen": "tab:T_AjustePositivoDetalle",
   "destino": "tab:M_Impuesto",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdImpuesto = PK destino"
  },
  {
   "origen": "tab:T_AjustePositivoDetalle",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_Arqueo",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_DevolucionCliente",
   "destino": "tab:M_Cliente",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdCliente = PK destino"
  },
  {
   "origen": "tab:T_DevolucionCliente",
   "destino": "tab:M_Vendedor",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdVendedor = PK destino"
  },
  {
   "origen": "tab:T_DevolucionCliente",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_DevolucionClienteDetalle",
   "destino": "tab:T_DevolucionCliente",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdDevolucionCliente = PK destino"
  },
  {
   "origen": "tab:T_DevolucionClienteDetalle",
   "destino": "tab:M_Producto",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdProducto = PK destino"
  },
  {
   "origen": "tab:T_DevolucionClienteDetalle",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_EgresoIngreso",
   "destino": "tab:M_TipoEgresoIngreso",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdTipoEgresoIngreso = PK destino"
  },
  {
   "origen": "tab:T_EgresoIngreso",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_FacturaCliente",
   "destino": "tab:M_Cliente",
   "tipo": "referencia_fk",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "claves_foraneas.md (IdCliente)"
  },
  {
   "origen": "tab:T_FacturaCliente",
   "destino": "tab:M_CondicionVenta",
   "tipo": "referencia_fk",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "claves_foraneas.md (IdCondicionVenta)"
  },
  {
   "origen": "tab:T_FacturaCliente",
   "destino": "tab:M_Vendedor",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdVendedor = PK destino"
  },
  {
   "origen": "tab:T_FacturaCliente",
   "destino": "tab:M_Repartidor",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdRepartidor = PK destino"
  },
  {
   "origen": "tab:T_FacturaCliente",
   "destino": "tab:M_Timbrado",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdTimbrado = PK destino"
  },
  {
   "origen": "tab:T_FacturaCliente",
   "destino": "tab:T_Arqueo",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdArqueo = PK destino"
  },
  {
   "origen": "tab:T_FacturaCliente",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_FacturaClienteCuota",
   "destino": "tab:T_FacturaCliente",
   "tipo": "referencia_fk",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "claves_foraneas.md (IdFacturaCliente)"
  },
  {
   "origen": "tab:T_FacturaClienteCuota",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_FacturaClienteDetalle",
   "destino": "tab:T_FacturaCliente",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdFacturaCliente = PK destino"
  },
  {
   "origen": "tab:T_FacturaClienteDetalle",
   "destino": "tab:M_Producto",
   "tipo": "referencia_fk",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "claves_foraneas.md (IdProducto)"
  },
  {
   "origen": "tab:T_FacturaClienteDetalle",
   "destino": "tab:M_Impuesto",
   "tipo": "referencia_fk",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "claves_foraneas.md (IdImpuesto)"
  },
  {
   "origen": "tab:T_FacturaClienteDetalle",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_FacturaProveedor",
   "destino": "tab:M_Proveedor",
   "tipo": "referencia_fk",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "claves_foraneas.md (IdProveedor)"
  },
  {
   "origen": "tab:T_FacturaProveedor",
   "destino": "tab:M_CondicionVenta",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdCondicionVenta = PK destino"
  },
  {
   "origen": "tab:T_FacturaProveedor",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_FacturaProveedorDetalle",
   "destino": "tab:T_FacturaProveedor",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdFacturaProveedor = PK destino"
  },
  {
   "origen": "tab:T_FacturaProveedorDetalle",
   "destino": "tab:M_Producto",
   "tipo": "referencia_fk",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "claves_foraneas.md (IdProducto)"
  },
  {
   "origen": "tab:T_FacturaProveedorDetalle",
   "destino": "tab:M_Impuesto",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdImpuesto = PK destino"
  },
  {
   "origen": "tab:T_FacturaProveedorDetalle",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_NotaCreditoCliente",
   "destino": "tab:M_Cliente",
   "tipo": "referencia_fk",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "claves_foraneas.md (IdCliente)"
  },
  {
   "origen": "tab:T_NotaCreditoCliente",
   "destino": "tab:T_FacturaCliente",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdFacturaCliente = PK destino"
  },
  {
   "origen": "tab:T_NotaCreditoCliente",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_NotaCreditoClienteDetalle",
   "destino": "tab:T_NotaCreditoCliente",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdNotaCreditoCliente = PK destino"
  },
  {
   "origen": "tab:T_NotaCreditoClienteDetalle",
   "destino": "tab:M_Producto",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdProducto = PK destino"
  },
  {
   "origen": "tab:T_NotaCreditoClienteDetalle",
   "destino": "tab:M_Impuesto",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdImpuesto = PK destino"
  },
  {
   "origen": "tab:T_NotaCreditoClienteDetalle",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_NotaCreditoProveedor",
   "destino": "tab:M_Proveedor",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdProveedor = PK destino"
  },
  {
   "origen": "tab:T_NotaCreditoProveedor",
   "destino": "tab:T_FacturaProveedor",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdFacturaProveedor = PK destino"
  },
  {
   "origen": "tab:T_NotaCreditoProveedor",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_NotaCreditoProveedorDetalle",
   "destino": "tab:T_NotaCreditoProveedor",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdNotaCreditoProveedor = PK destino"
  },
  {
   "origen": "tab:T_NotaCreditoProveedorDetalle",
   "destino": "tab:M_Producto",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdProducto = PK destino"
  },
  {
   "origen": "tab:T_NotaCreditoProveedorDetalle",
   "destino": "tab:M_Impuesto",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdImpuesto = PK destino"
  },
  {
   "origen": "tab:T_NotaCreditoProveedorDetalle",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_OtroEgreso",
   "destino": "tab:M_ProveedorEgreso",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdProveedorEgreso = PK destino"
  },
  {
   "origen": "tab:T_OtroEgreso",
   "destino": "tab:M_TipoEgreso",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdTipoEgreso = PK destino"
  },
  {
   "origen": "tab:T_OtroEgreso",
   "destino": "tab:T_Arqueo",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdArqueo = PK destino"
  },
  {
   "origen": "tab:T_OtroEgreso",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_PagoCliente",
   "destino": "tab:M_Cliente",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdCliente = PK destino"
  },
  {
   "origen": "tab:T_PagoCliente",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_PagoClienteCheque",
   "destino": "tab:T_PagoCliente",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdPagoCliente = PK destino"
  },
  {
   "origen": "tab:T_PagoClienteCheque",
   "destino": "tab:M_Banco",
   "tipo": "referencia_fk",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "claves_foraneas.md (IdBanco)"
  },
  {
   "origen": "tab:T_PagoClienteCheque",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_PagoClienteFactura",
   "destino": "tab:T_PagoCliente",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdPagoCliente = PK destino"
  },
  {
   "origen": "tab:T_PagoClienteFactura",
   "destino": "tab:T_FacturaCliente",
   "tipo": "referencia_fk",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "claves_foraneas.md (IdFacturaCliente)"
  },
  {
   "origen": "tab:T_PagoClienteFactura",
   "destino": "tab:T_FacturaClienteCuota",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdFacturaClienteCuota = PK destino"
  },
  {
   "origen": "tab:T_PagoClienteFactura",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_PagoClienteNotaCredito",
   "destino": "tab:T_PagoCliente",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdPagoCliente = PK destino"
  },
  {
   "origen": "tab:T_PagoClienteNotaCredito",
   "destino": "tab:T_NotaCreditoCliente",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdNotaCreditoCliente = PK destino"
  },
  {
   "origen": "tab:T_PagoClienteNotaCredito",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_PagoProveedor",
   "destino": "tab:M_Proveedor",
   "tipo": "referencia_fk",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "claves_foraneas.md (IdProveedor)"
  },
  {
   "origen": "tab:T_PagoProveedor",
   "destino": "tab:T_Arqueo",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdArqueo = PK destino"
  },
  {
   "origen": "tab:T_PagoProveedor",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_PagoProveedorCheque",
   "destino": "tab:T_PagoProveedor",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdPagoProveedor = PK destino"
  },
  {
   "origen": "tab:T_PagoProveedorCheque",
   "destino": "tab:M_Banco",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdBanco = PK destino"
  },
  {
   "origen": "tab:T_PagoProveedorCheque",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_PagoProveedorFactura",
   "destino": "tab:T_PagoProveedor",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdPagoProveedor = PK destino"
  },
  {
   "origen": "tab:T_PagoProveedorFactura",
   "destino": "tab:T_FacturaProveedor",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdFacturaProveedor = PK destino"
  },
  {
   "origen": "tab:T_PagoProveedorFactura",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_PagoProveedorNotaCredito",
   "destino": "tab:T_PagoProveedor",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdPagoProveedor = PK destino"
  },
  {
   "origen": "tab:T_PagoProveedorNotaCredito",
   "destino": "tab:T_NotaCreditoProveedor",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdNotaCreditoProveedor = PK destino"
  },
  {
   "origen": "tab:T_PagoProveedorNotaCredito",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_Presupuesto",
   "destino": "tab:M_Cliente",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdCliente = PK destino"
  },
  {
   "origen": "tab:T_Presupuesto",
   "destino": "tab:M_Vendedor",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdVendedor = PK destino"
  },
  {
   "origen": "tab:T_Presupuesto",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "tab:T_PresupuestoDetalle",
   "destino": "tab:T_Presupuesto",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdPresupuesto = PK destino"
  },
  {
   "origen": "tab:T_PresupuestoDetalle",
   "destino": "tab:M_Producto",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdProducto = PK destino"
  },
  {
   "origen": "tab:T_PresupuestoDetalle",
   "destino": "tab:M_Impuesto",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdImpuesto = PK destino"
  },
  {
   "origen": "tab:T_PresupuestoDetalle",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_implicita",
   "estado": "INFERIDA",
   "confianza": "media",
   "evidencia": "columna IdUsuario = PK destino"
  },
  {
   "origen": "vis:V_Arqueo",
   "destino": "tab:S_Usuario",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_Arqueo",
   "destino": "tab:T_Arqueo",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_ArqueoIE",
   "destino": "vis:V_FacturaCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_ArqueoIE",
   "destino": "vis:V_OtroEgreso",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_Cuota",
   "destino": "tab:T_FacturaCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_Cuota",
   "destino": "tab:T_FacturaClienteCuota",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_DevolucionClienteDetalle",
   "destino": "tab:T_DevolucionCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_DevolucionClienteDetalle",
   "destino": "tab:T_DevolucionClienteDetalle",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_DevolucionClienteDetalle",
   "destino": "vis:V_FacturaCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_Egreso",
   "destino": "vis:V_EgresoFacturaProveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_Egreso",
   "destino": "vis:V_EgresoOtroEgreso",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_Egreso",
   "destino": "vis:V_EgresoPagoProveedorCheque",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_Egreso",
   "destino": "vis:V_EgresoPagoProveedorEfectivo",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_Egreso",
   "destino": "vis:V_EgresoPagoProveedorNotaCredito",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_EgresoFacturaProveedor",
   "destino": "tab:M_Proveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_EgresoFacturaProveedor",
   "destino": "vis:V_FacturaProveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_EgresoOtroEgreso",
   "destino": "tab:T_OtroEgreso",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_EgresoPagoProveedorCheque",
   "destino": "tab:M_Proveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_EgresoPagoProveedorCheque",
   "destino": "tab:T_PagoProveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_EgresoPagoProveedorCheque",
   "destino": "tab:T_PagoProveedorCheque",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_EgresoPagoProveedorEfectivo",
   "destino": "tab:M_Proveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_EgresoPagoProveedorEfectivo",
   "destino": "tab:T_PagoProveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_EgresoPagoProveedorNotaCredito",
   "destino": "tab:M_Proveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_EgresoPagoProveedorNotaCredito",
   "destino": "tab:T_PagoProveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_EgresoPagoProveedorNotaCredito",
   "destino": "tab:T_PagoProveedorNotaCredito",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_EgresoPagoProveedorNotaCredito",
   "destino": "vis:V_NotaCreditoProveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaCliente",
   "destino": "tab:M_Cliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaCliente",
   "destino": "tab:T_FacturaCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaCliente",
   "destino": "tab:T_FacturaClienteDetalle",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteCuota",
   "destino": "tab:M_Cliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteCuota",
   "destino": "tab:T_FacturaCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteCuota",
   "destino": "tab:T_FacturaClienteCuota",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteCuota",
   "destino": "tab:T_PagoCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteCuota",
   "destino": "tab:T_PagoClienteFactura",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteCuotaDiasAtraso",
   "destino": "tab:T_FacturaClienteCuota",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteCuotaIntereses",
   "destino": "tab:T_FacturaClienteCuota",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteCuotaIntereses",
   "destino": "vis:V_FacturaClienteCuotaDiasAtraso",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteDetalle",
   "destino": "tab:T_FacturaCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteDetalle",
   "destino": "tab:T_FacturaClienteDetalle",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteDetalleP",
   "destino": "tab:M_Impuesto",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteDetalleP",
   "destino": "tab:M_Producto",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteDetalleP",
   "destino": "tab:T_FacturaClienteDetalle",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteIVA",
   "destino": "vis:V_FacturaClienteIVA105",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteIVA105",
   "destino": "tab:M_Cliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteIVA105",
   "destino": "tab:T_FacturaCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteIVA105",
   "destino": "tab:T_FacturaClienteDetalle",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClientePago",
   "destino": "vis:V_FacturaCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClientePago",
   "destino": "vis:V_FacturaClienteSaldo",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteProducto",
   "destino": "tab:T_FacturaCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteProducto",
   "destino": "tab:T_FacturaClienteDetalle",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteSaldo",
   "destino": "tab:T_PagoClienteFactura",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaClienteSaldo",
   "destino": "vis:V_FacturaCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaNotaCreditoIG",
   "destino": "tab:M_Cliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaNotaCreditoIG",
   "destino": "vis:V_UnionFacturaNotaCreditoIVA",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaNotaCreditoOtroEgreso",
   "destino": "vis:V_FacturaNotaCreditoIG",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaNotaCreditoOtroEgreso",
   "destino": "vis:V_OtroEgresoIG",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaProveedor",
   "destino": "tab:T_FacturaProveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaProveedor",
   "destino": "tab:T_FacturaProveedorDetalle",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaProveedorDetalle",
   "destino": "tab:T_FacturaProveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaProveedorDetalle",
   "destino": "tab:T_FacturaProveedorDetalle",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaProveedorPago",
   "destino": "vis:V_FacturaProveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaProveedorPago",
   "destino": "vis:V_FacturaProveedorSaldo",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaProveedorSaldo",
   "destino": "tab:T_PagoProveedorFactura",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FacturaProveedorSaldo",
   "destino": "vis:V_FacturaProveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialAjustePositivo",
   "destino": "tab:M_Producto",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialAjustePositivo",
   "destino": "tab:M_TipoAjustePositivo",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialAjustePositivo",
   "destino": "tab:T_AjustePositivo",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialAjustePositivo",
   "destino": "tab:T_AjustePositivoDetalle",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialFacturaCliente",
   "destino": "tab:M_Cliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialFacturaCliente",
   "destino": "tab:M_CondicionVenta",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialFacturaCliente",
   "destino": "tab:M_Marca",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialFacturaCliente",
   "destino": "tab:M_Producto",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialFacturaCliente",
   "destino": "tab:M_TipoProducto",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialFacturaCliente",
   "destino": "tab:M_Vendedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialFacturaCliente",
   "destino": "tab:S_Usuario",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialFacturaCliente",
   "destino": "tab:T_FacturaCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialFacturaCliente",
   "destino": "tab:T_FacturaClienteDetalle",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialFacturaProveedor",
   "destino": "tab:M_CondicionVenta",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialFacturaProveedor",
   "destino": "tab:M_Marca",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialFacturaProveedor",
   "destino": "tab:M_Producto",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialFacturaProveedor",
   "destino": "tab:M_Proveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialFacturaProveedor",
   "destino": "tab:M_TipoProducto",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialFacturaProveedor",
   "destino": "tab:S_Usuario",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialFacturaProveedor",
   "destino": "tab:T_FacturaProveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialFacturaProveedor",
   "destino": "tab:T_FacturaProveedorDetalle",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialPagoCliente",
   "destino": "tab:M_Cliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialPagoCliente",
   "destino": "tab:T_PagoCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialPagoCliente",
   "destino": "tab:T_PagoClienteFactura",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialPagoCliente",
   "destino": "vis:V_FacturaCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialPagoProveedor",
   "destino": "tab:M_Proveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialPagoProveedor",
   "destino": "tab:T_PagoProveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialPagoProveedor",
   "destino": "tab:T_PagoProveedorFactura",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_FiltroEspecialPagoProveedor",
   "destino": "vis:V_FacturaProveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_Ingreso",
   "destino": "vis:V_IngresoDevolucionCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_Ingreso",
   "destino": "vis:V_IngresoFacturaCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_Ingreso",
   "destino": "vis:V_IngresoPagoClienteCheque",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_Ingreso",
   "destino": "vis:V_IngresoPagoClienteEfectivo",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_Ingreso",
   "destino": "vis:V_IngresoPagoClienteNotaCredito",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_IngresoDevolucionCliente",
   "destino": "tab:M_Cliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_IngresoDevolucionCliente",
   "destino": "vis:V_DevolucionClienteDetalle",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_IngresoEgreso",
   "destino": "vis:V_Egreso",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_IngresoEgreso",
   "destino": "vis:V_Ingreso",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_IngresoFacturaCliente",
   "destino": "tab:M_Cliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_IngresoFacturaCliente",
   "destino": "vis:V_FacturaCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_IngresoPagoClienteCheque",
   "destino": "tab:M_Cliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_IngresoPagoClienteCheque",
   "destino": "tab:T_PagoCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_IngresoPagoClienteCheque",
   "destino": "tab:T_PagoClienteCheque",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_IngresoPagoClienteEfectivo",
   "destino": "tab:M_Cliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_IngresoPagoClienteEfectivo",
   "destino": "tab:T_PagoCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_IngresoPagoClienteNotaCredito",
   "destino": "tab:M_Cliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_IngresoPagoClienteNotaCredito",
   "destino": "tab:T_PagoCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_IngresoPagoClienteNotaCredito",
   "destino": "tab:T_PagoClienteNotaCredito",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_IngresoPagoClienteNotaCredito",
   "destino": "vis:V_NotaCreditoCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_NotaCreditoCliente",
   "destino": "tab:T_NotaCreditoCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_NotaCreditoCliente",
   "destino": "tab:T_NotaCreditoClienteDetalle",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_NotaCreditoClienteIVA",
   "destino": "vis:V_NotaCreditoClienteIVA105",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_NotaCreditoClienteIVA105",
   "destino": "tab:M_Cliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_NotaCreditoClienteIVA105",
   "destino": "tab:T_FacturaCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_NotaCreditoClienteIVA105",
   "destino": "tab:T_FacturaClienteDetalle",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_NotaCreditoClienteIVA105",
   "destino": "tab:T_NotaCreditoCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_NotaCreditoClienteIVA105",
   "destino": "tab:T_NotaCreditoClienteDetalle",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_NotaCreditoClienteProducto",
   "destino": "tab:M_Cliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_NotaCreditoClienteProducto",
   "destino": "tab:T_FacturaClienteDetalle",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_NotaCreditoClienteProducto",
   "destino": "tab:T_NotaCreditoCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_NotaCreditoClienteProducto",
   "destino": "tab:T_NotaCreditoClienteDetalle",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_NotaCreditoProveedor",
   "destino": "tab:T_NotaCreditoProveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_NotaCreditoProveedor",
   "destino": "tab:T_NotaCreditoProveedorDetalle",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_OtroEgreso",
   "destino": "tab:M_ProveedorEgreso",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_OtroEgreso",
   "destino": "tab:M_TipoEgreso",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_OtroEgreso",
   "destino": "tab:M_TipoGrupoEgreso",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_OtroEgreso",
   "destino": "tab:T_OtroEgreso",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_OtroEgresoIG",
   "destino": "vis:V_OtroEgreso",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteCQ",
   "destino": "tab:M_Banco",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteCQ",
   "destino": "tab:T_PagoCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteCQ",
   "destino": "tab:T_PagoClienteCheque",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteCheque",
   "destino": "tab:M_Banco",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteCheque",
   "destino": "tab:T_PagoCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteCheque",
   "destino": "tab:T_PagoClienteCheque",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteCompleto",
   "destino": "vis:V_PagoClienteCQ",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteCompleto",
   "destino": "vis:V_PagoClienteEF",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteCompleto",
   "destino": "vis:V_PagoClienteFC",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteCompleto",
   "destino": "vis:V_PagoClienteNC",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteEF",
   "destino": "tab:T_PagoCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteFC",
   "destino": "vis:V_FacturaCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteFC",
   "destino": "vis:V_PagoClienteFactura",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteFactura",
   "destino": "tab:T_FacturaClienteCuota",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteFactura",
   "destino": "tab:T_PagoClienteFactura",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteFactura",
   "destino": "vis:V_FacturaCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteFactura",
   "destino": "vis:V_FacturaClienteSaldo",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteFacturaA",
   "destino": "tab:T_PagoClienteFactura",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteFacturaA",
   "destino": "vis:V_FacturaCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteNC",
   "destino": "tab:T_PagoClienteNotaCredito",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteNC",
   "destino": "vis:V_NotaCreditoCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteNotaCredito",
   "destino": "tab:T_PagoClienteNotaCredito",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoClienteNotaCredito",
   "destino": "vis:V_NotaCreditoCliente",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoProveedorFactura",
   "destino": "tab:T_PagoProveedorFactura",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoProveedorFactura",
   "destino": "vis:V_FacturaProveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoProveedorFactura",
   "destino": "vis:V_FacturaProveedorSaldo",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoProveedorFacturaA",
   "destino": "tab:T_PagoProveedorFactura",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoProveedorFacturaA",
   "destino": "vis:V_FacturaProveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoProveedorNotaCredito",
   "destino": "tab:T_PagoProveedorNotaCredito",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_PagoProveedorNotaCredito",
   "destino": "vis:V_NotaCreditoProveedor",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_TipoEgreso",
   "destino": "tab:M_TipoEgreso",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_TipoEgreso",
   "destino": "tab:M_TipoGrupoEgreso",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_UnionFacturaNotaCreditoIVA",
   "destino": "vis:V_FacturaClienteIVA",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_UnionFacturaNotaCreditoIVA",
   "destino": "vis:V_NotaCreditoClienteIVA",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_UnionFacturaNotaCreditoProducto",
   "destino": "vis:V_FacturaClienteProducto",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "vis:V_UnionFacturaNotaCreditoProducto",
   "destino": "vis:V_NotaCreditoClienteProducto",
   "tipo": "lee",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "sql_expression_dependencies + definición"
  },
  {
   "origen": "mod:ventas",
   "destino": "tab:M_Cadena",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "tab:M_Ciudad",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "tab:M_Cliente",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "tab:M_CondicionVenta",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "tab:M_Impuesto",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "tab:M_Repartidor",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "tab:M_TipoCliente",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "tab:M_Vendedor",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "tab:M_ZonaVenta",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "tab:T_DevolucionCliente",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "tab:T_DevolucionClienteDetalle",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "tab:T_FacturaCliente",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "tab:T_FacturaClienteDetalle",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "vis:V_DevolucionClienteDetalle",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "vis:V_FacturaCliente",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "vis:V_FacturaClienteDetalle",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "vis:V_FacturaClienteDetalleP",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "vis:V_FacturaClienteIVA",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "vis:V_FacturaClienteIVA105",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "vis:V_FacturaClienteProducto",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "vis:V_FiltroEspecialFacturaCliente",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "vis:V_UnionFacturaNotaCreditoIVA",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "vis:V_UnionFacturaNotaCreditoProducto",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "tab:T_FacturaClienteCuota",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "tab:T_PagoCliente",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "tab:T_PagoClienteCheque",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "tab:T_PagoClienteFactura",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "tab:T_PagoClienteNotaCredito",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "vis:V_Cuota",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "vis:V_FacturaClienteCuota",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "vis:V_FacturaClienteCuotaDiasAtraso",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "vis:V_FacturaClienteCuotaIntereses",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "vis:V_FacturaClientePago",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "vis:V_FacturaClienteSaldo",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "vis:V_FiltroEspecialPagoCliente",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "vis:V_PagoClienteCQ",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "vis:V_PagoClienteCheque",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "vis:V_PagoClienteCompleto",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "vis:V_PagoClienteEF",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "vis:V_PagoClienteFC",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "vis:V_PagoClienteFactura",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "vis:V_PagoClienteFacturaA",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "vis:V_PagoClienteNC",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "vis:V_PagoClienteNotaCredito",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:compras",
   "destino": "tab:M_Proveedor",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:compras",
   "destino": "tab:T_FacturaProveedor",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:compras",
   "destino": "tab:T_FacturaProveedorDetalle",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:compras",
   "destino": "tab:T_NotaCreditoProveedor",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:compras",
   "destino": "tab:T_NotaCreditoProveedorDetalle",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:compras",
   "destino": "tab:T_PagoProveedor",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:compras",
   "destino": "tab:T_PagoProveedorCheque",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:compras",
   "destino": "tab:T_PagoProveedorFactura",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:compras",
   "destino": "tab:T_PagoProveedorNotaCredito",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:compras",
   "destino": "vis:V_FacturaProveedor",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:compras",
   "destino": "vis:V_FacturaProveedorDetalle",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:compras",
   "destino": "vis:V_FacturaProveedorPago",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:compras",
   "destino": "vis:V_FacturaProveedorSaldo",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:compras",
   "destino": "vis:V_FiltroEspecialFacturaProveedor",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:compras",
   "destino": "vis:V_FiltroEspecialPagoProveedor",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:compras",
   "destino": "vis:V_NotaCreditoProveedor",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:compras",
   "destino": "vis:V_PagoProveedorFactura",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:compras",
   "destino": "vis:V_PagoProveedorFacturaA",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:compras",
   "destino": "vis:V_PagoProveedorNotaCredito",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:stock",
   "destino": "tab:M_Marca",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:stock",
   "destino": "tab:M_Producto",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:stock",
   "destino": "tab:M_TipoAjusteNegativo",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:stock",
   "destino": "tab:M_TipoAjustePositivo",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:stock",
   "destino": "tab:M_TipoEnvase",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:stock",
   "destino": "tab:M_TipoProducto",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:stock",
   "destino": "tab:T_AjusteNegativo",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:stock",
   "destino": "tab:T_AjusteNegativoDetalle",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:stock",
   "destino": "tab:T_AjustePositivo",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:stock",
   "destino": "tab:T_AjustePositivoDetalle",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:stock",
   "destino": "vis:V_FiltroEspecialAjustePositivo",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "tab:M_Banco",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "tab:M_ProveedorEgreso",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "tab:M_TipoEgreso",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "tab:M_TipoEgresoIngreso",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "tab:M_TipoGrupoEgreso",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "tab:T_Arqueo",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "tab:T_EgresoIngreso",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "tab:T_OtroEgreso",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_Arqueo",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_ArqueoIE",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_Egreso",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_EgresoFacturaProveedor",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_EgresoOtroEgreso",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_EgresoPagoProveedorCheque",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_EgresoPagoProveedorEfectivo",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_EgresoPagoProveedorNotaCredito",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_FacturaNotaCreditoIG",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_FacturaNotaCreditoOtroEgreso",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_Ingreso",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_IngresoDevolucionCliente",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_IngresoEgreso",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_IngresoFacturaCliente",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_IngresoPagoClienteCheque",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_IngresoPagoClienteEfectivo",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_IngresoPagoClienteNotaCredito",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_OtroEgreso",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_OtroEgresoIG",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:caja",
   "destino": "vis:V_TipoEgreso",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:documentos",
   "destino": "tab:T_NotaCreditoCliente",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:documentos",
   "destino": "tab:T_NotaCreditoClienteDetalle",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:documentos",
   "destino": "tab:T_Presupuesto",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:documentos",
   "destino": "tab:T_PresupuestoDetalle",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:documentos",
   "destino": "vis:V_NotaCreditoCliente",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:documentos",
   "destino": "vis:V_NotaCreditoClienteIVA",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:documentos",
   "destino": "vis:V_NotaCreditoClienteIVA105",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:documentos",
   "destino": "vis:V_NotaCreditoClienteProducto",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:fiscal",
   "destino": "tab:M_Timbrado",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:fiscal",
   "destino": "vis:V_FacturaClienteIVA",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:fiscal",
   "destino": "vis:V_FacturaClienteIVA105",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:fiscal",
   "destino": "vis:V_NotaCreditoClienteIVA",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:fiscal",
   "destino": "vis:V_NotaCreditoClienteIVA105",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:fiscal",
   "destino": "vis:V_UnionFacturaNotaCreditoIVA",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:seguridad",
   "destino": "tab:S_Formulario",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:seguridad",
   "destino": "tab:S_Permiso",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:seguridad",
   "destino": "tab:S_RegistroBorrado",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:seguridad",
   "destino": "tab:S_Usuario",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "tab:M_Agenda",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "tab:S_Diccionario",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "tab:S_Parametro",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "tab:S_Reporte",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:rubros",
   "destino": "tab:M_Propietario",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:rubros",
   "destino": "tab:M_Raza",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:MenuPrin",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:MenuPrin",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:ModuloPrincipal",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:ModuloPrincipal",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:ClSeAdmi",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:seguridad",
   "destino": "obj:ClSeAdmi",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:ClSeCamb",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:seguridad",
   "destino": "obj:ClSeCamb",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:InfoComuFech",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:informes",
   "destino": "obj:InfoComuFech",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:AumeDismPrecios",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:stock",
   "destino": "obj:AumeDismPrecios",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:PantInic",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:PantInic",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:AccesoLogin",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:seguridad",
   "destino": "obj:AccesoLogin",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:InfoPartFech",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:informes",
   "destino": "obj:InfoPartFech",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:EstaFeHr",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:EstaFeHr",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:New_Funciones",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:New_Funciones",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:JanusCADTbar",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:JanusCADTbar",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:ModuloAuxiliar",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:ModuloAuxiliar",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:frmFind",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:frmFind",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:frmColor",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:frmColor",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:frmFindForm",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:frmFindForm",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:frmGroupBy",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:frmGroupBy",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:frmPrintPreview",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:frmPrintPreview",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:frmqry",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:frmqry",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:frmSort",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:frmSort",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:frmSummary",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:frmSummary",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:frmCardView",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:frmCardView",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:frmTableview",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:frmTableview",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:MantDicc",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:MantDicc",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:frmShowfields",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:frmShowfields",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:AcercaDe",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:AcercaDe",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:frmBackRest",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:frmBackRest",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:InfoBarr",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:informes",
   "destino": "obj:InfoBarr",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:InfoPresGraf",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:informes",
   "destino": "obj:InfoPresGraf",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:A_ElegirPDesc",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:A_ElegirPDesc",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:A_ModifarDicc",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:A_ModifarDicc",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:M_Tarea",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:M_Tarea",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:MantGral",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:MantGral",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_DevolucionCliente",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "obj:T_DevolucionCliente",
   "destino": "tab:T_DevolucionCliente",
   "tipo": "opera_sobre",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "mismo nombre formulario/tabla"
  },
  {
   "origen": "mod:ventas",
   "destino": "obj:T_DevolucionCliente",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:A_ElegirMoviFech",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:A_ElegirMoviFech",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_FacturaCompraCliente",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:compras",
   "destino": "obj:T_FacturaCompraCliente",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:InfoPart3Fech",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:informes",
   "destino": "obj:InfoPart3Fech",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:InfoStockPrecio",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:stock",
   "destino": "obj:InfoStockPrecio",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:informes",
   "destino": "obj:InfoStockPrecio",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_MultiSeleccionSB",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:T_MultiSeleccionSB",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_NotaCreditoCliente",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "obj:T_NotaCreditoCliente",
   "destino": "tab:T_NotaCreditoCliente",
   "tipo": "opera_sobre",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "mismo nombre formulario/tabla"
  },
  {
   "origen": "mod:documentos",
   "destino": "obj:T_NotaCreditoCliente",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_NotaCreditoProveedor",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "obj:T_NotaCreditoProveedor",
   "destino": "tab:T_NotaCreditoProveedor",
   "tipo": "opera_sobre",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "mismo nombre formulario/tabla"
  },
  {
   "origen": "mod:compras",
   "destino": "obj:T_NotaCreditoProveedor",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_PagoCliente2",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "obj:T_PagoCliente2",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_PagoProveedor",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "obj:T_PagoProveedor",
   "destino": "tab:T_PagoProveedor",
   "tipo": "opera_sobre",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "mismo nombre formulario/tabla"
  },
  {
   "origen": "mod:compras",
   "destino": "obj:T_PagoProveedor",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_ArqueoAD",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:caja",
   "destino": "obj:T_ArqueoAD",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_MultiSeleccion",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:T_MultiSeleccion",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_AjustePositivo",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "obj:T_AjustePositivo",
   "destino": "tab:T_AjustePositivo",
   "tipo": "opera_sobre",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "mismo nombre formulario/tabla"
  },
  {
   "origen": "mod:stock",
   "destino": "obj:T_AjustePositivo",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:M_ProductoCompuesto",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:stock",
   "destino": "obj:M_ProductoCompuesto",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:EditarRegistro",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:EditarRegistro",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:MantGralRR",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:MantGralRR",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:V_FiltroEspecial",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:V_FiltroEspecial",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:InfoGrafAño",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:informes",
   "destino": "obj:InfoGrafAño",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:InfoComu",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:informes",
   "destino": "obj:InfoComu",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:NuevoRegistro",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:NuevoRegistro",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_ProductoCosto",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:stock",
   "destino": "obj:T_ProductoCosto",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:CodigoBarra",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "obj:CodigoBarra",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:InfoPart2Fech",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:informes",
   "destino": "obj:InfoPart2Fech",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_Importacion",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:compras",
   "destino": "obj:T_Importacion",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:GenerarFacturas",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "obj:GenerarFacturas",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_Produccion",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:stock",
   "destino": "obj:T_Produccion",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_NotaRemision",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:documentos",
   "destino": "obj:T_NotaRemision",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_FacturaClienteTipoPago",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "obj:T_FacturaClienteTipoPago",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_NotaRemisionDetalleSerial",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:documentos",
   "destino": "obj:T_NotaRemisionDetalleSerial",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_FacturaClienteCuota",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "obj:T_FacturaClienteCuota",
   "destino": "tab:T_FacturaClienteCuota",
   "tipo": "opera_sobre",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "mismo nombre formulario/tabla"
  },
  {
   "origen": "mod:ventas",
   "destino": "obj:T_FacturaClienteCuota",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_AjusteNegativo",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "obj:T_AjusteNegativo",
   "destino": "tab:T_AjusteNegativo",
   "tipo": "opera_sobre",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "mismo nombre formulario/tabla"
  },
  {
   "origen": "mod:stock",
   "destino": "obj:T_AjusteNegativo",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_Prestamo",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:caja",
   "destino": "obj:T_Prestamo",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:IngrContraseña",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:seguridad",
   "destino": "obj:IngrContraseña",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_FacturaClientePlantillaTexto",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "obj:T_FacturaClientePlantillaTexto",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:M_PlantillaTexto",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:documentos",
   "destino": "obj:M_PlantillaTexto",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_OtroEgreso",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "obj:T_OtroEgreso",
   "destino": "tab:T_OtroEgreso",
   "tipo": "opera_sobre",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "mismo nombre formulario/tabla"
  },
  {
   "origen": "mod:caja",
   "destino": "obj:T_OtroEgreso",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_MultiSeleccionCliente",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "obj:T_MultiSeleccionCliente",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:T_MultiSeleccionCliente",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_Arqueo",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "obj:T_Arqueo",
   "destino": "tab:T_Arqueo",
   "tipo": "opera_sobre",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "mismo nombre formulario/tabla"
  },
  {
   "origen": "mod:caja",
   "destino": "obj:T_Arqueo",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_OrdenPago",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:compras",
   "destino": "obj:T_OrdenPago",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_ResumenCobranza",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "obj:T_ResumenCobranza",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_ResumenFactura",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "obj:T_ResumenFactura",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_Viaje",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:rubros",
   "destino": "obj:T_Viaje",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:M_ProductoDetalle",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:stock",
   "destino": "obj:M_ProductoDetalle",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_LibroBanco",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:caja",
   "destino": "obj:T_LibroBanco",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:V_VehiHist",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:rubros",
   "destino": "obj:V_VehiHist",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:AccesoLoginEJECTUASQL",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:AccesoLoginEJECTUASQL",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:InfoNroDesdeHasta",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:informes",
   "destino": "obj:InfoNroDesdeHasta",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_FacturaClienteDetalleCompuesto",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:ventas",
   "destino": "obj:T_FacturaClienteDetalleCompuesto",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_Inventario",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:stock",
   "destino": "obj:T_Inventario",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:Grafico",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:informes",
   "destino": "obj:Grafico",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:V_Cocina",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:rubros",
   "destino": "obj:V_Cocina",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:Contraseña",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:seguridad",
   "destino": "obj:Contraseña",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_PresupuestoFoto1",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:documentos",
   "destino": "obj:T_PresupuestoFoto1",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:DBBynary",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:DBBynary",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_Transferencia",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:stock",
   "destino": "obj:T_Transferencia",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:frmGenerarCodigoBarra",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:stock",
   "destino": "obj:frmGenerarCodigoBarra",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:frmGenerarCodigoBarra",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_ReciboEquipo",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:rubros",
   "destino": "obj:T_ReciboEquipo",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_OrdenCompra",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:compras",
   "destino": "obj:T_OrdenCompra",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:A_ElegirPDesc2",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:A_ElegirPDesc2",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:EditarTexto",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:EditarTexto",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_PresupuestoFoto2",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:documentos",
   "destino": "obj:T_PresupuestoFoto2",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:frmFoto",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:frmFoto",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_Presupuesto",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "obj:T_Presupuesto",
   "destino": "tab:T_Presupuesto",
   "tipo": "opera_sobre",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "mismo nombre formulario/tabla"
  },
  {
   "origen": "mod:documentos",
   "destino": "obj:T_Presupuesto",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:cStringBuilder",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:cStringBuilder",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:cJSONScript",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:cJSONScript",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:JSON",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:JSON",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:M_ProductoCombo",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:stock",
   "destino": "obj:M_ProductoCombo",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:ClsQrCode",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:fiscal",
   "destino": "obj:ClsQrCode",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:MdlWebCam",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:rubros",
   "destino": "obj:MdlWebCam",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_Cheque",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "obj:T_Cheque",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_PagoCliente",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "obj:T_PagoCliente",
   "destino": "tab:T_PagoCliente",
   "tipo": "opera_sobre",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "mismo nombre formulario/tabla"
  },
  {
   "origen": "mod:cobranzas",
   "destino": "obj:T_PagoCliente",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:A_InputBox1",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:A_InputBox1",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_FacturaCliente",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "obj:T_FacturaCliente",
   "destino": "tab:T_FacturaCliente",
   "tipo": "opera_sobre",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "mismo nombre formulario/tabla"
  },
  {
   "origen": "mod:ventas",
   "destino": "obj:T_FacturaCliente",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:A_MsgBox2",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:A_MsgBox2",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:A_InputBox",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "mod:administracion",
   "destino": "obj:A_InputBox",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "obj:T_FacturaProveedor",
   "tipo": "contiene",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "exe_estructura.md"
  },
  {
   "origen": "obj:T_FacturaProveedor",
   "destino": "tab:T_FacturaProveedor",
   "tipo": "opera_sobre",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "mismo nombre formulario/tabla"
  },
  {
   "origen": "mod:compras",
   "destino": "obj:T_FacturaProveedor",
   "tipo": "incluye",
   "estado": "INFERIDA",
   "confianza": "alta",
   "evidencia": "modulos.md"
  },
  {
   "origen": "art:exe",
   "destino": "ocx:comdlg32.ocx",
   "tipo": "requiere",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla de componentes VB6"
  },
  {
   "origen": "art:exe",
   "destino": "ocx:comctl32.ocx",
   "tipo": "requiere",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla de componentes VB6"
  },
  {
   "origen": "art:exe",
   "destino": "ocx:crystl32.ocx",
   "tipo": "requiere",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla de componentes VB6"
  },
  {
   "origen": "art:exe",
   "destino": "ocx:mschrt20.ocx",
   "tipo": "requiere",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla de componentes VB6"
  },
  {
   "origen": "art:exe",
   "destino": "ocx:mscomct2.ocx",
   "tipo": "requiere",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla de componentes VB6"
  },
  {
   "origen": "art:exe",
   "destino": "ocx:mscomct2.ocx",
   "tipo": "requiere",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla de componentes VB6"
  },
  {
   "origen": "art:exe",
   "destino": "ocx:msadodc.ocx",
   "tipo": "requiere",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla de componentes VB6"
  },
  {
   "origen": "art:exe",
   "destino": "ocx:msdatlst.ocx",
   "tipo": "requiere",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla de componentes VB6"
  },
  {
   "origen": "art:exe",
   "destino": "ocx:gridex20.ocx",
   "tipo": "requiere",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla de componentes VB6"
  },
  {
   "origen": "art:exe",
   "destino": "ocx:gridex20.ocx",
   "tipo": "requiere",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla de componentes VB6"
  },
  {
   "origen": "art:exe",
   "destino": "ocx:mscomctl.ocx",
   "tipo": "requiere",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla de componentes VB6"
  },
  {
   "origen": "art:exe",
   "destino": "ocx:mscomctl.ocx",
   "tipo": "requiere",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla de componentes VB6"
  },
  {
   "origen": "art:exe",
   "destino": "ocx:mscomctl.ocx",
   "tipo": "requiere",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla de componentes VB6"
  },
  {
   "origen": "art:exe",
   "destino": "ocx:mscomctl.ocx",
   "tipo": "requiere",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla de componentes VB6"
  },
  {
   "origen": "art:exe",
   "destino": "ocx:mscomctl.ocx",
   "tipo": "requiere",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla de componentes VB6"
  },
  {
   "origen": "art:exe",
   "destino": "api:user32",
   "tipo": "llama_api",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla externa VB6 (Declare)"
  },
  {
   "origen": "art:exe",
   "destino": "api:avicap32",
   "tipo": "llama_api",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla externa VB6 (Declare)"
  },
  {
   "origen": "art:exe",
   "destino": "api:msvfw32",
   "tipo": "llama_api",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla externa VB6 (Declare)"
  },
  {
   "origen": "art:exe",
   "destino": "api:gdi32",
   "tipo": "llama_api",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla externa VB6 (Declare)"
  },
  {
   "origen": "art:exe",
   "destino": "api:msvbvm60",
   "tipo": "llama_api",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla externa VB6 (Declare)"
  },
  {
   "origen": "art:exe",
   "destino": "api:oleaut32",
   "tipo": "llama_api",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla externa VB6 (Declare)"
  },
  {
   "origen": "art:exe",
   "destino": "api:olepro32",
   "tipo": "llama_api",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla externa VB6 (Declare)"
  },
  {
   "origen": "art:exe",
   "destino": "api:ole32",
   "tipo": "llama_api",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla externa VB6 (Declare)"
  },
  {
   "origen": "art:exe",
   "destino": "api:kernel32",
   "tipo": "llama_api",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla externa VB6 (Declare)"
  },
  {
   "origen": "art:exe",
   "destino": "api:gdiplus",
   "tipo": "llama_api",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla externa VB6 (Declare)"
  },
  {
   "origen": "art:exe",
   "destino": "api:wininet",
   "tipo": "llama_api",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla externa VB6 (Declare)"
  },
  {
   "origen": "art:exe",
   "destino": "api:advapi32",
   "tipo": "llama_api",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "tabla externa VB6 (Declare)"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_Banco",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "8 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_Cadena",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "1 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_Ciudad",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "3 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_Cliente",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "100 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_CondicionVenta",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "19 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_Impuesto",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "22 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_Marca",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "28 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_Producto",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "191 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_Propietario",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "1 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_Proveedor",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "29 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_ProveedorEgreso",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "8 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_Raza",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "1 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_Repartidor",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "5 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_TipoAjusteNegativo",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "4 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_TipoAjustePositivo",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "4 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_TipoCliente",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "3 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_TipoEgreso",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "7 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_TipoEgresoIngreso",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "3 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_TipoGrupoEgreso",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "4 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_TipoProducto",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "30 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_Vendedor",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "12 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:M_ZonaVenta",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "5 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:S_Diccionario",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "19 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:S_Formulario",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "16 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:S_Parametro",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "9 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:S_Permiso",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "11 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:S_RegistroBorrado",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "4 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:S_Reporte",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "4 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:S_Usuario",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "43 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_AjusteNegativo",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "22 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_AjusteNegativoDetalle",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "20 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_AjustePositivo",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "20 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_AjustePositivoDetalle",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "19 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_Arqueo",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "42 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_DevolucionCliente",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "8 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_DevolucionClienteDetalle",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "6 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_FacturaCliente",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "260 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_FacturaClienteCuota",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "40 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_FacturaClienteDetalle",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "158 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_FacturaProveedor",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "69 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_FacturaProveedorDetalle",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "51 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_NotaCreditoCliente",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "111 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_NotaCreditoClienteDetalle",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "71 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_NotaCreditoProveedor",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "33 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_NotaCreditoProveedorDetalle",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "16 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_OtroEgreso",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "8 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_PagoCliente",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "41 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_PagoClienteCheque",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "12 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_PagoClienteFactura",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "37 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_PagoClienteNotaCredito",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "5 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_PagoProveedor",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "27 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_PagoProveedorCheque",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "5 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_PagoProveedorFactura",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "7 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_PagoProveedorNotaCredito",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "2 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_Presupuesto",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "54 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "tab:T_PresupuestoDetalle",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "25 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_Arqueo",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "8 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_ArqueoIE",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "9 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_Cuota",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "6 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_FacturaCliente",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "56 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_FacturaClienteCuota",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "6 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_FacturaClienteDetalle",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "8 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_FacturaClienteDetalleP",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "11 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_FacturaClienteIVA105",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "2 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_FacturaClientePago",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "7 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_FacturaClienteSaldo",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "17 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_FacturaProveedor",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "20 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_FacturaProveedorDetalle",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "8 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_FacturaProveedorPago",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "5 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_FacturaProveedorSaldo",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "7 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_FiltroEspecialAjustePositivo",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "2 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_FiltroEspecialFacturaCliente",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "3 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_FiltroEspecialFacturaProveedor",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "3 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_FiltroEspecialPagoCliente",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "2 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_FiltroEspecialPagoProveedor",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "2 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_NotaCreditoCliente",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "11 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_NotaCreditoClienteIVA105",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "2 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_NotaCreditoProveedor",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "4 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_OtroEgreso",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "9 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_PagoClienteCQ",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "4 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_PagoClienteCheque",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "2 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_PagoClienteCompleto",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "1 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_PagoClienteEF",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "2 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_PagoClienteFC",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "2 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_PagoClienteFactura",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "17 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_PagoClienteNC",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "2 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_PagoClienteNotaCredito",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "4 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_PagoProveedorFactura",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "4 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_PagoProveedorNotaCredito",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "3 cadenas"
  },
  {
   "origen": "art:exe",
   "destino": "vis:V_UnionFacturaNotaCreditoIVA",
   "tipo": "referencia_sql",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "5 cadenas"
  },
  {
   "origen": "rsk:R-001",
   "destino": "art:exe",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-001",
   "destino": "ext:DAVORIO",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-002",
   "destino": "art:ini-remoto",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-002",
   "destino": "art:repo",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-003",
   "destino": "tab:S_Usuario",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-004",
   "destino": "art:exe",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-005",
   "destino": "art:ini-remoto",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-005",
   "destino": "bd:PUNTOV",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-006",
   "destino": "art:exe",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-006",
   "destino": "obj:AccesoLogin",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-007",
   "destino": "obj:MenuPrin",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-008",
   "destino": "tab:S_RegistroBorrado",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-008",
   "destino": "tab:T_FacturaCliente",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-009",
   "destino": "art:ini",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-010",
   "destino": "ocx:gridex20.ocx",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-010",
   "destino": "ocx:crystl32.ocx",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-010",
   "destino": "art:exe",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-011",
   "destino": "ocx:comdlg32.ocx",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-011",
   "destino": "ocx:gridex20.ocx",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-011",
   "destino": "ocx:crystl32.ocx",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-012",
   "destino": "bd:PUNTOV",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-013",
   "destino": "art:rar",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-013",
   "destino": "art:repo",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-013",
   "destino": "tab:M_Cliente",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-014",
   "destino": "art:repo",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-014",
   "destino": "art:exe",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-015",
   "destino": "tab:T_FacturaProveedorDetalle",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-015",
   "destino": "tab:M_Producto",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-015",
   "destino": "tab:T_FacturaCliente",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-016",
   "destino": "art:exe",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "rsk:R-017",
   "destino": "art:exe",
   "tipo": "afecta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "registro-de-riesgos.md"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:Home.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:herramientas/validar_boveda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:05_ejecutable/estructura-del-ejecutable.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:CHANGELOG.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:MASTER_CONTEXT.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:COVERAGE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:01_contexto/inventario-de-artefactos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:herramientas/verificaciones.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:PROJECT_STATE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:CONTEXT_INDEX.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:herramientas/extraer_exe.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:herramientas/generar_notas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:10_operacion/entorno-de-analisis.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:herramientas/extraer_bd.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:herramientas/generar_indice.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:09_riesgos/deuda-tecnica.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:herramientas/construir_grafo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:AGENTS.md",
   "destino": "nota:herramientas/detectar_cambios.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CHANGELOG.md",
   "destino": "nota:validacion/INFORME_VALIDACION.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CHANGELOG.md",
   "destino": "nota:Home.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:Home.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:herramientas/detectar_cambios.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:herramientas/validar_boveda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:05_ejecutable/estructura-del-ejecutable.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:SOURCES.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:05_ejecutable/sql-embebido.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:03_funcional/fiscal-paraguay.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:03_funcional/informes.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:herramientas/construir_grafo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:CHANGELOG.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:MASTER_CONTEXT.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:07_historia/decisiones.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:07_historia/linea-de-tiempo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:03_funcional/rubros-no-usados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:04_datos/calidad-de-datos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:04_datos/modelo-de-datos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:COVERAGE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:GLOSSARY.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:02_arquitectura/dependencias-y-ejecucion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:01_contexto/inventario-de-artefactos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:herramientas/verificaciones.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:08_grafo/GRAFO.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:validacion/INFORME_VALIDACION.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:AGENTS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:02_arquitectura/seguridad.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:06_artefactos/prototipo-caja-html.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:PROJECT_STATE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:04_datos/INDICE_DATOS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:01_contexto/dominio-y-negocio.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:herramientas/extraer_exe.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:04_datos/codigos-y-estados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:05_ejecutable/api-y-componentes.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:09_riesgos/registro-de-riesgos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:10_operacion/configuracion-obsidian.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:10_operacion/entorno-de-analisis.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:herramientas/generar_notas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:01_contexto/actores-y-roles.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:herramientas/extraer_bd.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:02_arquitectura/arquitectura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:01_contexto/naturaleza-del-proyecto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:herramientas/generar_indice.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:09_riesgos/deuda-tecnica.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:02_arquitectura/configuracion-abase-ini.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:06_artefactos/repositorio-git.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:04_datos/metricas-del-negocio.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:05_ejecutable/menu-principal.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:README.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:CONTEXT_INDEX.md",
   "destino": "nota:03_funcional/mapa-funcional.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:COVERAGE.md",
   "destino": "nota:01_contexto/actores-y-roles.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:COVERAGE.md",
   "destino": "nota:07_historia/decisiones.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:COVERAGE.md",
   "destino": "nota:01_contexto/dominio-y-negocio.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:COVERAGE.md",
   "destino": "nota:01_contexto/naturaleza-del-proyecto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:COVERAGE.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:COVERAGE.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:COVERAGE.md",
   "destino": "nota:06_artefactos/repositorio-git.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:COVERAGE.md",
   "destino": "nota:02_arquitectura/seguridad.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:GLOSSARY.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:GLOSSARY.md",
   "destino": "nota:04_datos/codigos-y-estados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:GLOSSARY.md",
   "destino": "nota:03_funcional/fiscal-paraguay.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:GLOSSARY.md",
   "destino": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:GLOSSARY.md",
   "destino": "nota:02_arquitectura/configuracion-abase-ini.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:GLOSSARY.md",
   "destino": "nota:README.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:00_sistema/plantillas/Plantilla - Decision.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:SOURCES.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:00_sistema/plantillas/Plantilla - Riesgo o hallazgo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:CHANGELOG.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:MASTER_CONTEXT.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:04_datos/modelo-de-datos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:COVERAGE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:GLOSSARY.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:08_grafo/GRAFO.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:AGENTS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:02_arquitectura/seguridad.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:PROJECT_STATE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:04_datos/INDICE_DATOS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:CONTEXT_INDEX.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:09_riesgos/registro-de-riesgos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:00_sistema/plantillas/Plantilla - Bitacora.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:02_arquitectura/arquitectura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:00_sistema/plantillas/Plantilla - Nota de analisis.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:herramientas/generar_indice.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:09_riesgos/deuda-tecnica.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:05_ejecutable/menu-principal.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:README.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:Home.md",
   "destino": "nota:03_funcional/mapa-funcional.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:MASTER_CONTEXT.md",
   "destino": "nota:04_datos/procedimientos-heredados-dt.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:MASTER_CONTEXT.md",
   "destino": "nota:07_historia/decisiones.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:MASTER_CONTEXT.md",
   "destino": "nota:03_funcional/rubros-no-usados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:MASTER_CONTEXT.md",
   "destino": "nota:06_artefactos/prototipo-caja-html.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:MASTER_CONTEXT.md",
   "destino": "nota:PROJECT_STATE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:MASTER_CONTEXT.md",
   "destino": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:MASTER_CONTEXT.md",
   "destino": "nota:02_arquitectura/arquitectura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:MASTER_CONTEXT.md",
   "destino": "nota:01_contexto/naturaleza-del-proyecto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:MASTER_CONTEXT.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:MASTER_CONTEXT.md",
   "destino": "nota:05_ejecutable/sql-embebido.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:MASTER_CONTEXT.md",
   "destino": "nota:03_funcional/fiscal-paraguay.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:MASTER_CONTEXT.md",
   "destino": "nota:01_contexto/inventario-de-artefactos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:MASTER_CONTEXT.md",
   "destino": "nota:02_arquitectura/configuracion-abase-ini.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:MASTER_CONTEXT.md",
   "destino": "nota:02_arquitectura/dependencias-y-ejecucion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:MASTER_CONTEXT.md",
   "destino": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:MASTER_CONTEXT.md",
   "destino": "nota:09_riesgos/registro-de-riesgos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:MASTER_CONTEXT.md",
   "destino": "nota:04_datos/metricas-del-negocio.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:MASTER_CONTEXT.md",
   "destino": "nota:03_funcional/mapa-funcional.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:PROJECT_STATE.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:PROJECT_STATE.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:PROJECT_STATE.md",
   "destino": "nota:06_artefactos/prototipo-caja-html.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:PROJECT_STATE.md",
   "destino": "nota:04_datos/calidad-de-datos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:PROJECT_STATE.md",
   "destino": "nota:03_funcional/mapa-funcional.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:PROJECT_STATE.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:PROJECT_STATE.md",
   "destino": "nota:SOURCES.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:PROJECT_STATE.md",
   "destino": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:PROJECT_STATE.md",
   "destino": "nota:04_datos/codigos-y-estados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:PROJECT_STATE.md",
   "destino": "nota:02_arquitectura/dependencias-y-ejecucion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:PROJECT_STATE.md",
   "destino": "nota:02_arquitectura/configuracion-abase-ini.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:PROJECT_STATE.md",
   "destino": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:PROJECT_STATE.md",
   "destino": "nota:06_artefactos/repositorio-git.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:PROJECT_STATE.md",
   "destino": "nota:10_operacion/entorno-de-analisis.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:PROJECT_STATE.md",
   "destino": "nota:04_datos/metricas-del-negocio.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:PROJECT_STATE.md",
   "destino": "nota:02_arquitectura/seguridad.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:README.md",
   "destino": "nota:MASTER_CONTEXT.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:README.md",
   "destino": "nota:Home.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:README.md",
   "destino": "nota:PROJECT_STATE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:README.md",
   "destino": "nota:CONTEXT_INDEX.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:README.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:README.md",
   "destino": "nota:SOURCES.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:README.md",
   "destino": "nota:COVERAGE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:README.md",
   "destino": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:README.md",
   "destino": "nota:GLOSSARY.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:README.md",
   "destino": "nota:herramientas/verificaciones.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:README.md",
   "destino": "nota:10_operacion/configuracion-obsidian.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:README.md",
   "destino": "nota:AGENTS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:SOURCES.md",
   "destino": "nota:PROJECT_STATE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:SOURCES.md",
   "destino": "nota:herramientas/extraer_bd.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:SOURCES.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:SOURCES.md",
   "destino": "nota:02_arquitectura/dependencias-y-ejecucion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:SOURCES.md",
   "destino": "nota:herramientas/verificaciones.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:UNKNOWNS.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:UNKNOWNS.md",
   "destino": "nota:CHANGELOG.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:01_contexto/actores-y-roles.md",
   "destino": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:01_contexto/dominio-y-negocio.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:01_contexto/dominio-y-negocio.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:01_contexto/dominio-y-negocio.md",
   "destino": "nota:06_artefactos/prototipo-caja-html.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:01_contexto/dominio-y-negocio.md",
   "destino": "nota:03_funcional/fiscal-paraguay.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:01_contexto/dominio-y-negocio.md",
   "destino": "nota:04_datos/metricas-del-negocio.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:01_contexto/inventario-de-artefactos.md",
   "destino": "nota:06_artefactos/prototipo-caja-html.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:01_contexto/inventario-de-artefactos.md",
   "destino": "nota:02_arquitectura/dependencias-y-ejecucion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:01_contexto/inventario-de-artefactos.md",
   "destino": "nota:02_arquitectura/configuracion-abase-ini.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:01_contexto/inventario-de-artefactos.md",
   "destino": "nota:06_artefactos/repositorio-git.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:01_contexto/inventario-de-artefactos.md",
   "destino": "nota:10_operacion/entorno-de-analisis.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:01_contexto/naturaleza-del-proyecto.md",
   "destino": "nota:01_contexto/actores-y-roles.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:01_contexto/naturaleza-del-proyecto.md",
   "destino": "nota:03_funcional/rubros-no-usados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:01_contexto/naturaleza-del-proyecto.md",
   "destino": "nota:07_historia/decisiones.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:01_contexto/naturaleza-del-proyecto.md",
   "destino": "nota:PROJECT_STATE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:01_contexto/naturaleza-del-proyecto.md",
   "destino": "nota:02_arquitectura/arquitectura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:01_contexto/naturaleza-del-proyecto.md",
   "destino": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:01_contexto/naturaleza-del-proyecto.md",
   "destino": "nota:01_contexto/inventario-de-artefactos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:01_contexto/naturaleza-del-proyecto.md",
   "destino": "nota:05_ejecutable/menu-principal.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:02_arquitectura/arquitectura.md",
   "destino": "nota:05_ejecutable/estructura-del-ejecutable.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:02_arquitectura/arquitectura.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:02_arquitectura/arquitectura.md",
   "destino": "nota:05_ejecutable/sql-embebido.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:02_arquitectura/arquitectura.md",
   "destino": "nota:05_ejecutable/api-y-componentes.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:02_arquitectura/arquitectura.md",
   "destino": "nota:09_riesgos/registro-de-riesgos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:02_arquitectura/arquitectura.md",
   "destino": "nota:02_arquitectura/configuracion-abase-ini.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:02_arquitectura/arquitectura.md",
   "destino": "nota:02_arquitectura/seguridad.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:02_arquitectura/configuracion-abase-ini.md",
   "destino": "nota:03_funcional/rubros-no-usados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:02_arquitectura/configuracion-abase-ini.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:02_arquitectura/configuracion-abase-ini.md",
   "destino": "nota:02_arquitectura/seguridad.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:02_arquitectura/dependencias-y-ejecucion.md",
   "destino": "nota:02_arquitectura/configuracion-abase-ini.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:02_arquitectura/dependencias-y-ejecucion.md",
   "destino": "nota:07_historia/decisiones.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:02_arquitectura/dependencias-y-ejecucion.md",
   "destino": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:02_arquitectura/dependencias-y-ejecucion.md",
   "destino": "nota:05_ejecutable/informes-crystal.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:02_arquitectura/seguridad.md",
   "destino": "nota:05_ejecutable/sql-embebido.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:02_arquitectura/seguridad.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/administracion-y-utilidades.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/administracion-y-utilidades.md",
   "destino": "nota:05_ejecutable/sql-embebido.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/administracion-y-utilidades.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-AccesoLoginEJECTUASQL.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/administracion-y-utilidades.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-frmBackRest.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/administracion-y-utilidades.md",
   "destino": "nota:05_ejecutable/menu-principal.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/caja-y-arqueo.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_ArqueoIE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/caja-y-arqueo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoGrupoEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/caja-y-arqueo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_Arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/caja-y-arqueo.md",
   "destino": "nota:06_artefactos/prototipo-caja-html.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/caja-y-arqueo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_OtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/caja-y-arqueo.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/caja-y-arqueo.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_OtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/caja-y-arqueo.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/caja-y-arqueo.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_ArqueoAD.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/caja-y-arqueo.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_OtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/caja-y-arqueo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/caja-y-arqueo.md",
   "destino": "nota:04_datos/metricas-del-negocio.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/caja-y-arqueo.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_Arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/compras-y-proveedores.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedorDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/compras-y-proveedores.md",
   "destino": "nota:04_datos/calidad-de-datos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/compras-y-proveedores.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_PagoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/compras-y-proveedores.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/compras-y-proveedores.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/compras-y-proveedores.md",
   "destino": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/compras-y-proveedores.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/compras-y-proveedores.md",
   "destino": "nota:04_datos/metricas-del-negocio.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/compras-y-proveedores.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/compras-y-proveedores.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaCreditoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/creditos-y-cobranzas.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/creditos-y-cobranzas.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaClienteCuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/creditos-y-cobranzas.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/creditos-y-cobranzas.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClientePago.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/creditos-y-cobranzas.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_PagoCliente2.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/creditos-y-cobranzas.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaIntereses.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/creditos-y-cobranzas.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_PagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/creditos-y-cobranzas.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/creditos-y-cobranzas.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_ResumenCobranza.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/creditos-y-cobranzas.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteSaldo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/creditos-y-cobranzas.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/creditos-y-cobranzas.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaDiasAtraso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/fiscal-paraguay.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/fiscal-paraguay.md",
   "destino": "nota:05_ejecutable/mensajes-relevantes.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/fiscal-paraguay.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA105.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/fiscal-paraguay.md",
   "destino": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/informes.md",
   "destino": "nota:04_datos/INDICE_DATOS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/informes.md",
   "destino": "nota:05_ejecutable/informes-crystal.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/informes.md",
   "destino": "nota:05_ejecutable/menu-principal.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/informes.md",
   "destino": "nota:03_funcional/rubros-no-usados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/mapa-funcional.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/mapa-funcional.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/mapa-funcional.md",
   "destino": "nota:03_funcional/rubros-no-usados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/mapa-funcional.md",
   "destino": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/mapa-funcional.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/mapa-funcional.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/mapa-funcional.md",
   "destino": "nota:03_funcional/informes.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/mapa-funcional.md",
   "destino": "nota:03_funcional/fiscal-paraguay.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/mapa-funcional.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/mapa-funcional.md",
   "destino": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/mapa-funcional.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaCreditoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "destino": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_Presupuesto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "destino": "nota:03_funcional/fiscal-paraguay.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_Presupuesto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_DevolucionCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaRemision.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaCreditoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/productos-y-stock.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-frmGenerarCodigoBarra.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/productos-y-stock.md",
   "destino": "nota:04_datos/calidad-de-datos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/productos-y-stock.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-AumeDismPrecios.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/productos-y-stock.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/productos-y-stock.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Marca.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/productos-y-stock.md",
   "destino": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/productos-y-stock.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_AjustePositivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/productos-y-stock.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/productos-y-stock.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_AjusteNegativo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/rubros-no-usados.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-V_VehiHist.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/rubros-no-usados.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-MdlWebCam.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/rubros-no-usados.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-V_Cocina.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/rubros-no-usados.md",
   "destino": "nota:02_arquitectura/configuracion-abase-ini.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/rubros-no-usados.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_Viaje.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/rubros-no-usados.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_ReciboEquipo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-ClSeAdmi.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-AccesoLogin.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-ClSeCamb.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "destino": "nota:09_riesgos/registro-de-riesgos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_RegistroBorrado.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "destino": "nota:02_arquitectura/seguridad.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/ventas-y-facturacion.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/ventas-y-facturacion.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/ventas-y-facturacion.md",
   "destino": "nota:03_funcional/rubros-no-usados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/ventas-y-facturacion.md",
   "destino": "nota:04_datos/calidad-de-datos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/ventas-y-facturacion.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/ventas-y-facturacion.md",
   "destino": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/ventas-y-facturacion.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/ventas-y-facturacion.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/ventas-y-facturacion.md",
   "destino": "nota:04_datos/codigos-y-estados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/ventas-y-facturacion.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/ventas-y-facturacion.md",
   "destino": "nota:03_funcional/fiscal-paraguay.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:03_funcional/ventas-y-facturacion.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/calidad-de-datos.md",
   "destino": "nota:09_riesgos/deuda-tecnica.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/calidad-de-datos.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/codigos-y-estados.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/procedimientos-heredados-dt.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Egreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Diccionario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Permiso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteEF.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Propietario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA105.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_Arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedorDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Banco.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cadena.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_EgresoIngreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorSaldo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Parametro.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_OtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Ciudad.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteSaldo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoAjustePositivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Reporte.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_RegistroBorrado.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoFacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClientePago.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoIVA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Vendedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_DevolucionClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_AjustePositivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_ArqueoIE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_OtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_TipoEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_CondicionVenta.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Repartidor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Timbrado.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_DevolucionCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFacturaA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoDevolucionCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Cuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoGrupoEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_ProveedorEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Formulario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFC.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_AjusteNegativo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoOtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorEfectivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaIntereses.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaDiasAtraso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteDetalleP.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PresupuestoDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorPago.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoEgresoIngreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteNC.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_AjusteNegativoDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_ZonaVenta.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoClienteNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoEnvase.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Marca.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCQ.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoIG.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Impuesto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCompleto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoClienteCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedorDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_Presupuesto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Raza.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/modelo-de-datos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoAjusteNegativo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Agenda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoOtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Ingreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteEfectivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA105.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_DevolucionClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialAjustePositivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFacturaA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_AjustePositivoDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_OtroEgresoIG.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/INDICE_DATOS.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoFacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/metricas-del-negocio.md",
   "destino": "nota:04_datos/calidad-de-datos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/modelo-de-datos.md",
   "destino": "nota:04_datos/procedimientos-heredados-dt.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/modelo-de-datos.md",
   "destino": "nota:07_historia/linea-de-tiempo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/modelo-de-datos.md",
   "destino": "nota:04_datos/calidad-de-datos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/modelo-de-datos.md",
   "destino": "nota:04_datos/INDICE_DATOS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/modelo-de-datos.md",
   "destino": "nota:04_datos/codigos-y-estados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/modelo-de-datos.md",
   "destino": "nota:09_riesgos/deuda-tecnica.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/modelo-de-datos.md",
   "destino": "nota:08_grafo/GRAFO.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/procedimientos-heredados-dt.md",
   "destino": "nota:05_ejecutable/sql-embebido.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/procedimientos-heredados-dt.md",
   "destino": "nota:07_historia/linea-de-tiempo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/procedimientos-heredados-dt.md",
   "destino": "nota:04_datos/INDICE_DATOS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/api-y-componentes.md",
   "destino": "nota:02_arquitectura/dependencias-y-ejecucion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoFacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Egreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorEfectivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaIntereses.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:05_ejecutable/sql-embebido.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaDiasAtraso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:03_funcional/rubros-no-usados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_TipoEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Timbrado.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Agenda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoOtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Ingreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteEfectivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFacturaA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoDevolucionCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_DevolucionClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFacturaA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:05_ejecutable/informes-crystal.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoEnvase.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_EgresoIngreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:02_arquitectura/configuracion-abase-ini.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoIG.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_OtroEgresoIG.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoFacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoOtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/estructura-del-ejecutable.md",
   "destino": "nota:05_ejecutable/mensajes-relevantes.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/estructura-del-ejecutable.md",
   "destino": "nota:05_ejecutable/informes-crystal.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/estructura-del-ejecutable.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/estructura-del-ejecutable.md",
   "destino": "nota:02_arquitectura/arquitectura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/estructura-del-ejecutable.md",
   "destino": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/estructura-del-ejecutable.md",
   "destino": "nota:05_ejecutable/sql-embebido.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/estructura-del-ejecutable.md",
   "destino": "nota:05_ejecutable/api-y-componentes.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/estructura-del-ejecutable.md",
   "destino": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/estructura-del-ejecutable.md",
   "destino": "nota:05_ejecutable/menu-principal.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-frmFind.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/estructura-del-ejecutable.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-AumeDismPrecios.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-IngrContraseña.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-AccesoLogin.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_PresupuestoFoto1.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_MultiSeleccionCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaRemision.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-EstaFeHr.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-frmShowfields.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-ModuloAuxiliar.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_AjusteNegativo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-V_VehiHist.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_OtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-A_ModifarDicc.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-frmGroupBy.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_Arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_ResumenFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-frmGenerarCodigoBarra.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-frmFindForm.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-DBBynary.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-A_ElegirPDesc2.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_AjustePositivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-M_ProductoCompuesto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-PantInic.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_Produccion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-M_PlantillaTexto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-GenerarFacturas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-EditarTexto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-JSON.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-New_Funciones.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-InfoPart2Fech.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_PagoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-JanusCADTbar.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_Inventario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaClienteTipoPago.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaRemisionDetalleSerial.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-frmBackRest.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-ClsQrCode.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-frmPrintPreview.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-InfoBarr.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaCompraCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_MultiSeleccionSB.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-M_ProductoCombo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-frmColor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-M_ProductoDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-frmSummary.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_PresupuestoFoto2.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_LibroBanco.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaClienteCuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_PagoCliente2.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-AcercaDe.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-InfoPart3Fech.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-Grafico.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-EditarRegistro.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_Viaje.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_DevolucionCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-V_FiltroEspecial.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaClientePlantillaTexto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-frmqry.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_ProductoCosto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-A_InputBox.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/menu-principal.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-InfoComuFech.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-A_MsgBox2.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_Presupuesto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-InfoStockPrecio.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-frmTableview.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-A_InputBox1.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_Importacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-MantDicc.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_ReciboEquipo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-InfoGrafAño.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_MultiSeleccion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-M_Tarea.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-V_Cocina.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-cJSONScript.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-CodigoBarra.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-frmFoto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-NuevoRegistro.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_Cheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-MantGral.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_PagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_OrdenCompra.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-AccesoLoginEJECTUASQL.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-frmSort.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_OrdenPago.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-InfoComu.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-MenuPrin.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-Contraseña.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-ClSeAdmi.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-ModuloPrincipal.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-frmCardView.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-MdlWebCam.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_ArqueoAD.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_Prestamo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-A_ElegirPDesc.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-InfoNroDesdeHasta.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaCreditoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaClienteDetalleCompuesto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-A_ElegirMoviFech.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-ClSeCamb.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-InfoPartFech.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/api-y-componentes.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-InfoPresGraf.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_Transferencia.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaCreditoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_ResumenCobranza.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-MantGralRR.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-cStringBuilder.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/informes-crystal.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/informes-crystal.md",
   "destino": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/menu-principal.md",
   "destino": "nota:09_riesgos/registro-de-riesgos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/menu-principal.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/sql-embebido.md",
   "destino": "nota:09_riesgos/registro-de-riesgos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/sql-embebido.md",
   "destino": "nota:02_arquitectura/seguridad.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:06_artefactos/prototipo-caja-html.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:06_artefactos/prototipo-caja-html.md",
   "destino": "nota:03_funcional/mapa-funcional.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:06_artefactos/repositorio-git.md",
   "destino": "nota:09_riesgos/registro-de-riesgos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:06_artefactos/repositorio-git.md",
   "destino": "nota:07_historia/decisiones.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:07_historia/decisiones.md",
   "destino": "nota:05_ejecutable/sql-embebido.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:07_historia/decisiones.md",
   "destino": "nota:03_funcional/rubros-no-usados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:07_historia/linea-de-tiempo.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:07_historia/linea-de-tiempo.md",
   "destino": "nota:CHANGELOG.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:08_grafo/GRAFO.md",
   "destino": "nota:herramientas/construir_grafo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/deuda-tecnica.md",
   "destino": "nota:04_datos/procedimientos-heredados-dt.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/deuda-tecnica.md",
   "destino": "nota:03_funcional/rubros-no-usados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/deuda-tecnica.md",
   "destino": "nota:04_datos/modelo-de-datos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/deuda-tecnica.md",
   "destino": "nota:05_ejecutable/INDICE_EJECUTABLE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/deuda-tecnica.md",
   "destino": "nota:05_ejecutable/sql-embebido.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/deuda-tecnica.md",
   "destino": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/deuda-tecnica.md",
   "destino": "nota:02_arquitectura/configuracion-abase-ini.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/deuda-tecnica.md",
   "destino": "nota:02_arquitectura/seguridad.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "nota:04_datos/calidad-de-datos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "nota:05_ejecutable/sql-embebido.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "nota:09_riesgos/deuda-tecnica.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "nota:02_arquitectura/configuracion-abase-ini.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "nota:02_arquitectura/dependencias-y-ejecucion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "nota:05_ejecutable/brecha-exe-vs-base.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "nota:06_artefactos/repositorio-git.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "nota:01_contexto/inventario-de-artefactos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "nota:05_ejecutable/menu-principal.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:10_operacion/configuracion-obsidian.md",
   "destino": "nota:Home.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:10_operacion/entorno-de-analisis.md",
   "destino": "nota:herramientas/verificaciones.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:10_operacion/entorno-de-analisis.md",
   "destino": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:10_operacion/entorno-de-analisis.md",
   "destino": "nota:herramientas/extraer_bd.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "destino": "nota:herramientas/validar_boveda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "destino": "nota:CHANGELOG.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "destino": "nota:COVERAGE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "destino": "nota:herramientas/verificaciones.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "destino": "nota:CONTEXT_INDEX.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "destino": "nota:herramientas/extraer_exe.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "destino": "nota:herramientas/generar_notas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "destino": "nota:01_contexto/actores-y-roles.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "destino": "nota:herramientas/extraer_bd.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "destino": "nota:herramientas/generar_indice.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "destino": "nota:herramientas/construir_grafo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "destino": "nota:herramientas/detectar_cambios.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:herramientas/construir_grafo.md",
   "destino": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:herramientas/detectar_cambios.md",
   "destino": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:herramientas/extraer_bd.md",
   "destino": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:herramientas/extraer_exe.md",
   "destino": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:herramientas/generar_indice.md",
   "destino": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:herramientas/generar_notas.md",
   "destino": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:herramientas/validar_boveda.md",
   "destino": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:herramientas/verificaciones.md",
   "destino": "nota:10_operacion/entorno-de-analisis.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:herramientas/verificaciones.md",
   "destino": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:validacion/INFORME_VALIDACION.md",
   "destino": "nota:Home.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:validacion/INFORME_VALIDACION.md",
   "destino": "nota:herramientas/validar_boveda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:validacion/INFORME_VALIDACION.md",
   "destino": "nota:05_ejecutable/menu-principal.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:validacion/INFORME_VALIDACION.md",
   "destino": "nota:herramientas/extraer_bd.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:validacion/INFORME_VALIDACION.md",
   "destino": "nota:UNKNOWNS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:validacion/INFORME_VALIDACION.md",
   "destino": "nota:10_operacion/mantenimiento-de-la-boveda.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:validacion/INFORME_VALIDACION.md",
   "destino": "nota:10_operacion/entorno-de-analisis.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:validacion/INFORME_VALIDACION.md",
   "destino": "nota:AGENTS.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:00_sistema/plantillas/Plantilla - Bitacora.md",
   "destino": "nota:herramientas/detectar_cambios.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:00_sistema/plantillas/Plantilla - Decision.md",
   "destino": "nota:07_historia/decisiones.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:00_sistema/plantillas/Plantilla - Riesgo o hallazgo.md",
   "destino": "nota:09_riesgos/registro-de-riesgos.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Agenda.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Agenda.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Banco.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Banco.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Banco.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCQ.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Banco.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cadena.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cadena.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Ciudad.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Ciudad.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Vendedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA105.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Repartidor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteEfectivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoDevolucionCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cadena.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA105.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_ZonaVenta.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Ciudad.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoIG.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoFacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_CondicionVenta.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_CondicionVenta.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_CondicionVenta.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_CondicionVenta.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Impuesto.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteDetalleP.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Impuesto.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Impuesto.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Marca.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Marca.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Marca.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Marca.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteDetalleP.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Impuesto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoEnvase.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Marca.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialAjustePositivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Propietario.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Propietario.md",
   "destino": "nota:03_funcional/rubros-no-usados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoFacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorEfectivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Ciudad.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_ProveedorEgreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_ProveedorEgreso.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_ProveedorEgreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_OtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_ProveedorEgreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Ciudad.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Raza.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Raza.md",
   "destino": "nota:03_funcional/rubros-no-usados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Repartidor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Repartidor.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Repartidor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Ciudad.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Timbrado.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Timbrado.md",
   "destino": "nota:03_funcional/fiscal-paraguay.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoAjusteNegativo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoAjusteNegativo.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoAjustePositivo.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialAjustePositivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoAjustePositivo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoAjustePositivo.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoCliente.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoEgreso.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoEgreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoGrupoEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoEgreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_TipoEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoEgreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_OtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoEgreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoEgresoIngreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoEgresoIngreso.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoEnvase.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoEnvase.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoGrupoEgreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_TipoEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoGrupoEgreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoGrupoEgreso.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoGrupoEgreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_OtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoProducto.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoProducto.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoProducto.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoProducto.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Vendedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Vendedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Vendedor.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Vendedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Ciudad.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_ZonaVenta.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_ZonaVenta.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Diccionario.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Diccionario.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Formulario.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Formulario.md",
   "destino": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Parametro.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Timbrado.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Parametro.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Parametro.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Permiso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Permiso.md",
   "destino": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Permiso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Formulario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_RegistroBorrado.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_RegistroBorrado.md",
   "destino": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Reporte.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Reporte.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "destino": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjusteNegativo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoAjusteNegativo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjusteNegativo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjusteNegativo.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjusteNegativo.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_AjusteNegativo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjusteNegativoDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Impuesto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjusteNegativoDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjusteNegativoDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_AjusteNegativo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjusteNegativoDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjusteNegativoDetalle.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjustePositivo.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjustePositivo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoAjustePositivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjustePositivo.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialAjustePositivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjustePositivo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjustePositivo.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_AjustePositivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjustePositivoDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Impuesto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjustePositivoDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjustePositivoDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_AjustePositivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjustePositivoDetalle.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialAjustePositivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjustePositivoDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjustePositivoDetalle.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_Arqueo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_Arqueo.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_Arqueo.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_Arqueo.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_Arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_DevolucionCliente.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_DevolucionCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Vendedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_DevolucionCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_DevolucionCliente.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_DevolucionCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_DevolucionCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_DevolucionClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_DevolucionCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_DevolucionClienteDetalle.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_DevolucionClienteDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_DevolucionClienteDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_DevolucionCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_DevolucionClienteDetalle.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_DevolucionClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_DevolucionClienteDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_EgresoIngreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_EgresoIngreso.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_EgresoIngreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoEgresoIngreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Cuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_Arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Vendedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_CondicionVenta.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA105.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA105.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Repartidor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Timbrado.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaClienteCuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Cuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaIntereses.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaDiasAtraso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteDetalleP.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Impuesto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA105.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA105.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_CondicionVenta.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedorDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Impuesto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedorDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedorDetalle.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedorDetalle.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedorDetalle.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedorDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedorDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedorDetalle.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoCliente.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaCreditoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA105.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoCliente.md",
   "destino": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoClienteDetalle.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoClienteDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Impuesto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoClienteDetalle.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoClienteDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoClienteDetalle.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA105.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoClienteDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoClienteDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoClienteDetalle.md",
   "destino": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedor.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedor.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaCreditoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedorDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Impuesto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedorDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedorDetalle.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedorDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedorDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedorDetalle.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_OtroEgreso.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_OtroEgreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_Arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_OtroEgreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_OtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_OtroEgreso.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_OtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_OtroEgreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_ProveedorEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_OtroEgreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_OtroEgreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_OtroEgreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoOtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_PagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCQ.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteEF.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteEfectivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteCheque.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteCheque.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Banco.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteCheque.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteCheque.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteCheque.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteCheque.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCQ.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteCheque.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteSaldo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFacturaA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteNotaCredito.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteNotaCredito.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteNotaCredito.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteNC.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteNotaCredito.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteNotaCredito.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteNotaCredito.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteNotaCredito.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_Arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_PagoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorEfectivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorCheque.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Banco.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorCheque.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorCheque.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorCheque.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorCheque.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorFactura.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorFactura.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorFactura.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorSaldo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorFactura.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorFactura.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorFactura.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFacturaA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorFactura.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorFactura.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorNotaCredito.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorNotaCredito.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorNotaCredito.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorNotaCredito.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorNotaCredito.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorNotaCredito.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_Presupuesto.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Vendedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_Presupuesto.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_Presupuesto.md",
   "destino": "nota:05_ejecutable/objetos/PV-OBJ-T_Presupuesto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_Presupuesto.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_Presupuesto.md",
   "destino": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PresupuestoDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Impuesto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PresupuestoDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PresupuestoDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_Presupuesto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PresupuestoDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PresupuestoDetalle.md",
   "destino": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Arqueo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Arqueo.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Arqueo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_Arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_ArqueoIE.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_OtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_ArqueoIE.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_ArqueoIE.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Cuota.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Cuota.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Cuota.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_DevolucionClienteDetalle.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_DevolucionClienteDetalle.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_DevolucionClienteDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_DevolucionClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_DevolucionClienteDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_DevolucionCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_DevolucionClienteDetalle.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoDevolucionCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Egreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoFacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Egreso.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Egreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Egreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorEfectivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Egreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Egreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Egreso.md",
   "destino": "nota:09_riesgos/deuda-tecnica.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Egreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoOtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoFacturaProveedor.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoFacturaProveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Egreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoFacturaProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoFacturaProveedor.md",
   "destino": "nota:09_riesgos/deuda-tecnica.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoFacturaProveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoOtroEgreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_OtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoOtroEgreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Egreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoOtroEgreso.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorCheque.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorCheque.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Egreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorCheque.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorCheque.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorCheque.md",
   "destino": "nota:09_riesgos/deuda-tecnica.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorCheque.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorEfectivo.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorEfectivo.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Egreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorEfectivo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorEfectivo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorEfectivo.md",
   "destino": "nota:09_riesgos/deuda-tecnica.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorNotaCredito.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorNotaCredito.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorNotaCredito.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Egreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorNotaCredito.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorNotaCredito.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorNotaCredito.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorNotaCredito.md",
   "destino": "nota:09_riesgos/deuda-tecnica.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_ArqueoIE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClientePago.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFacturaA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFC.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteSaldo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_DevolucionClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoFacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuota.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuota.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuota.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuota.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuota.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuota.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaDiasAtraso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaIntereses.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaDiasAtraso.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaDiasAtraso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaIntereses.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaDiasAtraso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaIntereses.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaIntereses.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteDetalle.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteDetalleP.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Impuesto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteDetalleP.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteDetalleP.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteDetalleP.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA.md",
   "destino": "nota:03_funcional/fiscal-paraguay.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA105.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoIVA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA105.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA105.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA105.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA105.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA105.md",
   "destino": "nota:03_funcional/fiscal-paraguay.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA105.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClientePago.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteSaldo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClientePago.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClientePago.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteProducto.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteProducto.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteProducto.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteProducto.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteSaldo.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteSaldo.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteSaldo.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClientePago.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteSaldo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteSaldo.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoIG.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoIG.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoIG.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoOtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoIG.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoIVA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoOtroEgreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_OtroEgresoIG.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoOtroEgreso.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoOtroEgreso.md",
   "destino": "nota:09_riesgos/deuda-tecnica.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoOtroEgreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoIG.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoFacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedorDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorPago.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorSaldo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFacturaA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorDetalle.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedorDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorDetalle.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorPago.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorSaldo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorPago.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorPago.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorSaldo.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorPago.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorSaldo.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorSaldo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorSaldo.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorSaldo.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialAjustePositivo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialAjustePositivo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoAjustePositivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialAjustePositivo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_AjustePositivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialAjustePositivo.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialAjustePositivo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_AjustePositivoDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Vendedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_CondicionVenta.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Marca.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedorDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_CondicionVenta.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Marca.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoCliente.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoProveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoProveedor.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Ingreso.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Ingreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoFacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Ingreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Ingreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Ingreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Ingreso.md",
   "destino": "nota:09_riesgos/deuda-tecnica.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Ingreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteEfectivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Ingreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoDevolucionCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoDevolucionCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Ingreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoDevolucionCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoDevolucionCliente.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoDevolucionCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_DevolucionClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoEgreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Egreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoEgreso.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoEgreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Ingreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoFacturaCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Ingreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoFacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoFacturaCliente.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoFacturaCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteCheque.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteCheque.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteCheque.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoClienteCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteCheque.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteCheque.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Ingreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteEfectivo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteEfectivo.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteEfectivo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteEfectivo.md",
   "destino": "nota:09_riesgos/deuda-tecnica.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteEfectivo.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Ingreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteNotaCredito.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteNotaCredito.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteNotaCredito.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoClienteNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteNotaCredito.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteNotaCredito.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteNotaCredito.md",
   "destino": "nota:09_riesgos/deuda-tecnica.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteNotaCredito.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_Ingreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteNC.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoCliente.md",
   "destino": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoCliente.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA105.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA.md",
   "destino": "nota:03_funcional/fiscal-paraguay.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA.md",
   "destino": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoIVA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA105.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA105.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA105.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA105.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA105.md",
   "destino": "nota:03_funcional/fiscal-paraguay.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA105.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA105.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA105.md",
   "destino": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteProducto.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteProducto.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteProducto.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteProducto.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteProducto.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteProducto.md",
   "destino": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoProveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoProveedor.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedorDetalle.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoProveedor.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_OtroEgreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_ArqueoIE.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_OtroEgreso.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_OtroEgreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoGrupoEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_OtroEgreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_OtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_OtroEgreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_ProveedorEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_OtroEgreso.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_OtroEgresoIG.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_OtroEgreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_OtroEgresoIG.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_OtroEgresoIG.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_OtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_OtroEgresoIG.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoOtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCheque.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCheque.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Banco.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCheque.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCheque.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoClienteCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCompleto.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCompleto.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteNC.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCompleto.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFC.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCompleto.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCQ.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCompleto.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteEF.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCQ.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCQ.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_Banco.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCQ.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCQ.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCompleto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCQ.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoClienteCheque.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteEF.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteEF.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteEF.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCompleto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFactura.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFactura.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFactura.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFactura.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFC.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFactura.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteSaldo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFactura.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFacturaA.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFacturaA.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFacturaA.md",
   "destino": "nota:09_riesgos/deuda-tecnica.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFacturaA.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFC.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCompleto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFC.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFC.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFC.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteNC.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCompleto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteNC.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoClienteNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteNC.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteNC.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteNotaCredito.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoClienteNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteNotaCredito.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteNotaCredito.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFactura.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorSaldo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFactura.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFactura.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFactura.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFacturaA.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorFactura.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFacturaA.md",
   "destino": "nota:09_riesgos/deuda-tecnica.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFacturaA.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFacturaA.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorNotaCredito.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorNotaCredito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorNotaCredito.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorNotaCredito.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_TipoEgreso.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_TipoEgreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_TipoEgreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-M_TipoGrupoEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoIVA.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoIVA.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoIVA.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoIVA.md",
   "destino": "nota:03_funcional/fiscal-paraguay.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoIVA.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoIG.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoProducto.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoProducto.md",
   "destino": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteProducto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoProducto.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-AccesoLogin.md",
   "destino": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-AccesoLoginEJECTUASQL.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-AcercaDe.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-AumeDismPrecios.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-A_ElegirMoviFech.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-A_ElegirPDesc.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-A_ElegirPDesc2.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-A_InputBox.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-A_InputBox1.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-A_ModifarDicc.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-A_MsgBox2.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-cJSONScript.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-ClSeAdmi.md",
   "destino": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-ClSeCamb.md",
   "destino": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-ClsQrCode.md",
   "destino": "nota:03_funcional/fiscal-paraguay.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-CodigoBarra.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-Contraseña.md",
   "destino": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-cStringBuilder.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-DBBynary.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-EditarRegistro.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-EditarTexto.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-EstaFeHr.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmBackRest.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmCardView.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmColor.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmFind.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmFindForm.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmFoto.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmGenerarCodigoBarra.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmGenerarCodigoBarra.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmGroupBy.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmPrintPreview.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmqry.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmShowfields.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmSort.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmSummary.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmTableview.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-GenerarFacturas.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-Grafico.md",
   "destino": "nota:03_funcional/informes.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoBarr.md",
   "destino": "nota:03_funcional/informes.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoComu.md",
   "destino": "nota:03_funcional/informes.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoComuFech.md",
   "destino": "nota:03_funcional/informes.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoGrafAño.md",
   "destino": "nota:03_funcional/informes.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoNroDesdeHasta.md",
   "destino": "nota:03_funcional/informes.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoPart2Fech.md",
   "destino": "nota:03_funcional/informes.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoPart3Fech.md",
   "destino": "nota:03_funcional/informes.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoPartFech.md",
   "destino": "nota:03_funcional/informes.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoPresGraf.md",
   "destino": "nota:03_funcional/informes.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoStockPrecio.md",
   "destino": "nota:03_funcional/informes.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoStockPrecio.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-IngrContraseña.md",
   "destino": "nota:03_funcional/usuarios-permisos-auditoria.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-JanusCADTbar.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-JSON.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-MantDicc.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-MantGral.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-MantGralRR.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-MdlWebCam.md",
   "destino": "nota:03_funcional/rubros-no-usados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-MenuPrin.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-ModuloAuxiliar.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-ModuloPrincipal.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-M_PlantillaTexto.md",
   "destino": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-M_ProductoCombo.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-M_ProductoCompuesto.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-M_ProductoDetalle.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-M_Tarea.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-New_Funciones.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-NuevoRegistro.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-PantInic.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_AjusteNegativo.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_AjusteNegativo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_AjusteNegativo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_AjustePositivo.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_AjustePositivo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_AjustePositivo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Arqueo.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Arqueo.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_Arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_ArqueoAD.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Cheque.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_DevolucionCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_DevolucionCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_DevolucionCliente.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaCliente.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaClienteCuota.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaClienteCuota.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaClienteDetalleCompuesto.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaClientePlantillaTexto.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaClienteTipoPago.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaCompraCliente.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaProveedor.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Importacion.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Inventario.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_LibroBanco.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_MultiSeleccion.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_MultiSeleccionCliente.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_MultiSeleccionCliente.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_MultiSeleccionSB.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaCreditoCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaCreditoCliente.md",
   "destino": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaCreditoProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaCreditoProveedor.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaRemision.md",
   "destino": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaRemisionDetalleSerial.md",
   "destino": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_OrdenCompra.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_OrdenPago.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_OtroEgreso.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_OtroEgreso.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_OtroEgreso.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_PagoCliente.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_PagoCliente.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_PagoCliente2.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_PagoProveedor.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_PagoProveedor.md",
   "destino": "nota:03_funcional/compras-y-proveedores.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Prestamo.md",
   "destino": "nota:03_funcional/caja-y-arqueo.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Presupuesto.md",
   "destino": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Presupuesto.md",
   "destino": "nota:04_datos/tablas/PV-TAB-T_Presupuesto.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_PresupuestoFoto1.md",
   "destino": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_PresupuestoFoto2.md",
   "destino": "nota:03_funcional/presupuestos-remisiones-notas-credito.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Produccion.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_ProductoCosto.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_ReciboEquipo.md",
   "destino": "nota:03_funcional/rubros-no-usados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_ResumenCobranza.md",
   "destino": "nota:03_funcional/creditos-y-cobranzas.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_ResumenFactura.md",
   "destino": "nota:03_funcional/ventas-y-facturacion.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Transferencia.md",
   "destino": "nota:03_funcional/productos-y-stock.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Viaje.md",
   "destino": "nota:03_funcional/rubros-no-usados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-V_Cocina.md",
   "destino": "nota:03_funcional/rubros-no-usados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-V_FiltroEspecial.md",
   "destino": "nota:03_funcional/administracion-y-utilidades.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-V_VehiHist.md",
   "destino": "nota:03_funcional/rubros-no-usados.md",
   "tipo": "enlaza",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "wikilink"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Agenda.md",
   "destino": "tab:M_Agenda",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Banco.md",
   "destino": "tab:M_Banco",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cadena.md",
   "destino": "tab:M_Cadena",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Ciudad.md",
   "destino": "tab:M_Ciudad",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Cliente.md",
   "destino": "tab:M_Cliente",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_CondicionVenta.md",
   "destino": "tab:M_CondicionVenta",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Impuesto.md",
   "destino": "tab:M_Impuesto",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Marca.md",
   "destino": "tab:M_Marca",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Producto.md",
   "destino": "tab:M_Producto",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Propietario.md",
   "destino": "tab:M_Propietario",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Proveedor.md",
   "destino": "tab:M_Proveedor",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_ProveedorEgreso.md",
   "destino": "tab:M_ProveedorEgreso",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Raza.md",
   "destino": "tab:M_Raza",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Repartidor.md",
   "destino": "tab:M_Repartidor",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Timbrado.md",
   "destino": "tab:M_Timbrado",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoAjusteNegativo.md",
   "destino": "tab:M_TipoAjusteNegativo",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoAjustePositivo.md",
   "destino": "tab:M_TipoAjustePositivo",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoCliente.md",
   "destino": "tab:M_TipoCliente",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoEgreso.md",
   "destino": "tab:M_TipoEgreso",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoEgresoIngreso.md",
   "destino": "tab:M_TipoEgresoIngreso",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoEnvase.md",
   "destino": "tab:M_TipoEnvase",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoGrupoEgreso.md",
   "destino": "tab:M_TipoGrupoEgreso",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_TipoProducto.md",
   "destino": "tab:M_TipoProducto",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_Vendedor.md",
   "destino": "tab:M_Vendedor",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-M_ZonaVenta.md",
   "destino": "tab:M_ZonaVenta",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Diccionario.md",
   "destino": "tab:S_Diccionario",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Formulario.md",
   "destino": "tab:S_Formulario",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Parametro.md",
   "destino": "tab:S_Parametro",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Permiso.md",
   "destino": "tab:S_Permiso",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_RegistroBorrado.md",
   "destino": "tab:S_RegistroBorrado",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Reporte.md",
   "destino": "tab:S_Reporte",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-S_Usuario.md",
   "destino": "tab:S_Usuario",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjusteNegativo.md",
   "destino": "tab:T_AjusteNegativo",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjusteNegativoDetalle.md",
   "destino": "tab:T_AjusteNegativoDetalle",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjustePositivo.md",
   "destino": "tab:T_AjustePositivo",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_AjustePositivoDetalle.md",
   "destino": "tab:T_AjustePositivoDetalle",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_Arqueo.md",
   "destino": "tab:T_Arqueo",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_DevolucionCliente.md",
   "destino": "tab:T_DevolucionCliente",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_DevolucionClienteDetalle.md",
   "destino": "tab:T_DevolucionClienteDetalle",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_EgresoIngreso.md",
   "destino": "tab:T_EgresoIngreso",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaCliente.md",
   "destino": "tab:T_FacturaCliente",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteCuota.md",
   "destino": "tab:T_FacturaClienteCuota",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaClienteDetalle.md",
   "destino": "tab:T_FacturaClienteDetalle",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedor.md",
   "destino": "tab:T_FacturaProveedor",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_FacturaProveedorDetalle.md",
   "destino": "tab:T_FacturaProveedorDetalle",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoCliente.md",
   "destino": "tab:T_NotaCreditoCliente",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoClienteDetalle.md",
   "destino": "tab:T_NotaCreditoClienteDetalle",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedor.md",
   "destino": "tab:T_NotaCreditoProveedor",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_NotaCreditoProveedorDetalle.md",
   "destino": "tab:T_NotaCreditoProveedorDetalle",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_OtroEgreso.md",
   "destino": "tab:T_OtroEgreso",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoCliente.md",
   "destino": "tab:T_PagoCliente",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteCheque.md",
   "destino": "tab:T_PagoClienteCheque",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteFactura.md",
   "destino": "tab:T_PagoClienteFactura",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoClienteNotaCredito.md",
   "destino": "tab:T_PagoClienteNotaCredito",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedor.md",
   "destino": "tab:T_PagoProveedor",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorCheque.md",
   "destino": "tab:T_PagoProveedorCheque",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorFactura.md",
   "destino": "tab:T_PagoProveedorFactura",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PagoProveedorNotaCredito.md",
   "destino": "tab:T_PagoProveedorNotaCredito",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_Presupuesto.md",
   "destino": "tab:T_Presupuesto",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/tablas/PV-TAB-T_PresupuestoDetalle.md",
   "destino": "tab:T_PresupuestoDetalle",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Arqueo.md",
   "destino": "vis:V_Arqueo",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_ArqueoIE.md",
   "destino": "vis:V_ArqueoIE",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Cuota.md",
   "destino": "vis:V_Cuota",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_DevolucionClienteDetalle.md",
   "destino": "vis:V_DevolucionClienteDetalle",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Egreso.md",
   "destino": "vis:V_Egreso",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoFacturaProveedor.md",
   "destino": "vis:V_EgresoFacturaProveedor",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoOtroEgreso.md",
   "destino": "vis:V_EgresoOtroEgreso",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorCheque.md",
   "destino": "vis:V_EgresoPagoProveedorCheque",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorEfectivo.md",
   "destino": "vis:V_EgresoPagoProveedorEfectivo",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_EgresoPagoProveedorNotaCredito.md",
   "destino": "vis:V_EgresoPagoProveedorNotaCredito",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaCliente.md",
   "destino": "vis:V_FacturaCliente",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuota.md",
   "destino": "vis:V_FacturaClienteCuota",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaDiasAtraso.md",
   "destino": "vis:V_FacturaClienteCuotaDiasAtraso",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteCuotaIntereses.md",
   "destino": "vis:V_FacturaClienteCuotaIntereses",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteDetalle.md",
   "destino": "vis:V_FacturaClienteDetalle",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteDetalleP.md",
   "destino": "vis:V_FacturaClienteDetalleP",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA.md",
   "destino": "vis:V_FacturaClienteIVA",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteIVA105.md",
   "destino": "vis:V_FacturaClienteIVA105",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClientePago.md",
   "destino": "vis:V_FacturaClientePago",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteProducto.md",
   "destino": "vis:V_FacturaClienteProducto",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaClienteSaldo.md",
   "destino": "vis:V_FacturaClienteSaldo",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoIG.md",
   "destino": "vis:V_FacturaNotaCreditoIG",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaNotaCreditoOtroEgreso.md",
   "destino": "vis:V_FacturaNotaCreditoOtroEgreso",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedor.md",
   "destino": "vis:V_FacturaProveedor",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorDetalle.md",
   "destino": "vis:V_FacturaProveedorDetalle",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorPago.md",
   "destino": "vis:V_FacturaProveedorPago",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FacturaProveedorSaldo.md",
   "destino": "vis:V_FacturaProveedorSaldo",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialAjustePositivo.md",
   "destino": "vis:V_FiltroEspecialAjustePositivo",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaCliente.md",
   "destino": "vis:V_FiltroEspecialFacturaCliente",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialFacturaProveedor.md",
   "destino": "vis:V_FiltroEspecialFacturaProveedor",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoCliente.md",
   "destino": "vis:V_FiltroEspecialPagoCliente",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_FiltroEspecialPagoProveedor.md",
   "destino": "vis:V_FiltroEspecialPagoProveedor",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_Ingreso.md",
   "destino": "vis:V_Ingreso",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoDevolucionCliente.md",
   "destino": "vis:V_IngresoDevolucionCliente",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoEgreso.md",
   "destino": "vis:V_IngresoEgreso",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoFacturaCliente.md",
   "destino": "vis:V_IngresoFacturaCliente",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteCheque.md",
   "destino": "vis:V_IngresoPagoClienteCheque",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteEfectivo.md",
   "destino": "vis:V_IngresoPagoClienteEfectivo",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_IngresoPagoClienteNotaCredito.md",
   "destino": "vis:V_IngresoPagoClienteNotaCredito",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoCliente.md",
   "destino": "vis:V_NotaCreditoCliente",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA.md",
   "destino": "vis:V_NotaCreditoClienteIVA",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteIVA105.md",
   "destino": "vis:V_NotaCreditoClienteIVA105",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoClienteProducto.md",
   "destino": "vis:V_NotaCreditoClienteProducto",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_NotaCreditoProveedor.md",
   "destino": "vis:V_NotaCreditoProveedor",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_OtroEgreso.md",
   "destino": "vis:V_OtroEgreso",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_OtroEgresoIG.md",
   "destino": "vis:V_OtroEgresoIG",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCQ.md",
   "destino": "vis:V_PagoClienteCQ",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCheque.md",
   "destino": "vis:V_PagoClienteCheque",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteCompleto.md",
   "destino": "vis:V_PagoClienteCompleto",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteEF.md",
   "destino": "vis:V_PagoClienteEF",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFC.md",
   "destino": "vis:V_PagoClienteFC",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFactura.md",
   "destino": "vis:V_PagoClienteFactura",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteFacturaA.md",
   "destino": "vis:V_PagoClienteFacturaA",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteNC.md",
   "destino": "vis:V_PagoClienteNC",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoClienteNotaCredito.md",
   "destino": "vis:V_PagoClienteNotaCredito",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFactura.md",
   "destino": "vis:V_PagoProveedorFactura",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorFacturaA.md",
   "destino": "vis:V_PagoProveedorFacturaA",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_PagoProveedorNotaCredito.md",
   "destino": "vis:V_PagoProveedorNotaCredito",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_TipoEgreso.md",
   "destino": "vis:V_TipoEgreso",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoIVA.md",
   "destino": "vis:V_UnionFacturaNotaCreditoIVA",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:04_datos/vistas/PV-VIS-V_UnionFacturaNotaCreditoProducto.md",
   "destino": "vis:V_UnionFacturaNotaCreditoProducto",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-MenuPrin.md",
   "destino": "obj:MenuPrin",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-ModuloPrincipal.md",
   "destino": "obj:ModuloPrincipal",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-ClSeAdmi.md",
   "destino": "obj:ClSeAdmi",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-ClSeCamb.md",
   "destino": "obj:ClSeCamb",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoComuFech.md",
   "destino": "obj:InfoComuFech",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-AumeDismPrecios.md",
   "destino": "obj:AumeDismPrecios",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-PantInic.md",
   "destino": "obj:PantInic",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-AccesoLogin.md",
   "destino": "obj:AccesoLogin",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoPartFech.md",
   "destino": "obj:InfoPartFech",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-EstaFeHr.md",
   "destino": "obj:EstaFeHr",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-New_Funciones.md",
   "destino": "obj:New_Funciones",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-JanusCADTbar.md",
   "destino": "obj:JanusCADTbar",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-ModuloAuxiliar.md",
   "destino": "obj:ModuloAuxiliar",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmFind.md",
   "destino": "obj:frmFind",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmColor.md",
   "destino": "obj:frmColor",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmFindForm.md",
   "destino": "obj:frmFindForm",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmGroupBy.md",
   "destino": "obj:frmGroupBy",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmPrintPreview.md",
   "destino": "obj:frmPrintPreview",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmqry.md",
   "destino": "obj:frmqry",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmSort.md",
   "destino": "obj:frmSort",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmSummary.md",
   "destino": "obj:frmSummary",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmCardView.md",
   "destino": "obj:frmCardView",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmTableview.md",
   "destino": "obj:frmTableview",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-MantDicc.md",
   "destino": "obj:MantDicc",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmShowfields.md",
   "destino": "obj:frmShowfields",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-AcercaDe.md",
   "destino": "obj:AcercaDe",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmBackRest.md",
   "destino": "obj:frmBackRest",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoBarr.md",
   "destino": "obj:InfoBarr",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoPresGraf.md",
   "destino": "obj:InfoPresGraf",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-A_ElegirPDesc.md",
   "destino": "obj:A_ElegirPDesc",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-A_ModifarDicc.md",
   "destino": "obj:A_ModifarDicc",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-M_Tarea.md",
   "destino": "obj:M_Tarea",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-MantGral.md",
   "destino": "obj:MantGral",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_DevolucionCliente.md",
   "destino": "obj:T_DevolucionCliente",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-A_ElegirMoviFech.md",
   "destino": "obj:A_ElegirMoviFech",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaCompraCliente.md",
   "destino": "obj:T_FacturaCompraCliente",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoPart3Fech.md",
   "destino": "obj:InfoPart3Fech",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoStockPrecio.md",
   "destino": "obj:InfoStockPrecio",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_MultiSeleccionSB.md",
   "destino": "obj:T_MultiSeleccionSB",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaCreditoCliente.md",
   "destino": "obj:T_NotaCreditoCliente",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaCreditoProveedor.md",
   "destino": "obj:T_NotaCreditoProveedor",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_PagoCliente2.md",
   "destino": "obj:T_PagoCliente2",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_PagoProveedor.md",
   "destino": "obj:T_PagoProveedor",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_ArqueoAD.md",
   "destino": "obj:T_ArqueoAD",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_MultiSeleccion.md",
   "destino": "obj:T_MultiSeleccion",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_AjustePositivo.md",
   "destino": "obj:T_AjustePositivo",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-M_ProductoCompuesto.md",
   "destino": "obj:M_ProductoCompuesto",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-EditarRegistro.md",
   "destino": "obj:EditarRegistro",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-MantGralRR.md",
   "destino": "obj:MantGralRR",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-V_FiltroEspecial.md",
   "destino": "obj:V_FiltroEspecial",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoGrafAño.md",
   "destino": "obj:InfoGrafAño",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoComu.md",
   "destino": "obj:InfoComu",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-NuevoRegistro.md",
   "destino": "obj:NuevoRegistro",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_ProductoCosto.md",
   "destino": "obj:T_ProductoCosto",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-CodigoBarra.md",
   "destino": "obj:CodigoBarra",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoPart2Fech.md",
   "destino": "obj:InfoPart2Fech",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Importacion.md",
   "destino": "obj:T_Importacion",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-GenerarFacturas.md",
   "destino": "obj:GenerarFacturas",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Produccion.md",
   "destino": "obj:T_Produccion",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaRemision.md",
   "destino": "obj:T_NotaRemision",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaClienteTipoPago.md",
   "destino": "obj:T_FacturaClienteTipoPago",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_NotaRemisionDetalleSerial.md",
   "destino": "obj:T_NotaRemisionDetalleSerial",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaClienteCuota.md",
   "destino": "obj:T_FacturaClienteCuota",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_AjusteNegativo.md",
   "destino": "obj:T_AjusteNegativo",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Prestamo.md",
   "destino": "obj:T_Prestamo",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-IngrContraseña.md",
   "destino": "obj:IngrContraseña",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaClientePlantillaTexto.md",
   "destino": "obj:T_FacturaClientePlantillaTexto",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-M_PlantillaTexto.md",
   "destino": "obj:M_PlantillaTexto",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_OtroEgreso.md",
   "destino": "obj:T_OtroEgreso",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_MultiSeleccionCliente.md",
   "destino": "obj:T_MultiSeleccionCliente",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Arqueo.md",
   "destino": "obj:T_Arqueo",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_OrdenPago.md",
   "destino": "obj:T_OrdenPago",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_ResumenCobranza.md",
   "destino": "obj:T_ResumenCobranza",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_ResumenFactura.md",
   "destino": "obj:T_ResumenFactura",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Viaje.md",
   "destino": "obj:T_Viaje",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-M_ProductoDetalle.md",
   "destino": "obj:M_ProductoDetalle",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_LibroBanco.md",
   "destino": "obj:T_LibroBanco",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-V_VehiHist.md",
   "destino": "obj:V_VehiHist",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-AccesoLoginEJECTUASQL.md",
   "destino": "obj:AccesoLoginEJECTUASQL",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-InfoNroDesdeHasta.md",
   "destino": "obj:InfoNroDesdeHasta",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaClienteDetalleCompuesto.md",
   "destino": "obj:T_FacturaClienteDetalleCompuesto",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Inventario.md",
   "destino": "obj:T_Inventario",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-Grafico.md",
   "destino": "obj:Grafico",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-V_Cocina.md",
   "destino": "obj:V_Cocina",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-Contraseña.md",
   "destino": "obj:Contraseña",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_PresupuestoFoto1.md",
   "destino": "obj:T_PresupuestoFoto1",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-DBBynary.md",
   "destino": "obj:DBBynary",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Transferencia.md",
   "destino": "obj:T_Transferencia",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmGenerarCodigoBarra.md",
   "destino": "obj:frmGenerarCodigoBarra",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_ReciboEquipo.md",
   "destino": "obj:T_ReciboEquipo",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_OrdenCompra.md",
   "destino": "obj:T_OrdenCompra",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-A_ElegirPDesc2.md",
   "destino": "obj:A_ElegirPDesc2",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-EditarTexto.md",
   "destino": "obj:EditarTexto",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_PresupuestoFoto2.md",
   "destino": "obj:T_PresupuestoFoto2",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-frmFoto.md",
   "destino": "obj:frmFoto",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Presupuesto.md",
   "destino": "obj:T_Presupuesto",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-cStringBuilder.md",
   "destino": "obj:cStringBuilder",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-cJSONScript.md",
   "destino": "obj:cJSONScript",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-JSON.md",
   "destino": "obj:JSON",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-M_ProductoCombo.md",
   "destino": "obj:M_ProductoCombo",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-ClsQrCode.md",
   "destino": "obj:ClsQrCode",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-MdlWebCam.md",
   "destino": "obj:MdlWebCam",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_Cheque.md",
   "destino": "obj:T_Cheque",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_PagoCliente.md",
   "destino": "obj:T_PagoCliente",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-A_InputBox1.md",
   "destino": "obj:A_InputBox1",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaCliente.md",
   "destino": "obj:T_FacturaCliente",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-A_MsgBox2.md",
   "destino": "obj:A_MsgBox2",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-A_InputBox.md",
   "destino": "obj:A_InputBox",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:05_ejecutable/objetos/PV-OBJ-T_FacturaProveedor.md",
   "destino": "obj:T_FacturaProveedor",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "rsk:R-001",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "rsk:R-002",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "rsk:R-003",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "rsk:R-004",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "rsk:R-005",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "rsk:R-006",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "rsk:R-007",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "rsk:R-008",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "rsk:R-009",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "rsk:R-010",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "rsk:R-011",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "rsk:R-012",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "rsk:R-013",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "rsk:R-014",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "rsk:R-015",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "rsk:R-016",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  },
  {
   "origen": "nota:09_riesgos/registro-de-riesgos.md",
   "destino": "rsk:R-017",
   "tipo": "documenta",
   "estado": "VERIFICADA",
   "confianza": "alta",
   "evidencia": "frontmatter/nombre"
  }
 ]
}
```
