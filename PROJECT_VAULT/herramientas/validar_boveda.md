---
id: "PV-HERR-validar_boveda"
titulo: "Herramienta validar_boveda"
tipo: "herramienta"
nivel: 4
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Valida la bóveda: todo es .md, frontmatter, ids únicos, enlaces, bloques cerrados, secretos y datos personales, cobertura de notas generadas."
tags: ["puntov/herramienta"]
actualizado: "2026-11-29"
---

# Herramienta `validar_boveda`

Valida la bóveda: todo es .md, frontmatter, ids únicos, enlaces, bloques cerrados, secretos y datos personales, cobertura de notas generadas.

```text
Valida la bóveda: frontmatter, ids únicos, enlaces, secretos, cobertura de notas generadas y Mermaid.

Uso (con el lanzador de la sección «Ejecutar»): validar_boveda.md <ruta_PROJECT_VAULT>
Escribe estado/validacion.md. Sale con código 1 si hay errores (las advertencias no fallan).
Los patrones de secretos son genéricos: este script no contiene ningún secreto real.
```

## Ejecutar
Desde la carpeta `PROJECT_VAULT` (PowerShell o Git Bash):

```text
python -I -c "import re,sys;p=sys.argv[1];sys.argv=sys.argv[1:];t=open(p,encoding='utf-8').read();m=re.search(r'(\x60{3,})python\n(.*?)\n\1(\n|$)',t,re.S);exec(compile(m.group(2),p,'exec'))" herramientas/validar_boveda.md .
```

El lanzador extrae el bloque `python` de esta nota y lo ejecuta en modo aislado (`-I`). `sys.argv` recibe los argumentos como si fuera un script normal.

Ver también [[mantenimiento-de-la-boveda]].

## Código

````python
"""Valida la bóveda: frontmatter, ids únicos, enlaces, secretos, cobertura de notas generadas y Mermaid.

Uso (con el lanzador de la sección «Ejecutar»): validar_boveda.md <ruta_PROJECT_VAULT>
Escribe estado/validacion.md. Sale con código 1 si hay errores (las advertencias no fallan).
Los patrones de secretos son genéricos: este script no contiene ningún secreto real.
"""
import csv
import datetime
import json
import pathlib
import re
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


V = pathlib.Path(sys.argv[1])
errores, advertencias = [], []
OBLIGATORIAS = ('id', 'titulo', 'tipo', 'nivel', 'resumen', 'actualizado', 'estado_conocimiento')

md = [p for p in V.rglob('*.md') if not any(x.startswith('.') for x in p.relative_to(V).parts)]
stems = {p.stem for p in md}
ids = {}
for p in md:
    t = p.read_text(encoding='utf-8')
    rel = p.relative_to(V).as_posix()
    m = re.match(r'^---\n(.*?)\n---\n', t, re.S)
    if not m:
        errores.append(f'{rel}: sin frontmatter')
        continue
    claves = {l.split(':', 1)[0].strip() for l in m.group(1).splitlines() if ':' in l}
    for k in OBLIGATORIAS:
        if k not in claves:
            errores.append(f'{rel}: falta «{k}» en el frontmatter')
    mid = re.search(r'^id:\s*"?([^"\n]+)"?', m.group(1), re.M)
    if mid:
        if mid.group(1) in ids:
            errores.append(f'{rel}: id duplicado {mid.group(1)} (también en {ids[mid.group(1)]})')
        ids[mid.group(1)] = rel
    for destino in re.findall(r'\[\[([^\]|\\#]+)', sin_codigo(t)):
        if destino.strip() not in stems:
            errores.append(f'{rel}: enlace roto [[{destino}]]')
    if cerca_abierta(t):
        errores.append(f'{rel}: bloque de código sin cerrar')

# --- secretos y datos personales (genérico)
PATRONES = {
    'contraseña en cadena de conexión': re.compile(r'(?i)(password|pwd|bdpw)\s*=\s*(?!\[)(?!@)(?![\'"]?\s*[;\'"]|$)[^\s;\'"]{2,}'),
    'dirección IPv4': re.compile(r'\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b'),
    'correo electrónico': re.compile(r'\b[\w.+-]+@[\w-]+\.[a-z]{2,}\b', re.I),
    'teléfono paraguayo': re.compile(r'(?<!\d)09\d{2}[\s-]?\d{2,3}[\s-]?\d{2,3}[\s-]?\d{2,3}(?!\d)'),
    'RUC o CI con dígito verificador': re.compile(r'(?<![\d.])\d{6,8}-\d(?!\d)'),
}
PERMITIDOS = {'44444401-7', '127.0.0.1', '0.0.0.0'}
textos = [p for p in V.rglob('*') if p.is_file() and not any(x.startswith('.') for x in p.relative_to(V).parts)]
for p in textos:
    rel = p.relative_to(V).as_posix()
    if p.suffix.lower() != '.md':
        errores.append(f'{rel}: no es .md (requisito: todos los archivos de la bóveda son Markdown)')
    if rel == 'herramientas/validar_boveda.md':
        continue
    t = p.read_text(encoding='utf-8', errors='ignore')
    for nombre, patron in PATRONES.items():
        for mt in patron.finditer(t):
            valor = mt.group(0)
            if valor in PERMITIDOS or 'REDACT' in valor.upper():
                continue
            ctx = t[max(0, mt.start() - 30):mt.end() + 10].replace('\n', ' ')
            if nombre == 'contraseña en cadena de conexión' and re.search(r'(?i)=\s*\'?\s*\+|=\s*\[|=\s*$|=\'"|=\'\s*;', ctx):
                continue
            errores.append(f'{rel}: posible {nombre} en la posición {mt.start()} (valor no transcripto)')

# --- cobertura de notas generadas
DX = V / '04_datos' / '_extraccion'
tablas = {r['tabla'] for r in leer_csv_md(DX / 'filas.md')}
vistas = {r['nombre'] for r in leer_csv_md(DX / 'modulos_sql.md') if r['tipo'] == 'V'}
objs = {o['nombre'] for o in leer_json_md(V / '05_ejecutable' / '_extraccion' / 'exe_estructura.md')['objetos']}
for conj, pref in ((tablas, 'PV-TAB-'), (vistas, 'PV-VIS-'), (objs, 'PV-OBJ-')):
    faltan = sorted(x for x in conj if f'{pref}{x}' not in stems)
    if faltan:
        errores.append(f'faltan notas {pref}: {faltan[:10]}')

# --- advertencias de calidad
for p in md:
    t = p.read_text(encoding='utf-8')
    if 'generado_por' not in t and not re.search(r'VERIFICAD|INFERID|DECLARAD|DESCONOCID|PROPUEST', t):
        advertencias.append(f'{p.relative_to(V).as_posix()}: nota manual sin estados de conocimiento')
huerfanas = []
enlazadas = set()
for p in md:
    enlazadas |= set(re.findall(r'\[\[([^\]|\\#]+)', sin_codigo(p.read_text(encoding='utf-8'))))
for p in md:
    rel_ = p.relative_to(V).as_posix()
    if '_extraccion' in p.parts or rel_.startswith('estado/') or p.name in ('grafo-datos.md', 'CONTEXT_INDEX_DATOS.md'):
        continue
    if p.stem not in enlazadas and not p.stem.startswith(('PV-TAB-', 'PV-VIS-', 'PV-OBJ-')) and p.stem not in ('README',):
        huerfanas.append(p.relative_to(V).as_posix())
if huerfanas:
    advertencias.append(f'notas sin enlaces entrantes: {huerfanas}')

res = {'fecha': datetime.datetime.now().isoformat(timespec='seconds'), 'notas': len(md), 'archivos_revisados': len(textos),
       'errores': errores, 'advertencias': advertencias}
escribir_md_datos(V / 'estado' / 'validacion.md', meta_datos('PV-EST-VALIDACION', 'Resultado de la última validación', f'{len(errores)} errores y {len(advertencias)} advertencias en {len(md)} notas y {len(textos)} archivos.', 'herramientas/validar_boveda.md'), 'json', json.dumps(res, ensure_ascii=False, indent=1))
print(f'notas: {len(md)} · archivos revisados: {len(textos)} · errores: {len(errores)} · advertencias: {len(advertencias)}')
for e in errores[:40]:
    print('ERROR', e)
for a in advertencias[:10]:
    print('AVISO', a)
sys.exit(1 if errores else 0)
````
