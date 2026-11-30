---
id: "PV-EST-MAPA-IMPACTO"
titulo: "Mapa de impacto (datos curados)"
tipo: "datos"
nivel: 4
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Qué notas revisar y qué herramientas correr cuando cambia cada fuente del proyecto; lo usa detectar_cambios."
tags: ["puntov/datos-maquina", "curado"]
actualizado: "2026-11-29"
---

# Mapa de impacto (datos curados)

Datos **curados a mano**. Cada regla asocia un patrón de ruta (relativa a `COMERCIAL-FRANCO`, sintaxis `fnmatch`) con las notas que dependen de esa fuente y la acción para actualizarlas. Gana la primera regla que coincide. Lo lee [[detectar_cambios]]. Ver [[mantenimiento-de-la-boveda]].

```json
{
 "reglas": [
  {"patron": "PuntoV.exe",
   "notas": ["05_ejecutable/*", "02_arquitectura/arquitectura.md", "02_arquitectura/dependencias-y-ejecucion.md", "02_arquitectura/seguridad.md", "03_funcional/*", "07_historia/linea-de-tiempo.md", "MASTER_CONTEXT.md", "09_riesgos/*", "UNKNOWNS.md"],
   "accion": "Correr extraer_exe (args: ../PuntoV.exe 05_ejecutable/_extraccion) → generar_notas → construir_grafo → generar_indice → validar_boveda; revisar las notas manuales listadas"},
  {"patron": "BaseDeDatos.rar",
   "notas": ["04_datos/*", "03_funcional/*", "01_contexto/dominio-y-negocio.md", "01_contexto/actores-y-roles.md", "07_historia/linea-de-tiempo.md", "PROJECT_STATE.md", "MASTER_CONTEXT.md", "UNKNOWNS.md", "09_riesgos/*", "COVERAGE.md", "CHANGELOG.md"],
   "accion": "Montar la base nueva (10_operacion/entorno-de-analisis.md) → extraer_bd → verificaciones → generar_notas → construir_grafo → generar_indice → validar_boveda; actualizar métricas, calidad y cifras repetidas"},
  {"patron": "*.bak",
   "notas": ["04_datos/*", "03_funcional/*", "01_contexto/dominio-y-negocio.md", "01_contexto/actores-y-roles.md", "07_historia/linea-de-tiempo.md", "PROJECT_STATE.md", "MASTER_CONTEXT.md", "UNKNOWNS.md", "09_riesgos/*", "COVERAGE.md", "CHANGELOG.md"],
   "accion": "Restaurar con RESTORE … WITH MOVE como base nueva (10_operacion/entorno-de-analisis.md) y seguir la misma acción que BaseDeDatos.rar"},
  {"patron": "aBase.ini",
   "notas": ["02_arquitectura/configuracion-abase-ini.md", "10_operacion/entorno-de-analisis.md"],
   "accion": "Revisar claves y valores (sin copiar secretos)"},
  {"patron": "Sin confirmar *.crdownload",
   "notas": ["02_arquitectura/configuracion-abase-ini.md", "02_arquitectura/seguridad.md", "09_riesgos/registro-de-riesgos.md"],
   "accion": "Revisar claves; registrar riesgos; no copiar secretos"},
  {"patron": "COMERCIAL-FRANCO/*",
   "notas": ["06_artefactos/repositorio-git.md", "01_contexto/inventario-de-artefactos.md", "09_riesgos/registro-de-riesgos.md"],
   "accion": "git log / ls-tree / remote -v; actualizar la nota del repositorio y los riesgos R-002, R-013 y R-014"},
  {"patron": "HTML_FRANCO/*",
   "notas": ["06_artefactos/prototipo-caja-html.md", "03_funcional/caja-y-arqueo.md"],
   "accion": "Revisar vistas, datos y funciones del prototipo"}
 ],
 "por_defecto": {"notas": ["01_contexto/inventario-de-artefactos.md", "SOURCES.md", "COVERAGE.md"],
                 "accion": "Recurso nuevo: identificarlo, clasificarlo y decidir si requiere nota propia"}
}
```
