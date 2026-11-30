---
id: "PV-DAT-PROCS-DT"
titulo: "Procedimientos dt_* heredados de SQL Server 2000"
tipo: "hallazgo"
nivel: 2
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Los 30 procedimientos de la base son dt_* de SQL Server 2000 (diagramas y control de código); no hay lógica de negocio en procedimientos."
fuentes: ["04_datos/_extraccion/modulos_sql.md"]
tags: ["puntov/datos", "historia"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Procedimientos almacenados: solo restos `dt_*`

La base tiene **30 procedimientos y ninguno es del sistema PuntoV**. Todos son `dt_*`: los creaba SQL Server 2000 para los diagramas de base de datos y la integración con control de código (Visual SourceSafe). Están marcados como `is_ms_shipped = 1`.

**Consecuencias:**
- **VERIFICADA:** la lógica de negocio no está en procedimientos. Está en el exe (SQL embebido, ver [[sql-embebido]]) y en las [[INDICE_DATOS|vistas]].
- **INFERIDA (alta):** junto con la tabla `dtproperties` (13 filas, propiedades de diagramas), prueban que la base **nació en SQL Server 2000** antes de pasar a 2008. Ver [[linea-de-tiempo]].
- Se pueden borrar sin afectar a PuntoV. Eso queda como propuesta: no se tocó nada.

Lista: `dt_addtosourcecontrol`, `dt_addtosourcecontrol_u`, `dt_adduserobject`, `dt_adduserobject_vcs`, `dt_checkinobject`, `dt_checkinobject_u`, `dt_checkoutobject`, `dt_checkoutobject_u`, `dt_displayoaerror`, `dt_displayoaerror_u`, `dt_droppropertiesbyid`, `dt_dropuserobjectbyid`, `dt_generateansiname`, `dt_getobjwithprop`, `dt_getobjwithprop_u`, `dt_getpropertiesbyid`, `dt_getpropertiesbyid_u`, `dt_getpropertiesbyid_vcs`, `dt_getpropertiesbyid_vcs_u`, `dt_isundersourcecontrol`, `dt_isundersourcecontrol_u`, `dt_removefromsourcecontrol`, `dt_setpropertybyid`, `dt_setpropertybyid_u`, `dt_validateloginparams`, `dt_validateloginparams_u`, `dt_vcsenabled`, `dt_verstamp006`, `dt_whocheckedout`, `dt_whocheckedout_u`
