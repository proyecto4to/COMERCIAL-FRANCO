---
id: "PV-EXT-claves_foraneas"
titulo: "Extracción: claves_foraneas"
tipo: "evidencia"
nivel: 4
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Claves foráneas declaradas (15 filas)."
generado_por: "herramientas/extraer_bd.md"
actualizado: "2026-11-29"
tags: ["puntov/datos-maquina"]
---

# Extracción: claves_foraneas

Claves foráneas declaradas (15 filas). Evidencia de nivel 4 generada por `herramientas/extraer_bd.md`. **No editar a mano.**

```csv
"fk","tabla","columna","tabla_ref","columna_ref","is_disabled","create_date"
"FK_T_FacturaClienteCuota_T_FacturaCliente","T_FacturaClienteCuota","IdFacturaCliente","T_FacturaCliente","IdFacturaCliente","False","2019-07-21 20:40:33"
"FK_T_PagoClienteFactura_T_FacturaCliente","T_PagoClienteFactura","IdFacturaCliente","T_FacturaCliente","IdFacturaCliente","False","2019-07-21 20:40:33"
"FK_T_PagoProveedor_M_Proveedor","T_PagoProveedor","IdProveedor","M_Proveedor","IdProveedor","False","2019-07-21 20:44:35"
"FK_T_FacturaProveedor_M_Proveedor","T_FacturaProveedor","IdProveedor","M_Proveedor","IdProveedor","False","2010-09-16 16:12:04"
"FK_T_FacturaCliente_M_Cliente","T_FacturaCliente","IdCliente","M_Cliente","IdCliente","False","2019-07-21 20:40:32"
"FK_T_NotaCreditoCliente_M_Cliente","T_NotaCreditoCliente","IdCliente","M_Cliente","IdCliente","False","2017-05-16 08:03:25"
"FK_T_AjustePositivoDetalle_T_AjustePositivo","T_AjustePositivoDetalle","IdAjustePositivo","T_AjustePositivo","IdAjustePositivo","False","2011-02-24 13:24:58"
"FK_T_AjustePositivoDetalle_M_Producto","T_AjustePositivoDetalle","IdProducto","M_Producto","IdProducto","False","2019-10-25 14:59:01"
"FK_T_AjusteNegativoDetalle_M_Producto","T_AjusteNegativoDetalle","IdProducto","M_Producto","IdProducto","False","2019-10-25 14:59:01"
"FK_T_FacturaProveedorDetalle_M_Producto","T_FacturaProveedorDetalle","IdProducto","M_Producto","IdProducto","False","2019-10-25 14:59:01"
"FK_T_FacturaClienteDetalle_M_Producto","T_FacturaClienteDetalle","IdProducto","M_Producto","IdProducto","False","2019-10-25 15:03:42"
"FK_T_AjusteNegativoDetalle_T_AjusteNegativo","T_AjusteNegativoDetalle","IdAjusteNegativo","T_AjusteNegativo","IdAjusteNegativo","False","2011-02-24 13:23:26"
"FK_T_PagoClienteCheque_M_Banco","T_PagoClienteCheque","IdBanco","M_Banco","IdBanco","False","2010-09-16 16:28:37"
"FK_T_FacturaClienteDetalle_M_Impuesto","T_FacturaClienteDetalle","IdImpuesto","M_Impuesto","IdImpuesto","False","2019-10-25 15:03:42"
"FK_T_FacturaCliente_M_CondicionVenta","T_FacturaCliente","IdCondicionVenta","M_CondicionVenta","IdCondicionVenta","False","2019-07-21 20:40:32"
```
