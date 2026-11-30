---
id: "PV-EXT-exe_estructura"
titulo: "Extracción: estructura de PuntoV.exe"
tipo: "evidencia"
nivel: 4
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Cabeceras PE y VB6, objetos, métodos, controles, Declares, componentes y textos de formularios (redactados)."
generado_por: "herramientas/extraer_exe.md"
actualizado: "2026-11-29"
tags: ["puntov/datos-maquina"]
---

# Extracción: estructura de PuntoV.exe

Evidencia o datos de máquina generados automáticamente. **No editar a mano**: se regeneran con la herramienta indicada en `generado_por`. Los datos están en el bloque de código de abajo.

```json
{
 "cabecera": {
  "archivo": "PuntoV.exe",
  "tamano_bytes": 7704576,
  "sha256": "653cf795d756f341d7dfb65b8c5bf210de14648ceca4394424fb05435839c937",
  "pe_timestamp_utc": "2026-11-26T01:28:25+00:00",
  "image_base": "0x400000",
  "entry_point_rva": "0xcfa0",
  "secciones": [
   {
    "nombre": ".text",
    "va": 4096,
    "vsize": 7688544,
    "raw_ptr": 4096,
    "raw_size": 7692288
   },
   {
    "nombre": ".data",
    "va": 7696384,
    "vsize": 199288,
    "raw_ptr": 7696384,
    "raw_size": 4096
   },
   {
    "nombre": ".rsrc",
    "va": 7897088,
    "vsize": 3156,
    "raw_ptr": 7700480,
    "raw_size": 4096
   }
  ],
  "vb_header_va": "0x40dad4",
  "vb_runtime_build": 9782,
  "vb_lenguaje_dll": "VB6ES.DLL",
  "vb_lcid": 3082,
  "sub_main_va": "0x0",
  "formularios_gui": 99,
  "componentes_externos": 16,
  "nombre_exe": "PuntoV",
  "titulo_proyecto": "PuntoV",
  "archivo_ayuda": "",
  "nombre_proyecto": "PuntoV",
  "codigo_nativo": true,
  "ruta_informacion_proyecto": "",
  "objetos_totales": 109,
  "objetos_compilados": 109,
  "nombre_proyecto_tabla": "PuntoV",
  "formato_controles_detectado": {
   "paso": "0x28",
   "desplazamiento_nombre": "0x20"
  }
 },
 "objetos": [
  {
   "indice": 0,
   "nombre": "MenuPrin",
   "tipo_flags": "0x18083",
   "metodos_declarados": 53,
   "metodos_con_nombre": [
    "ConectarAdodc"
   ],
   "controles": [
    {
     "nombre": "ToolbarUISA",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Info",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "SALIR",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Inf_MVs",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Inf_M",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Inf_S",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "MDIForm",
     "tipo_guid": "{33AD4F72-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "InseTotalGral",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "RegBorr",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Inf_CP",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "SopTec",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Util",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "CoP",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Cas",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "CamFon",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "dic",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "MPrCostoFecha",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Cal",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "CIA",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "AD",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Factura",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "BDI",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "EFF",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "PresComaPedi",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "set22",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "E",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "adpr",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "SQ",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "w",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "ComprasGast",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Ven",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Hor",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "estcot",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "sbStatusBar",
     "tipo_guid": "{8BB39C8D-B8BA-45B8-93EB-2D2F87DE11F1}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "ver",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Inf_NCD",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Inf_C",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Inf_a",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "ImportarRUC",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "set77",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "ModificarFacturas",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "ser",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "l5645",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Per",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "set16",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "ClaSeg",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "set14",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Inf_F",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "V_ProductoPrVentPrComp",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "ActExcelBalanza",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "st4",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "st3",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Timer",
     "tipo_guid": "{33AD4F2A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Toolbar",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Cobranzas",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "CambUsu",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Inf_MCs",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "CongPagi",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "IE",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "MantUsu",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "AceDe",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "FonPre",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "st",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "CL",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    }
   ]
  },
  {
   "indice": 1,
   "nombre": "ModuloPrincipal",
   "tipo_flags": "0x18001",
   "metodos_declarados": 131,
   "metodos_con_nombre": [],
   "controles": []
  },
  {
   "indice": 2,
   "nombre": "ClSeAdmi",
   "tipo_flags": "0x18083",
   "metodos_declarados": 6,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "lblLabel",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdCommand",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "txtFields",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "lblLabels",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 3,
   "nombre": "ClSeCamb",
   "tipo_flags": "0x18083",
   "metodos_declarados": 4,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "u",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "lblLabels",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "txtFields",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "lbl",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "lblLabel",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "USG",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "PV",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    }
   ]
  },
  {
   "indice": 4,
   "nombre": "InfoComuFech",
   "tipo_flags": "0x18083",
   "metodos_declarados": 5,
   "metodos_con_nombre": [
    "TotalIVACompras"
   ],
   "controles": [
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "DTPicker",
     "tipo_guid": "{B76CA61B-F3A5-49F4-8D0B-E23C6FF37011}",
     "eventos_con_codigo": 29
    },
    {
     "nombre": "Frame",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "txtFields",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "sbStatusBar",
     "tipo_guid": "{D6CE0D2D-24C9-4FBC-BC82-241471D9AC74}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "cmdCommand",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "optOption",
     "tipo_guid": "{33AD4F03-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    }
   ]
  },
  {
   "indice": 5,
   "nombre": "AumeDismPrecios",
   "tipo_flags": "0x18083",
   "metodos_declarados": 3,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Frame1",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "cmdCommand",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lblLabel",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "DataCombo",
     "tipo_guid": "{D66EC28D-2F0D-4AFF-9255-60DC88D304C1}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Adodc",
     "tipo_guid": "{5DB5CA05-2C46-4700-9983-DBD7A8B6C2A2}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "Text1",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    }
   ]
  },
  {
   "indice": 6,
   "nombre": "PantInic",
   "tipo_flags": "0x18083",
   "metodos_declarados": 4,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "imgLogo",
     "tipo_guid": "{33AD4F92-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "lblVersion",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Frame1",
     "tipo_guid": "{33AD4EEA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "lblProductName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "lblLicenseTo",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "lblPlatform",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Timer1",
     "tipo_guid": "{33AD4F2A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "lblCompany",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "lblWarning",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "lblCompanyProduct",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "lblCopyright",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 7,
   "nombre": "AccesoLogin",
   "tipo_flags": "0x18083",
   "metodos_declarados": 20,
   "metodos_con_nombre": [
    "SelectEstancia",
    "ModificarTablas"
   ],
   "controles": [
    {
     "nombre": "Command2",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "LBLBASEDATOS",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Label2",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Command1",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Label3",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "LBLSERVIDOR",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Licencia",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lblLabel",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "lblLabels",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdCommand",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lbl",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "LogoEmpresa",
     "tipo_guid": "{33AD4F92-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "VersSist",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "txtFields",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    }
   ]
  },
  {
   "indice": 8,
   "nombre": "InfoPartFech",
   "tipo_flags": "0x18083",
   "metodos_declarados": 6,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "txtFields",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "cmdCommand",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "DTPicker",
     "tipo_guid": "{B76CA61B-F3A5-49F4-8D0B-E23C6FF37011}",
     "eventos_con_codigo": 29
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "sbStatusBar",
     "tipo_guid": "{D6CE0D2D-24C9-4FBC-BC82-241471D9AC74}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "lblLabel",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Adodc",
     "tipo_guid": "{5DB5CA05-2C46-4700-9983-DBD7A8B6C2A2}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Frame",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "optOption",
     "tipo_guid": "{33AD4F03-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "DataCombo",
     "tipo_guid": "{D66EC28D-2F0D-4AFF-9255-60DC88D304C1}",
     "eventos_con_codigo": 24
    }
   ]
  },
  {
   "indice": 9,
   "nombre": "EstaFeHr",
   "tipo_flags": "0x18083",
   "metodos_declarados": 4,
   "metodos_con_nombre": [
    "EstaFeHrDeEstaProyecto"
   ],
   "controles": [
    {
     "nombre": "txtFields",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Etiqueta",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "sbStatusBar",
     "tipo_guid": "{D6CE0D2D-24C9-4FBC-BC82-241471D9AC74}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "EtiquetaC",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 10,
   "nombre": "New_Funciones",
   "tipo_flags": "0x18001",
   "metodos_declarados": 30,
   "metodos_con_nombre": [],
   "controles": []
  },
  {
   "indice": 11,
   "nombre": "JanusCADTbar",
   "tipo_flags": "0x1da003",
   "metodos_declarados": 14,
   "metodos_con_nombre": [
    "VERIFICA_NUM",
    "EXPJANUS",
    "VERcomo",
    "ESCRIBE_OK"
   ],
   "controles": [
    {
     "nombre": "TlbMain",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Text1",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Option1",
     "tipo_guid": "{33AD4F03-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "UserControl",
     "tipo_guid": "{33AD5012-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 44
    },
    {
     "nombre": "cboStyle",
     "tipo_guid": "{33AD4F0A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    }
   ]
  },
  {
   "indice": 12,
   "nombre": "ModuloAuxiliar",
   "tipo_flags": "0x18001",
   "metodos_declarados": 35,
   "metodos_con_nombre": [],
   "controles": []
  },
  {
   "indice": 13,
   "nombre": "frmFind",
   "tipo_flags": "0x18083",
   "metodos_declarados": 7,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "chkCaso",
     "tipo_guid": "{33AD4EFA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Frame1",
     "tipo_guid": "{33AD4EEA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "txtBuscar",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "cmdBuscar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "cmdCancelar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "optDireccion",
     "tipo_guid": "{33AD4F03-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    }
   ]
  },
  {
   "indice": 14,
   "nombre": "frmColor",
   "tipo_flags": "0x18083",
   "metodos_declarados": 3,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "cmdCxl",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "picColorArr",
     "tipo_guid": "{33AD4ED3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 26
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 15,
   "nombre": "frmFindForm",
   "tipo_flags": "0x18083",
   "metodos_declarados": 10,
   "metodos_con_nombre": [
    "FindString"
   ],
   "controles": [
    {
     "nombre": "cmdFindNext",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "cmdReplace",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lblReplace",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdReplaceAll",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "fra2",
     "tipo_guid": "{33AD4EEA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "fra1",
     "tipo_guid": "{33AD4EEA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "cmdCancel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lbl3",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "lbl1",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cboSearch",
     "tipo_guid": "{33AD4F0A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "txtFind",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "txtReplace",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 16,
   "nombre": "frmGroupBy",
   "tipo_flags": "0x18083",
   "metodos_declarados": 5,
   "metodos_con_nombre": [
    "GroupGrid"
   ],
   "controles": [
    {
     "nombre": "cmdCancel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Frame1",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "cboGroups",
     "tipo_guid": "{33AD4F0B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "optOrder",
     "tipo_guid": "{33AD4F03-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "cmdClearAll",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "cmdOK",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "cboExpand",
     "tipo_guid": "{33AD4F0A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 17,
   "nombre": "frmPrintPreview",
   "tipo_flags": "0x18083",
   "metodos_declarados": 5,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "stbPreview",
     "tipo_guid": "{D6CE0D2D-24C9-4FBC-BC82-241471D9AC74}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "GEXPreview1",
     "tipo_guid": "{EAB0BA0B-7A84-4E77-8038-D344891ABFAA}",
     "eventos_con_codigo": 15
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 18,
   "nombre": "frmqry",
   "tipo_flags": "0x18083",
   "metodos_declarados": 18,
   "metodos_con_nombre": [
    "FieldType",
    "VERIFICAR",
    "FILTRAR_LISTA",
    "CALCINDICE",
    "CARGACOLS",
    "FILtrar"
   ],
   "controles": [
    {
     "nombre": "Label6",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Label5",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Frame1",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "Tree1",
     "tipo_guid": "{67220402-358B-4C7A-9818-FFC460AB8F6A}",
     "eventos_con_codigo": 29
    },
    {
     "nombre": "gex1",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "TabStrip1",
     "tipo_guid": "{215B883E-1AB8-4F6A-96C8-2D419F04ABD6}",
     "eventos_con_codigo": 23
    },
    {
     "nombre": "List1",
     "tipo_guid": "{33AD4F12-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 21
    },
    {
     "nombre": "Text3",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Text4",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Text1",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Label3",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TextSQL",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "List4",
     "tipo_guid": "{33AD4F12-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 21
    },
    {
     "nombre": "List3",
     "tipo_guid": "{33AD4F12-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 21
    },
    {
     "nombre": "Check1",
     "tipo_guid": "{33AD4EFA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Label2",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "List2",
     "tipo_guid": "{33AD4F12-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 21
    },
    {
     "nombre": "Command1",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "DTPicker1",
     "tipo_guid": "{B76CA61B-F3A5-49F4-8D0B-E23C6FF37011}",
     "eventos_con_codigo": 29
    },
    {
     "nombre": "Frame2",
     "tipo_guid": "{33AD4EEA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "Combo1",
     "tipo_guid": "{33AD4F0A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "Label4",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    }
   ]
  },
  {
   "indice": 19,
   "nombre": "frmSort",
   "tipo_flags": "0x18083",
   "metodos_declarados": 5,
   "metodos_con_nombre": [
    "SortGrid"
   ],
   "controles": [
    {
     "nombre": "Frame1",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "cboGroups",
     "tipo_guid": "{33AD4F0B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "cmdCancel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "optOrder",
     "tipo_guid": "{33AD4F03-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "cmdClearAll",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "cmdOK",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    }
   ]
  },
  {
   "indice": 20,
   "nombre": "frmSummary",
   "tipo_flags": "0x18083",
   "metodos_declarados": 10,
   "metodos_con_nombre": [
    "ShowSummary"
   ],
   "controles": [
    {
     "nombre": "cmdFields",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "cmdFormat",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "cmdDiccionario",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "cmdGroup",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lblformat",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "lblFields",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "lblGroups",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdOK",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lblSort",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Frame1",
     "tipo_guid": "{33AD4EEA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "cmdSort",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    }
   ]
  },
  {
   "indice": 21,
   "nombre": "frmCardView",
   "tipo_flags": "0x18083",
   "metodos_declarados": 5,
   "metodos_con_nombre": [
    "FormatGrid"
   ],
   "controles": [
    {
     "nombre": "fraSet",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "chkAllowed",
     "tipo_guid": "{33AD4EFA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdCancel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lblcurrfont",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "lblGridlines",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "txtCardWidth",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "cmdOK",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "cmdfont",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 22,
   "nombre": "frmTableview",
   "tipo_flags": "0x18083",
   "metodos_declarados": 6,
   "metodos_con_nombre": [
    "FormatGrid"
   ],
   "controles": [
    {
     "nombre": "cmdCancel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "cmdfont",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "fraSet",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "cboGridlines",
     "tipo_guid": "{33AD4F0A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "lblGridlines",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "lblcurrfont",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "chkgrouphead",
     "tipo_guid": "{33AD4EFA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "chkAutoColSize",
     "tipo_guid": "{33AD4EFA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdOK",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "chknewrow",
     "tipo_guid": "{33AD4EFA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "chkAllowed",
     "tipo_guid": "{33AD4EFA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    }
   ]
  },
  {
   "indice": 23,
   "nombre": "MantDicc",
   "tipo_flags": "0x18083",
   "metodos_declarados": 14,
   "metodos_con_nombre": [
    "Form_Load"
   ],
   "controles": [
    {
     "nombre": "cmdFltro",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "CERRAR",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lblTitulo",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "cmdCommand",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Text",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 24,
   "nombre": "frmShowfields",
   "tipo_flags": "0x180c3",
   "metodos_declarados": 13,
   "metodos_con_nombre": [
    "ShowFields"
   ],
   "controles": [
    {
     "nombre": "cmdRemove",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "cmdUp",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "cmdDown",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "cmdCancel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Txttabla",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Check2",
     "tipo_guid": "{33AD4EFA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Text1",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "lstAvail",
     "tipo_guid": "{33AD4F12-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 21
    },
    {
     "nombre": "lstVisible",
     "tipo_guid": "{33AD4F12-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 21
    },
    {
     "nombre": "Check1",
     "tipo_guid": "{33AD4EFA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdOK",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lblcaption",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Check3",
     "tipo_guid": "{33AD4EFA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdAdd",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    }
   ]
  },
  {
   "indice": 25,
   "nombre": "AcercaDe",
   "tipo_flags": "0x18083",
   "metodos_declarados": 11,
   "metodos_con_nombre": [
    "StartSysInfo",
    "GetKeyValue"
   ],
   "controles": [
    {
     "nombre": "Command1",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Desarrollador",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdSysInfo",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lblDisclaimer",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "lblDescription",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "picIcon",
     "tipo_guid": "{33AD4ED2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 26
    },
    {
     "nombre": "lblTitle",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "cmdOK",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lblVersion",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    }
   ]
  },
  {
   "indice": 26,
   "nombre": "frmBackRest",
   "tipo_flags": "0x18083",
   "metodos_declarados": 9,
   "metodos_con_nombre": [
    "Inicializador",
    "Form_Load",
    "cmdBackup_Click",
    "CopiaSeguridadServicioTecnico"
   ],
   "controles": [
    {
     "nombre": "txtPassword",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "lblBD",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmbDatabaseName",
     "tipo_guid": "{33AD4F0A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "lblPassword",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Drive1",
     "tipo_guid": "{33AD4F52-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 16
    },
    {
     "nombre": "txtUserName",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "txtDataFileName",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "txtStatus",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Label3",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Label2",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "frmAuthorization",
     "tipo_guid": "{33AD4EEA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "frmConnectionInfo",
     "tipo_guid": "{33AD4EEA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "lblQueryResults",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdConnect",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "cmdBackup",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "cmdRestore",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "cmdDisconnect",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "cmdBrowse",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "optWinNTAuth",
     "tipo_guid": "{33AD4F02-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "optSSAuth",
     "tipo_guid": "{33AD4F02-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "lblServer",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "txtServerName",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "lblUserName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    }
   ]
  },
  {
   "indice": 27,
   "nombre": "InfoBarr",
   "tipo_flags": "0x18083",
   "metodos_declarados": 6,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "Frame",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "cmdCerrar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Text1",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "optOption",
     "tipo_guid": "{33AD4F03-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "DataCombo",
     "tipo_guid": "{D66EC28D-2F0D-4AFF-9255-60DC88D304C1}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Adodc",
     "tipo_guid": "{5DB5CA05-2C46-4700-9983-DBD7A8B6C2A2}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "cmdCommand",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Text",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "lblLabel",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "sbStatusBar",
     "tipo_guid": "{D6CE0D2D-24C9-4FBC-BC82-241471D9AC74}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "ver",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    }
   ]
  },
  {
   "indice": 28,
   "nombre": "InfoPresGraf",
   "tipo_flags": "0x18083",
   "metodos_declarados": 5,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "Combo",
     "tipo_guid": "{33AD4F0A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "DTPicker",
     "tipo_guid": "{B76CA61B-F3A5-49F4-8D0B-E23C6FF37011}",
     "eventos_con_codigo": 29
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Toolbar",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Frame1",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Frame",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "cmdCerrar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "MSChart",
     "tipo_guid": "{86DB4F66-F840-4F6B-B266-4E2E3B8B5E72}",
     "eventos_con_codigo": 58
    },
    {
     "nombre": "Label44",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    }
   ]
  },
  {
   "indice": 29,
   "nombre": "A_ElegirPDesc",
   "tipo_flags": "0x18083",
   "metodos_declarados": 18,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "cmdCancel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "ListaSET",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "SubMenu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Saldo",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Foto",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Agregar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "cmdOK",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Text1",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    }
   ]
  },
  {
   "indice": 30,
   "nombre": "A_ModifarDicc",
   "tipo_flags": "0x18083",
   "metodos_declarados": 6,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Text1",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "cmdCancel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Label2",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    }
   ]
  },
  {
   "indice": 31,
   "nombre": "M_Tarea",
   "tipo_flags": "0x18083",
   "metodos_declarados": 0,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "mv",
     "tipo_guid": "{F31F4028-FA5E-4557-89A4-3E373DF6E0B2}",
     "eventos_con_codigo": 27
    },
    {
     "nombre": "lblTitulo",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 32,
   "nombre": "MantGral",
   "tipo_flags": "0x18083",
   "metodos_declarados": 23,
   "metodos_con_nombre": [
    "Form_Load"
   ],
   "controles": [
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "BorrarRegistro",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Foto",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "LFDC",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "UbicacionGPS",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "DataCombo",
     "tipo_guid": "{D66EC28D-2F0D-4AFF-9255-60DC88D304C1}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "cmdCommand",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Adodc",
     "tipo_guid": "{5DB5CA05-2C46-4700-9983-DBD7A8B6C2A2}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "cmdC2",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "ActualizarPreciosTC",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Editar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Command1",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "CERRAR",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "lblTitulo",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Text1",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    }
   ]
  },
  {
   "indice": 33,
   "nombre": "T_DevolucionCliente",
   "tipo_flags": "0x18083",
   "metodos_declarados": 15,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Clave",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    }
   ]
  },
  {
   "indice": 34,
   "nombre": "A_ElegirMoviFech",
   "tipo_flags": "0x18083",
   "metodos_declarados": 13,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "cmdCancel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Text1",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "cmdOK",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "DTPicker",
     "tipo_guid": "{B76CA61B-F3A5-49F4-8D0B-E23C6FF37011}",
     "eventos_con_codigo": 29
    },
    {
     "nombre": "menup",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "FitrarFechas",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 35,
   "nombre": "T_FacturaCompraCliente",
   "tipo_flags": "0x18083",
   "metodos_declarados": 15,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto",
    "ActualizarTotales"
   ],
   "controles": [
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    }
   ]
  },
  {
   "indice": 36,
   "nombre": "InfoPart3Fech",
   "tipo_flags": "0x18083",
   "metodos_declarados": 5,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "txtFields",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "cmdCommand",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "DTPicker",
     "tipo_guid": "{B76CA61B-F3A5-49F4-8D0B-E23C6FF37011}",
     "eventos_con_codigo": 29
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "sbStatusBar",
     "tipo_guid": "{D6CE0D2D-24C9-4FBC-BC82-241471D9AC74}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "lblLabel",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Adodc",
     "tipo_guid": "{5DB5CA05-2C46-4700-9983-DBD7A8B6C2A2}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Frame",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "optOption",
     "tipo_guid": "{33AD4F03-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "DataCombo",
     "tipo_guid": "{D66EC28D-2F0D-4AFF-9255-60DC88D304C1}",
     "eventos_con_codigo": 24
    }
   ]
  },
  {
   "indice": 37,
   "nombre": "InfoStockPrecio",
   "tipo_flags": "0x18083",
   "metodos_declarados": 2,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "Frame",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "cmd",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "optOption",
     "tipo_guid": "{33AD4F03-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 38,
   "nombre": "T_MultiSeleccionSB",
   "tipo_flags": "0x18083",
   "metodos_declarados": 3,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "DataCombo",
     "tipo_guid": "{D66EC28D-2F0D-4AFF-9255-60DC88D304C1}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Adodc",
     "tipo_guid": "{5DB5CA05-2C46-4700-9983-DBD7A8B6C2A2}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "lblLabel",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "List1",
     "tipo_guid": "{33AD4F12-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 21
    },
    {
     "nombre": "Frame",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "cmd",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "optOption",
     "tipo_guid": "{33AD4F03-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "sbStatusBar",
     "tipo_guid": "{D6CE0D2D-24C9-4FBC-BC82-241471D9AC74}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 39,
   "nombre": "T_NotaCreditoCliente",
   "tipo_flags": "0x18083",
   "metodos_declarados": 14,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto",
    "GenerarNotaCreditoElectronica"
   ],
   "controles": [
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "TextoJson",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Picture1",
     "tipo_guid": "{33AD4ED2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 26
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "ImagenQR",
     "tipo_guid": "{33AD4F92-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 40,
   "nombre": "T_NotaCreditoProveedor",
   "tipo_flags": "0x18083",
   "metodos_declarados": 15,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    }
   ]
  },
  {
   "indice": 41,
   "nombre": "T_PagoCliente2",
   "tipo_flags": "0x18083",
   "metodos_declarados": 19,
   "metodos_con_nombre": [
    "DesplegarCompleto",
    "VerificarTipoImpresionPagoCliente"
   ],
   "controles": [
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "GridNot",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "GridChe",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "GridFac",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TbarCab",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "TbarNot",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "TbarChe",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "TbarFac",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "TbarTar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "GridCab",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Cuotas",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "GridTar",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    }
   ]
  },
  {
   "indice": 42,
   "nombre": "T_PagoProveedor",
   "tipo_flags": "0x18083",
   "metodos_declarados": 13,
   "metodos_con_nombre": [
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "TbarCab",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "TbarNot",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "TbarFac",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "TbarChe",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "GridCab",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "GridFac",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "GridChe",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "GridNot",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    }
   ]
  },
  {
   "indice": 43,
   "nombre": "T_ArqueoAD",
   "tipo_flags": "0x18083",
   "metodos_declarados": 9,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    }
   ]
  },
  {
   "indice": 44,
   "nombre": "T_MultiSeleccion",
   "tipo_flags": "0x18083",
   "metodos_declarados": 3,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "DTPicker",
     "tipo_guid": "{B76CA61B-F3A5-49F4-8D0B-E23C6FF37011}",
     "eventos_con_codigo": 29
    },
    {
     "nombre": "List1",
     "tipo_guid": "{33AD4F12-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 21
    },
    {
     "nombre": "Frame",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "cmd",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Vendedor",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Cliente",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "optOption",
     "tipo_guid": "{33AD4F03-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 45,
   "nombre": "T_AjustePositivo",
   "tipo_flags": "0x18083",
   "metodos_declarados": 15,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "cmdProd",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Frame",
     "tipo_guid": "{33AD4EEA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 46,
   "nombre": "M_ProductoCompuesto",
   "tipo_flags": "0x18083",
   "metodos_declarados": 6,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "CodigoBarra",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lblTitulo",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Command1",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Cancel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "m1",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "msn",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    }
   ]
  },
  {
   "indice": 47,
   "nombre": "EditarRegistro",
   "tipo_flags": "0x18083",
   "metodos_declarados": 9,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "Cancel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "UbicacionGPS",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "lblTitulo",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "CERRAR",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "m1",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Foto",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Agregar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "CodigoBarra",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    }
   ]
  },
  {
   "indice": 48,
   "nombre": "MantGralRR",
   "tipo_flags": "0x18083",
   "metodos_declarados": 9,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "DTPicker",
     "tipo_guid": "{B76CA61B-F3A5-49F4-8D0B-E23C6FF37011}",
     "eventos_con_codigo": 29
    },
    {
     "nombre": "lblTitulo",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Grid1",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Grid2",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Tbar1",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Tbar2",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Command",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Picture1",
     "tipo_guid": "{33AD4ED2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 26
    },
    {
     "nombre": "lblLabels",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "ExportarExel",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    }
   ]
  },
  {
   "indice": 49,
   "nombre": "V_FiltroEspecial",
   "tipo_flags": "0x18083",
   "metodos_declarados": 11,
   "metodos_con_nombre": [
    "Form_Load"
   ],
   "controles": [
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "lbl_Aux",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "CERRAR",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "FitrarFechas",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "ExportarExel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "FactEntr",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "DTPicker",
     "tipo_guid": "{B76CA61B-F3A5-49F4-8D0B-E23C6FF37011}",
     "eventos_con_codigo": 29
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Command1",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Hora",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "DataCombo",
     "tipo_guid": "{D66EC28D-2F0D-4AFF-9255-60DC88D304C1}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Adodc",
     "tipo_guid": "{5DB5CA05-2C46-4700-9983-DBD7A8B6C2A2}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "Text1",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    }
   ]
  },
  {
   "indice": 50,
   "nombre": "InfoGrafAño",
   "tipo_flags": "0x18083",
   "metodos_declarados": 7,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "DTPicker",
     "tipo_guid": "{B76CA61B-F3A5-49F4-8D0B-E23C6FF37011}",
     "eventos_con_codigo": 29
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "DataCombo",
     "tipo_guid": "{D66EC28D-2F0D-4AFF-9255-60DC88D304C1}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Label44",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Toolbar",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "MSChart",
     "tipo_guid": "{86DB4F66-F840-4F6B-B266-4E2E3B8B5E72}",
     "eventos_con_codigo": 58
    },
    {
     "nombre": "Combo",
     "tipo_guid": "{33AD4F0A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "Frame",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "Adodc",
     "tipo_guid": "{5DB5CA05-2C46-4700-9983-DBD7A8B6C2A2}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "lblLabel",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    }
   ]
  },
  {
   "indice": 51,
   "nombre": "InfoComu",
   "tipo_flags": "0x18083",
   "metodos_declarados": 5,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "optOption",
     "tipo_guid": "{33AD4F03-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "cmdCommand",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Frame",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "sbStatusBar",
     "tipo_guid": "{D6CE0D2D-24C9-4FBC-BC82-241471D9AC74}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 52,
   "nombre": "NuevoRegistro",
   "tipo_flags": "0x18083",
   "metodos_declarados": 5,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "m1",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "CERRAR",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Guardar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Borrar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lblTitulo",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 53,
   "nombre": "T_ProductoCosto",
   "tipo_flags": "0x18083",
   "metodos_declarados": 10,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "Label4",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Label3",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "lbl_Aux",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "DTPicker",
     "tipo_guid": "{B76CA61B-F3A5-49F4-8D0B-E23C6FF37011}",
     "eventos_con_codigo": 29
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "ExportarExel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "FitrarFechas",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "NE",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Text1",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Label2",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    }
   ]
  },
  {
   "indice": 54,
   "nombre": "CodigoBarra",
   "tipo_flags": "0x18083",
   "metodos_declarados": 1,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Cancel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "m1",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 55,
   "nombre": "InfoPart2Fech",
   "tipo_flags": "0x18083",
   "metodos_declarados": 5,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "Frame",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "cmdCerrar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "optOption",
     "tipo_guid": "{33AD4F03-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "txtFields",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "DataCombo",
     "tipo_guid": "{D66EC28D-2F0D-4AFF-9255-60DC88D304C1}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Adodc",
     "tipo_guid": "{5DB5CA05-2C46-4700-9983-DBD7A8B6C2A2}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "cmdCommand",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lblLabel",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "sbStatusBar",
     "tipo_guid": "{D6CE0D2D-24C9-4FBC-BC82-241471D9AC74}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "DTPicker",
     "tipo_guid": "{B76CA61B-F3A5-49F4-8D0B-E23C6FF37011}",
     "eventos_con_codigo": 29
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 56,
   "nombre": "T_Importacion",
   "tipo_flags": "0x18083",
   "metodos_declarados": 14,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Command1",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    }
   ]
  },
  {
   "indice": 57,
   "nombre": "GenerarFacturas",
   "tipo_flags": "0x18083",
   "metodos_declarados": 4,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "DTPicker",
     "tipo_guid": "{ED9E8BF9-2855-4F2F-8EE9-A8ECA03E9D9A}",
     "eventos_con_codigo": 29
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "List1",
     "tipo_guid": "{33AD4F12-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 21
    },
    {
     "nombre": "chk",
     "tipo_guid": "{33AD4EFB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Command1",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Precio",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "cmd",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Text2",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Text1",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "lblLabel",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    }
   ]
  },
  {
   "indice": 58,
   "nombre": "T_Produccion",
   "tipo_flags": "0x18083",
   "metodos_declarados": 14,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto",
    "ActualizarTotales"
   ],
   "controles": [
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    }
   ]
  },
  {
   "indice": 59,
   "nombre": "T_NotaRemision",
   "tipo_flags": "0x18083",
   "metodos_declarados": 16,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto",
    "ActualizarTotales"
   ],
   "controles": [
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    }
   ]
  },
  {
   "indice": 60,
   "nombre": "T_FacturaClienteTipoPago",
   "tipo_flags": "0x18083",
   "metodos_declarados": 12,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "AsignarTotalEfectivo",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "mm",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "PagoEfectivo",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "PagoDigital",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "PagoPromo",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "SALIR",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Agregar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "lblTitulo",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Borrar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    }
   ]
  },
  {
   "indice": 61,
   "nombre": "T_NotaRemisionDetalleSerial",
   "tipo_flags": "0x18083",
   "metodos_declarados": 5,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "lbl_Aux",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "lblTitulo",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Agregar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "BorrarU",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Cancel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "m1",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    }
   ]
  },
  {
   "indice": 62,
   "nombre": "T_FacturaClienteCuota",
   "tipo_flags": "0x18083",
   "metodos_declarados": 9,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "lbl_Aux",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "ModiCuota",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Agregar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "BorrarT",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lblTitulo",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Command1",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "m1",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 63,
   "nombre": "T_AjusteNegativo",
   "tipo_flags": "0x18083",
   "metodos_declarados": 14,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    }
   ]
  },
  {
   "indice": 64,
   "nombre": "T_Prestamo",
   "tipo_flags": "0x18083",
   "metodos_declarados": 15,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    }
   ]
  },
  {
   "indice": 65,
   "nombre": "IngrContraseña",
   "tipo_flags": "0x18083",
   "metodos_declarados": 3,
   "metodos_con_nombre": [],
   "controles": []
  },
  {
   "indice": 66,
   "nombre": "T_FacturaClientePlantillaTexto",
   "tipo_flags": "0x18083",
   "metodos_declarados": 3,
   "metodos_con_nombre": [
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Plantilla",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Label2",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "sbStatusBar",
     "tipo_guid": "{8BB39C8D-B8BA-45B8-93EB-2D2F87DE11F1}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 67,
   "nombre": "M_PlantillaTexto",
   "tipo_flags": "0x18083",
   "metodos_declarados": 2,
   "metodos_con_nombre": [
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Plantilla",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Label2",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "sbStatusBar",
     "tipo_guid": "{8BB39C8D-B8BA-45B8-93EB-2D2F87DE11F1}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 68,
   "nombre": "T_OtroEgreso",
   "tipo_flags": "0x18083",
   "metodos_declarados": 9,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "Label4",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Label3",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "lbl_Aux",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "DTPicker",
     "tipo_guid": "{B76CA61B-F3A5-49F4-8D0B-E23C6FF37011}",
     "eventos_con_codigo": 29
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "ExportarExel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "FitrarFechas",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "NE",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Text1",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Label2",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    }
   ]
  },
  {
   "indice": 69,
   "nombre": "T_MultiSeleccionCliente",
   "tipo_flags": "0x18083",
   "metodos_declarados": 2,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "DTPicker",
     "tipo_guid": "{B76CA61B-F3A5-49F4-8D0B-E23C6FF37011}",
     "eventos_con_codigo": 29
    },
    {
     "nombre": "optOption",
     "tipo_guid": "{33AD4F03-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Frame",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "List1",
     "tipo_guid": "{33AD4F12-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 21
    },
    {
     "nombre": "cmd",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    }
   ]
  },
  {
   "indice": 70,
   "nombre": "T_Arqueo",
   "tipo_flags": "0x18083",
   "metodos_declarados": 12,
   "metodos_con_nombre": [
    "Form_Load",
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "GridIE",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "lbl_Aux",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TbarIE",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "CerrarArqueoAbierto",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "ObsB",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "ImprimirArqueo",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Abrir",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "BuscarArqueo",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "MontoAperturaB",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "ExportarExel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 71,
   "nombre": "T_OrdenPago",
   "tipo_flags": "0x18083",
   "metodos_declarados": 11,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Timer1",
     "tipo_guid": "{33AD4F2A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    }
   ]
  },
  {
   "indice": 72,
   "nombre": "T_ResumenCobranza",
   "tipo_flags": "0x18083",
   "metodos_declarados": 9,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    }
   ]
  },
  {
   "indice": 73,
   "nombre": "T_ResumenFactura",
   "tipo_flags": "0x18083",
   "metodos_declarados": 9,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    }
   ]
  },
  {
   "indice": 74,
   "nombre": "T_Viaje",
   "tipo_flags": "0x18083",
   "metodos_declarados": 12,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    }
   ]
  },
  {
   "indice": 75,
   "nombre": "M_ProductoDetalle",
   "tipo_flags": "0x18083",
   "metodos_declarados": 10,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    }
   ]
  },
  {
   "indice": 76,
   "nombre": "T_LibroBanco",
   "tipo_flags": "0x18083",
   "metodos_declarados": 10,
   "metodos_con_nombre": [
    "Form_Load"
   ],
   "controles": [
    {
     "nombre": "ExportarExel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Check",
     "tipo_guid": "{33AD4EFB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "DataCombo",
     "tipo_guid": "{D66EC28D-2F0D-4AFF-9255-60DC88D304C1}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Adodc",
     "tipo_guid": "{5DB5CA05-2C46-4700-9983-DBD7A8B6C2A2}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "lbl_Aux",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "DTPicker",
     "tipo_guid": "{B76CA61B-F3A5-49F4-8D0B-E23C6FF37011}",
     "eventos_con_codigo": 29
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "CERRAR",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Text1",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "FitrarFechas",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    }
   ]
  },
  {
   "indice": 77,
   "nombre": "V_VehiHist",
   "tipo_flags": "0x18083",
   "metodos_declarados": 8,
   "metodos_con_nombre": [
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    }
   ]
  },
  {
   "indice": 78,
   "nombre": "AccesoLoginEJECTUASQL",
   "tipo_flags": "0x18083",
   "metodos_declarados": 1,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "cmd",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Obs",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 79,
   "nombre": "InfoNroDesdeHasta",
   "tipo_flags": "0x18083",
   "metodos_declarados": 5,
   "metodos_con_nombre": [
    "TotalIVACompras"
   ],
   "controles": [
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "NroDesde",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "NroHasta",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "cmdCommand",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "txtFields",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Frame",
     "tipo_guid": "{33AD4EEB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "cmdCerrar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "optOption",
     "tipo_guid": "{33AD4F03-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "sbStatusBar",
     "tipo_guid": "{D6CE0D2D-24C9-4FBC-BC82-241471D9AC74}",
     "eventos_con_codigo": 22
    }
   ]
  },
  {
   "indice": 80,
   "nombre": "T_FacturaClienteDetalleCompuesto",
   "tipo_flags": "0x18083",
   "metodos_declarados": 9,
   "metodos_con_nombre": [
    "ActualizarTotales"
   ],
   "controles": [
    {
     "nombre": "Borrar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lblTitulo",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Agregar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Command1",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Descripcion",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Total",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Imprimir",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    }
   ]
  },
  {
   "indice": 81,
   "nombre": "T_Inventario",
   "tipo_flags": "0x18083",
   "metodos_declarados": 16,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Command2",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Command1",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Command3",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Text1",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    }
   ]
  },
  {
   "indice": 82,
   "nombre": "Grafico",
   "tipo_flags": "0x18001",
   "metodos_declarados": 20,
   "metodos_con_nombre": [],
   "controles": []
  },
  {
   "indice": 83,
   "nombre": "V_Cocina",
   "tipo_flags": "0x18083",
   "metodos_declarados": 8,
   "metodos_con_nombre": [
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Timer1",
     "tipo_guid": "{33AD4F2A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 84,
   "nombre": "Contraseña",
   "tipo_flags": "0x18083",
   "metodos_declarados": 4,
   "metodos_con_nombre": [],
   "controles": []
  },
  {
   "indice": 85,
   "nombre": "T_PresupuestoFoto1",
   "tipo_flags": "0x18083",
   "metodos_declarados": 8,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "ImgVisitaBorrar",
     "tipo_guid": "{33AD4F92-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "Picture1",
     "tipo_guid": "{33AD4ED2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 26
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Command1",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "HScroll1",
     "tipo_guid": "{33AD4F1A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 10
    },
    {
     "nombre": "cmbZoom",
     "tipo_guid": "{33AD4F0A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "VScroll1",
     "tipo_guid": "{33AD4F22-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 10
    },
    {
     "nombre": "ImgVisita",
     "tipo_guid": "{33AD4F92-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 86,
   "nombre": "DBBynary",
   "tipo_flags": "0x18001",
   "metodos_declarados": 2,
   "metodos_con_nombre": [],
   "controles": []
  },
  {
   "indice": 87,
   "nombre": "T_Transferencia",
   "tipo_flags": "0x18083",
   "metodos_declarados": 12,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    }
   ]
  },
  {
   "indice": 88,
   "nombre": "frmGenerarCodigoBarra",
   "tipo_flags": "0x18083",
   "metodos_declarados": 12,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "Asignar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "txtCodigoBarras",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "bGenerar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "imgEAN",
     "tipo_guid": "{33AD4ED2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 26
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Command1",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Command2",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "ImgVisita",
     "tipo_guid": "{33AD4F92-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "Label2",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "ImgVisitaBorrar",
     "tipo_guid": "{33AD4F92-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    }
   ]
  },
  {
   "indice": 89,
   "nombre": "T_ReciboEquipo",
   "tipo_flags": "0x18083",
   "metodos_declarados": 12,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Timer1",
     "tipo_guid": "{33AD4F2A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "TbarNoti",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 90,
   "nombre": "T_OrdenCompra",
   "tipo_flags": "0x18083",
   "metodos_declarados": 12,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto"
   ],
   "controles": [
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Timer1",
     "tipo_guid": "{33AD4F2A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    }
   ]
  },
  {
   "indice": 91,
   "nombre": "A_ElegirPDesc2",
   "tipo_flags": "0x18083",
   "metodos_declarados": 14,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Saldo",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "NuevoRegistro",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Agregar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "cmdCancel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "SubMenu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "cmdOK",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Text1",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 92,
   "nombre": "EditarTexto",
   "tipo_flags": "0x18083",
   "metodos_declarados": 4,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "Agregar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Plantillas",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "CERRAR",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lblTitulo",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Texto",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 93,
   "nombre": "T_PresupuestoFoto2",
   "tipo_flags": "0x18083",
   "metodos_declarados": 8,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "ImgVisitaBorrar",
     "tipo_guid": "{33AD4F92-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "Picture1",
     "tipo_guid": "{33AD4ED2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 26
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Command1",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "HScroll1",
     "tipo_guid": "{33AD4F1A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 10
    },
    {
     "nombre": "cmbZoom",
     "tipo_guid": "{33AD4F0A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "VScroll1",
     "tipo_guid": "{33AD4F22-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 10
    },
    {
     "nombre": "ImgVisita",
     "tipo_guid": "{33AD4F92-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 94,
   "nombre": "frmFoto",
   "tipo_flags": "0x18083",
   "metodos_declarados": 8,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "ImgVisitaBorrar",
     "tipo_guid": "{33AD4F92-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "Picture1",
     "tipo_guid": "{33AD4ED2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 26
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Command1",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "HScroll1",
     "tipo_guid": "{33AD4F1A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 10
    },
    {
     "nombre": "cmbZoom",
     "tipo_guid": "{33AD4F0A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 19
    },
    {
     "nombre": "VScroll1",
     "tipo_guid": "{33AD4F22-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 10
    },
    {
     "nombre": "ImgVisita",
     "tipo_guid": "{33AD4F92-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 95,
   "nombre": "T_Presupuesto",
   "tipo_flags": "0x18083",
   "metodos_declarados": 17,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto",
    "TotalCuoteo",
    "EnviarCorreo"
   ],
   "controles": [
    {
     "nombre": "TbarNoti",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "cmdProd",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label2",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Timer1",
     "tipo_guid": "{33AD4F2A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Command1",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Frame",
     "tipo_guid": "{33AD4EEA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "GridNoti",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    }
   ]
  },
  {
   "indice": 96,
   "nombre": "cStringBuilder",
   "tipo_flags": "0x118003",
   "metodos_declarados": 18,
   "metodos_con_nombre": [
    "Length",
    "Capacity",
    "ChunkSize",
    "ChunkSize",
    "toString",
    "TheString",
    "Clear",
    "AppendNL",
    "Append",
    "AppendByVal",
    "Insert",
    "InsertByVal",
    "Remove",
    "Find",
    "HeapMinimize"
   ],
   "controles": [
    {
     "nombre": "Class",
     "tipo_guid": "{FCFB3D21-A0FA-1068-A738-08002B3371B5}",
     "eventos_con_codigo": 2
    }
   ]
  },
  {
   "indice": 97,
   "nombre": "cJSONScript",
   "tipo_flags": "0x118003",
   "metodos_declarados": 2,
   "metodos_con_nombre": [
    "Eval",
    "ExecCommand"
   ],
   "controles": [
    {
     "nombre": "Class",
     "tipo_guid": "{FCFB3D21-A0FA-1068-A738-08002B3371B5}",
     "eventos_con_codigo": 2
    }
   ]
  },
  {
   "indice": 98,
   "nombre": "JSON",
   "tipo_flags": "0x18001",
   "metodos_declarados": 19,
   "metodos_con_nombre": [],
   "controles": []
  },
  {
   "indice": 99,
   "nombre": "M_ProductoCombo",
   "tipo_flags": "0x18083",
   "metodos_declarados": 9,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Actualizar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lblTitulo",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Agregar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "m1",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "SALIR",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Borrar",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    }
   ]
  },
  {
   "indice": 100,
   "nombre": "ClsQrCode",
   "tipo_flags": "0x118003",
   "metodos_declarados": 47,
   "metodos_con_nombre": [
    "GetPictureQrCode",
    "DecodeFromStream",
    "DecodeFromPicture",
    "DecodeFromFile",
    "DecodeFromUrl"
   ],
   "controles": [
    {
     "nombre": "Class",
     "tipo_guid": "{FCFB3D21-A0FA-1068-A738-08002B3371B5}",
     "eventos_con_codigo": 2
    }
   ]
  },
  {
   "indice": 101,
   "nombre": "MdlWebCam",
   "tipo_flags": "0x18001",
   "metodos_declarados": 25,
   "metodos_con_nombre": [],
   "controles": []
  },
  {
   "indice": 102,
   "nombre": "T_Cheque",
   "tipo_flags": "0x18083",
   "metodos_declarados": 10,
   "metodos_con_nombre": [
    "Form_Load"
   ],
   "controles": [
    {
     "nombre": "ExportarExel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Check",
     "tipo_guid": "{33AD4EFB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "DataCombo",
     "tipo_guid": "{D66EC28D-2F0D-4AFF-9255-60DC88D304C1}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Adodc",
     "tipo_guid": "{5DB5CA05-2C46-4700-9983-DBD7A8B6C2A2}",
     "eventos_con_codigo": 22
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "lbl_Aux",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "DTPicker",
     "tipo_guid": "{B76CA61B-F3A5-49F4-8D0B-E23C6FF37011}",
     "eventos_con_codigo": 29
    },
    {
     "nombre": "Tbar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "CERRAR",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Text1",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "FitrarFechas",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Grid",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    }
   ]
  },
  {
   "indice": 103,
   "nombre": "T_PagoCliente",
   "tipo_flags": "0x18083",
   "metodos_declarados": 19,
   "metodos_con_nombre": [
    "DesplegarCompleto",
    "VerificarTipoImpresionPagoCliente"
   ],
   "controles": [
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "GridNot",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "GridFac",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TbarCab",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "TbarNot",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "TbarFac",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "TbarTar",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "GridPago",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "TbarPago",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "GridCab",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Cuotas",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "GridTar",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    }
   ]
  },
  {
   "indice": 104,
   "nombre": "A_InputBox1",
   "tipo_flags": "0x18083",
   "metodos_declarados": 4,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Label2",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Etiqueta",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Texto",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 105,
   "nombre": "T_FacturaCliente",
   "tipo_flags": "0x18083",
   "metodos_declarados": 98,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto",
    "ActualizarTotales",
    "PrecioUnitarioInteres",
    "VerificarTipoImpresion",
    "PagoClienteFactura",
    "VerificarNroFactura",
    "FacturaImpresa",
    "SP_T_FacturaCliente_Insert",
    "GenerarFacturaElectronica",
    "AnularFacturaElectronica",
    "EnviarSifen",
    "CalcularTotales",
    "GenerarInutilizacionSifen"
   ],
   "controles": [
    {
     "nombre": "Foto",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Frame",
     "tipo_guid": "{33AD4EEA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "SALIR",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "TextoJson",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "PagoCombinado",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "FE_ImpoNroFact",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "BloqDesblTipoImpr",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "FeCu",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "cmdCancel",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "UbicacionGPS",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "AnularDesAnularSinTocarStock",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "FrameProductoRapida",
     "tipo_guid": "{33AD4EEA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "ClienteFiel",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Vuelto",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "CambiarCliente",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "CambiarClienteB",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "InfoVentas",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "FE_InutFact",
     "tipo_guid": "{33AD4F6A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "TbarProdRapi",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "GridProdRapi",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Mascota",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Picture1",
     "tipo_guid": "{33AD4ED2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 26
    },
    {
     "nombre": "Compuesto",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "ImagenQR",
     "tipo_guid": "{33AD4F92-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 13
    },
    {
     "nombre": "Prestamo",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "CBCodigoBarra",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "CBCantidad",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "SeleProd",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Text1",
     "tipo_guid": "{33AD4EE3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "cmdProd",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    }
   ]
  },
  {
   "indice": 106,
   "nombre": "A_MsgBox2",
   "tipo_flags": "0x18083",
   "metodos_declarados": 2,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Etiqueta",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 107,
   "nombre": "A_InputBox",
   "tipo_flags": "0x18083",
   "metodos_declarados": 5,
   "metodos_con_nombre": [],
   "controles": [
    {
     "nombre": "Label1",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Label2",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Etiqueta",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "Texto",
     "tipo_guid": "{33AD4EE2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    }
   ]
  },
  {
   "indice": 108,
   "nombre": "T_FacturaProveedor",
   "tipo_flags": "0x18083",
   "metodos_declarados": 15,
   "metodos_con_nombre": [
    "cmdC_Click",
    "DesplegarCompleto",
    "ActualizarTotales",
    "FacturaImpresaProv"
   ],
   "controles": [
    {
     "nombre": "Toolbar1",
     "tipo_guid": "{3F7F16EB-047B-498F-8A56-C7BACE329427}",
     "eventos_con_codigo": 24
    },
    {
     "nombre": "m",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "Command1",
     "tipo_guid": "{33AD4EF2-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "menu",
     "tipo_guid": "{33AD4F6B-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 1
    },
    {
     "nombre": "lblName",
     "tipo_guid": "{33AD4EDA-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "GridCabecera",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    },
    {
     "nombre": "Form",
     "tipo_guid": "{33AD4F3A-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 31
    },
    {
     "nombre": "Label",
     "tipo_guid": "{33AD4EDB-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 18
    },
    {
     "nombre": "TbarCabecera",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "TbarDetalle",
     "tipo_guid": "{BD346435-42F8-4125-85C6-44D53D07FE64}",
     "eventos_con_codigo": 9
    },
    {
     "nombre": "cmdC",
     "tipo_guid": "{33AD4EF3-6699-11CF-B70C-00AA0060D393}",
     "eventos_con_codigo": 17
    },
    {
     "nombre": "GridDetalle",
     "tipo_guid": "{99066DB1-0409-4792-AA36-1E085A4F0A36}",
     "eventos_con_codigo": 67
    }
   ]
  }
 ],
 "declares": [
  {
   "libreria": "user32",
   "funcion": "GetParent"
  },
  {
   "libreria": "user32.dll",
   "funcion": "SetWindowPos"
  },
  {
   "libreria": "user32",
   "funcion": "DestroyWindow"
  },
  {
   "libreria": "user32",
   "funcion": "SendMessageA"
  },
  {
   "libreria": "avicap32.dll",
   "funcion": "capCreateCaptureWindowA"
  },
  {
   "libreria": "msvfw32.dll",
   "funcion": "DrawDibClose"
  },
  {
   "libreria": "msvfw32.dll",
   "funcion": "DrawDibDraw"
  },
  {
   "libreria": "gdi32",
   "funcion": "DeleteObject"
  },
  {
   "libreria": "msvfw32.dll",
   "funcion": "DrawDibOpen"
  },
  {
   "libreria": "user32",
   "funcion": "GetDesktopWindow"
  },
  {
   "libreria": "user32",
   "funcion": "ReleaseDC"
  },
  {
   "libreria": "user32",
   "funcion": "GetWindowRect"
  },
  {
   "libreria": "user32",
   "funcion": "GetDC"
  },
  {
   "libreria": "user32",
   "funcion": "GetWindowDC"
  },
  {
   "libreria": "gdi32",
   "funcion": "RealizePalette"
  },
  {
   "libreria": "gdi32",
   "funcion": "SelectPalette"
  },
  {
   "libreria": "user32",
   "funcion": "GetForegroundWindow"
  },
  {
   "libreria": "gdi32",
   "funcion": "DeleteDC"
  },
  {
   "libreria": "gdi32",
   "funcion": "BitBlt"
  },
  {
   "libreria": "gdi32",
   "funcion": "SelectObject"
  },
  {
   "libreria": "gdi32",
   "funcion": "CreatePalette"
  },
  {
   "libreria": "gdi32",
   "funcion": "GetDeviceCaps"
  },
  {
   "libreria": "gdi32",
   "funcion": "CreateCompatibleBitmap"
  },
  {
   "libreria": "gdi32",
   "funcion": "CreateCompatibleDC"
  },
  {
   "libreria": "gdi32",
   "funcion": "GetSystemPaletteEntries"
  },
  {
   "libreria": "msvbvm60.dll",
   "funcion": "VarPtr"
  },
  {
   "libreria": "oleaut32.dll",
   "funcion": "OleTranslateColor"
  },
  {
   "libreria": "olepro32.dll",
   "funcion": "OleCreatePictureIndirect"
  },
  {
   "libreria": "ole32",
   "funcion": "CLSIDFromString"
  },
  {
   "libreria": "ole32",
   "funcion": "CreateStreamOnHGlobal"
  },
  {
   "libreria": "ole32",
   "funcion": "GetHGlobalFromStream"
  },
  {
   "libreria": "KERNEL32",
   "funcion": "RtlMoveMemory"
  },
  {
   "libreria": "KERNEL32",
   "funcion": "MultiByteToWideChar"
  },
  {
   "libreria": "KERNEL32",
   "funcion": "WideCharToMultiByte"
  },
  {
   "libreria": "KERNEL32",
   "funcion": "GlobalSize"
  },
  {
   "libreria": "KERNEL32",
   "funcion": "GlobalUnlock"
  },
  {
   "libreria": "KERNEL32",
   "funcion": "GlobalLock"
  },
  {
   "libreria": "KERNEL32",
   "funcion": "GlobalAlloc"
  },
  {
   "libreria": "gdiplus",
   "funcion": "GdipSaveImageToStream"
  },
  {
   "libreria": "GdiPlus.dll",
   "funcion": "GdipCreateHBITMAPFromBitmap"
  },
  {
   "libreria": "GdiPlus.dll",
   "funcion": "GdipLoadImageFromStream"
  },
  {
   "libreria": "GdiPlus.dll",
   "funcion": "GdipLoadImageFromFile"
  },
  {
   "libreria": "gdiplus",
   "funcion": "GdipCreateBitmapFromHBITMAP"
  },
  {
   "libreria": "gdiplus",
   "funcion": "GdipDisposeImage"
  },
  {
   "libreria": "gdiplus",
   "funcion": "GdiplusShutdown"
  },
  {
   "libreria": "gdiplus",
   "funcion": "GdiplusStartup"
  },
  {
   "libreria": "wininet.dll",
   "funcion": "HttpOpenRequestA"
  },
  {
   "libreria": "wininet.dll",
   "funcion": "HttpQueryInfoA"
  },
  {
   "libreria": "wininet.dll",
   "funcion": "HttpSendRequestA"
  },
  {
   "libreria": "wininet",
   "funcion": "InternetOpenUrlA"
  },
  {
   "libreria": "wininet.dll",
   "funcion": "InternetCloseHandle"
  },
  {
   "libreria": "wininet.dll",
   "funcion": "InternetReadFile"
  },
  {
   "libreria": "wininet.dll",
   "funcion": "InternetConnectA"
  },
  {
   "libreria": "wininet.dll",
   "funcion": "InternetOpenA"
  },
  {
   "libreria": "KERNEL32",
   "funcion": "GetComputerNameA"
  },
  {
   "libreria": "kernel32.dll",
   "funcion": "GetVolumeInformationA"
  },
  {
   "libreria": "user32",
   "funcion": "FindWindowA"
  },
  {
   "libreria": "advapi32.dll",
   "funcion": "RegCloseKey"
  },
  {
   "libreria": "advapi32.dll",
   "funcion": "RegSetValueExA"
  },
  {
   "libreria": "advapi32.dll",
   "funcion": "RegCreateKeyA"
  },
  {
   "libreria": "advapi32",
   "funcion": "RegCloseKey"
  },
  {
   "libreria": "advapi32",
   "funcion": "RegQueryValueExA"
  },
  {
   "libreria": "advapi32",
   "funcion": "RegOpenKeyExA"
  },
  {
   "libreria": "KERNEL32",
   "funcion": "Sleep"
  }
 ],
 "otros_externos_por_tipo": {
  "6": 1
 },
 "componentes": [
  {
   "largo": 248,
   "cadenas": [
    " 6IJ",
    "+;wB",
    "|TyM",
    "$oL",
    "5d4",
    "B%A",
    "d[8{6",
    "([ ",
    "PuntoV.JanusCADTbar",
    "JanusCADTbar"
   ]
  },
  {
   "largo": 328,
   "cadenas": [
    "+/I",
    "+/I",
    "{fy",
    "Q'P",
    "comdlg32.ocx",
    "MSComDlg.CommonDialog",
    "CommonDialog",
    "28C4C820-401A-101B-A3C9-08002B2F49FB"
   ]
  },
  {
   "largo": 440,
   "cadenas": [
    "c~k",
    "c~k",
    "X,MAF",
    "SW0",
    "comctl32.Ocx",
    "ComctlLib.StatusBar",
    "StatusBar",
    " qhj ZtuQha;jdfn[iaetr "
   ]
  },
  {
   "largo": 296,
   "cadenas": [
    "DataSource",
    "Crystl32.OCX",
    "Crystal.CrystalReport",
    "CrystalReport"
   ]
  },
  {
   "largo": 816,
   "cadenas": [
    "7+:",
    "u?]",
    "7+:",
    "u?]",
    "7+:",
    "u?]pV+",
    "fN.;",
    "[>GDM",
    "k^3",
    "BorderStyle",
    "Enabled",
    "DataSource",
    "DataMember",
    "MSChrt20.ocx",
    "MSChart20Lib.MSChart",
    "MSChart",
    "r8E147C69-BD50-11d1-B137-0000F8753F5D"
   ]
  },
  {
   "largo": 520,
   "cadenas": [
    "jE.#",
    "iE.#",
    "eE.#",
    "=ACF'",
    ">7=",
    "Value",
    "mscomct2.ocx",
    "MSComCtl2.MonthView",
    "MonthView",
    "e651A8940-87C5-11d1-8BE3-0000F8754DA1"
   ]
  },
  {
   "largo": 520,
   "cadenas": [
    "U(/O",
    "Value",
    "mscomct2.ocx",
    "MSComCtl2.DTPicker",
    "DTPicker",
    "e651A8940-87C5-11d1-8BE3-0000F8754DA1"
   ]
  },
  {
   "largo": 456,
   "cadenas": [
    "z9g",
    "z9g",
    "]F,",
    "MSAdoDc.ocx",
    "MSAdodcLib.Adodc",
    "Adodc",
    "C4145310-469C-11d1-B182-00A0C922E820"
   ]
  },
  {
   "largo": 576,
   "cadenas": [
    "'tHC",
    "9nA",
    "gqO",
    "BoundText",
    "RowSource",
    "RowMember",
    "MSDatLst.Ocx",
    "MSDataListLib.DataCombo",
    "DataCombo",
    "rA133F000-CCB0-11d0-A316-00AA00688B10"
   ]
  },
  {
   "largo": 696,
   "cadenas": [
    "|}C",
    "+z/",
    "_%b0E",
    "GridEX20.ocx",
    "GridEX20.GridEX",
    "GridEX",
    "wkmqvowopmyqlq"
   ]
  },
  {
   "largo": 320,
   "cadenas": [
    "_OM",
    "Um86",
    "k`L",
    "zwN",
    "$j?",
    "GridEX20.ocx",
    "GridEX20.GEXPreview",
    "GEXPreview",
    "ijjlhlikhiqkhhrmig"
   ]
  },
  {
   "largo": 600,
   "cadenas": [
    "(6(",
    "(6(",
    "(6(",
    "ly\"~",
    "|:r",
    "Enabled",
    "HotTracking",
    "MultiSelect",
    "Separators",
    "mscomctl.ocx",
    "MSComctlLib.TabStrip",
    "TabStrip",
    "s9368265E-85FE-11d1-8BE3-0000F8754DA1"
   ]
  },
  {
   "largo": 536,
   "cadenas": [
    "(6(",
    "(6(",
    "(6(",
    "pU3B",
    "'*+\\",
    "ae^?",
    "';(,7\"",
    "Enabled",
    "BorderStyle",
    "mscomctl.ocx",
    "MSComctlLib.Toolbar",
    "Toolbar",
    "e9368265E-85FE-11d1-8BE3-0000F8754DA1"
   ]
  },
  {
   "largo": 464,
   "cadenas": [
    "(6(",
    "(6(",
    "(6(",
    "VkN",
    "SW0",
    "mscomctl.ocx",
    "MSComctlLib.StatusBar",
    "StatusBar",
    "9368265E-85FE-11d1-8BE3-0000F8754DA1"
   ]
  },
  {
   "largo": 496,
   "cadenas": [
    "(6(",
    "(6(",
    "(6(LKk",
    "5zL",
    "mscomctl.ocx",
    "MSComctlLib.TreeView",
    "TreeView",
    "9368265E-85FE-11d1-8BE3-0000F8754DA1"
   ]
  },
  {
   "largo": 328,
   "cadenas": [
    "(6(\"",
    "(6(!",
    "(6(Z",
    "H\\\"aC",
    "mscomctl.ocx",
    "MSComctlLib.ImageList",
    "ImageList",
    "9368265E-85FE-11d1-8BE3-0000F8754DA1"
   ]
  }
 ],
 "formularios_gui": [
  {
   "indice_gui": 0,
   "va": "0x76698c",
   "campo_0x40": 409541,
   "campo_0x44": 0,
   "nombre": "MenuPrin",
   "cadenas": [
    "MenuPrin",
    "Sistema de Gestión de PuntoV - Desarrollado por TURING INFORMATICA - [TELEFONO-REDACTADO]",
    "MDIForm1",
    "CrystalReport",
    "Crystal.CrystalReport",
    "Timer",
    "dlgCommonDialog",
    "MSComDlg.CommonDialog",
    "sbStatusBar",
    "ComctlLib.StatusBar",
    "Toolbar",
    "MSComctlLib.Toolbar",
    "ImageList1",
    "MSComctlLib.ImageList",
    "úrr",
    "óíÚ",
    "KOg",
    "AKj",
    "mee",
    "opp",
    "iiw",
    "womks",
    "e1AVqhV",
    "aÉa",
    "zÍz",
    "HeH",
    "fif",
    "EIc",
    "Mor",
    "rba",
    "pwbTOV][RPSWWbwol",
    "mpcYUY_ij",
    "uÓu",
    "abb",
    "DimppiC",
    "wyzoozyw",
    "NZa",
    "Aaá",
    "Msé",
    "MMUn",
    "MEUj",
    "?BHi",
    "RRbib",
    "ihfff",
    "ihfff",
    "ihfff",
    "ihfff",
    "ihfff",
    "ihfff",
    "ihfff",
    "wVO",
    "íóó",
    "rÚú",
    "YzÉ",
    "feb",
    "xÚú",
    "aÁó",
    "pea",
    "mYU",
    "opr",
    "Xaffde",
    "yÍó",
    "Éáá",
    "H.EH",
    "4IFNFBOP",
    "IL2Q9CN",
    "ijkkkjlm;GY",
    "fGogFgG;?",
    "pqrstuvw",
    "jÓé",
    "oºÚ",
    "[XXXYa7a",
    "XkiW",
    "ifWWW",
    "Enx",
    "EKrxo",
    "iYP",
    "SUetreb",
    "lRaqug",
    ")\"IId",
    "wbey",
    "IOi",
    "uuv",
    "ufx",
    "vmVReptv",
    "vqWFPaei",
    "2OJ8g",
    "YOl",
    "aÉa",
    "zÍz",
    "HeH",
    "fif",
    "EIc",
    "Mor",
    "rba",
    "pwbTOV][RPSWWbwol",
    "mpcYUY_ij",
    "uÓu",
    "abb",
    "DimppiC",
    "wyzoozyw",
    "NZa",
    "Aaá",
    "Msé",
    ":eee",
    ":eee",
    ":eee",
    ":eee",
    ":eee",
    ":eee",
    ":eee",
    "aÉa",
    "zÍz",
    "HeH",
    "fif",
    "EIc",
    "Mor",
    "rba",
    "pwbTOV][RPSWWbwol",
    "mpcYUY_ij",
    "uÓu",
    "abb",
    "DimppiC",
    "wyzoozyw",
    "NZa",
    "Aaá",
    "Msé",
    "eOO",
    "ToolbarUISA",
    "MSComctlLib.Toolbar",
    "ImageList2",
    "MSComctlLib.ImageList",
    "úrr",
    "óíÚ",
    "KOg",
    "AKj",
    "mee",
    "opp",
    "iiw",
    "womks",
    "e1AVqhV",
    "aÉa",
    "zÍz",
    "HeH",
    "fif",
    "EIc",
    "Mor",
    "rba",
    "pwbTOV][RPSWWbwol",
    "mpcYUY_ij",
    "uÓu",
    "abb",
    "DimppiC",
    "wyzoozyw",
    "NZa",
    "Aaá",
    "Msé",
    "MMUn",
    "MEUj",
    "?BHi",
    "RRbib",
    "ihfff",
    "ihfff",
    "ihfff",
    "ihfff",
    "ihfff",
    "ihfff",
    "ihfff",
    "wVO",
    "íóó",
    "rÚú",
    "YzÉ",
    "feb",
    "xÚú",
    "aÁó",
    "pea",
    "mYU",
    "opr",
    "Xaffde",
    "yÍó",
    "Éáá",
    "H.EH",
    "4IFNFBOP",
    "IL2Q9CN",
    "ijkkkjlm;GY",
    "fGogFgG;?",
    "pqrstuvw",
    "jÓé",
    "oºÚ",
    "[XXXYa7a",
    "XkiW",
    "ifWWW",
    "Enx",
    "EKrxo",
    "iYP",
    "SUetreb",
    "lRaqug",
    ")\"IId",
    "wbey",
    "IOi",
    "uuv",
    "ufx",
    "vmVReptv",
    "vqWFPaei",
    "2OJ8g",
    "YOl",
    "aÉa",
    "zÍz",
    "HeH",
    "fif",
    "EIc",
    "Mor",
    "rba",
    "pwbTOV][RPSWWbwol",
    "mpcYUY_ij",
    "uÓu",
    "abb",
    "DimppiC",
    "wyzoozyw",
    "NZa",
    "Aaá",
    "Msé",
    ":eee",
    ":eee",
    ":eee",
    ":eee",
    ":eee",
    ":eee",
    ":eee",
    "aÉa",
    "zÍz",
    "HeH",
    "fif",
    "EIc",
    "Mor",
    "rba",
    "pwbTOV][RPSWWbwol",
    "mpcYUY_ij",
    "uÓu",
    "abb",
    "DimppiC",
    "wyzoozyw",
    "NZa",
    "Aaá",
    "Msé",
    "eOO",
    "Info",
    "&Informes",
    "Inf_M",
    "1- Facturas de Compras",
    "Inf_MCs",
    "1- Proveedor, Fechas (Detalladas)",
    "Inf_MCs",
    "2- Proveedor, Fechas (Resumén)",
    "Inf_MCs",
    "3- Producto, Fechas",
    "Inf_M",
    "2- Facturas de Compras (Estadisticas)",
    "Inf_C",
    "1- Credito No Canc. por Fecha Venc. (Ord. Fec.Ven.)",
    "Inf_C",
    "2- Credito No Canc. por Fecha Venc. (Ord. Nro.Fac)",
    "Inf_M",
    "Inf_M",
    "3- Facturas de Ventas (Estadisticas)",
    "Inf_MVs",
    "1 - Cliente, Vendedor, Marca (Detalladas)",
    "Inf_MVs",
    "2 - Cliente, TipoProducto, Marca (Detalladas)",
    "Inf_MVs",
    "3 - Cliente, Tipo Cliente, Marca (Resumen)",
    "Inf_MVs",
    "4 - Cliente, Vendedor, Marca (Resumen)",
    "Inf_MVs",
    "5 - Cliente, Tipo de Producto, Marca (Resumen)",
    "Inf_MVs",
    "6 - Repartidor, Producto y por Fechas (Agrupados)",
    "Inf_MVs",
    "7 - Cliente, Vendedor (Union Fact/NtCr) - 1",
    "Inf_MVs",
    "8 - Vendedor Ord. p/Cliente sin Util. - 8",
    "Inf_MVs",
    "9 - Tipo de Cliente (Solo Totales) - 13",
    "Inf_MVs",
    "10-Marcas, Resumen Completo - 18",
    "Inf_MVs",
    "11- Cliente, Vendedor, Marca (Resumen)",
    "Inf_MVs",
    "12- Cliente - Varios (Resumen)",
    "Inf_MVs",
    "13- Nota de Credito Cliente - Varios (Resumen)",
    "Inf_MVs",
    "14- Cliente, Tipo Cliente - Agrup. Acuerdos - (Detallados)",
    "Inf_MVs",
    "15- Producto, Marcas, Tipo de Producto (Detalladas)",
    "Inf_MVs",
    "16- Producto, Marcas, Tipo de Producto (Resumen)",
    "Inf_MVs",
    "17- Propietario y  Raza Agrupados por Raza",
    "Inf_MVs",
    "18- Propietario y  Raza Agrupados por Propietario",
    "Inf_MVs",
    "19- Completo - Fact., Nt.Cred., Egresos",
    "Inf_MVs",
    "20- Proveedor, Cliente, Vendedor (Detalladas)",
    "Inf_MVs",
    "21- Proveedor, Marca, Tipo Producto (Detalladas)",
    "Inf_MVs",
    "22- Proveedor, Marca, Tipo Producto (Resumén)",
    "Inf_MVs",
    "23- Cliente, Producto, Proveedor (Resumén)",
    "Inf_MVs",
    "24- Cliente, Productor (-)",
    "Inf_MVs",
    "25- Ciudad, Totales por Productos",
    "Inf_MVs",
    "26- Cliente, Producto = Todas Ventas - Todas NtCredito",
    "Inf_M",
    "4- Facturas de Ventas (Detalladas)",
    "Inf_NCD",
    "1- Cliente (Pendientes)",
    "Inf_NCD",
    "2- Cliente (Canceladas)",
    "Inf_M",
    "5- Facturas de Ventas (Est. Cuenta)",
    "Inf_F",
    "1- Cliente (Pendientes) con Util.",
    "Inf_F",
    "2- Cliente (Canceladas) con Util.",
    "Inf_F",
    "3- Cliente (Todas, sin Anuladas) con Util.",
    "Inf_F",
    "Inf_F",
    "4- Cliente (Pendientes) sin Util.",
    "Inf_F",
    "5- Cliente (Canceladas) sin Util.",
    "Inf_F",
    "6- Cliente (Todas, sin Anuladas) sin Util.",
    "Inf_F",
    "Inf_F",
    "7- Cliente (Anuladas)",
    "Inf_F",
    "8- Vendedor",
    "Inf_M",
    "6- Ventas Graficos",
    "Inf_M",
    "Inf_M",
    "7- Cheques",
    "Inf_CP",
    "1- Clientes",
    "Inf_CP",
    "2- Bancos",
    "Inf_M",
    "Inf_M",
    "8- List. Precios, Stock, Valorizados",
    "Inf_S",
    "1- Marca, Tipo de Producto (Pr. Venta)",
    "Inf_S",
    "2- Marca, Tipo de Producto (Pr. Compra y Venta )",
    "Inf_S",
    "3- Stock Valorizado por Marca, Tipo Producto",
    "Inf_S",
    "4- Marca, Tipo de Producto(Resumen)",
    "Inf_S",
    "5- Stock Precio",
    "Inf_S",
    "6- Codigo de Barra",
    "Inf_S",
    "7- List. Precios Multimoneda",
    "Inf_S",
    "Inf_S",
    "8- Movimiento de Stock - Completo",
    "Inf_S",
    "9- Movimiento de Stock - Solo con Mov.",
    "Inf_S",
    "10- Stock Historico",
    "Inf_M",
    "Inf_M",
    "9- Ajustes",
    "Inf_a",
    "1- Negativos - Tipo, Fecha",
    "Inf_a",
    "2- Pocitivos - Tipo, Fecha",
    "Inf_M",
    "Inf_M",
    "10- Ingresos",
    "Ingresos - Caja",
    "Egresos",
    "Ingresos - Egresos (Completo)",
    "Ingresos - Egresos (Resumen por Fecha)",
    "Inf_M",
    "11- Egresos",
    "Por Prov., Grupo y Sub Grupo - Fechas",
    "Inf_M",
    "12- Vendedores - Clientes",
    "Vendedores - Clientes",
    "Comision de Vendedores",
    "Inf_M",
    "13- Central de I.A.",
    "Mov. de STOCK",
    "Estado de Cuenta",
    "Existencia de Semen",
    "Util",
    "&Utilidades",
    "adpr",
    "Aumentar y Disminuir Precios",
    "ActExcelBalanza",
    "Act. Excel Balanza a Productos",
    "MPrCostoFecha",
    "Modificar Pr.Costo c/Nro.Fact. por Fechas",
    "ser",
    "estcot",
    "Establecer Cotizaciones del Día",
    "CongPagi",
    "Configurar &Impresora",
    "Cal",
    "C&alculadora",
    "CoP",
    "Copia de Seguridad de la BD",
    "set77",
    "ClaSeg",
    "C&lave de Seguridad",
    "set14",
    "MantUsu",
    "&Usuarios del Sistema",
    "Per",
    "Permisos del Sistema",
    "dic",
    "Diccionario del Sistema",
    "RegBorr",
    "Registros Borrados",
    "set22",
    "Bloquear y Desbloquear Informes",
    "SopTec",
    "Soporte Tecnico",
    "Formularios",
    "Reportes",
    "Parametros",
    "Vaciar Tablas Maestras",
    "Vaciar Tablas de Transaccion",
    "Bloquear o Desbloquear Stock",
    "Activar Sistema",
    "Modificar IVA de Vista",
    "Modulo Auxiliar 1",
    "Eliminar Facturas de Venta Hasta la Fecha",
    "Pasar SentSQL a  Minusculas",
    "InseTotalGral",
    "Insertar TotalGral en la Cabe. Factura Cliente",
    "ModificarFacturas",
    "Modificar Nro de Facturas 001-005",
    "V_ProductoPrVentPrComp",
    "Crear y Eliminar V_ProductoPrVentPrComp",
    "ImportarRUC",
    "Actualizar-Importar RUC de DNIT",
    "CambUsu",
    "Cambiar de Usuario",
    "set16",
    "AceDe",
    "&Acerca de",
    "Ven",
    "Ventanas",
    "Hor",
    "Mosaicos &Horizontal",
    "Ver",
    "Mosaicos &Vertical",
    "Cas",
    "&Cascada",
    "CamFon",
    "Cambiar &Fondo",
    "FonPre",
    "Fondo &Predeterminado",
    "Accesos Directos",
    "Factura",
    "Facturación",
    "ComprasGast",
    "Compras/Gast",
    "Cobranzas",
    "Cobranzas",
    "PresComaPedi",
    "Pres/Coma/Pedi",
    "Salir",
    "&Salir",
    "UTF-8",
    "Inutilizacion por Problema de Sistema",
    "lúA",
    "XhA",
    "Sistema de Gestión de Punto de Venta",
    "AdodcAConectar",
    "NombreDeLaTablaOSentenciaSQL",
    "KeyRoot",
    "KeyName",
    "SubKeyRef",
    "KeyVal",
    "ClavSeguClaveEncontrada",
    "ClavSeguTabla1",
    "ClaveSeguridadCorrecta",
    "MiBaseDeDatosBDB",
    "MiRecordSetBDB",
    "ClSeCambMarcadorClave",
    "ClSeCambClaveEncontrada",
    "ClSeCambTabla1",
    "CopiaSeguridadST",
    "IdCliente",
    "IdGrado",
    "IdProducto",
    "IdDepositoLFDC",
    "SentenciaSQL",
    "WhereAdicional",
    "SelecciónSeguro",
    "NroFila",
    "IdFacturaCliente",
    "IdImpuesto",
    "IdVendedor",
    "IdNotaRemision",
    "IdClienteMascota",
    "IdViajeDetalle",
    "FechaCotizacionFC",
    "IdCotizacionFC",
    "IdClienteSucursal",
    "TotalGral",
    "IdBanco",
    "IdNotaRemisionDetalle",
    "Cantidad",
    "PrecioUnitario",
    "PrecioCompra",
    "PrecioVenta",
    "PrecioVentaMinimo",
    "PrecioContado",
    "PrecioMaximo",
    "PrecioVentaReal",
    "PrecioVenta2",
    "PrecioVenta3",
    "IdPeriodo",
    "RUC",
    "IdClienteDireccion",
    "IdTipoProducto",
    "ObsDetalle",
    "CantidadCuota",
    "IdAjusteNegativo",
    "IdAjusteNegativoDetalle",
    "IdPresupuesto",
    "IdCondicionVenta",
    "IdArqueo",
    "CantidadActual",
    "DiasCuota",
    "IdDeposito",
    "IdVehiculo",
    "Descripcion",
    "Mesa",
    "TotalGralFactElec",
    "IdTarjeta",
    "Index",
    "PrecioUnitarioI",
    "CantidadCuotasI",
    "IdFacturaClienteVEF",
    "IdFacturaClientePCF",
    "TipoCajaVNF",
    "NroFacturaVNF",
    "IdFacturaClienteFI",
    "NroFacturaCliente",
    "TipoCaja",
    "IdUsuario",
    "IdFacturaFactElec",
    "Agregarlink",
    "TextoJson2",
    "IdFacturaClienteCT",
    "Establecimiento",
    "PuntoExpedicion",
    "NumeroIni",
    "NumeroFin",
    "Motivo",
    "húE",
    "NombreVista",
    "TituloForm",
    "IdProductoFE",
    "IdImportacion",
    "IdProveedor",
    "IdReciboEquipo",
    "IdReciboEquipoDetalle",
    "IdTecnico",
    "IdProduccion",
    "IdProductoMP",
    "TipoProduccion",
    "Anulado",
    "IdResumenFactura",
    "IdPagoCliente",
    "RS_DatoClie",
    "IdResumenCobranza",
    "NroNotaRemision",
    "IdTipoRemision",
    "TipoTransaccion",
    "IdMesa",
    "IdRepartidor",
    "IdZonaVenta",
    "IdNotaRemisionDetalleSerial",
    "IdPrestamo",
    "IdDevolucionCliente",
    "IdProductoC",
    "IdFacturaClienteDetalle",
    "PrecioUnitarioC",
    "PrecioCompraC",
    "PrecioVentaC",
    "PrecioVentaMinimoC",
    "IdUsuarioArqueo1",
    "IdUsuarioArqueo2",
    "TipoEstado",
    "IdFacturaCompraCliente",
    "IdFacturaProveedor",
    "IdOrdenCompra",
    "IdFacturaProveedorFI",
    "ValorText",
    "IdFacturaClienteCuota",
    "MontoCuota",
    "PagoParcial",
    "Fecha",
    "IdNotaCreditoCliente",
    "IdTipoPago",
    "IdPagoClienteVEF",
    "IdPagoProveedor",
    "IdNotaCreditoProveedor",
    "CantidadFacturaCliente",
    "IdNotaCreditoElec",
    "CantidadFacturaProveedor",
    "IdTransferencia",
    "IdDepositoEntrada",
    "IdDepositoSalida",
    "ProductoDescripcion",
    "IdPresupuestoClonar",
    "ObsDetalleC",
    "NroPresupuesto",
    "PrecioVenta1",
    "PrecioVenta4",
    "PrecioVenta5",
    "TCPrecioCompra",
    "TCCantidadCuota",
    "MailDe",
    "MailPara",
    "Asunto",
    "Mensaje",
    "IdOtroEgreso",
    "IdProveedorEgreso",
    "IdTipoEgreso",
    "IdTipoGrupoEgreso",
    "IdOrdenPago",
    "IdAjustePositivo",
    "IdPlantillaTexto",
    "IdFacturaClienteC",
    "IdBancoC",
    "IdCuentaBancaria",
    "IdInventario",
    "IdViaje",
    "IdCiudadOrigen",
    "IdCiudadDestino",
    "IdItinerario",
    "IdTablaNombre",
    "TablaNombre",
    "TablaDiccNombre",
    "IdTabla",
    "NombreTabla",
    "NombreId",
    "NombreTexto",
    "ValorId",
    "jsgxMain",
    "Tipo",
    "sqlAUX",
    "listid",
    "EStado",
    "intType",
    "strtext",
    "Grid",
    "m_GridEX",
    "IdGrid3",
    "FormPedido",
    "CampoBusqueda",
    "TablaVista",
    "FormCaption2",
    "LabelCaption2",
    "strFind",
    "strReplace",
    "lngStart",
    "lngEnd",
    "SelecciónPrestacion",
    "MontoTotal",
    "IdTipoGastoProducto",
    "IdProductoCosto",
    "IdProveedorProductoCosto",
    "IdTipoProductoCosto",
    "IdProductoCompuesto",
    "CodigoBarra",
    "sText",
    "Width",
    "Height",
    "Encoding",
    "ErrCorrectionLevel",
    "ForeColor",
    "BackColor",
    "Margin",
    "InBytes",
    "OutStrDecode",
    "oPicture",
    "sFile",
    "sUrl",
    "IdArqueoAD",
    "CantidadEdicion",
    "IdProductoGCB",
    "iChunkSize",
    "sThis",
    "iIndex",
    "lLen",
    "sToFind",
    "lStartIndex",
    "compare",
    "sJSON",
    "obj",
    "E°RP",
    "EÜR",
    "EÜR",
    "EÜR",
    "EÜR",
    "UÜQ",
    "EÜR",
    "UÜQ",
    "EÜR",
    "hlúA",
    "hlúA",
    "EÜR",
    "hlúA",
    "hlúA",
    "EÜR",
    "hlúA",
    "hlúA",
    "hlúA",
    "hlúA",
    "hlúA",
    "hlúA",
    "hlúA",
    "hlúA",
    "hlúA",
    "hlúA",
    "EÜR",
    "EÜR",
    "EÜR",
    "EÜR",
    "ht+A",
    "ht+A",
    "ht+A",
    "EÜR",
    "EÜR",
    "EÜR",
    "EÜR",
    "UÜj",
    "UÜj",
    "UÜj",
    "Ét/f",
    "Ét,f",
    "Ét1f",
    "EÜR",
    "UÜQ",
    "EÜR",
    "EÜR",
    "EÜR",
    "E°RP",
    "EÜR",
    "EÜR",
    "EÜR",
    "E°RP",
    "E°RPj",
    "E°RPj",
    "EÜR",
    "EÜR",
    "EÜR",
    "hlúA",
    "hlúA",
    "UÜRS",
    "hlúA",
    "hlúA",
    "UÜRj",
    "hlúA",
    "hlúA",
    "hlúA",
    "hlúA",
    "hlúA",
    "hlúA",
    "UÜRj",
    "hlúA",
    "hlúA",
    "hlúA",
    "hlúA",
    "hlúA",
    "hlúA",
    "hlúA",
    "hlúA",
    "hlúA",
    "UÜQ",
    "E°RP",
    "EÜR",
    "UÜQ",
    "UÜQ",
    "EÜR",
    "UÜRS"
   ]
  },
  {
   "indice_gui": 1,
   "va": "0x4c4cdc",
   "campo_0x40": 1763,
   "campo_0x44": 0,
   "nombre": "ÚrC",
   "cadenas": [
    "ÚrC",
    "ClSeAdmi",
    "Seguridad del Administrador",
    "üDOO",
    "Form1",
    "cmdCommand",
    "Aceptar",
    "MS Sans Serif%E",
    "Acepta o Actualiza este Código para agregar o modificar este Registro",
    "txtFields",
    "datPrimaryRS",
    "Descripcion",
    "lblLabels",
    "Clave de Seguridad:",
    "lblLabel",
    "lblLabels",
    "Nro de Administrador:"
   ]
  },
  {
   "indice_gui": 2,
   "va": "0x4c9234",
   "campo_0x40": 2730,
   "campo_0x44": 0,
   "nombre": "ClSeCamb",
   "cadenas": [
    "ClSeCamb",
    "Cambio de Clave de Seguridad",
    "Form1",
    "txtFields",
    "datPrimaryRS",
    "Descripcion",
    "Tahoma0",
    "txtFields",
    "datPrimaryRS",
    "Descripcion",
    "Tahoma0",
    "txtFields",
    "datPrimaryRS",
    "Descripcion",
    "Tahoma0",
    "Obs: Presione 'Enter' para Continuar y confirmar su Nueva Clave",
    "lblLabels",
    "Clave de Seg. Nueva Conf.:",
    "lblLabel",
    "lblLabels",
    "Clave de Seg. Actual:",
    "lblLabel",
    "lblLabels",
    "Numéro de Usuario:",
    "lblLabels",
    "Nombre:",
    "lblLabels",
    "Clave de Seguridad Nueva:",
    "Utilidades para Sistemas en Gral.",
    "PuntoV",
    "Modif. Vistas PuntoV",
    "Crear T_NotaRemision y su V_FiltroEspecial",
    "Crear V_PagoClienteCQ y V_FiltroEspecial",
    "Crear Tablas y Vistas para CUOTAS",
    "Crear V_ProductoEntradaSalidaTotal",
    "Crear V_FiltroEspecialAjuste Neg. y Pos."
   ]
  },
  {
   "indice_gui": 3,
   "va": "0x4c87cc",
   "campo_0x40": 2663,
   "campo_0x44": 0,
   "nombre": "InfoComuFech",
   "cadenas": [
    "InfoComuFech",
    "Form1",
    "Frame",
    "Listar por",
    "optOption",
    "A PDF",
    "optOption",
    "A Excel",
    "optOption",
    "Pantalla",
    "optOption",
    "Impresora",
    "Frame",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "Label1",
    "Fecha Inicial:",
    "Label1",
    "Fecha Final:",
    "txtFields",
    "datPrimaryRS",
    "Descripcion",
    "cmdCommand",
    "Imprimir Listado",
    "Tahoma%%",
    "Imprime el listado que a seleccionado",
    "sbStatusBar",
    "MSComctlLib.StatusBar",
    "CrystalReport",
    "Crystal.CrystalReport"
   ]
  },
  {
   "indice_gui": 4,
   "va": "0x4cc174",
   "campo_0x40": 3511,
   "campo_0x44": 0,
   "nombre": "AumeDismPrecios",
   "cadenas": [
    "AumeDismPrecios",
    "ACTUALIZAR PRECIO + O -",
    "Form1",
    "Frame1",
    "ACTUALIZAR DESDE EL PRECIO DE COSTO",
    "Text1",
    "Text1",
    "cmdCommand",
    "ACEPTAR",
    "Tahoma%%",
    "Imprime el listado que a seleccionado",
    "Label",
    "Aumentar/Disminuir % el Precio Venta Minimo de este Precio Actual:",
    "Label",
    "Aumentar/Disminuir % el Precio Venta Estandar de este Precio Actual:",
    "Frame1",
    "ACTUALIZAR DESDE EL PRECIO DE VENTA ESTANDAR Y MINIMO",
    "cmdCommand",
    "ACEPTAR",
    "Tahoma%%",
    "Imprime el listado que a seleccionado",
    "Text1",
    "Text1",
    "Label",
    "Aumentar/Disminuir % el Precio Venta Estandar desde este Precio Actual:",
    "Label",
    "Aumentar/Disminuir % el Precio Venta Minimo desde este Precio Actual:",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(1)",
    "Adodc(1)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "CrystalReport",
    "Crystal.CrystalReport",
    "lblLabel",
    "lblLabel"
   ]
  },
  {
   "indice_gui": 5,
   "va": "0x4c0e7c",
   "campo_0x40": 980,
   "campo_0x44": 0,
   "nombre": "PantInic",
   "cadenas": [
    "PantInic",
    "Form2",
    "Frame1",
    "Timer1",
    "lblVersion",
    "lblVersion",
    "imgLogo",
    "lblCopyright",
    "Desarrollado por:",
    "lblCompany",
    "lblWarning",
    "Advertencia: Este producto está protegido por leyes y tratados internacionales como se describe en el cuadro de dialogo Acerca De, en el menu de Utilidades.",
    "lblPlatform",
    "Para Windows 7/10 Home o Pro",
    "lblProductName",
    "lblLicenseTo",
    "Se autoriza el uso a:",
    "lblCompanyProduct"
   ]
  },
  {
   "indice_gui": 6,
   "va": "0x40d08c",
   "campo_0x40": 2073,
   "campo_0x44": 0,
   "nombre": "?ÁpI",
   "cadenas": [
    "?ÁpI",
    "AccesoLogin",
    "Ingrese su ID y Contraseña.",
    "Form1",
    "Licencia",
    "El Sistema esta Instalado en forma de Demo. Para la forma Completa haga Clic Aqui",
    "Command1",
    "Base de Datos No Existe",
    "Command2",
    "DALE CLICK AQUI, para realizar una Copia de Seguridad de la Base de Datos de la FECHA ACTUAL, por cualquier eventualidad que pueda suceder.",
    "txtFields",
    "datPrimaryRS",
    "Codigo",
    "System0",
    "txtFields",
    "datPrimaryRS",
    "Tahoma0",
    "cmdCommand",
    "System%",
    "Aceptar Nro. de Usuario",
    "cmdCommand",
    "Abrir",
    "System",
    "Acepta la Clave y Accede al Sistema",
    "CommonDialog1",
    "MSComDlg.CommonDialog",
    "VersSist",
    "LogoEmpresa",
    "lblLabels",
    "Buscar",
    "lblLabel",
    "lblLabels",
    "Usuario:",
    "lblLabels",
    "Descripción:",
    "lblLabels",
    "Contraseña:",
    "Label2",
    "Base de Datos:",
    "LBLBASEDATOS",
    "Label3",
    "Nombre de Servidor:",
    "LBLSERVIDOR",
    "Presione ENTER para Continuar y confirmar el Nro. Usuario y la clave",
    "PiD",
    "VB5!6&VB6ES.DLL",
    "PuntoV",
    "PuntoV",
    "PuntoV",
    "év:e",
    "ée=e",
    "é3He",
    "PÁJ",
    "ToH",
    "hiH",
    "xeo",
    "é,Óe",
    "Xmo",
    "éW*Z",
    "éM,Z",
    "éfÜg",
    "éLÚr",
    "é¿Úr",
    "éZ-Z",
    "éJsA",
    "é'aZ",
    "éyºb",
    "éSÍB",
    "éM°C",
    "ÜDA",
    "tAA",
    "jKA",
    "wKA",
    "xGA",
    "lNA",
    "hOA",
    "hLA",
    "éS°b",
    "ñVA",
    "üQA",
    "tRA",
    "ÜVA",
    "dYA",
    "PaA",
    "PbA",
    "jbA",
    "wbA",
    "bbA",
    "HbA",
    "obA",
    "tdA",
    "PfA",
    "ChA",
    "PhA",
    "ücA",
    "HhA",
    "LdA",
    "hÁD",
    "XkA",
    "ómA",
    "XhA",
    "XhA",
    "XhA",
    "PiA",
    "XhA",
    "xiA",
    "XhA",
    "XhA",
    "XhA",
    "XhA",
    "XhA",
    "ÑmA",
    "éñw_",
    "xpA",
    "PrA",
    "xsA",
    "ünA",
    "LoA",
    "toA",
    "xvA",
    "HwA",
    "ÜtA",
    "TuA",
    "ÑyA",
    "dzA",
    "dzA",
    "lzA",
    "hzA",
    "lzA",
    "lzA",
    "ÜªA",
    "HªA",
    "pªA",
    "húE",
    "xúE",
    "ÜºA",
    "üóG",
    "HÁA",
    "píG",
    "DÍA",
    "DÍA",
    "LÍA",
    "HÍA",
    "LÍA",
    "lÑA",
    "ñÓA",
    "LÍA",
    "tÍA",
    "éw1D",
    "éº=D",
    "éÍCD",
    "éPDD",
    "PÜA",
    "xÜA",
    "PíA",
    "LúA",
    "YúA",
    "fúA",
    "HóA",
    "póA",
    "é áC",
    "lúA",
    "lúA",
    "lúA",
    "lúA",
    "lúA",
    "lúA",
    "lúA",
    "lúA",
    "lúA",
    "TüA",
    "lúA",
    "lúA",
    "lúA",
    "ésñB",
    "éQdW",
    "é'mW",
    "éCÚW",
    "dEB",
    "qEB",
    "vEB",
    "iEB",
    "uNB",
    "ÉVB",
    "dOB",
    "ÜOB",
    "ÁVB",
    "é,Ka",
    "é/Ka",
    "é'wa",
    "éªxa",
    "é-ya",
    "ÓhB",
    "íhB",
    "úhB",
    "üaB",
    "úpB",
    "EqB",
    "iqB",
    "ÉqB",
    "aqB",
    "éEhJ",
    "éhlJ",
    "éarJ",
    "ÜuB",
    "AzB",
    "ÍzB",
    "ÚzB",
    "éFíW",
    "lRE",
    "éd&M",
    "é*GM",
    "éGFG",
    "é)hG",
    "é/jG",
    "é5pG",
    "éKqG",
    "ÉªB",
    "éRTY",
    "éEaY",
    "éuÚC",
    "é7ºS",
    "éÚºS",
    "éÓ¿S",
    "é6ÜS",
    "xÁB",
    "éÑKP",
    "é'QP",
    "és_P",
    "EÑB",
    "aÑB",
    "ÁÑB",
    "íÑB",
    "LÉB",
    "tÉB",
    "úÑB",
    "ÓÑB",
    "é/EX",
    "húE",
    "AÜB",
    "uÜB",
    "üÓB",
    "éªªT",
    "húE",
    "túB",
    "hóB",
    "éSdd",
    "éLÓH",
    "ÜHE",
    "éjmR",
    "ÜHE",
    "éH5X",
    "éwDX",
    "iEC",
    "xEC",
    "áEC",
    "ÓGC",
    "é-tY",
    "ée°Y",
    "paD",
    "ÓPC",
    "iQC",
    "áQC",
    "uRC",
    "pIC",
    "éazU",
    "pUC",
    "éü°P",
    "ÍhC",
    "úhC",
    "EiC",
    "iiC",
    "viC",
    "ªiC",
    "ÑiC",
    "niC",
    "aiC",
    "TiC",
    "ÉiC",
    "éSA]",
    "poC",
    "ísC",
    "etC",
    "BuC",
    "OuC",
    "iuC",
    "vuC",
    "nuC",
    "TuC",
    "GuC",
    "auC",
    "é2gG",
    "éÁ=N",
    "é4IN",
    "émoN",
    "éP0C",
    "éyZM",
    "ÜHE",
    "tÁC",
    "MÍC",
    "sÍC",
    "ÁÍC",
    "íÍC",
    "ÓÍC",
    "kÍC",
    "xÍC",
    "LÁC",
    "éOnd",
    "éNJd",
    "éAWd",
    "ég]d",
    "éP_d",
    "éó_d",
    "xLE",
    "ÜÓC",
    "IÜC",
    "ÁÜC",
    "éoÑa",
    "ég#b",
    "éú.b",
    "XíC",
    "tíC",
    "AóC",
    "NóC",
    "hóC",
    "uóC",
    "háC",
    "SóC",
    "móC",
    "üóC",
    "FóC",
    "zóC",
    "émB9",
    "éÓO9",
    "ébh9",
    "éxj9",
    "éÁv9",
    "éÑa;",
    "KºáIús",
    "WÚB",
    "PuntoV.JanusCADTbar",
    "JanusCADTbar",
    "comdlg32.ocx",
    "MSComDlg.CommonDialog",
    "CommonDialog",
    "comctl32.Ocx",
    "ComctlLib.StatusBar",
    "StatusBar",
    "Wñ2Á",
    "DataSource",
    "Crystl32.OCX",
    "Crystal.CrystalReport",
    "CrystalReport",
    "BorderStyle",
    "Enabled",
    "DataSource",
    "DataMember",
    "MSChrt20.ocx",
    "MSChart20Lib.MSChart",
    "MSChart",
    "Value",
    "mscomct2.ocx",
    "MSComCtl2.MonthView",
    "MonthView",
    "íU(/O",
    "Value",
    "mscomct2.ocx",
    "MSComCtl2.DTPicker",
    "DTPicker",
    "MSAdoDc.ocx",
    "MSAdodcLib.Adodc",
    "Adodc",
    "BoundText",
    "RowSource",
    "RowMember",
    "MSDatLst.Ocx",
    "MSDataListLib.DataCombo",
    "DataCombo",
    "jíF",
    "GridEX20.ocx",
    "GridEX20.GridEX",
    "GridEX",
    "GridEX20.ocx",
    "GridEX20.GEXPreview",
    "GEXPreview",
    "Enabled",
    "HotTracking",
    "MultiSelect",
    "Separators",
    "mscomctl.ocx",
    "MSComctlLib.TabStrip",
    "TabStrip",
    "Enabled",
    "BorderStyle",
    "mscomctl.ocx",
    "MSComctlLib.Toolbar",
    "Toolbar",
    "mscomctl.ocx",
    "MSComctlLib.StatusBar",
    "StatusBar",
    "mscomctl.ocx",
    "MSComctlLib.TreeView",
    "TreeView",
    "mscomctl.ocx",
    "MSComctlLib.ImageList",
    "ImageList",
    "tÁL",
    "KºáIús",
    "Úó°O",
    "hAM",
    "PzO",
    "ÚKD",
    "éKD",
    "aLD",
    "óND",
    "kOD",
    "zOD",
    "ÓPD",
    "oSD",
    "jUD",
    "éQD",
    "ÓRD",
    "íRD",
    "úRD",
    "ÁTD",
    "wUD",
    "éSD",
    "áQD",
    "éMbe",
    "éóHh",
    "éVmh",
    "é3íh",
    "éi)i",
    "él=i",
    "é7Lk",
    "éºOk",
    "é-ek",
    "éqvl",
    "é3Ól",
    "éeMm",
    "éNM_",
    "éÁªm",
    "éé1n",
    "éL¡n",
    "é\"Ón",
    "ém&o",
    "élLo",
    "éeqo",
    "xoD",
    "lúA",
    "HuD",
    "xuD",
    "XhA",
    "MenuPrin",
    "ModuloPrincipal",
    "ClSeAdmi",
    "ClSeCamb",
    "InfoComuFech",
    "AumeDismPrecios",
    "PantInic",
    "AccesoLogin",
    "InfoPartFech",
    "EstaFeHr",
    "New_Funciones",
    "JanusCADTbar",
    "ModuloAuxiliar",
    "frmFind",
    "frmColor",
    "frmFindForm",
    "frmGroupBy",
    "frmPrintPreview",
    "frmSort",
    "frmSummary",
    "frmCardView",
    "frmTableview",
    "MantDicc",
    "MantGralRR",
    "frmShowfields",
    "AcercaDe",
    "frmBackRest",
    "InfoBarr",
    "InfoPresGraf",
    "A_ElegirPDesc",
    "A_ModifarDicc",
    "M_Tarea",
    "MantGral",
    "T_DevolucionCliente",
    "A_ElegirMoviFech",
    "T_FacturaCompraCliente",
    "InfoPart3Fech",
    "InfoStockPrecio",
    "T_MultiSeleccionSB",
    "T_NotaCreditoCliente",
    "T_NotaCreditoProveedor",
    "T_PagoCliente2",
    "T_PagoProveedor",
    "T_ArqueoAD",
    "T_MultiSeleccion",
    "T_AjustePositivo",
    "M_ProductoCompuesto",
    "EditarRegistro",
    "FonPre",
    "V_FiltroEspecial",
    "InfoGrafAño",
    "InfoComu",
    "NuevoRegistro",
    "T_ProductoCosto",
    "CodigoBarra",
    "InfoPart2Fech",
    "T_Importacion",
    "GenerarFacturas",
    "T_Produccion",
    "T_NotaRemision",
    "T_FacturaClienteTipoPago",
    "T_NotaRemisionDetalleSerial",
    "T_FacturaClienteCuota",
    "T_AjusteNegativo",
    "T_Prestamo",
    "IngrContraseña",
    "T_FacturaClientePlantillaTexto",
    "M_PlantillaTexto",
    "T_OtroEgreso",
    "T_MultiSeleccionCliente",
    "T_Arqueo",
    "T_OrdenPago",
    "CoP",
    "T_ResumenCobranza",
    "T_ResumenFactura",
    "T_Viaje",
    "M_ProductoDetalle",
    "T_LibroBanco",
    "V_VehiHist",
    "AccesoLoginEJECTUASQL",
    "InfoNroDesdeHasta",
    "T_FacturaClienteDetalleCompuesto",
    "T_Inventario",
    "Grafico",
    "V_Cocina",
    "Contraseña",
    "T_PresupuestoFoto1",
    "DBBynary",
    "T_Transferencia",
    "frmGenerarCodigoBarra",
    "T_ReciboEquipo",
    "T_OrdenCompra",
    "A_ElegirPDesc2",
    "EditarTexto",
    "T_PresupuestoFoto2",
    "frmFoto",
    "T_Presupuesto",
    "AceDe",
    "cStringBuilder",
    "cJSONScript",
    "M_ProductoCombo",
    "ClsQrCode",
    "MdlWebCam",
    "T_Cheque",
    "T_PagoCliente",
    "A_InputBox1",
    "T_FacturaCliente",
    "A_MsgBox2",
    "A_InputBox",
    "T_FacturaProveedor",
    "PuntoV",
    "Info",
    "'ToolbarUISA",
    "MSComctlLib",
    "SALIR",
    "Inf_MVs",
    "Inf_M",
    "Inf_S",
    "MDIForm",
    "InseTotalGral",
    "RegBorr",
    "Inf_CP",
    "SopTec",
    "Util",
    "Cas",
    "CamFon",
    "dic",
    "MPrCostoFecha",
    "Cal",
    "Factura",
    "PresComaPedi",
    "set22",
    "adpr",
    "ComprasGast",
    "Ven",
    "Hor",
    "estcot",
    "ñsbStatusBar",
    "ComctlLib",
    "ver",
    "Inf_NCD",
    "Inf_C",
    "Inf_a",
    "ImportarRUC",
    "set77",
    "ModificarFacturas",
    "ser",
    "Per",
    "set16",
    "ClaSeg",
    "set14",
    "Inf_F",
    "V_ProductoPrVentPrComp",
    "ActExcelBalanza",
    "Timer",
    "Toolbar",
    "Cobranzas",
    "CambUsu",
    "Inf_MCs",
    "CongPagi",
    "MantUsu",
    "KERNEL32",
    "Sleep",
    "ConectarAdodc",
    "MSAdodcLib",
    "Command1",
    "Desarrollador",
    "cmdSysInfo",
    "lblDisclaimer",
    "lblDescription",
    "picIcon",
    "lblTitle",
    "Form",
    "cmdOK",
    "lblVersion",
    "advapi32",
    "RegOpenKeyExA",
    "RegQueryValueExA",
    "RegCloseKey",
    "StartSysInfo",
    "GetKeyValue",
    "MSDataListLib",
    "advapi32.dll",
    "RegCreateKeyA",
    "RegSetValueExA",
    "ÁDataCombo",
    "Label",
    "Frame1",
    "cmdCommand",
    "lblLabel",
    "Adodc",
    "Text1",
    "user32",
    "FindWindowA",
    "kernel32.dll",
    "GetVolumeInformationA",
    "GetComputerNameA",
    "SelectEstancia",
    "?ÁpI",
    "LBLBASEDATOS",
    "Label2",
    "Label3",
    "LBLSERVIDOR",
    "Licencia",
    "lblLabels",
    "LogoEmpresa",
    "VersSist",
    "txtFields",
    "Frame",
    "cmdCerrar",
    "optOption",
    "DTPicker",
    "MSComCtl2",
    "Label1",
    "txtPassword",
    "cmbDatabaseName",
    "lblPassword",
    "Drive1",
    "txtUserName",
    "txtDataFileName",
    "txtStatus",
    "frmAuthorization",
    "frmConnectionInfo",
    "lblQueryResults",
    "cmdConnect",
    "cmdBackup",
    "cmdRestore",
    "cmdDisconnect",
    "cmdBrowse",
    "optWinNTAuth",
    "optSSAuth",
    "lblServer",
    "txtServerName",
    "lblUserName",
    "Inicializador",
    "Form_Load",
    "cmdBackup_Click",
    "CopiaSeguridadServicioTecnico",
    "6Grid",
    "GridEX20",
    "BorrarRegistro",
    "Foto",
    "UbicacionGPS",
    "ActualizarPreciosTC",
    "Editar",
    "CERRAR",
    "lblTitulo",
    "ÚrC",
    "MSChart20Lib",
    "S/%Label44",
    "Combo",
    "GenerarInutilizacionSifen",
    "AnularFacturaElectronica",
    "EnviarSifen",
    "CalcularTotales",
    "List1",
    "üVíG",
    "VerificarTipoImpresion",
    "PagoClienteFactura",
    "GenerarFacturaElectronica",
    "VerificarNroFactura",
    "FacturaImpresa",
    "SP_T_FacturaCliente_Insert",
    "GridCabecera",
    "CBCodigoBarra",
    "CBCantidad",
    "Toolbar1",
    "SeleProd",
    "PrecioUnitarioInteres",
    "GridDetalle",
    "cmdProd",
    "ActualizarTotales",
    "cmdC_Click",
    "DesplegarCompleto",
    "Picture1",
    "Compuesto",
    "ImagenQR",
    "Prestamo",
    "TbarProdRapi",
    "GridProdRapi",
    "Mascota",
    "FE_InutFact",
    "TbarCabecera",
    "TbarDetalle",
    "cmdCancel",
    "AnularDesAnularSinTocarStock",
    "FrameProductoRapida",
    "ClienteFiel",
    "CambiarCliente",
    "CambiarClienteB",
    "InfoVentas",
    "4w]Text",
    "menu",
    "TextoJson",
    "PagoCombinado",
    "FE_ImpoNroFact",
    "BloqDesblTipoImpr",
    "FeCu",
    "Vuelto",
    "LÉD",
    "Check",
    "kFÍ]",
    "Label4",
    "ÓGridNoti",
    "TotalCuoteo",
    "EnviarCorreo",
    "Plantilla",
    "VerificarTipoImpresionPagoCliente",
    "IEª",
    "FacturaImpresaProv",
    "GridNot",
    "GridFac",
    "TbarFac",
    "Clave",
    "TbarTar",
    "TbarPago",
    "GridPago",
    "TbarNoti",
    "Precio",
    "Text2",
    "íU(/O",
    "Timer1",
    "FitrarFechas",
    "ExportarExel",
    "FactEntr",
    "Hora",
    "TbarIE",
    "CerrarArqueoAbierto",
    "ObsB",
    "ImprimirArqueo",
    "Abrir",
    "BuscarArqueo",
    "MontoAperturaB",
    "__vbaVarMul",
    "VBA6.DLL",
    "__vbaInStrVar",
    "__vbaVarTstGt",
    "__vbaVarCmpNe",
    "__vbaVarAnd",
    "__vbaVarCopy",
    "__vbaI2I4",
    "__vbaStrR8",
    "__vbaR8Var",
    "__vbaDateVar",
    "__vbaVarCmpEq",
    "__vbaStrVarVal",
    "__vbaEnd"
   ]
  },
  {
   "indice_gui": 7,
   "va": "0x4cb45c",
   "campo_0x40": 3351,
   "campo_0x44": 0,
   "nombre": "InfoPartFech",
   "cadenas": [
    "InfoPartFech",
    "Form4",
    "Frame",
    "Listar por",
    "optOption",
    "Impresora",
    "optOption",
    "Pantalla",
    "optOption",
    "A Excel",
    "optOption",
    "A PDF",
    "Frame",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "Label1",
    "Fecha Inicial:",
    "Label1",
    "Fecha Final:",
    "cmdCommand",
    "Imprimir Listado",
    "Tahoma%%",
    "Imprime el listado que a seleccionado",
    "txtFields",
    "datPrimaryRS",
    "Descripcion",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "sbStatusBar",
    "MSComctlLib.StatusBar",
    "CrystalReport",
    "Crystal.CrystalReport",
    "dlgCommonDialog",
    "MSComDlg.CommonDialog",
    "lblLabel"
   ]
  },
  {
   "indice_gui": 8,
   "va": "0x4c1630",
   "campo_0x40": 1018,
   "campo_0x44": 0,
   "nombre": "EstaFeHr",
   "cadenas": [
    "EstaFeHr",
    "Establecer Fecha y Hora del Sistema",
    "Form1",
    "Aceptar Fecha/Hora",
    "txtFields",
    "txtFields",
    "sbStatusBar",
    "MSComctlLib.StatusBar",
    "EtiquetaC",
    "EtiquetaC",
    "Etiqueta",
    "Fecha Actual:",
    "Etiqueta",
    "Hora Actual:",
    "Etiqueta",
    "Hora:",
    "Etiqueta",
    "Fecha:"
   ]
  },
  {
   "indice_gui": 9,
   "va": "0x50fbac",
   "campo_0x40": 54552,
   "campo_0x44": 0,
   "nombre": "JanusCADTbar",
   "cadenas": [
    "JanusCADTbar",
    "Option1",
    "Option1",
    "Option1",
    "Option1",
    "Text1",
    "Text1",
    "TlbMain",
    "MSComctlLib.Toolbar",
    "ImageList1",
    "MSComctlLib.ImageList",
    ":Exif",
    "%&'()*456789:CDEFGHIJSTUVWXYZcdefghijstuvwxyz",
    "&'()*56789:CDEFGHIJSTUVWXYZcdefghijstuvwxyz",
    "sºO",
    "Ñ;Xúb",
    "-nYé",
    "V8aA",
    "éXÚ",
    "VyÉ",
    "Lv?éS",
    "Ñév",
    "],jOñ",
    "eRF",
    "ªx%4í",
    "Uh¿i",
    "fiWW",
    "óGfTí",
    "xOÁl",
    "qEu",
    "hAm",
    "zoñ",
    "Új6Ó(Q",
    "f&úW",
    "\"ál#k",
    "É+zñ",
    "údq",
    "ÚjZ",
    "UñF",
    "TÓn4¿í",
    "sna",
    "jÓdÍ",
    "VMoQñ'",
    "OºÚv",
    ":Exif",
    "%&'()*456789:CDEFGHIJSTUVWXYZcdefghijstuvwxyz",
    "&'()*56789:CDEFGHIJSTUVWXYZcdefghijstuvwxyz",
    ":Exif",
    "%&'()*456789:CDEFGHIJSTUVWXYZcdefghijstuvwxyz",
    "&'()*56789:CDEFGHIJSTUVWXYZcdefghijstuvwxyz",
    "N#q9E",
    "%&'()*456789:CDEFGHIJSTUVWXYZcdefghijstuvwxyz",
    "&'()*56789:CDEFGHIJSTUVWXYZcdefghijstuvwxyz",
    "%UUUQ",
    "caZ",
    "kaZ",
    "cac",
    "kik",
    "sic",
    "cac",
    "kik",
    "cboStyle",
    "Planilla",
    "Ficha",
    "CrystalReport",
    "Crystal.CrystalReport"
   ]
  },
  {
   "indice_gui": 10,
   "va": "0x4bfe30",
   "campo_0x40": 746,
   "campo_0x44": 0,
   "nombre": "frmFind",
   "cadenas": [
    "frmFind",
    "Buscar",
    "Form2",
    "Frame1",
    "Sentido",
    "optDireccion",
    "&Abajo",
    "Buscar hasta el final del documento",
    "optDireccion",
    "A&rriba",
    "Buscar hasta el principio del documento",
    "chkCaso",
    "&Coincidir mayúsculas y minúsculas",
    "Distinguir MAY/min",
    "txtBuscar",
    "Texto que se va a buscar",
    "cmdCancelar",
    "Cancelar",
    "Volver al Bloc de notas",
    "cmdBuscar",
    "&Buscar",
    "Iniciar búsqueda",
    "Label1",
    "B&uscar:"
   ]
  },
  {
   "indice_gui": 11,
   "va": "0x4c1250",
   "campo_0x40": 990,
   "campo_0x44": 0,
   "nombre": "frmColor",
   "cadenas": [
    "frmColor",
    "Color",
    "Form1",
    "Cancel",
    "picColorArr",
    "picColorArr",
    "picColorArr",
    "picColorArr",
    "picColorArr",
    "picColorArr",
    "picColorArr",
    "picColorArr",
    "picColorArr",
    "picColorArr",
    "picColorArr",
    "picColorArr",
    "picColorArr",
    "picColorArr",
    "picColorArr",
    "picColorArr"
   ]
  },
  {
   "indice_gui": 12,
   "va": "0x4c0408",
   "campo_0x40": 779,
   "campo_0x44": 0,
   "nombre": "frmFindForm",
   "cadenas": [
    "frmFindForm",
    "Find",
    "Form1",
    "txtFind",
    "fra1",
    "cboSearch",
    "Todo",
    "Arriba",
    "Abajo!",
    "cmdReplaceAll",
    "Remplazar Todo",
    "cmdReplace",
    "Remplazar",
    "cmdCancel",
    "Cancelar",
    "cmdFindNext",
    "Buscar Siguiente",
    "txtReplace",
    "fra2",
    "&Dirección:",
    "lblReplace",
    "Remplazar con:",
    "&Buscar:"
   ]
  },
  {
   "indice_gui": 13,
   "va": "0x4c4064",
   "campo_0x40": 1565,
   "campo_0x44": 0,
   "nombre": "frmGroupBy",
   "cadenas": [
    "frmGroupBy",
    "Agrupaciones",
    "Form1",
    "cboExpand",
    "All Expanded",
    "All Collapsed!",
    "cmdClearAll",
    "Iniciar",
    "cmdCancel",
    "Cancelar",
    "cmdOK",
    "Frame1",
    "Despues por",
    "optOrder",
    "Descendente",
    "optOrder",
    "Ascendente",
    "cboGroups",
    "Frame1",
    "Despues por",
    "optOrder",
    "Descendente",
    "optOrder",
    "Ascendente",
    "cboGroups",
    "Frame1",
    "Despues por",
    "cboGroups",
    "optOrder",
    "Ascendente",
    "optOrder",
    "Descendente",
    "Frame1",
    "Agrupar items por",
    "optOrder",
    "Descendente",
    "optOrder",
    "Ascendente",
    "cboGroups",
    "Label1",
    "Expandir/Compactar:"
   ]
  },
  {
   "indice_gui": 14,
   "va": "0x4c3478",
   "campo_0x40": 1516,
   "campo_0x44": 0,
   "nombre": "frmPrintPreview",
   "cadenas": [
    "frmPrintPreview",
    "Print Preview",
    "Form1",
    "stbPreview",
    "MSComctlLib.StatusBar",
    "GEXPreview1",
    "GridEX20.GEXPreview"
   ]
  },
  {
   "indice_gui": 15,
   "va": "0x4f0f5c",
   "campo_0x40": 27380,
   "campo_0x44": 0,
   "nombre": "Query (Filtros)",
   "cadenas": [
    "Query (Filtros)",
    "Form1",
    "Check1",
    "Mostrar valores almacenados",
    "List4",
    "ImageList2",
    "MSComctlLib.ImageList",
    "Tree1",
    "MSComctlLib.TreeView",
    "TabStrip1",
    "MSComctlLib.TabStrip",
    "Áz*Ñ",
    "Frame2",
    "Composición del Filtro",
    "List1",
    "Command1",
    "Probar",
    "Frame1",
    "Seleccione valores + ENTER",
    "List3",
    "List2",
    "Command1",
    "Ejecutar",
    "Command1",
    "Cancelar",
    "Frame1",
    "Filtre parte del texto + ENTER",
    "Text3",
    "Label6",
    "Ej: %baez, jorge%, %maria%",
    "Frame1",
    "Filtre x fecha + ENTER",
    "Text4",
    "DTPicker1",
    "MSComCtl2.DTPicker",
    "DTPicker1",
    "MSComCtl2.DTPicker",
    "Label5",
    "Label1",
    "Hasta",
    "Label1",
    "Desde",
    "Frame1",
    "Filtre por numero + ENTER",
    "Combo1",
    "Text1",
    "Label4",
    "Label2",
    "Filtro Numérico + ENTER",
    "ImageList1",
    "MSComctlLib.ImageList",
    "TextSQL",
    "gex1",
    "GridEX20.GridEX",
    "Label3",
    "Seleccionar Columna(s) para filtro"
   ]
  },
  {
   "indice_gui": 16,
   "va": "0x4c2ee4",
   "campo_0x40": 1428,
   "campo_0x44": 0,
   "nombre": "frmSort",
   "cadenas": [
    "frmSort",
    "Ordenar por",
    "Form1",
    "cmdClearAll",
    "Inicializar",
    "cmdCancel",
    "Cancelar",
    "cmdOK",
    "Frame1",
    "Despues por",
    "optOrder",
    "Descendente",
    "optOrder",
    "Ascendente",
    "cboGroups",
    "Frame1",
    "Despues por",
    "optOrder",
    "Descendente",
    "optOrder",
    "Ascendente",
    "cboGroups",
    "Frame1",
    "Despues por",
    "cboGroups",
    "optOrder",
    "Ascendente",
    "optOrder",
    "Descendente",
    "Frame1",
    "Ordenar Items por",
    "optOrder",
    "Descendente",
    "optOrder",
    "Ascendente",
    "cboGroups"
   ]
  },
  {
   "indice_gui": 17,
   "va": "0x4bfb60",
   "campo_0x40": 717,
   "campo_0x44": 0,
   "nombre": "frmSummary",
   "cadenas": [
    "frmSummary",
    "Resumen de Configuracion de Vistas",
    "Form1",
    "TahomaD",
    "cmdOK",
    "Frame1",
    "Opciones",
    "cmdDiccionario",
    "Diccionario...",
    "cmdFormat",
    "Formatos...",
    "cmdSort",
    "Ordenar por...",
    "cmdGroup",
    "Agrupaciones..",
    "cmdFields",
    "Campos...",
    "lblSort",
    "lblGroups",
    "lblFields",
    "lblformat",
    "Fuentes de letras y otras opciones del grid"
   ]
  },
  {
   "indice_gui": 18,
   "va": "0x4c0aa8",
   "campo_0x40": 977,
   "campo_0x44": 0,
   "nombre": "frmCardView",
   "cadenas": [
    "frmCardView",
    "Formato de Tarjetas",
    "Form1",
    "TahomaD",
    "cdlFont",
    "MSComDlg.CommonDialog",
    "cmdCancel",
    "Cancelar",
    "cmdOK",
    "fraSet",
    "Configurar tarjeta",
    "txtCardWidth",
    "lblGridlines",
    "pixels",
    "lblGridlines",
    "Ancho:",
    "fraSet",
    "Detalles",
    "chkAllowed",
    "Permitir edición en celdas",
    "cmdfont",
    "Fuentes...",
    "lblcurrfont",
    "fuente actual",
    "fraSet",
    "Cabeceras",
    "cmdfont",
    "Fuentes...",
    "lblcurrfont",
    "fuente actual"
   ]
  },
  {
   "indice_gui": 19,
   "va": "0x4c1a2c",
   "campo_0x40": 1210,
   "campo_0x44": 0,
   "nombre": "Úó°O",
   "cadenas": [
    "Úó°O",
    "frmTableview",
    "Formato de Tablas",
    "Form1",
    "TahomaD",
    "cdlFont",
    "MSComDlg.CommonDialog",
    "cmdCancel",
    "Cancelar",
    "cmdOK",
    "fraSet",
    "Tipo de lineas del GRID",
    "cboGridlines",
    "No grid lines",
    "Small Dots",
    "Dashes",
    "Solid!",
    "chkgrouphead",
    "Contorno de cabecera de grupos",
    "lblGridlines",
    "Tipo de linea:",
    "fraSet",
    "Registros",
    "chknewrow",
    "Agregar registros",
    "chkAllowed",
    "Edición en celdas",
    "cmdfont",
    "Fuentes..",
    "lblcurrfont",
    "Current font",
    "fraSet",
    "Cabecera de columnas",
    "chkAutoColSize",
    "Dimensionar columnas automáticamente",
    "cmdfont",
    "Fuentes...",
    "lblcurrfont",
    "Current font"
   ]
  },
  {
   "indice_gui": 20,
   "va": "0x4ea0f8",
   "campo_0x40": 9190,
   "campo_0x44": 0,
   "nombre": "MantDicc",
   "cadenas": [
    "MantDicc",
    "Form1",
    "CERRAR",
    "Cerrar",
    "cmdFltro",
    "Acepta a este Paciente",
    "Text",
    "cmdCommand",
    "Todos",
    "Acepta a este Paciente",
    "Grid",
    "GridEX20.GridEX",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "Label",
    "Nombres?",
    "lblTitulo"
   ]
  },
  {
   "indice_gui": 21,
   "va": "0x4c0714",
   "campo_0x40": 916,
   "campo_0x44": 0,
   "nombre": "frmShowfields",
   "cadenas": [
    "frmShowfields",
    "Mostrar / Esconder campos",
    "Form1",
    "Check3",
    "Guardar Ancho de columnas en Diccionario",
    "Check2",
    "Guardar Orden de campos en Diccionario",
    "Txttabla",
    "Text1",
    "Check1",
    "Mostrar Siempre esta columna",
    "cmdOK",
    "cmdCancel",
    "Cancelar",
    "cmdDown",
    "Bajar",
    "cmdUp",
    "Subir",
    "cmdRemove",
    "cmdAdd",
    "lstVisible",
    "lstAvail",
    "lblcaption",
    "Mostrar campos en esta orden:",
    "lblcaption",
    "Campos disponibles:"
   ]
  },
  {
   "indice_gui": 22,
   "va": "0x4ccf2c",
   "campo_0x40": 3772,
   "campo_0x44": 0,
   "nombre": "AcercaDe",
   "cadenas": [
    "AcercaDe",
    "Form2",
    "cmdSysInfo",
    "&Información...",
    "cmdOK",
    "Aceptar",
    "Command1",
    "Soporte Tecnico",
    "picIcon",
    "lblDescription",
    "Desarrollador",
    "Desarrolado por",
    "lblVersion",
    "Versión",
    "lblTitle",
    "Título de la aplicación",
    "Line1",
    "Line1",
    "lblDisclaimer",
    "Advertencia: Este Sistema estó protegido por las leyes de derechos de autor. La reproducción o distribución ilícita de este Sistema, o cualquier para de del mismo., está peneda por la ley con severas sanciones civiles y penales, y sera objeto de todas las acciones judiciales que correspondan."
   ]
  },
  {
   "indice_gui": 23,
   "va": "0x4c7df4",
   "campo_0x40": 2517,
   "campo_0x44": 0,
   "nombre": "frmBackRest",
   "cadenas": [
    "frmBackRest",
    "Copia de Seguridad de BD",
    "Form1",
    "Drive1",
    "CommonDialog1",
    "MSComDlg.CommonDialog",
    "cmdBrowse",
    "Examinar...",
    "cmbDatabaseName",
    "txtDataFileName",
    "frmConnectionInfo",
    "Conección:",
    "txtServerName",
    "lblServer",
    "Servidor:",
    "frmAuthorization",
    "Autorización:",
    "txtUserName",
    "txtPassword",
    "optWinNTAuth",
    "Usar Windows NT autenticación",
    "optSSAuth",
    "Usar SQL Server autenticación",
    "lblUserName",
    "Inicio de Seción:",
    "lblPassword",
    "Clave:",
    "txtStatus",
    "cmdDisconnect",
    "Desconectar",
    "cmdConnect",
    "Conectar",
    "cmdRestore",
    "Restaurar",
    "cmdBackup",
    "Realizar Copia de Seguridad",
    "Label3",
    "Seleccione Unidad de Disco y Nombre de la Copia de Seguridad:",
    "Label2",
    "Servidor / Base de Datos:",
    "lblQueryResults",
    "Estado:"
   ]
  },
  {
   "indice_gui": 24,
   "va": "0x4c9ce0",
   "campo_0x40": 2750,
   "campo_0x44": 0,
   "nombre": "InfoBarr",
   "cadenas": [
    "InfoBarr",
    "Form1",
    "Text1",
    "ver",
    "Ver",
    "Text",
    "cmdCerrar",
    "Cerrar",
    "cmdCommand",
    "Imprimir Listado",
    "Tahoma%%",
    "Imprime el listado que a seleccionado",
    "Frame",
    "Listar por",
    "optOption",
    "A Excel",
    "optOption",
    "Pantalla",
    "optOption",
    "Impresora",
    "sbStatusBar",
    "MSComctlLib.StatusBar",
    "CrystalReport",
    "Crystal.CrystalReport",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "lblLabel",
    "Precio:",
    "lblLabel",
    "Codigo:",
    "lblLabel",
    "Producto:"
   ]
  },
  {
   "indice_gui": 25,
   "va": "0x6cf1ec",
   "campo_0x40": 103749,
   "campo_0x44": 0,
   "nombre": "InfoPresGraf",
   "cadenas": [
    "InfoPresGraf",
    "Informes con Grafico entre fechas",
    "Form1",
    "cmdCerrar",
    "Cerrar",
    "Combo",
    "Frame",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "Label1",
    "Hasta:",
    "Label1",
    "Desde:",
    "Frame1",
    "Grafico",
    "MSChart",
    "MSChart20Lib.MSChart",
    "VtChart",
    "VtDataGrid",
    "VtMatrix",
    "VtCollection",
    "VtObject",
    "VtInteger",
    "VtValue",
    "VtBackdrop",
    "VtFill",
    "VtPicture",
    "VtChartFootnote",
    "VtChartText",
    "VtTextBlock",
    "VtFont",
    "VtString",
    "VtChartSection",
    "VtChartLegend",
    "VtChartPlot",
    "VtArray",
    "VtLight3",
    "VtInfLight3",
    "VtAxis",
    "Descripciones",
    "VtAxisScaleBlock",
    "VtValueBlock",
    "Valores",
    "VtDouble",
    "Valores",
    "VtSurfaceDesc",
    "VtCLineItem",
    "VtSeries",
    "VtSeriesLabel",
    "VtTextFormat",
    "VtChartTitle",
    "Titulo",
    "VtList",
    "VtWindow",
    "ImageList3",
    "MSComctlLib.ImageList",
    "Toolbar",
    "MSComctlLib.Toolbar",
    "Label44",
    "Tipo de Gráfico:"
   ]
  },
  {
   "indice_gui": 26,
   "va": "0x4db488",
   "campo_0x40": 5488,
   "campo_0x44": 0,
   "nombre": "A_ElegirPDesc",
   "cadenas": [
    "A_ElegirPDesc",
    "Form1",
    "Foto",
    "Foto",
    "Text1",
    "Text1",
    "Text1",
    "Agregar",
    "Buscar en Lista de  SET - F3",
    "cmdOK",
    "Seleccionar - Enter",
    "cmdCancel",
    "Nínguno - F12",
    "Text1",
    "Grid",
    "GridEX20.GridEX",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "Saldo",
    "Saldo",
    "Saldo:",
    "Label1",
    "Codigo:",
    "Label",
    "Descripción:",
    "menu",
    "SubMenu",
    "Nínguno",
    "ListaSET",
    "Lista SET"
   ]
  },
  {
   "indice_gui": 27,
   "va": "0x4cece0",
   "campo_0x40": 4051,
   "campo_0x44": 0,
   "nombre": "A_ModifarDicc",
   "cadenas": [
    "A_ModifarDicc",
    "Form1",
    "cmdCancel",
    "Cerrar",
    "Text1",
    "Grid",
    "GridEX20.GridEX",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "Label2",
    "* DECIMALES = sqlpivot",
    "Label1",
    "Label",
    "Descripción?"
   ]
  },
  {
   "indice_gui": 28,
   "va": "0x4e2878",
   "campo_0x40": 7160,
   "campo_0x44": 0,
   "nombre": "M_Tarea",
   "cadenas": [
    "M_Tarea",
    "Form1",
    "Cerrar",
    "Agregar Nueva Tarea",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "Grid",
    "GridEX20.GridEX",
    "MSComCtl2.MonthView",
    "lblTitulo",
    "Tareas Programadas"
   ]
  },
  {
   "indice_gui": 29,
   "va": "0x4ee9ec",
   "campo_0x40": 9581,
   "campo_0x44": 0,
   "nombre": "MantGral",
   "cadenas": [
    "MantGral",
    "Form1",
    "Avisos",
    "Consulta",
    "Foto",
    "Editar",
    "ActualizarPreciosTC",
    "Actualizar precios TC",
    "UbicacionGPS",
    "Command1",
    "Ver Datos",
    "cmdCommand",
    "Agregar Nuevo",
    "cmdCommand",
    "Guardar Actualizar",
    "BorrarRegistro",
    "Borrar Fila",
    "Text1",
    "Text1",
    "Text1",
    "Text1",
    "CERRAR",
    "cmdCommand",
    "Todos",
    "Arial&",
    "dlgCommonDialog",
    "MSComDlg.CommonDialog",
    "Adodc",
    "MSAdodcLib.Adodc",
    "Adodc",
    "MSAdodcLib.Adodc",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "Adodc",
    "MSAdodcLib.Adodc",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "Grid",
    "GridEX20.GridEX",
    "lblTitulo"
   ]
  },
  {
   "indice_gui": 30,
   "va": "0x52a5e8",
   "campo_0x40": 57884,
   "campo_0x44": 0,
   "nombre": "T_DevolucionCliente",
   "cadenas": [
    "T_DevolucionCliente",
    "Form1",
    "Clave",
    "datPrimaryRS",
    "System0",
    "Seleccionar Producto - F9",
    "CALCULADORA",
    "CERRAR",
    "GridCabecera",
    "GridEX20.GridEX",
    "GridDetalle",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "Label",
    "Label",
    "Descuento:",
    "Label",
    "Cantidad:",
    "Label",
    "lblName",
    "Devoluciones - Cambios",
    "Label",
    "Label",
    "Total Gral.:"
   ]
  },
  {
   "indice_gui": 31,
   "va": "0x4d7904",
   "campo_0x40": 4960,
   "campo_0x44": 0,
   "nombre": "A_ElegirMoviFech",
   "cadenas": [
    "A_ElegirMoviFech",
    "Form1",
    "Text1",
    "Text1",
    "Text1",
    "cmdCancel",
    "Nínguno - F12",
    "cmdOK",
    "Seleccionar - Enter",
    "FitrarFechas",
    "Filtrar entre estas Fechas",
    "Text1",
    "Grid",
    "GridEX20.GridEX",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "Label",
    "Vehiculo:",
    "Label",
    "RUC:",
    "Label",
    "Descripción:",
    "Label1",
    "Desde:",
    "Label1",
    "Hasta:",
    "Label",
    "Descripción?",
    "menup",
    "menu",
    "menu",
    "Ninguno"
   ]
  },
  {
   "indice_gui": 32,
   "va": "0x5ff3c0",
   "campo_0x40": 64498,
   "campo_0x44": 0,
   "nombre": "T_FacturaCompraCliente",
   "cadenas": [
    "T_FacturaCompraCliente",
    "Form1",
    "Agre.Prod.Comp.",
    "Fitros de Compras",
    "Informe de Stock",
    "Sel.Prod.Cod.Barra - F12",
    "Factura - F8",
    "Nuevo Cliente - F3",
    "CERRAR - Ctrl+F12",
    "CALCULADORA",
    "Nuevo Producto - F9",
    "Anular - F4",
    "GridCabecera",
    "GridEX20.GridEX",
    "GridDetalle",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "Label",
    "Total Gral.:",
    "Label",
    "Label",
    "Label",
    "Cantidad:",
    "lblName",
    "Compras o Devoluciones de Clientes",
    "Teclas =",
    "menu",
    "Nueva",
    "menu",
    "Borrar",
    "menu",
    "Buscar",
    "menu",
    "Imprimir P.",
    "menu",
    "Nuevo P.",
    "menu",
    "Producto",
    "menu",
    "Nuevo Prov.",
    "menu",
    "Anular",
    "menu",
    "Cerrar",
    "menu",
    "Producto Cod.Barra"
   ]
  },
  {
   "indice_gui": 33,
   "va": "0x4cfcb4",
   "campo_0x40": 4297,
   "campo_0x44": 0,
   "nombre": "InfoPart3Fech",
   "cadenas": [
    "InfoPart3Fech",
    "Form1",
    "Frame",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "Label1",
    "Fecha Final:",
    "Label1",
    "Fecha Inicial:",
    "txtFields",
    "datPrimaryRS",
    "Codigo",
    "Frame",
    "Listar por",
    "optOption",
    "A PDF",
    "optOption",
    "A Excel",
    "optOption",
    "Pantalla",
    "optOption",
    "Impresora",
    "cmdCommand",
    "Imprimir Listado",
    "Tahoma%%",
    "Imprime el listado que a seleccionado",
    "CrystalReport",
    "Crystal.CrystalReport",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(1)",
    "Adodc(1)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "sbStatusBar",
    "MSComctlLib.StatusBar",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(1)",
    "Adodc(2)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "lblLabel",
    "lblLabel",
    "lblLabel"
   ]
  },
  {
   "indice_gui": 34,
   "va": "0x4c1ee8",
   "campo_0x40": 1258,
   "campo_0x44": 0,
   "nombre": "InfoStockPrecio",
   "cadenas": [
    "InfoStockPrecio",
    "Informe de Precio",
    "Form1",
    "Frame",
    "Listar por",
    "optOption",
    "Impresora",
    "optOption",
    "Pantalla",
    "optOption",
    "A Excel",
    "optOption",
    "A PDF",
    "Frame",
    "Tipo de Reporte",
    "optOption",
    "Minimo",
    "optOption",
    "% Aumento",
    "optOption",
    "Estandar",
    "Cerrar",
    "Aceptar",
    "CrystalReport",
    "Crystal.CrystalReport"
   ]
  },
  {
   "indice_gui": 35,
   "va": "0x4ca7a0",
   "campo_0x40": 3260,
   "campo_0x44": 0,
   "nombre": "T_MultiSeleccionSB",
   "cadenas": [
    "T_MultiSeleccionSB",
    "MultiSeleccionSB - Zona",
    "Form1",
    "Frame",
    "Tipo de Selec.",
    "optOption",
    "Marcar Todo",
    "optOption",
    "Desmarcar Todo",
    "Generar Resumen de Factura para Entregar / Entregadas",
    "Frame",
    "Listar por",
    "optOption",
    "Impresora",
    "optOption",
    "Pantalla",
    "optOption",
    "A Excel",
    "Cerrar",
    "List1",
    "Arial3",
    "Lista Previa",
    "CrystalReport",
    "Crystal.CrystalReport",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "sbStatusBar",
    "MSComctlLib.StatusBar",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(1)",
    "Adodc(1)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "Adodc",
    "MSAdodcLib.Adodc",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(1)",
    "Adodc(2)",
    "lblLabel",
    "LISTA DE ZONAS",
    "lblLabel",
    "Cobrador:",
    "lblLabel",
    "Movil:",
    "lblLabel",
    "Repartidor:"
   ]
  },
  {
   "indice_gui": 36,
   "va": "0x6e8734",
   "campo_0x40": 252508,
   "campo_0x44": 0,
   "nombre": "T_NotaCreditoCliente",
   "cadenas": [
    "T_NotaCreditoCliente",
    "Form1",
    "Diferencia de Precio - F12",
    "Selec. Producto - F11",
    "Selec. Producto x Unidad",
    "Borrar Fila",
    "Fitros Nt.Cr. Cliente",
    "Descuento",
    "Selec. Producto/Promo",
    "TextoJson",
    "Arial0",
    "Picture1",
    "Seleccionar Factura Cliente - F9",
    "Anular",
    "GridCabecera",
    "GridEX20.GridEX",
    "GridDetalle",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "ImagenQR",
    "Label",
    "Total Gral.:",
    "Label",
    "lblName",
    "Nota Credito de Cliente",
    "Label",
    "Label",
    "Cantidad:",
    "Teclas =",
    "menu",
    "Nueva",
    "menu",
    "Borrar",
    "menu",
    "Buscar",
    "menu",
    "Imprimir P.",
    "menu",
    "Selec. F.",
    "menu",
    "Producto",
    "menu",
    "Dif. Pr.."
   ]
  },
  {
   "indice_gui": 37,
   "va": "0x5b0cd0",
   "campo_0x40": 64080,
   "campo_0x44": 0,
   "nombre": "T_NotaCreditoProveedor",
   "cadenas": [
    "T_NotaCreditoProveedor",
    "Form1",
    "Descuento",
    "Fitros Nt.Cr. Proveedor",
    "Borrar Fila",
    "CERRAR",
    "CALCULADORA",
    "Seleccionar Producto - F11",
    "Seleccionar Factura Proveedor - F9",
    "Anular",
    "GridCabecera",
    "GridEX20.GridEX",
    "GridDetalle",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "Label",
    "Total Gral.:",
    "Label",
    "lblName",
    "Nota Credito de Proveedor",
    "Label",
    "Label",
    "Cantidad:",
    "Teclas =",
    "menu",
    "Nueva",
    "menu",
    "Borrar",
    "menu",
    "Buscar",
    "menu",
    "Imprimir P.",
    "menu",
    "Selec. F.",
    "menu",
    "Producto"
   ]
  },
  {
   "indice_gui": 38,
   "va": "0x6a3718",
   "campo_0x40": 75520,
   "campo_0x44": 0,
   "nombre": "T_PagoCliente2",
   "cadenas": [
    "T_PagoCliente2",
    "Form1",
    "Movimiento Gral. Cliente",
    "Fitros de Cheques",
    "Agregar Monto en Efectivo",
    "Anular",
    "Borrar",
    "Agregar Tarjeta",
    "Cuotas Venc.",
    "Filtros de Cuotas",
    "Cuotas",
    "Cuotas",
    "Agregar Cheques",
    "Borrar",
    "Borrar",
    "Borrar",
    "Est.Cuenta Cliente",
    "Arqueo Cobr.",
    "Fitros de Pagos",
    "CERRAR",
    "Selec. Notas Cred.",
    "Selec. Facturas - F11",
    "Clientes F9",
    "Actualizar Totales - F12",
    "GridCab",
    "GridEX20.GridEX",
    "GridNot",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "GridChe",
    "GridEX20.GridEX",
    "GridFac",
    "GridEX20.GridEX",
    "TbarCab",
    "PuntoV.JanusCADTbar",
    "TbarNot",
    "PuntoV.JanusCADTbar",
    "TbarChe",
    "PuntoV.JanusCADTbar",
    "TbarFac",
    "PuntoV.JanusCADTbar",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "GridTar",
    "GridEX20.GridEX",
    "TbarTar",
    "PuntoV.JanusCADTbar",
    "CrystalReport2",
    "Crystal.CrystalReport",
    "Label1",
    "Tarjetas Credito/Deb.",
    "Label",
    "Label",
    "Total Intereses:",
    "Label",
    "Total Cheques:",
    "Label",
    "Total Notas Creditos:",
    "Label",
    "Saldo a favor Cliente:",
    "Label1",
    "Notas de Creditos",
    "lblName",
    "Cobranzas de las Facturas de Clientes",
    "Label1",
    "Cheques",
    "Label1",
    "Facturas a Pagar",
    "Label",
    "Total Facturas/Cuotas:",
    "Label",
    "Efectivo + Tarjetas:",
    "Label",
    "Label",
    "Label",
    "Label",
    "Label",
    "Label",
    "Label",
    "Diferencia:",
    "Teclas =",
    "menu",
    "Nueva",
    "menu",
    "Borrar",
    "menu",
    "Buscar",
    "menu",
    "Imprimir P.",
    "menu",
    "Buscar Cli.",
    "menu",
    "Filtrar Fac.",
    "menu",
    "Act. Tot."
   ]
  },
  {
   "indice_gui": 39,
   "va": "0x67f7a8",
   "campo_0x40": 71946,
   "campo_0x44": 0,
   "nombre": "T_PagoProveedor",
   "cadenas": [
    "T_PagoProveedor",
    "Form1",
    "Imprimir Cheque",
    "Estado de Cuenta de Prov.",
    "Filtros de Cheques",
    "Agregar Cheques",
    "Borrar",
    "Borrar",
    "Borrar",
    "Selec. Facturas - F11",
    "Selec. Notas Cred.",
    "Fitros de Pagos",
    "Actualizar Totales - F12",
    "CERRAR",
    "CALCULADORA",
    "Buscar Proveedor - F9",
    "GridCab",
    "GridEX20.GridEX",
    "GridNot",
    "GridEX20.GridEX",
    "GridChe",
    "GridEX20.GridEX",
    "TbarCab",
    "PuntoV.JanusCADTbar",
    "TbarNot",
    "PuntoV.JanusCADTbar",
    "TbarChe",
    "PuntoV.JanusCADTbar",
    "TbarFac",
    "PuntoV.JanusCADTbar",
    "GridFac",
    "GridEX20.GridEX",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "CrystalReport",
    "Crystal.CrystalReport",
    "Label1",
    "Facturas a Pagar",
    "Label1",
    "Cheques",
    "Label1",
    "Notas de Creditos",
    "Label",
    "Total Cheques:",
    "Label",
    "Total Notas Creditos:",
    "Label",
    "Monto Debito:",
    "Label",
    "Label",
    "Label",
    "lblName",
    "Pagos de las Facturas a Proveedores",
    "Label",
    "Diferencia:",
    "Label",
    "Total Facturas:",
    "Label",
    "Label",
    "Label",
    "Label",
    "Monto Efect.+Cred.:",
    "Teclas =",
    "menu",
    "Nueva",
    "menu",
    "Borrar",
    "menu",
    "Buscar",
    "menu",
    "Imprimir P.",
    "menu",
    "Buscar Prov.",
    "menu",
    "Filtrar Fact.",
    "menu",
    "Act. Tot."
   ]
  },
  {
   "indice_gui": 40,
   "va": "0x51d0c4",
   "campo_0x40": 54564,
   "campo_0x44": 0,
   "nombre": "T_ArqueoAD",
   "cadenas": [
    "T_ArqueoAD",
    "Form1",
    "Imprimir Arqueo Varios",
    "CERRAR - Ctrl+F12",
    "CALCULADORA",
    "Guardar",
    "Imprimir Arqueo Principal",
    "GridCabecera",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "lblName",
    "Arqueo A.D.",
    "Teclas =",
    "menu",
    "Nueva",
    "menu",
    "Borrar",
    "menu",
    "Buscar",
    "menu",
    "Imprimir",
    "menu",
    "Producto",
    "menu",
    "Ajustar Stk Direct.",
    "menu",
    "Cerrar"
   ]
  },
  {
   "indice_gui": 41,
   "va": "0x4c6398",
   "campo_0x40": 2181,
   "campo_0x44": 0,
   "nombre": "T_MultiSeleccion",
   "cadenas": [
    "T_MultiSeleccion",
    "Nro.Fact. - Fecha - TotalGral - Saldo",
    "Form1",
    "Filtrar",
    "Imprimir",
    "Frame",
    "Cliente",
    "datPrimaryRS",
    "System0",
    "Vendedor",
    "datPrimaryRS",
    "System0",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "Label1",
    "Clie.:",
    "Label1",
    "Vend.:",
    "Label1",
    "Fec. Inicial:",
    "Label1",
    "Fec. Final:",
    "Frame",
    "Tipo de Reporte",
    "optOption",
    "Productos",
    "optOption",
    "Facturas",
    "Frame",
    "Listar por",
    "optOption",
    "Impresora",
    "optOption",
    "Pantalla",
    "optOption",
    "A Excel",
    "Cerrar",
    "List1",
    "Arial3",
    "CrystalReport",
    "Crystal.CrystalReport"
   ]
  },
  {
   "indice_gui": 42,
   "va": "0x56418c",
   "campo_0x40": 60447,
   "campo_0x44": 0,
   "nombre": "T_AjustePositivo",
   "cadenas": [
    "T_AjustePositivo",
    "Form1",
    "Frame",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "Borrar Fila",
    "Fitros-Ajuste Pos.",
    "CERRAR - Ctrl+F12",
    "CALCULADORA",
    "Seleccionar Producto - F11",
    "Nuevo Producto - F12",
    "GridCabecera",
    "GridEX20.GridEX",
    "GridDetalle",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "Label",
    "Total Gral.:",
    "Label",
    "lblName",
    "Ajustes Positivos",
    "Label",
    "Label",
    "Cantidad:",
    "Teclas =",
    "menu",
    "Nueva",
    "menu",
    "Borrar",
    "menu",
    "Buscar",
    "menu",
    "Imprimir",
    "menu",
    "Producto",
    "menu",
    "Nuevo Prod.",
    "menu",
    "Cerrar"
   ]
  },
  {
   "indice_gui": 43,
   "va": "0x4d65b4",
   "campo_0x40": 4943,
   "campo_0x44": 0,
   "nombre": "M_ProductoCompuesto",
   "cadenas": [
    "M_ProductoCompuesto",
    "Productos Compuestos",
    "Form1",
    "Command1",
    "Buscar Marca",
    "Command1",
    "Buscar Tipo de Producto",
    "Command1",
    "Nuevo Tipo de Producto",
    "Command1",
    "Nueva Marca",
    "CodigoBarra",
    "Cancel",
    "Cerrar - F8",
    "Grid",
    "GridEX20.GridEX",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "lblTitulo",
    "Productos Compuestos",
    "menu",
    "Producto",
    "menu",
    "Cerrar"
   ]
  },
  {
   "indice_gui": 44,
   "va": "0x4d8c64",
   "campo_0x40": 5115,
   "campo_0x44": 0,
   "nombre": "EditarRegistro",
   "cadenas": [
    "EditarRegistro",
    "Nuevo Registro",
    "Form1",
    "Foto",
    "CodigoBarra",
    "UbicacionGPS",
    "Cerrar",
    "Cerrar - F12",
    "Agregar",
    "Aceptar - F5",
    "Cancel",
    "Borrar - F8",
    "Grid",
    "GridEX20.GridEX",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "CrystalReport",
    "Crystal.CrystalReport",
    "lblTitulo",
    "Nuevos",
    "menu",
    "Aceptar",
    "menu",
    "Borrar",
    "menu",
    "Cerrar"
   ]
  },
  {
   "indice_gui": 45,
   "va": "0x4ec4e0",
   "campo_0x40": 9484,
   "campo_0x44": 0,
   "nombre": "MantGralRR",
   "cadenas": [
    "MantGralRR",
    "Resumén Gral. del Item Seleccionado",
    "Form1",
    "ExportarExel",
    "Exportar a Exel",
    "ExportarExel",
    "Exportar a Exel",
    "Command",
    "Filtrar",
    "Command",
    "Filtrar",
    "Grid1",
    "GridEX20.GridEX",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "Grid2",
    "GridEX20.GridEX",
    "Picture1",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "Tbar1",
    "PuntoV.JanusCADTbar",
    "Tbar2",
    "PuntoV.JanusCADTbar",
    "lblTitulo",
    "lblTitulo",
    "lblTitulo",
    "lblLabels",
    "lblLabels",
    "lblLabels",
    "lblLabels",
    "lblLabels",
    "lblLabels",
    "lblLabels",
    "lblLabels",
    "lblLabels",
    "Desde:",
    "lblLabels",
    "Hasta:",
    "lblLabels",
    "Hasta:",
    "lblLabels",
    "Desde:"
   ]
  },
  {
   "indice_gui": 46,
   "va": "0x4e62b8",
   "campo_0x40": 7870,
   "campo_0x44": 0,
   "nombre": "V_FiltroEspecial",
   "cadenas": [
    "V_FiltroEspecial",
    "Form1",
    "Command1",
    "Abrir",
    "CERRAR",
    "FactEntr",
    "Fact. Entr.",
    "Hora",
    "Hora",
    "ExportarExel",
    "Exportar a Exel",
    "Text1",
    "Text1",
    "Text1",
    "Text1",
    "Text1",
    "FitrarFechas",
    "Aplicar Filtro",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "Adodc",
    "MSAdodcLib.Adodc",
    "Adodc",
    "MSAdodcLib.Adodc",
    "Adodc",
    "MSAdodcLib.Adodc",
    "Adodc",
    "MSAdodcLib.Adodc",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "Grid",
    "GridEX20.GridEX",
    "lblName",
    "Titulo",
    "Label1",
    "Filtrar por:",
    "lbl_Aux",
    "Label1",
    "Cantidad Total:",
    "Label1",
    "Hasta:",
    "Label1",
    "Desde:",
    "Label1",
    "Total General:",
    "lbl_Aux"
   ]
  },
  {
   "indice_gui": 47,
   "va": "0x6b5e18",
   "campo_0x40": 103379,
   "campo_0x44": 0,
   "nombre": "InfoGrafAño",
   "cadenas": [
    "InfoGrafAño",
    "Informes con Grafico entre fechas",
    "Form1",
    "Combo",
    "Frame",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "Label1",
    "Año:",
    "ImageList3",
    "MSComctlLib.ImageList",
    "Toolbar",
    "MSComctlLib.Toolbar",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "LSo",
    "TahomaC",
    "Adodc(1)",
    "Adodc(1)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "DUo",
    "TahomaC",
    "Adodc(1)",
    "Adodc(2)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(3)",
    "Adodc(3)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(4)",
    "Adodc(4)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(5)",
    "Adodc(5)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "MSChart",
    "MSChart20Lib.MSChart",
    "VtChart",
    "VtDataGrid",
    "VtMatrix",
    "VtCollection",
    "VtObject",
    "VtInteger",
    "VtValue",
    "VtBackdrop",
    "VtFill",
    "VtPicture",
    "VtChartFootnote",
    "VtChartText",
    "VtTextBlock",
    "VtFont",
    "VtString",
    "VtChartSection",
    "VtChartLegend",
    "VtChartPlot",
    "VtArray",
    "VtLight3",
    "VtInfLight3",
    "VtAxis",
    "VtAxisScaleBlock",
    "VtValueBlock",
    "VtDouble",
    "Millones",
    "VtSurfaceDesc",
    "VtCLineItem",
    "VtSeries",
    "VtSeriesLabel",
    "VtTextFormat",
    "VtChartTitle",
    "VtList",
    "VtWindow",
    "lblLabel",
    "lblLabel",
    "Cantidad:",
    "lblLabel",
    "Saldo del Año:",
    "lblLabel",
    "lblLabel",
    "Utilidad:",
    "lblLabel",
    "lblLabel",
    "Total Gral.:",
    "lblLabel",
    "lblLabel",
    "lblLabel",
    "lblLabel",
    "lblLabel",
    "lblLabel",
    "lblLabel",
    "Label44",
    "Tipo de Gráfico:"
   ]
  },
  {
   "indice_gui": 48,
   "va": "0x4c53c0",
   "campo_0x40": 1912,
   "campo_0x44": 0,
   "nombre": "InfoComu",
   "cadenas": [
    "InfoComu",
    "Form1",
    "Frame",
    "Listar por",
    "optOption",
    "Impresora",
    "optOption",
    "Pantalla",
    "optOption",
    "A Excel",
    "optOption",
    "A PDF",
    "cmdCommand",
    "Imprimir Listado",
    "Tahoma%%",
    "Imprime el listado que a seleccionado",
    "sbStatusBar",
    "MSComctlLib.StatusBar",
    "CrystalReport",
    "Crystal.CrystalReport"
   ]
  },
  {
   "indice_gui": 49,
   "va": "0x4d4168",
   "campo_0x40": 4638,
   "campo_0x44": 0,
   "nombre": "NuevoRegistro",
   "cadenas": [
    "NuevoRegistro",
    "Nuevo Registro",
    "Form1",
    "Cerrar",
    "Cerrar - F12",
    "Guardar",
    "Guardar - F5",
    "Borrar",
    "Borrar - F8",
    "Grid",
    "GridEX20.GridEX",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "lblTitulo",
    "Nuevos",
    "menu",
    "Aceptar",
    "menu",
    "Borrar",
    "menu",
    "Cerrar"
   ]
  },
  {
   "indice_gui": 50,
   "va": "0x4dc9f8",
   "campo_0x40": 5531,
   "campo_0x44": 0,
   "nombre": "T_ProductoCosto",
   "cadenas": [
    "T_ProductoCosto",
    "Registros de los Gastos por Costos del Producto",
    "Form1",
    "Filtro Especial",
    "Informe de todos los Ingresos y Egresos",
    "ExportarExel",
    "Exportar a Exel",
    "Borrar",
    "Modificar",
    "Text1",
    "Text1",
    "Text1",
    "Text1",
    "FitrarFechas",
    "Filtrar Fechas",
    "Nuevo - F5",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "GridDetalle",
    "GridEX20.GridEX",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "CrystalReport",
    "Crystal.CrystalReport",
    "Label4",
    "Tipo de Egreso:",
    "Label3",
    "Tipo:",
    "Label2",
    "Proveedor:",
    "Label",
    "Nro. Compr.:",
    "Label1",
    "Hasta:",
    "Label1",
    "Desde:",
    "Label1",
    "Totales entre estas Fechas:",
    "lbl_Aux",
    "menu",
    "Nuevo Egreso"
   ]
  },
  {
   "indice_gui": 51,
   "va": "0x4bf570",
   "campo_0x40": 486,
   "campo_0x44": 0,
   "nombre": "CodigoBarra",
   "cadenas": [
    "CodigoBarra",
    "Lector de Codigo de Barra",
    "Form1",
    "Selec. Producto - F11",
    "Cancel",
    "Cerrar - F12",
    "menu",
    "Producto",
    "menu",
    "Cerrar"
   ]
  },
  {
   "indice_gui": 52,
   "va": "0x4cdde8",
   "campo_0x40": 3829,
   "campo_0x44": 0,
   "nombre": "InfoPart2Fech",
   "cadenas": [
    "InfoPart2Fech",
    "Form1",
    "Frame",
    "Listar por",
    "optOption",
    "Impresora",
    "optOption",
    "Pantalla",
    "optOption",
    "A Excel",
    "optOption",
    "A PDF",
    "cmdCerrar",
    "Cerrar",
    "Frame",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "Label1",
    "Fecha Final:",
    "Label1",
    "Fecha Inicial:",
    "txtFields",
    "datPrimaryRS",
    "Codigo",
    "cmdCommand",
    "Imprimir Listado",
    "Tahoma%%",
    "Imprime el listado que a seleccionado",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(1)",
    "Adodc(1)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "sbStatusBar",
    "MSComctlLib.StatusBar",
    "CrystalReport",
    "Crystal.CrystalReport",
    "lblLabel",
    "lblLabel"
   ]
  },
  {
   "indice_gui": 53,
   "va": "0x5a137c",
   "campo_0x40": 63827,
   "campo_0x44": 0,
   "nombre": "T_Importacion",
   "cadenas": [
    "T_Importacion",
    "Form1",
    "Deposito",
    "Anular - F4",
    "Seleccionar Producto - F11",
    "CALCULADORA",
    "Nuevo Proveedor - F3",
    "Informe - Stock",
    "Fitros de Compras",
    "Editar Prod.",
    "Est. Cuenta Prov.",
    "Borrar Fila",
    "Informe - Compras",
    "Ayuda",
    "Deposito/Producto",
    "Command1",
    "Aux",
    "GridCabecera",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "GridDetalle",
    "GridEX20.GridEX",
    "lblName",
    "Importaciones",
    "Label",
    "Cantidad:",
    "Label",
    "Label",
    "Label",
    "Total Gral.:",
    "Teclas =",
    "menu",
    "Nueva",
    "menu",
    "Borrar",
    "menu",
    "Buscar",
    "menu",
    "Nuevo P.",
    "menu",
    "Producto",
    "menu",
    "Nuevo Prov.",
    "menu",
    "Anular",
    "menu",
    "Cerrar"
   ]
  },
  {
   "indice_gui": 54,
   "va": "0x4c5b38",
   "campo_0x40": 2143,
   "campo_0x44": 0,
   "nombre": "GenerarFacturas",
   "cadenas": [
    "GenerarFacturas",
    "Generar Facturas Grupal - SOLO CLIENTES ACTIVOS",
    "Form1",
    "Command1",
    "a minusculas",
    "text1",
    "DataAux(0)",
    "Text2",
    "DataAux(0)",
    "IMPRIMIR FACTURAS DESDE - HASTA",
    "INTERNET A:",
    "Precio",
    "INTERNET B:",
    "Precio",
    "Precio",
    "Precio",
    "Precio",
    "Precio",
    "Marcar Todos",
    "Desmarcar Todos",
    "GENERAR FACTURAS",
    "List1",
    "Arial3",
    "CrystalReport",
    "Crystal.CrystalReport",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "Label1",
    "Clientes Activos:",
    "Label1",
    "lblLabel",
    "Label1",
    "Mes /Año a Facturar:"
   ]
  },
  {
   "indice_gui": 55,
   "va": "0x65e130",
   "campo_0x40": 65799,
   "campo_0x44": 0,
   "nombre": "T_Produccion",
   "cadenas": [
    "T_Produccion",
    "Ventas a Clientes",
    "Form1",
    "Borrar Fila",
    "Pagos - Ctrl+P",
    "Cuotas - Ctrl+U",
    "Est.Cuenta Cliente",
    "Cliente - Ctrl+M",
    "Consulta",
    "Informe de Stock",
    "Fitros de Ventas",
    "Arqueo de Caja",
    "Egresos - Ctrl+E",
    "Sel.Prod.Cod.Barra - F12",
    "Producto - Ctrl+D",
    "Sel.Prod.- Pr.Total - F3",
    "Cambiar Nro.F.",
    "Vuelto - Ctrl+V",
    "Anular - Ctrl+A",
    "Factura - F8",
    "Imprimir - F9",
    "Sel.Fact.Impr.R.",
    "N. Cliente - Ctrl+C",
    "CALCULADORA",
    "Cerrar - Ctrl+F12",
    "GridCabecera",
    "GridEX20.GridEX",
    "GridDetalle",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "Label",
    "Label",
    "Cantidad:",
    "Label",
    "lblName",
    "Elaboración de Combos",
    "Label",
    "Label",
    "Total Gral.:",
    "Teclas=",
    "menu",
    "Nueva F.",
    "menu",
    "Borrar F.",
    "menu",
    "Buscar F.",
    "menu",
    "Imp. F.L.",
    "menu",
    "Imp. F.I.",
    "menu",
    "Producto",
    "menu",
    "Nuevo Cliente",
    "menu",
    "Producto/Pr.Tot",
    "menu",
    "Selec. Vendedor",
    "menu",
    "Anular",
    "menu",
    "Vuelto",
    "menu",
    "Cerrar",
    "menu",
    "Producto Cod.Barra",
    "menu",
    "Nueva FT",
    "menu",
    "Nueva FTC",
    "menu",
    "Nueva FTCC",
    "menu",
    "Cliente",
    "menu",
    "Cuotas",
    "menu",
    "Pagos"
   ]
  },
  {
   "indice_gui": 56,
   "va": "0x5dfcb4",
   "campo_0x40": 64366,
   "campo_0x44": 0,
   "nombre": "T_NotaRemision",
   "cadenas": [
    "T_NotaRemision",
    "Ventas a Clientes",
    "Form1",
    "Imprimir Estiquer",
    "Zona/Nro. Revista",
    "Pedidos sin Entregar - F3",
    "Ver Seriales",
    "Clie/Rem/Seriales",
    "Borrar Fila",
    "CALCULADORA",
    "Filtros por Seriales",
    "Consulta",
    "Stock",
    "Fitros Especial",
    "Prod.Cod.Barra - F12",
    "Cambiar Nro.R.",
    "Anular - Ctrl+A",
    "Remisión Int. - F9",
    "N. Cliente - Ctrl+C",
    "Productos - F11",
    "GridCabecera",
    "GridEX20.GridEX",
    "GridDetalle",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "Label",
    "Total Gral:",
    "Label",
    "Cant.:",
    "Label",
    "lblName",
    "Nota de Remisión a Clientes",
    "Label",
    "Teclas=",
    "menu",
    "Nueva F.",
    "menu",
    "Borrar F.",
    "menu",
    "Buscar F.",
    "menu",
    "Imp. F.L.",
    "menu",
    "Imp. F.I.",
    "menu",
    "Producto",
    "menu",
    "Nuevo Cliente",
    "menu",
    "Producto/Pr.Tot",
    "menu",
    "Selec. Vendedor",
    "menu",
    "Anular",
    "menu",
    "Vuelto",
    "menu",
    "Cerrar",
    "menu",
    "Producto Cod.Barra",
    "menu",
    "Nueva FT",
    "menu",
    "Nueva FTC",
    "menu",
    "Nueva FTCC",
    "menu",
    "Cliente",
    "menu",
    "Impresión por Pantalla"
   ]
  },
  {
   "indice_gui": 57,
   "va": "0x4d2fbc",
   "campo_0x40": 4521,
   "campo_0x44": 0,
   "nombre": "T_FacturaClienteTipoPago",
   "cadenas": [
    "T_FacturaClienteTipoPago",
    "Nuevo Pago - F5",
    "Form1",
    "AsignarTotalEfectivo",
    "Asignar Total en Efectivo y Cerrar",
    "Salir",
    "Cerrar - F12",
    "Agregar",
    "Nuevo Pago - F5",
    "Borrar",
    "Borrar - F9",
    "Grid",
    "GridEX20.GridEX",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "Label",
    "Label",
    "Total Pago:",
    "lblTitulo",
    "Tipos de Pagos",
    "Menu",
    "menu",
    "Todo Efe. F5 -",
    "menu",
    "Borrar F9 -",
    "menu",
    "Cerrar F12 -",
    "menu",
    "PagoEfectivo",
    "Pago Efectivo F6 -",
    "PagoDigital",
    "Pago Digital F7 -",
    "PagoPromo",
    "Pago Promo F8"
   ]
  },
  {
   "indice_gui": 58,
   "va": "0x4da060",
   "campo_0x40": 5160,
   "campo_0x44": 0,
   "nombre": "T_NotaRemisionDetalleSerial",
   "cadenas": [
    "T_NotaRemisionDetalleSerial",
    "T_NotaRemisionDetalleSerial",
    "Form1",
    "BorrarU",
    "Vaciar Fila",
    "Agregar",
    "Aceptar y Salir - F5",
    "Cancel",
    "Vaciar Todo - F8",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "Grid",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "lbl_Aux",
    "Label1",
    "Tipo. Rem.:",
    "lbl_Aux",
    "Label1",
    "Fecha:",
    "Label1",
    "Nro. Rem.:",
    "lbl_Aux",
    "lbl_Aux",
    "Label1",
    "Cliente:",
    "Label1",
    "Producto:",
    "lbl_Aux",
    "lblTitulo",
    "Seriales",
    "menu",
    "Aceptar",
    "menu",
    "Borrar",
    "menu",
    "Cerrar"
   ]
  },
  {
   "indice_gui": 59,
   "va": "0x4df600",
   "campo_0x40": 6390,
   "campo_0x44": 0,
   "nombre": "T_FacturaClienteCuota",
   "cadenas": [
    "T_FacturaClienteCuota",
    "Nuevo Registro",
    "Form1",
    "Command1",
    "Imprimir 1 Pagare Total",
    "CALCULADORA",
    "ModiCuota",
    "Modificar Cuota",
    "Command1",
    "Imprimir el Pagare Selec.",
    "Command1",
    "Imprimir todos los Pagares",
    "Agregar",
    "Aceptar y Salir - F5",
    "BorrarT",
    "Borrar Todo y Salir - F8",
    "Grid",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "Label1",
    "Act.Tot.:",
    "lbl_Aux",
    "lbl_Aux",
    "Label1",
    "Cuotas:",
    "lbl_Aux",
    "Label1",
    "Fecha:",
    "Label1",
    "Nro. Fact.:",
    "lbl_Aux",
    "lbl_Aux",
    "Label1",
    "Cliente:",
    "Label1",
    "Total Gral.:",
    "lbl_Aux",
    "lblTitulo",
    "Cuotas",
    "menu",
    "Aceptar y Salir",
    "menu",
    "Borrar Todo"
   ]
  },
  {
   "indice_gui": 60,
   "va": "0x538804",
   "campo_0x40": 58476,
   "campo_0x44": 0,
   "nombre": "T_AjusteNegativo",
   "cadenas": [
    "T_AjusteNegativo",
    "Form1",
    "Cambiar Deposito - F3",
    "Tahoma%",
    "Buscar Nuevo Paciente",
    "Deposito/Producto",
    "Borrar Fila",
    "Fitros-Ajuste Neg.",
    "CERRAR - Ctrl+F12",
    "CALCULADORA",
    "Seleccionar Producto - F11",
    "Ajustar el Stock Directamente - F12",
    "GridCabecera",
    "GridEX20.GridEX",
    "GridDetalle",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "Label",
    "Total Gral.:",
    "Label",
    "lblName",
    "Ajustes de Stock",
    "Label",
    "Label",
    "Cantidad:",
    "Teclas =",
    "menu",
    "Nueva",
    "menu",
    "Borrar",
    "menu",
    "Buscar",
    "menu",
    "Imprimir",
    "menu",
    "Producto",
    "menu",
    "Ajustar Stk Direct.",
    "menu",
    "Cerrar"
   ]
  },
  {
   "indice_gui": 61,
   "va": "0x60efb4",
   "campo_0x40": 64689,
   "campo_0x44": 0,
   "nombre": "T_Prestamo",
   "cadenas": [
    "T_Prestamo",
    "Form1",
    "Vendedor",
    "Selec. Producto / Precio Total - F3",
    "Calc. Pagares",
    "Vuelto",
    "Anular",
    "Factura - F8",
    "Factura Interna - F9",
    "Imprimir Todos los Pagares",
    "Nuevo Cliente - F12",
    "Selec. Prod/Servicios - F11",
    "CALCULADORA",
    "CERRAR - Ctrl+F12",
    "GridCabecera",
    "GridEX20.GridEX",
    "GridDetalle",
    "GridEX20.GridEX",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "CrystalReport",
    "Crystal.CrystalReport",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "Label",
    "Label",
    "Desc.:",
    "Label",
    "Cantidad:",
    "Label",
    "lblName",
    "Prestamos",
    "Label",
    "Label",
    "Total Gral.:",
    "Teclas =",
    "menu",
    "Nueva F.",
    "menu",
    "Borrar F.",
    "menu",
    "Buscar F.",
    "menu",
    "Imprimir F.L.",
    "menu",
    "Imprimir F.I.",
    "menu",
    "Producto",
    "menu",
    "Nuevo Cliente",
    "menu",
    "Producto/Pr.Tot",
    "menu",
    "Cerrar"
   ]
  },
  {
   "indice_gui": 62,
   "va": "0x4bf958",
   "campo_0x40": 520,
   "campo_0x44": 0,
   "nombre": "IngrContraseña",
   "cadenas": [
    "IngrContraseña",
    "Introduzca su Contraseña",
    "Form1",
    "Cancel",
    "Cancelar",
    "Contraseña",
    "datPrimaryRS",
    "System0",
    "Presione 'Enter' para Continuar",
    "lblTitulo",
    "Introduzca su Contraseña"
   ]
  },
  {
   "indice_gui": 63,
   "va": "0x503af4",
   "campo_0x40": 49335,
   "campo_0x44": 0,
   "nombre": "T_FacturaClientePlantillaTexto",
   "cadenas": [
    "T_FacturaClientePlantillaTexto",
    "Mantenimiento de Plantillas de Textos",
    "Form1",
    "Plantilla",
    "sbStatusBar",
    "ComctlLib.StatusBar",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "Label2",
    "Label2",
    "Plantillas de Textos"
   ]
  },
  {
   "indice_gui": 64,
   "va": "0x4f7a50",
   "campo_0x40": 49315,
   "campo_0x44": 0,
   "nombre": "M_PlantillaTexto",
   "cadenas": [
    "M_PlantillaTexto",
    "Mantenimiento de Plantillas de Textos",
    "Form1",
    "Plantilla",
    "sbStatusBar",
    "ComctlLib.StatusBar",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "Label2",
    "Label2",
    "Plantillas de Textos"
   ]
  },
  {
   "indice_gui": 65,
   "va": "0x4ddf94",
   "campo_0x40": 5740,
   "campo_0x44": 0,
   "nombre": "T_OtroEgreso",
   "cadenas": [
    "T_OtroEgreso",
    "Registros de los Egresos (Otros)",
    "Form1",
    "Imprimir",
    "Agregar Proveedor",
    "Agregar Grupo",
    "Agregar Tipo de Egreso",
    "Informe de todos los Ingresos y Egresos",
    "ExportarExel",
    "Exportar a Exel",
    "Borrar",
    "Modificar",
    "Text1",
    "Text1",
    "Text1",
    "Text1",
    "FitrarFechas",
    "Filtrar Fechas",
    "Nuevo - F5",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "GridDetalle",
    "GridEX20.GridEX",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "CrystalReport",
    "Crystal.CrystalReport",
    "Label4",
    "Tipo de Egreso:",
    "Label3",
    "Grupo:",
    "Label2",
    "Proveedor:",
    "Label",
    "Nro. de Fact.:",
    "Label1",
    "Hasta:",
    "Label1",
    "Desde:",
    "Label1",
    "Totales entre estas Fechas:",
    "lbl_Aux",
    "menu",
    "Nuevo Egreso"
   ]
  },
  {
   "indice_gui": 66,
   "va": "0x4c4684",
   "campo_0x40": 1621,
   "campo_0x44": 0,
   "nombre": "T_MultiSeleccionCliente",
   "cadenas": [
    "T_MultiSeleccionCliente",
    "Cliente - Direccion - Telefono",
    "Form1",
    "Frame",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "Label1",
    "Fecha Final:",
    "Label1",
    "Fecha Inicial:",
    "Frame",
    "Listar por",
    "optOption",
    "Impresora",
    "optOption",
    "Pantalla",
    "optOption",
    "A Excel",
    "Cerrar",
    "List1",
    "Arial3",
    "Aceptar",
    "CrystalReport",
    "Crystal.CrystalReport"
   ]
  },
  {
   "indice_gui": 67,
   "va": "0x4e0ef8",
   "campo_0x40": 6527,
   "campo_0x44": 0,
   "nombre": "T_Arqueo",
   "cadenas": [
    "T_Arqueo",
    "Form1",
    "ImprimirArqueo",
    "Stock Minimo",
    "ImprimirArqueo",
    "Info. Utilidad/Productos",
    "ImprimirArqueo",
    "Info. Productos",
    "CerrarArqueoAbierto",
    "Cerrar esta Ventana y Continuar con este Arqueo Abierto",
    "ObsB",
    "Obs.",
    "MontoAperturaB",
    "Monto Apertura",
    "BuscarArqueo",
    "Buscar Arqueo",
    "Abrir",
    "Abrir Factura",
    "ExportarExel",
    "Exportar a Exel",
    "ImprimirArqueo",
    "Cerrar e Imprimir Arqueo",
    "GridIE",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "TbarIE",
    "PuntoV.JanusCADTbar",
    "Label1",
    "Diferencia:",
    "lbl_Aux",
    "Label1",
    "Entregado:",
    "lbl_Aux",
    "Label1",
    "Total Egreso:",
    "lbl_Aux",
    "lbl_Aux",
    "lbl_Aux",
    "Label1",
    "Total Vent.Credito:",
    "Label1",
    "Total Vent.Contado:",
    "Label",
    "Label",
    "Label1",
    "Obs:",
    "Label1",
    "Monto Apertura:",
    "Label",
    "Label1",
    "Usuario:",
    "Label",
    "Label",
    "Label",
    "Label",
    "Label1",
    "Fech/Hora Cierre:",
    "Label1",
    "Fech/Hora Apertura:",
    "Label1",
    "Nro de Arqueo:",
    "lbl_Aux",
    "Label1",
    "Cant.:",
    "Label1",
    "Total Ventas Contado + Monto Apertura - Gastos:",
    "lbl_Aux"
   ]
  },
  {
   "indice_gui": 68,
   "va": "0x5d0170",
   "campo_0x40": 64323,
   "campo_0x44": 0,
   "nombre": "T_OrdenPago",
   "cadenas": [
    "T_OrdenPago",
    "Form1",
    "Impr. O.T.",
    "Timer1",
    "Editar Vehiculo",
    "Actu.",
    "Impr. Fila C.",
    "Ayuda",
    "Cocina",
    "Solo Mesas Abiertas",
    "Impr. Varios",
    "Stock Nesecidad",
    "Arial Narrow)",
    "Anular",
    "Borrar Fila",
    "Cambiar Estado",
    "Editar Cliente",
    "Filtros Especial",
    "Selec. Producto - F11",
    "CERRAR - Ctrl+F12",
    "GridCabecera",
    "GridEX20.GridEX",
    "GridDetalle",
    "GridEX20.GridEX",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "CrystalReport",
    "Crystal.CrystalReport",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "Label",
    "Label",
    "Label",
    "Label",
    "Desc.:",
    "Label",
    "Cant.:",
    "Label",
    "lblName",
    "Orden de Pago",
    "Label",
    "Label",
    "Total Gral.:",
    "Teclas =",
    "menu",
    "Nueva F.",
    "menu",
    "Borrar F.",
    "menu",
    "Buscar F.",
    "menu",
    "Imprimir F.L.",
    "menu",
    "Imprimir F.I.",
    "menu",
    "Producto",
    "menu",
    "Nuevo Cliente",
    "menu",
    "Producto/Pr.Tot",
    "menu",
    "Cerrar"
   ]
  },
  {
   "indice_gui": 69,
   "va": "0x63e63c",
   "campo_0x40": 64884,
   "campo_0x44": 0,
   "nombre": "T_ResumenCobranza",
   "cadenas": [
    "T_ResumenCobranza",
    "Form1",
    "Factura No Entregada",
    "Factura Firmada",
    "Fitros Especial",
    "Borrar Fila",
    "Vendedor",
    "Calc. Pagares",
    "Cambiar Estado",
    "Factura - F8",
    "Factura Interna - F9",
    "Imprimir Todos los Pagares",
    "Factura Cobrada",
    "Seleccionar Facturas - F11",
    "CALCULADORA",
    "CERRAR - Ctrl+F12",
    "GridCabecera",
    "GridEX20.GridEX",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "CrystalReport",
    "Crystal.CrystalReport",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "GridDetalle",
    "GridEX20.GridEX",
    "Label",
    "Label",
    "Desc.:",
    "Label",
    "Cantidad:",
    "Label",
    "lblName",
    "Resumen de Facturas para Cobranzas",
    "Label",
    "Label",
    "Total Gral.:",
    "Teclas =",
    "menu",
    "Nueva F.",
    "menu",
    "Borrar F.",
    "menu",
    "Buscar F.",
    "menu",
    "Imprimir F.L.",
    "menu",
    "Imprimir F.I.",
    "menu",
    "Producto",
    "menu",
    "Nuevo Cliente",
    "menu",
    "Producto/Pr.Tot",
    "menu",
    "Cerrar"
   ]
  },
  {
   "indice_gui": 70,
   "va": "0x64e3b0",
   "campo_0x40": 64896,
   "campo_0x44": 0,
   "nombre": "T_ResumenFactura",
   "cadenas": [
    "T_ResumenFactura",
    "Form1",
    "Factura No Entregada",
    "Factura Firmada",
    "Fitros Especial",
    "Borrar Fila",
    "Vendedor",
    "Calc. Pagares",
    "Cambiar Estado",
    "Factura - F8",
    "Factura Interna - F9",
    "Imprimir Todos los Pagares",
    "Factura Cobrada",
    "Seleccionar Facturas - F11",
    "CALCULADORA",
    "CERRAR - Ctrl+F12",
    "GridCabecera",
    "GridEX20.GridEX",
    "GridDetalle",
    "GridEX20.GridEX",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "CrystalReport",
    "Crystal.CrystalReport",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "Label",
    "Label",
    "Desc.:",
    "Label",
    "Cantidad:",
    "Label",
    "lblName",
    "Resumen de Factura para Entregar / Entregadas",
    "Label",
    "Label",
    "Total Gral.:",
    "Teclas =",
    "menu",
    "Nueva F.",
    "menu",
    "Borrar F.",
    "menu",
    "Buscar F.",
    "menu",
    "Imprimir F.L.",
    "menu",
    "Imprimir F.I.",
    "menu",
    "Producto",
    "menu",
    "Nuevo Cliente",
    "menu",
    "Producto/Pr.Tot",
    "menu",
    "Cerrar"
   ]
  },
  {
   "indice_gui": 71,
   "va": "0x591b0c",
   "campo_0x40": 63597,
   "campo_0x44": 0,
   "nombre": "T_Viaje",
   "cadenas": [
    "T_Viaje",
    "Titulo",
    "Form1",
    "Generar Asientos",
    "Tahoma%",
    "Buscar Nuevo Paciente",
    "Fitros de Viajes",
    "Stock Actual",
    "Borrar Fila",
    "CALCULADORA",
    "Cambiar Ciudad Destino - F2",
    "Tahoma%",
    "Buscar Nuevo Paciente",
    "Cambiar Ciudad Origen - F3",
    "Tahoma%",
    "Buscar Nuevo Paciente",
    "Selec. Producto/Lote  - F9",
    "Tranf. Automática - F11",
    "CERRAR",
    "Actualizar Totales",
    "GridCabecera",
    "GridEX20.GridEX",
    "GridDetalle",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "Label",
    "Total Gral.:",
    "Label",
    "Label",
    "Label",
    "Cantidad:",
    "lblName",
    "Programa de Viajes",
    "Teclas de Función =",
    "menu",
    "Nuevo",
    "menu",
    "Eliminar",
    "menu",
    "Buscar",
    "menu",
    "Imprimir",
    "menu",
    "Seleccionar Producto",
    "menu",
    "Transf. Automatica"
   ]
  },
  {
   "indice_gui": 72,
   "va": "0x5ef824",
   "campo_0x40": 64409,
   "campo_0x44": 0,
   "nombre": "M_ProductoDetalle",
   "cadenas": [
    "M_ProductoDetalle",
    "Form1",
    "Stock",
    "Borrar Fila",
    "Cambiar Estado",
    "Modif. Producto",
    "Filtros Especial",
    "Agregar Tipo de Gasto Producto - F11",
    "CALCULADORA",
    "CERRAR - Ctrl+F12",
    "GridCabecera",
    "GridEX20.GridEX",
    "GridDetalle",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "Label",
    "Label",
    "Desc.:",
    "Label",
    "Cant.:",
    "Label",
    "lblName",
    "Detalles de los Gastos del Producto - Costo",
    "Label",
    "Label",
    "Total Gral.:",
    "Teclas =",
    "menu",
    "Nueva F.",
    "menu",
    "Borrar F.",
    "menu",
    "Buscar F.",
    "menu",
    "Imprimir F.L.",
    "menu",
    "Imprimir F.I.",
    "menu",
    "Producto",
    "menu",
    "Nuevo Cliente",
    "menu",
    "Producto/Pr.Tot",
    "menu",
    "Cerrar"
   ]
  },
  {
   "indice_gui": 73,
   "va": "0x4e8178",
   "campo_0x40": 8063,
   "campo_0x44": 0,
   "nombre": "T_LibroBanco",
   "cadenas": [
    "T_LibroBanco",
    "Form1",
    "Todos",
    "Nuevo",
    "Borrar",
    "Check",
    "Rechazados",
    "Check",
    "Cobrados",
    "Check",
    "Pendientes",
    "CERRAR",
    "ExportarExel",
    "Exportar a Exel",
    "Text1",
    "Text1",
    "Text1",
    "Text1",
    "Text1",
    "FitrarFechas",
    "Aplicar Filtro",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "Adodc",
    "MSAdodcLib.Adodc",
    "Adodc",
    "MSAdodcLib.Adodc",
    "Adodc",
    "MSAdodcLib.Adodc",
    "Adodc",
    "MSAdodcLib.Adodc",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "Grid",
    "GridEX20.GridEX",
    "lbl_Aux",
    "Label1",
    "Depo.:",
    "lbl_Aux",
    "Label1",
    "Reti.:",
    "Label1",
    "Filtrar por:",
    "Label1",
    "Hasta:",
    "Label1",
    "Desde:",
    "Label1",
    "Saldo:",
    "lbl_Aux"
   ]
  },
  {
   "indice_gui": 74,
   "va": "0x546c70",
   "campo_0x40": 60026,
   "campo_0x44": 0,
   "nombre": "V_VehiHist",
   "cadenas": [
    "V_VehiHist",
    "Form1",
    "Imprimir",
    "PEDIDO REALIZADO",
    "CERRAR",
    "ACTUALIZAR PEDIDOS- F11",
    "TODOS LOS PEDIDOS - F12",
    "Grid",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "Label",
    "Total Gral.:",
    "Label",
    "lblName",
    "Pedidos para la Cocina",
    "Label",
    "Label",
    "Cantidad:",
    "Teclas =",
    "menu",
    "Nueva",
    "menu",
    "Borrar",
    "menu",
    "Buscar",
    "menu",
    "Imprimir P.",
    "menu",
    "Selec. F.",
    "menu",
    "Producto",
    "menu",
    "Dif. Pr.."
   ]
  },
  {
   "indice_gui": 75,
   "va": "0x4bf0c0",
   "campo_0x40": 327,
   "campo_0x44": 0,
   "nombre": "AccesoLoginEJECTUASQL",
   "cadenas": [
    "AccesoLoginEJECTUASQL",
    "AccesoLoginEJECTUASQL",
    "Form1",
    "Obs",
    "DataAux(0)",
    "Ejecutar SQL"
   ]
  },
  {
   "indice_gui": 76,
   "va": "0x4c74e4",
   "campo_0x40": 2318,
   "campo_0x44": 0,
   "nombre": "InfoNroDesdeHasta",
   "cadenas": [
    "InfoNroDesdeHasta",
    "Form1",
    "NroHasta",
    "Arial0",
    "cmdCerrar",
    "Cerrar",
    "Frame",
    "NroDesde",
    "Arial0",
    "Label1",
    "Nro. Desde:",
    "Label1",
    "Nro. Hasta:",
    "txtFields",
    "datPrimaryRS",
    "Descripcion",
    "cmdCommand",
    "Imprimir Listado",
    "Tahoma%%",
    "Imprime el listado que a seleccionado",
    "Frame",
    "Listar por",
    "optOption",
    "A Excel",
    "optOption",
    "Pantalla",
    "optOption",
    "Impresora",
    "sbStatusBar",
    "MSComctlLib.StatusBar",
    "CrystalReport",
    "Crystal.CrystalReport"
   ]
  },
  {
   "indice_gui": 77,
   "va": "0x4d5388",
   "campo_0x40": 4651,
   "campo_0x44": 0,
   "nombre": "T_FacturaClienteDetalleCompuesto",
   "cadenas": [
    "T_FacturaClienteDetalleCompuesto",
    "FacturaClienteDetalle de Compuestos",
    "Form1",
    "Command1",
    "Borrar TODO S/STK",
    "Imprimir",
    "Imprimir",
    "Agregar",
    "Agregar",
    "Borrar",
    "Borrar Fila",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "CrystalReport",
    "Crystal.CrystalReport",
    "Grid",
    "GridEX20.GridEX",
    "Label1",
    "Total:",
    "Total",
    "Descripcion",
    "Label1",
    "Producto:",
    "lblTitulo",
    "PRODUCTOS COMPUESTOS"
   ]
  },
  {
   "indice_gui": 78,
   "va": "0x5c0720",
   "campo_0x40": 64077,
   "campo_0x44": 0,
   "nombre": "T_Inventario",
   "cadenas": [
    "T_Inventario",
    "Titulo",
    "Form1",
    "Command3",
    "Command2",
    "Text1",
    "Command1",
    "Borrar Todo",
    "Imprimir Filtrado",
    "Text1",
    "Text1",
    "Text1",
    "Text1",
    "Informe de Inventario",
    "Deposito/Producto",
    "Fitros de Inventario",
    "Borrar Fila",
    "CALCULADORA",
    "Cambiar Deposito - F3",
    "Tahoma%",
    "Buscar Nuevo Paciente",
    "Actualizar Inventario",
    "Limpiar Filtros",
    "CERRAR",
    "GridCabecera",
    "GridEX20.GridEX",
    "GridDetalle",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "Label",
    "Prov.:",
    "Label",
    "Producto:",
    "Label",
    "CodBar:",
    "Label",
    "Total Gral.:",
    "Label",
    "Label",
    "Label",
    "Cantidad:",
    "lblName",
    "Inventario de Productos entre Depositos",
    "Teclas de Función =",
    "menu",
    "Nuevo",
    "menu",
    "Eliminar",
    "menu",
    "Buscar",
    "menu",
    "Imprimir",
    "menu",
    "Seleccionar Producto",
    "menu",
    "Transf. Automatica"
   ]
  },
  {
   "indice_gui": 79,
   "va": "0x5556ec",
   "campo_0x40": 60063,
   "campo_0x44": 0,
   "nombre": "V_Cocina",
   "cadenas": [
    "V_Cocina",
    "Form1",
    "Timer1",
    "PEDIDO NO REALIZADO",
    "PEDIDO REALIZADO",
    "CERRAR",
    "ACTUALIZAR PEDIDOS- F11",
    "TODOS LOS PEDIDOS - F12",
    "Grid",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "Label",
    "Total Gral.:",
    "Label",
    "lblName",
    "Pedidos para la Cocina",
    "Label",
    "Label",
    "Cantidad:",
    "Teclas =",
    "menu",
    "Nueva",
    "menu",
    "Borrar",
    "menu",
    "Buscar",
    "menu",
    "Imprimir P.",
    "menu",
    "Selec. F.",
    "menu",
    "Producto",
    "menu",
    "Dif. Pr.."
   ]
  },
  {
   "indice_gui": 80,
   "va": "0x4c011c",
   "campo_0x40": 747,
   "campo_0x44": 0,
   "nombre": "Contraseña",
   "cadenas": [
    "Contraseña",
    "Introduzca su Contraseña",
    "Form1",
    "NroAdm",
    "datPrimaryRS",
    "System0",
    "Cancel",
    "Cancelar",
    "ContraseñaTexto",
    "datPrimaryRS",
    "System0",
    "Contraseña:",
    "Administrador:",
    "Presione 'Enter' para Continuar",
    "lblTitulo",
    "Autorización del Administrador"
   ]
  },
  {
   "indice_gui": 81,
   "va": "0x4c295c",
   "campo_0x40": 1413,
   "campo_0x44": 0,
   "nombre": "T_PresupuestoFoto1",
   "cadenas": [
    "T_PresupuestoFoto1",
    "FOTO DEL PRODUCTO SELECCIONADO",
    "Form1",
    "Command1",
    "Insertar curva",
    "Command1",
    "Editar",
    "cmbZoom",
    "VScroll1",
    "HScroll1",
    "Picture1",
    "ImgVisita",
    "Command1",
    "Pegar",
    "Command1",
    "Copiar",
    "Command1",
    "Borrar",
    "Command1",
    "Grabar",
    "CommonDialog1",
    "MSComDlg.CommonDialog",
    "Command1",
    "Selec.",
    "Label1",
    "NroPresupuesto:",
    "Label1",
    "Codigo",
    "ImgVisitaBorrar"
   ]
  },
  {
   "indice_gui": 82,
   "va": "0x572dac",
   "campo_0x40": 63002,
   "campo_0x44": 0,
   "nombre": "T_Transferencia",
   "cadenas": [
    "T_Transferencia",
    "Titulo",
    "Form1",
    "Info.Stk. Deposito/Producto",
    "Suc. Libertad - Destino",
    "Informe de Transferencias",
    "Filtrar Deposito/Producto",
    "Responzable",
    "Tahoma%",
    "Buscar Nuevo Paciente",
    "Fitros de Transferencias",
    "Borrar Fila",
    "Cambiar Deposito Destino - F2",
    "Tahoma%",
    "Buscar Nuevo Paciente",
    "Cambiar Deposito Origen - F3",
    "Tahoma%",
    "Buscar Nuevo Paciente",
    "Selec. Producto/Lote  - F9",
    "Tranf. Automática - F11",
    "Actualizar Totales",
    "GridCabecera",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "GridDetalle",
    "GridEX20.GridEX",
    "Label",
    "Total Gral.:",
    "Label",
    "Label",
    "Label",
    "Cantidad:",
    "lblName",
    "Transferencia de Productos entre Depositos",
    "Teclas de Función =",
    "menu",
    "Nuevo",
    "menu",
    "Eliminar",
    "menu",
    "Buscar",
    "menu",
    "Imprimir",
    "menu",
    "Seleccionar Producto",
    "menu",
    "Transf. Automatica"
   ]
  },
  {
   "indice_gui": 83,
   "va": "0x4c6c20",
   "campo_0x40": 2242,
   "campo_0x44": 0,
   "nombre": "frmGenerarCodigoBarra",
   "cadenas": [
    "frmGenerarCodigoBarra",
    "Generador de Códigos de Barras",
    "Form1",
    "Command2",
    "&Grabar",
    "MS Sans Serif%6",
    "Genera el código de barras según el número introducido",
    "Asignar",
    "&Asignar",
    "MS Sans Serif%6",
    "Genera el código de barras según el número introducido",
    "Command1",
    "&Imprimir",
    "MS Sans Serif%6",
    "Genera el código de barras según el número introducido",
    "txtCodigoBarras",
    "MS Sans Serif3",
    "Introduzca 8 ó 13 dígitos",
    "bGenerar",
    "&Generar",
    "MS Sans Serif%6",
    "Genera el código de barras según el número introducido",
    "imgEAN",
    "CrystalReport",
    "Crystal.CrystalReport",
    "ImgVisitaBorrar",
    "Label2",
    "Codigo de Barra:",
    "ImgVisita",
    "Label1",
    "Label1"
   ]
  },
  {
   "indice_gui": 84,
   "va": "0x61ec68",
   "campo_0x40": 64704,
   "campo_0x44": 0,
   "nombre": "T_ReciboEquipo",
   "cadenas": [
    "T_ReciboEquipo",
    "Form1",
    "Editar Obs.",
    "Editar Obs.",
    "Editar Servicio",
    "Timer1",
    "Editar Vehiculo",
    "Actu.",
    "Ayuda",
    "Cocina",
    "Impr. Varios",
    "Anular",
    "Borrar Fila",
    "Vendedor",
    "Calc. Pagares",
    "Cambiar Estado",
    "Editar Cliente",
    "Filtros Especial",
    "Imprimir Todos los Pagares",
    "Nuevo Cliente - F12",
    "Selec. Producto - F11",
    "CERRAR",
    "GridCabecera",
    "GridEX20.GridEX",
    "GridDetalle",
    "GridEX20.GridEX",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "dAI",
    "TbarNoti",
    "PuntoV.JanusCADTbar",
    "CrystalReport",
    "Crystal.CrystalReport",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "lblName",
    "Recibo de Equipos",
    "Label",
    "Label",
    "Label",
    "Label",
    "Desc.:",
    "Label",
    "Cant.:",
    "Label",
    "Label",
    "Label",
    "Total Gral.:",
    "Teclas =",
    "menu",
    "Nueva F.",
    "menu",
    "Borrar F.",
    "menu",
    "Buscar F.",
    "menu",
    "Imprimir F.L.",
    "menu",
    "Imprimir Fila Com.",
    "menu",
    "Producto",
    "menu",
    "Imprimir Uso Int.",
    "menu",
    "Producto/Pr.Tot",
    "menu",
    "Cerrar"
   ]
  },
  {
   "indice_gui": 85,
   "va": "0x5823c8",
   "campo_0x40": 63297,
   "campo_0x44": 0,
   "nombre": "T_OrdenCompra",
   "cadenas": [
    "T_OrdenCompra",
    "Form1",
    "Timer1",
    "Ayuda",
    "Borrar Fila",
    "Editar Proveedor",
    "Filtros Especial",
    "Selec. Producto - F11",
    "CERRAR - Ctrl+F12",
    "GridCabecera",
    "GridEX20.GridEX",
    "GridDetalle",
    "GridEX20.GridEX",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "CrystalReport",
    "Crystal.CrystalReport",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "Label",
    "Label",
    "Cant.:",
    "Label",
    "lblName",
    "Orden de Compra",
    "Label",
    "Total Gral.:",
    "Teclas =",
    "menu",
    "Nueva F.",
    "menu",
    "Borrar F.",
    "menu",
    "Buscar F.",
    "menu",
    "Imprimir F.L.",
    "menu",
    "Imprimir F.I.",
    "menu",
    "Producto",
    "menu",
    "Nuevo Cliente",
    "menu",
    "Producto/Pr.Tot",
    "menu",
    "Cerrar"
   ]
  },
  {
   "indice_gui": 86,
   "va": "0x4d1e7c",
   "campo_0x40": 4415,
   "campo_0x44": 0,
   "nombre": "A_ElegirPDesc2",
   "cadenas": [
    "A_ElegirPDesc2",
    "Form1",
    "Text1",
    "cmdCancel",
    "Nínguno - F12",
    "cmdOK",
    "Seleccionar - Enter",
    "Agregar",
    "Agregar - F9",
    "Text1",
    "Text1",
    "Text1",
    "Grid",
    "GridEX20.GridEX",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "Label",
    "Descripción:",
    "Label1",
    "Codigo:",
    "Saldo",
    "Saldo:",
    "Saldo",
    "menu",
    "SubMenu",
    "Nínguno",
    "NuevoRegistro",
    "Nuevo"
   ]
  },
  {
   "indice_gui": 87,
   "va": "0x4bf758",
   "campo_0x40": 510,
   "campo_0x44": 0,
   "nombre": "EditarTexto",
   "cadenas": [
    "EditarTexto",
    "Editar Texto",
    "Form1",
    "Plantillas",
    "Plantillas",
    "Cerrar",
    "Cerrar",
    "Texto",
    "Arial0",
    "Agregar",
    "Aceptar y Cerrar",
    "lblTitulo",
    "Editar Texto"
   ]
  },
  {
   "indice_gui": 88,
   "va": "0x4c23d4",
   "campo_0x40": 1413,
   "campo_0x44": 0,
   "nombre": "T_PresupuestoFoto2",
   "cadenas": [
    "T_PresupuestoFoto2",
    "FOTO DEL PRODUCTO SELECCIONADO",
    "Form1",
    "Command1",
    "Insertar curva",
    "Command1",
    "Editar",
    "cmbZoom",
    "VScroll1",
    "HScroll1",
    "Picture1",
    "ImgVisita",
    "Command1",
    "Pegar",
    "Command1",
    "Copiar",
    "Command1",
    "Borrar",
    "Command1",
    "Grabar",
    "CommonDialog1",
    "MSComDlg.CommonDialog",
    "Command1",
    "Selec.",
    "ImgVisitaBorrar",
    "Label1",
    "Codigo",
    "Label1",
    "NroPresupuesto:"
   ]
  },
  {
   "indice_gui": 89,
   "va": "0x4c3a64",
   "campo_0x40": 1534,
   "campo_0x44": 0,
   "nombre": "frmFoto",
   "cadenas": [
    "frmFoto",
    "FOTO DEL PRODUCTO SELECCIONADO",
    "Form1",
    "Command1",
    "Insertar curva",
    "Command1",
    "Editar",
    "cmbZoom",
    "VScroll1",
    "HScroll1",
    "Picture1",
    "ImgVisita",
    "Command1",
    "Pegar",
    "Command1",
    "Copiar",
    "Command1",
    "Borrar",
    "Command1",
    "Grabar",
    "CommonDialog1",
    "MSComDlg.CommonDialog",
    "Command1",
    "Selec.",
    "Label1",
    "Descripcion",
    "ImgVisitaBorrar",
    "Label1",
    "Codigo",
    "Label1",
    "FUR:",
    "Label1",
    "Fecha:"
   ]
  },
  {
   "indice_gui": 90,
   "va": "0x66e238",
   "campo_0x40": 71021,
   "campo_0x44": 0,
   "nombre": "T_Presupuesto",
   "cadenas": [
    "T_Presupuesto",
    "Form1",
    "Frame",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "Command1",
    "Command1",
    "dAo",
    "Editar Obs.",
    "Foto2",
    "Foto1",
    "Editar Obs.",
    "Editar Servicio",
    "Impr. O.T.",
    "Timer1",
    "Editar Vehiculo",
    "Actu.",
    "Impr. Fila Com. - F9",
    "Actualizar",
    "Ayuda",
    "Todos",
    "No Entregado",
    "Entregado",
    "Notif.",
    "Mesas ABIERTAS - F7",
    "Impr. Varios",
    "Clonar Pres.",
    "Anular",
    "Borrar Fila",
    "Vendedor",
    "Calc. Pagares",
    "Cambiar Estado",
    "Editar Cliente",
    "Filtros Especial",
    "Impr. Uso Int. - F12",
    "Imprimir Todos los Pagares",
    "Nuevo Cliente - F12",
    "Selec. Producto - F11",
    "CERRAR",
    "GridCabecera",
    "GridEX20.GridEX",
    "GridDetalle",
    "GridEX20.GridEX",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "GridNoti",
    "GridEX20.GridEX",
    "TbarNoti",
    "PuntoV.JanusCADTbar",
    "CrystalReport",
    "Crystal.CrystalReport",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "Label",
    "Label",
    "Label2",
    "Notificaciones Varias",
    "Label1",
    "Presupuesto  / Nota de Pedido",
    "Label",
    "Label",
    "Desc.:",
    "Label",
    "Cant.:",
    "Label",
    "lblName",
    "Presupuesto / Nota de Pedido",
    "Label",
    "Label",
    "Total Gral.:",
    "Teclas =",
    "menu",
    "Nueva F.",
    "menu",
    "Borrar F.",
    "menu",
    "Buscar F.",
    "menu",
    "Imprimir F.L.",
    "menu",
    "Imprimir Fila Com.",
    "menu",
    "Producto",
    "menu",
    "Imprimir Uso Int.",
    "menu",
    "Producto/Pr.Tot",
    "menu",
    "Cerrar"
   ]
  },
  {
   "indice_gui": 91,
   "va": "0x4d0d80",
   "campo_0x40": 4345,
   "campo_0x44": 0,
   "nombre": "M_ProductoCombo",
   "cadenas": [
    "M_ProductoCombo",
    "COMBO",
    "Form1",
    "Actualizar",
    "Actualizar",
    "Salir",
    "Agregar",
    "Nuevo Componente - F5",
    "Borrar",
    "Borrar - F8",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "Grid",
    "GridEX20.GridEX",
    "Label",
    "Label",
    "Costo Total:",
    "lblTitulo",
    "Cotizaciones",
    "menu",
    "Aceptar",
    "menu",
    "Borrar",
    "menu",
    "Cerrar"
   ]
  },
  {
   "indice_gui": 92,
   "va": "0x4e4470",
   "campo_0x40": 7752,
   "campo_0x44": 0,
   "nombre": "T_Cheque",
   "cadenas": [
    "T_Cheque",
    "Form1",
    "Nuevo",
    "Borrar",
    "Check",
    "Rechazados",
    "Check",
    "Cobrados",
    "Check",
    "Pendientes",
    "CERRAR",
    "ExportarExel",
    "Exportar a Exel",
    "Text1",
    "Text1",
    "Text1",
    "Text1",
    "Text1",
    "FitrarFechas",
    "Aplicar Filtro",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "DTPicker",
    "MSComCtl2.DTPicker",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "DataCombo",
    "MSDataListLib.DataCombo",
    "BooF",
    "TahomaC",
    "Adodc(0)",
    "Adodc(0)",
    "Adodc",
    "MSAdodcLib.Adodc",
    "Adodc",
    "MSAdodcLib.Adodc",
    "Adodc",
    "MSAdodcLib.Adodc",
    "Adodc",
    "MSAdodcLib.Adodc",
    "Adodc",
    "MSAdodcLib.Adodc",
    "Tbar",
    "PuntoV.JanusCADTbar",
    "Grid",
    "GridEX20.GridEX",
    "Label1",
    "Filtrar por:",
    "Label1",
    "Hasta:",
    "Label1",
    "Desde:",
    "Label1",
    "Total General:",
    "lbl_Aux"
   ]
  },
  {
   "indice_gui": 93,
   "va": "0x6910b4",
   "campo_0x40": 75363,
   "campo_0x44": 0,
   "nombre": "T_PagoCliente",
   "cadenas": [
    "T_PagoCliente",
    "Form1",
    "Movimiento Gral. Cliente",
    "Fitros de Cheques",
    "Anular",
    "Borrar",
    "Agregar Tarjeta",
    "Info. Cuotas",
    "Filtros de Cuotas",
    "Cuotas",
    "Cuotas",
    "Agregar Pago",
    "Borrar",
    "Borrar",
    "Borrar",
    "Est.Cuenta Cliente",
    "Arqueo Cobr.",
    "Fitros de Pagos",
    "Selec. Notas Cred.",
    "Selec. Facturas - F11",
    "Clientes F9",
    "Actualizar Totales - F12",
    "GridCab",
    "GridEX20.GridEX",
    "GridNot",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "GridPago",
    "GridEX20.GridEX",
    "GridFac",
    "GridEX20.GridEX",
    "TbarCab",
    "PuntoV.JanusCADTbar",
    "TbarNot",
    "PuntoV.JanusCADTbar",
    "TbarPago",
    "PuntoV.JanusCADTbar",
    "TbarFac",
    "PuntoV.JanusCADTbar",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "GridTar",
    "GridEX20.GridEX",
    "TbarTar",
    "PuntoV.JanusCADTbar",
    "CrystalReport2",
    "Crystal.CrystalReport",
    "Label1",
    "Tarjetas Credito/Deb.",
    "Label",
    "Label",
    "Total Intereses:",
    "Label",
    "Total Cheques:",
    "Label",
    "Total Notas Creditos:",
    "Label",
    "Saldo a favor Cliente:",
    "Label1",
    "Notas de Creditos",
    "lblName",
    "Cobranzas de las Facturas de Clientes",
    "Label1",
    "Pagos",
    "Label1",
    "Facturas a Pagar",
    "Label",
    "Total Facturas/Cuotas:",
    "Label",
    "Efectivo + Tarjetas:",
    "Label",
    "Label",
    "Label",
    "Label",
    "Label",
    "Label",
    "Label",
    "Diferencia:",
    "Teclas =",
    "menu",
    "Nueva",
    "menu",
    "Borrar",
    "menu",
    "Buscar",
    "menu",
    "Imprimir P.",
    "menu",
    "Buscar Cli.",
    "menu",
    "Filtrar Fac.",
    "menu",
    "Act. Tot."
   ]
  },
  {
   "indice_gui": 94,
   "va": "0x4bf3bc",
   "campo_0x40": 435,
   "campo_0x44": 0,
   "nombre": "A_InputBox1",
   "cadenas": [
    "A_InputBox1",
    "Ingrese un valor",
    "Form1",
    "ArialA",
    "Texto",
    "Label2",
    "Cancelar",
    "Label1",
    "Aceptar",
    "Etiqueta",
    "Por favor, ingrese su nombre:"
   ]
  },
  {
   "indice_gui": 95,
   "va": "0x726190",
   "campo_0x40": 264187,
   "campo_0x44": 0,
   "nombre": "T_FacturaCliente",
   "cadenas": [
    "T_FacturaCliente",
    "Ventas a Clientes",
    "Form1",
    "CommonDialog1",
    "MSComDlg.CommonDialog",
    "FrameProductoRapida",
    "Text1",
    "Text1",
    "Text1",
    "Text1",
    "cmdCancel",
    "Nínguno -  Cerrar",
    "SeleProd",
    "Seleccionar",
    "GridProdRapi",
    "GridEX20.GridEX",
    "TbarProdRapi",
    "PuntoV.JanusCADTbar",
    "Label",
    "Descripción:",
    "Label1",
    "Codigo:",
    "Mascota",
    "Mascotas",
    "Info.Stock",
    "InfoVentas",
    "Info.Ventas",
    "Cobranzas",
    "Vuelto",
    "Info. Cuotas",
    "Ayuda F#",
    "Compuesto",
    "Mascota",
    "Consulta",
    "Mascota",
    "Avisos",
    "Picture1",
    "Tipos de Pagos Fact. Electronica",
    "CommonDialog",
    "MSComDlg.CommonDialog",
    "Agregar Prod.",
    "Facturas x Periodo",
    "Borrar x Periodo",
    "Prestamo",
    "Prestamos",
    "CBCodigoBarra",
    "CBCantidad",
    "Editar Prod.",
    "Frame",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "cmdProd",
    "Consumo",
    "Foto",
    "Depo/Prod",
    "Borrar Fila",
    "UbicacionGPS",
    "Copiar Factura y GPS para Delivery",
    "Generar Facturas",
    "Pres/NtPed.",
    "SaPE",
    "Arqueo de Caja",
    "UbicacionGPS",
    "Guardar ubicacion GPS del Cliente",
    "Deposito/Producto",
    "Descuento",
    "Prod. x Suscrip.- Ctrl+S",
    "Inactivar Factura (Merc/Recup)",
    "Cambiar Tipo de Factura",
    "EnPE",
    "Anular Factura",
    "Cambiar Nro.Fac.",
    "Egr.",
    "Presupuesto - F9",
    "Hoja de Ruta",
    "Resumen de Facturas Entregadas",
    "Generar Hoja de Ruta",
    "Receta",
    "Prod. de Ajustes  Neg.",
    "Fitros-Ventas",
    "Consulta",
    "Est.Cta. Cliente",
    "Arq.Pag.",
    "Ing.Egr.",
    "Prod.Nt.Rem.",
    "GenerarAbrir Cuotas",
    "CALCULADORA",
    "Editar Cliente",
    "Codi.Barra F12",
    "Vendedor - Ctrl+D",
    "SeleProd",
    "Pr.Total",
    "Factura - F8",
    "CambiarClienteB",
    "Cambiar Cliente F3",
    "Selec. Fact. Impr. Rep.",
    "SeleProd",
    "Produ. F11",
    "Salir - Ctrl+F12",
    "GridDetalle",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "CrystalReport2",
    "Crystal.CrystalReport",
    "CrystalReport1",
    "Crystal.CrystalReport",
    "Facturas Entregadas/Firmadas/Cobradas",
    "GridCabecera",
    "GridEX20.GridEX",
    "TextoJson",
    "Arial0",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "Label",
    "Label",
    "ImagenQR",
    "Label",
    "Label",
    "Total Gral:",
    "Label",
    "Label",
    "Desc.:",
    "Label",
    "Label",
    "Cant:",
    "Label",
    "lblName",
    "FACTURACION",
    "SALIR",
    "SALIR",
    "Otras Funciones",
    "menu",
    "Nueva F.",
    "menu",
    "menu",
    "Imp. F.L.",
    "menu",
    "Imp. F.I.",
    "menu",
    "Producto",
    "menu",
    "Producto Cod.Barra",
    "menu",
    "Nueva FTC",
    "menu",
    "Nueva FTCC",
    "CambiarCliente",
    "Cambiar Cliente",
    "Vuelto",
    "Vuelto",
    "PagoCombinado",
    "Pago Combinado",
    "BloqDesblTipoImpr",
    "Bloquear/Desbloquear Tipo Impresion",
    "AnularDesAnularSinTocarStock",
    "Anular/Des-Anular Sin Tocar Stock",
    "FE_InutFact",
    "FE - Inutilización de rango de facturas",
    "FE_ImpoNroFact",
    "FE - Importar Nros Factura de EXCEL",
    "FeCu",
    "ClienteCumple",
    "ClienteFiel",
    "Actu.ClienteFiel"
   ]
  },
  {
   "indice_gui": 96,
   "va": "0x4bef90",
   "campo_0x40": 304,
   "campo_0x44": 0,
   "nombre": "A_MsgBox2",
   "cadenas": [
    "A_MsgBox2",
    "Mensaje",
    "Form1",
    "ArialA",
    "Label1",
    "Aceptar",
    "Etiqueta"
   ]
  },
  {
   "indice_gui": 97,
   "va": "0x4bf208",
   "campo_0x40": 434,
   "campo_0x44": 0,
   "nombre": "A_InputBox",
   "cadenas": [
    "A_InputBox",
    "Ingrese un valor",
    "Form1",
    "ArialA",
    "Texto",
    "Label2",
    "Cancelar",
    "Label1",
    "Aceptar",
    "Etiqueta",
    "Por favor, ingrese su nombre:"
   ]
  },
  {
   "indice_gui": 98,
   "va": "0x62e928",
   "campo_0x40": 64787,
   "campo_0x44": 0,
   "nombre": "T_FacturaProveedor",
   "cadenas": [
    "T_FacturaProveedor",
    "Form1",
    "Seleccionar Orden de Compra",
    "Cambiar Deposito",
    "Command1",
    "Aux",
    "Deposito/Producto",
    "Ayuda",
    "Informe - Compras",
    "Borrar Fila",
    "Est. Cuenta Prov.",
    "Editar Prod.",
    "Fitros de Compras",
    "Informe - Stock",
    "Nuevo Proveedor - F3",
    "CALCULADORA",
    "Seleccionar Producto - F11",
    "Anular - F4",
    "GridCabecera",
    "GridEX20.GridEX",
    "CrystalReport",
    "Crystal.CrystalReport",
    "TbarCabecera",
    "PuntoV.JanusCADTbar",
    "TbarDetalle",
    "PuntoV.JanusCADTbar",
    "ImageList2",
    "MSComctlLib.ImageList",
    "gop",
    "OOp",
    "77ODODD",
    "úrr",
    "cac",
    "kik",
    "Toolbar1",
    "MSComctlLib.Toolbar",
    "GridDetalle",
    "GridEX20.GridEX",
    "Label",
    "Total Gral.:",
    "Label",
    "Label",
    "Label",
    "Cantidad:",
    "lblName",
    "Compras a Proveedores/Gastos",
    "Teclas =",
    "menu",
    "Nueva",
    "menu",
    "Borrar",
    "menu",
    "Buscar",
    "menu",
    "Nuevo P.",
    "menu",
    "Producto",
    "menu",
    "Nuevo Prov.",
    "menu",
    "Anular",
    "menu",
    "Cerrar"
   ]
  }
 ]
}
```
