---
id: "PV-OPS-OBSIDIAN"
titulo: "Configuración de Obsidian (respaldo y restauración)"
tipo: "operacion"
nivel: 4
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Copia en Markdown de la configuración de .obsidian (vista gráfica con colores, plugins del núcleo, paneles, marcadores, plantillas) y comando para restaurarla si Obsidian la pisa."
tags: ["puntov/operacion", "obsidian"]
actualizado: "2026-11-29"
---

# Configuración de Obsidian

La bóveda replica la configuración de la bóveda personal (MI BOVEDA): mismos plugins del núcleo, tema, paneles, barra lateral y fuerzas del grafo. Los grupos de colores están adaptados a esta bóveda (leyenda en [[Home]]). Los archivos reales viven en `.obsidian/`, la única excepción a «todo `.md`». Esta nota guarda una copia para poder restaurarlos.

## Por qué hace falta
Obsidian guarda en `.obsidian/` el estado que tiene en memoria: vista gráfica, paneles y pestañas. Si la bóveda está abierta mientras alguien cambia esos archivos, Obsidian puede pisarlos con su estado anterior.

## Cómo aplicar o restaurar
1. **Si Obsidian está abierto con esta bóveda:** `Ctrl+P` → «Recargar la aplicación sin guardar». Lee la configuración del disco sin pisarla.
2. **Si los colores del grafo o la pestaña Home no aparecen:** cerrá la ventana de esta bóveda en Obsidian. Después, desde `PROJECT_VAULT` en PowerShell 7, ejecutá el comando de abajo y volvé a abrir la bóveda.

```text
$t = Get-Content -Raw 10_operacion/configuracion-obsidian.md; $j = [regex]::Match($t, '(?s)(`{3,})json\r?\n(.*?)\r?\n\1(\r?\n|$)').Groups[2].Value | ConvertFrom-Json -AsHashtable; foreach ($k in $j.Keys) { $j[$k] | ConvertTo-Json -Depth 50 | Set-Content -Encoding utf8 (Join-Path .obsidian $k) }
```

## Configuración (no editar a mano; regenerar desde `.obsidian/` si cambia)
```json
{
 "app.json": {
  "alwaysUpdateLinks": true,
  "newFileLocation": "folder",
  "newFileFolderPath": "00_sistema/inbox",
  "attachmentFolderPath": "00_sistema/adjuntos",
  "useMarkdownLinks": false,
  "newLinkFormat": "shortest",
  "promptDelete": false,
  "showUnsupportedFiles": false
 },
 "appearance.json": {
  "theme": "obsidian",
  "showViewHeader": true,
  "showRibbon": true
 },
 "bookmarks.json": {
  "items": [
   {
    "type": "file",
    "ctime": 1795979795736,
    "path": "Home.md",
    "title": "Inicio"
   },
   {
    "type": "file",
    "ctime": 1795979795737,
    "path": "README.md",
    "title": "README"
   },
   {
    "type": "file",
    "ctime": 1795979795738,
    "path": "MASTER_CONTEXT.md",
    "title": "Contexto maestro"
   },
   {
    "type": "file",
    "ctime": 1795979795739,
    "path": "PROJECT_STATE.md",
    "title": "Estado actual"
   },
   {
    "type": "file",
    "ctime": 1795979795740,
    "path": "CONTEXT_INDEX.md",
    "title": "Índice de contexto"
   },
   {
    "type": "file",
    "ctime": 1795979795741,
    "path": "AGENTS.md",
    "title": "Agentes"
   },
   {
    "type": "file",
    "ctime": 1795979795742,
    "path": "03_funcional/mapa-funcional.md",
    "title": "Mapa funcional"
   },
   {
    "type": "file",
    "ctime": 1795979795743,
    "path": "08_grafo/GRAFO.md",
    "title": "Grafo"
   },
   {
    "type": "file",
    "ctime": 1795979795744,
    "path": "09_riesgos/registro-de-riesgos.md",
    "title": "Riesgos"
   },
   {
    "type": "file",
    "ctime": 1795979795745,
    "path": "UNKNOWNS.md",
    "title": "Desconocidos"
   }
  ]
 },
 "core-plugins.json": {
  "file-explorer": true,
  "global-search": true,
  "switcher": true,
  "graph": true,
  "backlink": true,
  "canvas": true,
  "outgoing-link": true,
  "tag-pane": true,
  "footnotes": false,
  "properties": true,
  "page-preview": true,
  "daily-notes": true,
  "templates": true,
  "note-composer": true,
  "command-palette": true,
  "slash-command": false,
  "editor-status": true,
  "bookmarks": true,
  "markdown-importer": false,
  "zk-prefixer": false,
  "random-note": false,
  "outline": true,
  "word-count": true,
  "slides": false,
  "audio-recorder": false,
  "workspaces": false,
  "file-recovery": true,
  "publish": false,
  "sync": true,
  "bases": true,
  "webviewer": false
 },
 "daily-notes.json": {
  "folder": "07_historia/bitacora",
  "format": "YYYY-MM-DD",
  "template": "00_sistema/plantillas/Plantilla - Bitacora"
 },
 "graph.json": {
  "collapse-filter": true,
  "search": "",
  "showTags": false,
  "showAttachments": false,
  "hideUnresolved": false,
  "showOrphans": true,
  "collapse-color-groups": false,
  "colorGroups": [
   {
    "query": "tag:#tipo/moc",
    "color": {
     "a": 1,
     "rgb": 16761600
    }
   },
   {
    "query": "path:05_ejecutable",
    "color": {
     "a": 1,
     "rgb": 16742938
    }
   },
   {
    "query": "path:04_datos",
    "color": {
     "a": 1,
     "rgb": 5017087
    }
   },
   {
    "query": "path:03_funcional",
    "color": {
     "a": 1,
     "rgb": 3066993
    }
   },
   {
    "query": "path:09_riesgos",
    "color": {
     "a": 1,
     "rgb": 10182117
    }
   },
   {
    "query": "path:07_historia",
    "color": {
     "a": 1,
     "rgb": 7041664
    }
   },
   {
    "query": "path:herramientas OR path:estado OR path:00_sistema OR path:10_operacion",
    "color": {
     "a": 1,
     "rgb": 4674921
    }
   }
  ],
  "collapse-display": true,
  "showArrow": false,
  "textFadeMultiplier": 0.4,
  "nodeSizeMultiplier": 1.3,
  "lineSizeMultiplier": 1,
  "collapse-forces": false,
  "centerStrength": 0.518713248970312,
  "repelStrength": 12,
  "linkStrength": 1,
  "linkDistance": 220,
  "scale": 0.06861602282283367,
  "close": true
 },
 "templates.json": {
  "folder": "00_sistema/plantillas",
  "dateFormat": "YYYY-MM-DD",
  "timeFormat": "HH:mm"
 },
 "workspace.json": {
  "main": {
   "id": "99efcc30b17b0881",
   "type": "split",
   "children": [
    {
     "id": "15b8f2eb045513ec",
     "type": "tabs",
     "children": [
      {
       "id": "0c6fe5c561d8c642",
       "type": "leaf",
       "state": {
        "type": "markdown",
        "state": {
         "file": "Home.md",
         "mode": "preview",
         "source": false
        },
        "icon": "lucide-file",
        "title": "Home"
       }
      },
      {
       "id": "84734e6607afd3d8",
       "type": "leaf",
       "state": {
        "type": "graph",
        "state": {},
        "icon": "lucide-git-fork",
        "title": "Vista gráfica"
       }
      }
     ],
     "currentTab": 0
    }
   ],
   "direction": "vertical"
  },
  "left": {
   "id": "75d6c28f94c088a4",
   "type": "split",
   "children": [
    {
     "id": "627b7f42ff398449",
     "type": "tabs",
     "children": [
      {
       "id": "eea63f3bca544c95",
       "type": "leaf",
       "state": {
        "type": "file-explorer",
        "state": {
         "sortOrder": "alphabetical",
         "autoReveal": false,
         "showSearch": false,
         "searchQuery": ""
        },
        "icon": "lucide-folder-closed",
        "title": "Explorador de archivos"
       }
      },
      {
       "id": "9b55712fd88bb78f",
       "type": "leaf",
       "state": {
        "type": "search",
        "state": {
         "query": "",
         "matchingCase": false,
         "explainSearch": false,
         "collapseAll": false,
         "extraContext": false,
         "sortOrder": "alphabetical"
        },
        "icon": "lucide-search",
        "title": "Buscar"
       }
      },
      {
       "id": "626946de50bd57bf",
       "type": "leaf",
       "state": {
        "type": "bookmarks",
        "state": {},
        "icon": "lucide-bookmark",
        "title": "Marcadores"
       }
      }
     ]
    }
   ],
   "direction": "horizontal",
   "width": 300
  },
  "right": {
   "id": "9df889e7b27eaea5",
   "type": "split",
   "children": [
    {
     "id": "2421585287f0d396",
     "type": "tabs",
     "children": [
      {
       "id": "0ca102632d422a71",
       "type": "leaf",
       "state": {
        "type": "backlink",
        "state": {
         "collapseAll": false,
         "extraContext": false,
         "sortOrder": "alphabetical",
         "showSearch": false,
         "searchQuery": "",
         "backlinkCollapsed": false,
         "unlinkedCollapsed": true
        },
        "icon": "links-coming-in",
        "title": "Enlaces entrantes"
       }
      },
      {
       "id": "e50df95851c37ffe",
       "type": "leaf",
       "state": {
        "type": "outgoing-link",
        "state": {
         "linksCollapsed": false,
         "unlinkedCollapsed": true
        },
        "icon": "links-going-out",
        "title": "Enlaces salientes"
       }
      },
      {
       "id": "88fe2019d291b968",
       "type": "leaf",
       "state": {
        "type": "tag",
        "state": {
         "sortOrder": "frequency",
         "useHierarchy": true,
         "showSearch": false,
         "searchQuery": ""
        },
        "icon": "lucide-tags",
        "title": "Etiquetas"
       }
      },
      {
       "id": "bad6ca769bf908d6",
       "type": "leaf",
       "state": {
        "type": "all-properties",
        "state": {
         "sortOrder": "frequency",
         "showSearch": false,
         "searchQuery": ""
        },
        "icon": "lucide-archive",
        "title": "Todas las propiedades"
       }
      },
      {
       "id": "7df0ba14e61fd628",
       "type": "leaf",
       "state": {
        "type": "outline",
        "state": {
         "followCursor": false,
         "showSearch": false,
         "searchQuery": ""
        },
        "icon": "lucide-list",
        "title": "Esquema"
       }
      }
     ]
    }
   ],
   "direction": "horizontal",
   "width": 300,
   "collapsed": true
  },
  "left-ribbon": {
   "hiddenItems": {
    "switcher:Abrir selector rápido": false,
    "graph:Abrir vista gráfica": false,
    "canvas:Crear nuevo lienzo": false,
    "daily-notes:Abrir la nota de hoy": false,
    "templates:Insertar plantilla": false,
    "command-palette:Abrir paleta de comandos": false,
    "bases:Crear nueva base": false
   }
  },
  "active": "0c6fe5c561d8c642",
  "lastOpenFiles": [
   "Home.md",
   "README.md",
   "MASTER_CONTEXT.md",
   "PROJECT_STATE.md",
   "08_grafo/GRAFO.md"
  ]
 }
}
```
