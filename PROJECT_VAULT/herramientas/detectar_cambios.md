---
id: "PV-HERR-detectar_cambios"
titulo: "Herramienta detectar_cambios"
tipo: "herramienta"
nivel: 4
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Detecta archivos nuevos, modificados o eliminados en el proyecto (fuera de la bóveda) y lista las notas a revisar según el mapa de impacto."
tags: ["puntov/herramienta"]
actualizado: "2026-11-29"
---

# Herramienta `detectar_cambios`

Detecta archivos nuevos, modificados o eliminados en el proyecto (fuera de la bóveda) y lista las notas a revisar según el mapa de impacto.

```text
Detecta archivos nuevos, modificados o eliminados en el proyecto y dice qué notas revisar.

Uso (con el lanzador de la sección «Ejecutar»): detectar_cambios.md <ruta_PROJECT_VAULT> [--actualizar]

- Recorre la carpeta padre de PROJECT_VAULT, excepto PROJECT_VAULT/ y los objetos internos de .git.
- Compara SHA-256, tamaño y fecha con estado/manifiesto.md.
- Cruza los cambios con estado/mapa_impacto.md para listar las notas afectadas y la acción sugerida.
- Con --actualizar, reescribe el manifiesto (hacerlo después de actualizar las notas).
Solo escribe estado/manifiesto.md (con --actualizar).
```

## Ejecutar
Desde la carpeta `PROJECT_VAULT` (PowerShell o Git Bash):

```text
python -I -c "import re,sys;p=sys.argv[1];sys.argv=sys.argv[1:];t=open(p,encoding='utf-8').read();m=re.search(r'(\x60{3,})python\n(.*?)\n\1(\n|$)',t,re.S);exec(compile(m.group(2),p,'exec'))" herramientas/detectar_cambios.md .
```

El lanzador extrae el bloque `python` de esta nota y lo ejecuta en modo aislado (`-I`). `sys.argv` recibe los argumentos como si fuera un script normal.

Ver también [[mantenimiento-de-la-boveda]].

## Código

````python
"""Detecta archivos nuevos, modificados o eliminados en el proyecto y dice qué notas revisar.

Uso (con el lanzador de la sección «Ejecutar»): detectar_cambios.md <ruta_PROJECT_VAULT> [--actualizar]

- Recorre la carpeta padre de PROJECT_VAULT, excepto PROJECT_VAULT/ y los objetos internos de .git.
- Compara SHA-256, tamaño y fecha con estado/manifiesto.md.
- Cruza los cambios con estado/mapa_impacto.md para listar las notas afectadas y la acción sugerida.
- Con --actualizar, reescribe el manifiesto (hacerlo después de actualizar las notas).
Solo escribe estado/manifiesto.md (con --actualizar).
"""
import datetime
import fnmatch
import hashlib
import json
import pathlib
import sys

sys.stdout.reconfigure(encoding='utf-8', errors='replace')

# --- E/S en Markdown (requisito: todos los archivos de la bóveda son .md; datos y código en bloques) ---
import csv as _csv, datetime as _dt, io as _io, json as _json, pathlib as _pl, re as _re

CUERPO_DATOS = ('Evidencia o datos de máquina generados automáticamente. **No editar a mano**: se regeneran con la '
                'herramienta indicada en `generado_por`. Los datos están en el bloque de código de abajo.')


def leer_bloque(ruta, lenguaje):
    """Contenido del primer bloque de código <lenguaje> de una nota .md (cerca de 3 o más acentos graves)."""
    texto = _pl.Path(ruta).read_text(encoding='utf-8')
    m = _re.search(r'(`{3,})' + _re.escape(lenguaje) + r'[ \t]*\r?\n(.*?)\r?\n\1[ \t]*(?:\r?\n|$)', texto, _re.S)
    if not m:
        raise ValueError(f'{ruta}: no tiene bloque de código «{lenguaje}»')
    return m.group(2)


def leer_csv_md(ruta):
    return list(_csv.DictReader(_io.StringIO(leer_bloque(ruta, 'csv'), newline='')))


def leer_json_md(ruta):
    return _json.loads(leer_bloque(ruta, 'json'))


def meta_datos(id_, titulo, resumen, generado_por, tipo='datos', nivel=4, estado='VERIFICADA'):
    return {'id': id_, 'titulo': titulo, 'tipo': tipo, 'nivel': nivel, 'estado_conocimiento': estado, 'confianza': 'alta',
            'resumen': resumen, 'generado_por': generado_por, 'actualizado': _dt.date.today().isoformat(),
            'tags': ['puntov/datos-maquina']}


def escribir_md_datos(ruta, meta, lenguaje, contenido, cuerpo=CUERPO_DATOS):
    """Nota .md = frontmatter + texto + bloque de datos. La cerca es más larga que cualquier racha de ` del contenido."""
    ruta = _pl.Path(ruta)
    ruta.parent.mkdir(parents=True, exist_ok=True)
    racha = max((len(x) for x in _re.findall(r'`+', contenido)), default=0)
    cerca = '`' * max(3, racha + 1)
    fm = '\n'.join(['---'] + [f'{k}: {_json.dumps(v, ensure_ascii=False)}' for k, v in meta.items()] + ['---'])
    ruta.write_text(f"{fm}\n\n# {meta.get('titulo', ruta.stem)}\n\n{cuerpo.strip()}\n\n{cerca}{lenguaje}\n{contenido.rstrip()}\n{cerca}\n",
                    encoding='utf-8')


def sin_codigo(texto):
    """Texto sin los bloques de código cercados (para buscar enlaces solo en la prosa)."""
    salida, abierta = [], None
    for linea in texto.split('\n'):
        m = _re.match(r'^(`{3,}|~{3,})', linea)
        if abierta is None:
            if m:
                abierta = m.group(1)
                continue
            salida.append(linea)
        else:
            s = linea.strip()
            if s and set(s) <= {abierta[0]} and len(s) >= len(abierta):
                abierta = None
    return '\n'.join(salida)


def cerca_abierta(texto):
    """True si algún bloque de código queda sin cerrar."""
    abierta = None
    for linea in texto.split('\n'):
        m = _re.match(r'^(`{3,}|~{3,})', linea)
        if not m:
            continue
        s = linea.strip()
        if abierta is None:
            abierta = m.group(1)
        elif set(s) <= {abierta[0]} and len(s) >= len(abierta):
            abierta = None
    return abierta is not None
# --- fin E/S en Markdown ---


V = pathlib.Path(sys.argv[1]).resolve()
RAIZ = V.parent
ACTUALIZAR = '--actualizar' in sys.argv
MANIFIESTO = V / 'estado' / 'manifiesto.md'
MAPA = leer_json_md(V / 'estado' / 'mapa_impacto.md')


def huella(p):
    h = hashlib.sha256()
    with open(p, 'rb') as f:
        for bloque in iter(lambda: f.read(1 << 20), b''):
            h.update(bloque)
    return h.hexdigest()


actual = {}
for p in sorted(RAIZ.rglob('*')):
    if not p.is_file():
        continue
    rel = p.relative_to(RAIZ).as_posix()
    if rel.startswith('PROJECT_VAULT/') or '/.git/' in f'/{rel}' and not rel.endswith(('.git/HEAD', 'refs/heads/main')):
        continue
    st = p.stat()
    actual[rel] = {'sha256': huella(p), 'bytes': st.st_size,
                   'modificado': datetime.datetime.fromtimestamp(st.st_mtime).isoformat(timespec='seconds')}

previo = leer_json_md(MANIFIESTO)['archivos'] if MANIFIESTO.exists() else {}
nuevos = sorted(set(actual) - set(previo))
eliminados = sorted(set(previo) - set(actual))
modificados = sorted(k for k in set(actual) & set(previo) if actual[k]['sha256'] != previo[k]['sha256'])


def impacto(rel):
    for regla in MAPA['reglas']:
        if fnmatch.fnmatch(rel, regla['patron']):
            return regla
    return MAPA['por_defecto']


if not previo:
    print('Sin manifiesto previo: se tomará el estado actual como línea base.')
for titulo, lista in (('NUEVOS', nuevos), ('MODIFICADOS', modificados), ('ELIMINADOS', eliminados)):
    for rel in lista:
        r = impacto(rel)
        print(f'[{titulo}] {rel}\n   revisar: {", ".join(r["notas"])}\n   acción: {r["accion"]}')
if previo and not (nuevos or modificados or eliminados):
    print('Sin cambios desde el último manifiesto.')

if ACTUALIZAR or not previo:
    MANIFIESTO.parent.mkdir(exist_ok=True)
    escribir_md_datos(MANIFIESTO, meta_datos('PV-EST-MANIFIESTO', 'Manifiesto de fuentes del proyecto', f'Huellas SHA-256, tamaño y fecha de {len(actual)} archivos del proyecto: línea base para detectar cambios.', 'herramientas/detectar_cambios.md'), 'json', json.dumps({'generado': datetime.datetime.now().isoformat(timespec='seconds'),
                                      'raiz': RAIZ.name, 'archivos': actual}, ensure_ascii=False, indent=1))
    print(f'Manifiesto actualizado: {len(actual)} archivos.')
````
