---
id: "PV-EXE-ESTRUCTURA"
titulo: "Estructura del ejecutable VB6"
tipo: "analisis"
nivel: 2
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Cómo se analizó PuntoV.exe sin fuentes: cabeceras PE y VB6, tabla de objetos, controles, Declares, componentes, datos de formularios y cadenas; qué se obtuvo y qué no."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md", "herramientas/extraer_exe.md"]
tags: ["puntov/exe", "ingenieria-inversa"]
actualizado: "2026-11-29"
---

# Estructura del ejecutable

## Identificación — VERIFICADA (`exe_estructura.md` → `cabecera`)
| Dato | Valor |
|---|---|
| Formato | PE32 GUI i386, 3 secciones (`.text` 7,3 MB, `.data`, `.rsrc`); linker 6.0 |
| Compilación (marca PE) | **2026-11-26 01:28:25 UTC** |
| Proyecto | «PuntoV» (nombre, título y exe). VB6 SP6: runtime build 9782, `VB6ES.DLL`, LCID 3082 |
| Código | **Nativo** (`aNativeCode ≠ 0`): no hay P-code para decompilar fácilmente |
| Arranque | `Sub Main` = 0, arranca un formulario ([[arquitectura]]) |
| Objetos | 109: 98 formularios (97 más la variante `frmShowfields`), 7 módulos `.bas`, 3 clases y 1 control de usuario. La tabla GUI tiene 99 entradas de diseño: los 98 formularios y el control de usuario |
| Controles | 1.125 (formato `ControlInfo`: paso `0x28`, nombre en `+0x20`, detectado automáticamente) |
| Procedimientos | 1.351 declarados en total; **134 con nombre recuperable**: públicos, eventos y algunos privados |
| API | 64 `Declare` en 13 librerías ([[api-y-componentes]]) |
| Componentes | 16 referencias ActiveX en 9 OCX más el control interno `JanusCADTbar` |

## Método (reproducible con `herramientas/extraer_exe.md`)
1. **PE:** cabecera, secciones y conversión de direcciones virtuales a offsets.
2. **Entrada:** `push <VBHeader>; call ThunRTMain` → cabecera `VB5!` → `ProjectInfo` → `ObjectTable`.
3. **Objetos:** arreglo de descriptores públicos de 0x30 bytes. Nombre, banderas de tipo, nombres de métodos y `ObjectInfo` → `OptionalObjectInfo` → controles con nombre y GUID del tipo.
4. **Tabla externa:** `Declare` (tipo 7: librería + función). **Tabla de componentes:** OCX y ProgID.
5. **Tabla GUI:** datos de diseño de las 99 entradas (98 formularios y 1 control de usuario), de donde salen los títulos, etiquetas y menús filtrados ([[menu-principal]]).
6. **Cadenas:** 34.076 ASCII y UTF-16, **redactadas**. Se clasificaron 3.510 (SQL, mensajes, rutas, URLs, `.rpt`, conexiones, atajos y registro) y además se extrajeron los nombres de tablas y columnas. Las 30.513 no clasificadas no se guardan y 53 quedan vacías después de limpiar espacios (3.510 + 30.513 + 53 = 34.076).

## Convenciones del código observadas (INFERIDA alta)
- Los formularios transaccionales **se llaman igual que su tabla** (`T_FacturaCliente`, `T_Arqueo`…). Repiten métodos: `cmdC_Click` (arreglo de botones), `DesplegarCompleto`, `ActualizarTotales`.
- Prefijos: `T_` transacción · `M_` maestro · `V_` consulta · `Info*` informe · `A_*` diálogos · `frm*` utilidades de grilla (vienen de los ejemplos de Janus GridEX) · `ClSe*` claves.
- El MDI `MenuPrin` concentra el menú (64 controles) y la conexión (`ConectarAdodc`).
- `AccesoLogin` contiene `ModificarTablas` (migraciones de esquema) y `SelectEstancia`.
- `T_FacturaCliente` es el formulario más complejo: 42 controles y 98 procedimientos. Ver [[PV-OBJ-T_FacturaCliente|su nota]].

## Lo que NO se obtuvo (limitaciones)
| Limitación | Impacto | Cómo superarla |
|---|---|---|
| El código nativo no se descompiló | Los algoritmos internos (stock, intereses en factura, impresión, activación) quedan DESCONOCIDOS | Un decompilador VB nativo (p. ej. VB Decompiler) y análisis manual. Requiere autorización del titular del software |
| Los procedimientos privados no tienen nombre | 1.217 procedimientos sin identificar | Ídem |
| Jerarquía de menús inferida | Confianza media en [[menu-principal]] | Ejecutar con los OCX y capturar la pantalla |
| Las cadenas no se atribuyen al formulario que las usa | No se sabe qué pantalla ejecuta cada SQL | Decompilación |

Índice de objetos: [[INDICE_EJECUTABLE]] · brecha con la base: [[brecha-exe-vs-base]] · SQL: [[sql-embebido]] · mensajes: [[mensajes-relevantes]] · informes: [[informes-crystal]].
