---
id: "PV-HIS-TIEMPO"
titulo: "Línea de tiempo"
tipo: "historia"
nivel: 2
estado_conocimiento: "MIXTA"
confianza: "media"
resumen: "Cronología de 2004 a 2026 reconstruida con fechas del esquema, de los datos, de los principales de la base, del binario, de los archivos y de git."
fuentes: ["04_datos/_extraccion/objetos.md", "04_datos/_extraccion/principales.md", "04_datos/_extraccion/perfil_fechas.md"]
tags: ["puntov/historia"]
actualizado: "2026-11-29"
---

# Línea de tiempo

Cada evento indica su fuente. «Esquema» = `create_date` de `sys.objects`, que se conserva al montar la base. Las fechas son VERIFICADAS. Las interpretaciones van marcadas.

| Fecha | Evento | Fuente | Interpretación |
|---|---|---|---|
| 2004-09-10 | Primeras filas de `S_Diccionario` | `catalogo_S_Diccionario.md` | El marco genérico del proveedor ya existía (INFERIDA alta) |
| 2006-07-21 | Se crean las primeras tablas (`S_Usuario`, `S_Permiso`, `S_RegistroBorrado`…) | Esquema | Nace la base modelo de PuntoV |
| 2006-08 a 2006-11 | Compras, pagos, devoluciones, ajustes, notas de crédito, vistas de ingresos/egresos e IVA | Esquema | Núcleo comercial |
| 2006-09-20 | Principal `E***\Invitado` (nombre enmascarado) | `principales.md` | Equipo del desarrollador (INFERIDA media) |
| 2007-03-12 | `M_Timbrado` | Esquema | — |
| 2009-02-10 | `M_Raza`, `M_Propietario`, `S_Parametro`; usuario «Servicio Tecnico»; principal `CIATER\Invitado` | Esquema, `S_Usuario` | Instalación en un cliente ganadero (INFERIDA alta) |
| 2009-12 a 2010-09 | Tipos y grupos de egreso, proveedores, condiciones de venta, vendedores, filtros especiales | Esquema | — |
| **2011-02-24** | Se (re)crean tres usuarios del comercio; primera factura con fecha válida | `S_Usuario`, `perfil_fechas.md` | **Empieza el uso en Comercial Franco** (INFERIDA alta) |
| 2012-01-31 | Vistas de IVA 10 %/5 % (`*IVA105`) y medios de pago | Esquema | — |
| 2014-11-25 | `T_Presupuesto` | Esquema | — |
| 2015 | Empieza la impresión de facturas por sistema (263); principal `FRANCOCOMERCIO\Administrador` (29/10) | VQ-07, `principales.md` | — |
| 2015-08-16/22 | Cuotas, intereses, pagos por factura | Esquema | Se formaliza la venta en cuotas |
| 2016–2018 | Las ventas pasan de Gs 283 M a 514 M | VQ-14 | Crecimiento con electrodomésticos |
| 2017-08-05 | Compra con un error de carga de Gs 652.330 M | VQ-16 | — |
| 2019-07-21 | Se reconstruyen `T_FacturaCliente`, `T_OtroEgreso` y `T_PagoProveedor`; FK nuevas | Esquema | Actualización de versión del proveedor (INFERIDA) |
| **2019-10-25** | Se crean `T_Arqueo`, `V_Arqueo` y `V_ArqueoIE`; nuevas versiones de `M_Producto` y del detalle; **primer arqueo 10:42** | Esquema, `T_Arqueo` | Se adopta el arqueo de caja |
| 2019-12-16 | Principal `FRANCO\Administrador` | `principales.md` | PC nueva del comercio |
| 2020-07-21 | Se reconstruye `T_PagoCliente`; último cambio de esquema | Esquema | — |
| 2020–2021 | Ventas de Gs 563–569 M; el catálogo suma 1.770 productos | VQ-14, VQ-10 | — |
| **2022-06-11** | Último registro (factura 17:36). El MDF se cierra a las 13:58 y el LDF a las 14:30 | Datos, RAR | Se toma el respaldo (copia en frío) |
| 2025-08-18 | Fecha en los nombres de las vistas `V_Ventas18082025` y `V_Compras18082025` que referencia el exe | Cadenas del exe | Trabajo a medida del proveedor (DECLARADA en el nombre) |
| 2026-11-26 01:28 UTC | Se compila `PuntoV.exe` (con RG 90 y factura electrónica) | Marca PE | Versión vigente del producto |
| 2026-11-28 | Prototipo de caja HTML basado en la planilla de noviembre | Archivo, memoria | — |
| 2026-11-29 07:52 | Llegan `PuntoV.exe` y `BaseDeDatos.rar` (este, por WhatsApp Web) | Fechas, Zone.Identifier | Comienza el análisis |
| 2026-11-29 08:33–08:36 | Llegan los dos ini; se crea `aBase.ini` local; se monta la base | Fechas | — |
| 2026-11-29 14:32–14:39 | Repo en GitHub, clonado, commit «1» y push; la carpeta pasa a `COMERCIAL-FRANCO` | git, fechas | — |
| 2026-11-29 15:01 | Se copia `HTML_FRANCO` | Fechas | — |
| 2026-11-29 | Se construye esta bóveda | [[CHANGELOG]] | — |

**Sin datos** entre el 11/06/2022 y el 29/11/2026: el respaldo no cubre ese período ([[UNKNOWNS]] U-001).
