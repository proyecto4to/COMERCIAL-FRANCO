---
id: "PV-HERR-generar_indice"
titulo: "Herramienta generar_indice"
tipo: "herramienta"
nivel: 4
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Genera CONTEXT_INDEX_DATOS.md y los bloques automáticos de CONTEXT_INDEX.md (listado) y COVERAGE.md (métricas con denominadores explícitos)."
tags: ["puntov/herramienta"]
actualizado: "2026-11-29"
---

# Herramienta `generar_indice`

Genera CONTEXT_INDEX_DATOS.md y los bloques automáticos de CONTEXT_INDEX.md (listado) y COVERAGE.md (métricas con denominadores explícitos).

```text
Genera CONTEXT_INDEX_DATOS.md y los bloques automáticos de CONTEXT_INDEX.md y COVERAGE.md.

Uso (con el lanzador de la sección «Ejecutar»): generar_indice.md <ruta_PROJECT_VAULT>

Lee el frontmatter de todas las notas (excepto _extraccion) y calcula métricas de cobertura con
denominadores explícitos a partir de las extracciones. Solo reescribe el texto entre los marcadores
<!-- AUTO:…:INICIO --> y <!-- AUTO:…:FIN -->.
```

## Ejecutar
Desde la carpeta `PROJECT_VAULT` (PowerShell o Git Bash):

```text
python -I -c "import re,sys;p=sys.argv[1];sys.argv=sys.argv[1:];t=open(p,encoding='utf-8').read();m=re.search(r'(\x60{3,})python\n(.*?)\n\1(\n|$)',t,re.S);exec(compile(m.group(2),p,'exec'))" herramientas/generar_indice.md .
```

El lanzador extrae el bloque `python` de esta nota y lo ejecuta en modo aislado (`-I`). `sys.argv` recibe los argumentos como si fuera un script normal.

Ver también [[mantenimiento-de-la-boveda]].

## Código

````python
"""Genera CONTEXT_INDEX_DATOS.md y los bloques automáticos de CONTEXT_INDEX.md y COVERAGE.md.

Uso (con el lanzador de la sección «Ejecutar»): generar_indice.md <ruta_PROJECT_VAULT>

Lee el frontmatter de todas las notas (excepto _extraccion) y calcula métricas de cobertura con
denominadores explícitos a partir de las extracciones. Solo reescribe el texto entre los marcadores
<!-- AUTO:…:INICIO --> y <!-- AUTO:…:FIN -->.
"""
import collections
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


def frontmatter(texto):
    m = re.match(r'^---\n(.*?)\n---\n', texto, re.S)
    meta = {}
    if not m:
        return meta
    for linea in m.group(1).splitlines():
        if ':' not in linea:
            continue
        k, v = linea.split(':', 1)
        v = v.strip()
        try:
            meta[k.strip()] = json.loads(v)
        except json.JSONDecodeError:
            meta[k.strip()] = v.strip('"')
    return meta


ORDEN_DEBIL = ['DESCONOCIDA', 'CONTRADICTORIA', 'PLANIFICADA', 'PROPUESTA', 'INFERIDA', 'DECLARADA', 'VERIFICADA']
NORMAL = {'VERIFICADO': 'VERIFICADA', 'INFERIDO': 'INFERIDA', 'DESCONOCIDO': 'DESCONOCIDA', 'DECLARADO': 'DECLARADA'}
LEYENDAS = ('navegacion', 'glosario', 'cobertura', 'historial', 'indice', 'herramienta', 'evidencia', 'datos', 'dashboard')


def estados_de(texto, fm):
    if fm.get('tipo') in LEYENDAS:
        return {'estados_presentes': [], 'estado_mas_debil': None}
    cuerpo = re.sub(r'^---\n.*?\n---\n', '', texto, flags=re.S)
    presentes = set()
    for e in list(ORDEN_DEBIL) + list(NORMAL):
        if re.search(rf'\b{e}\b', cuerpo):
            presentes.add(NORMAL.get(e, e))
    for k in ('estado_esquema', 'estado_estructura', 'estado_proposito', 'estado_conocimiento'):
        if fm.get(k) in ORDEN_DEBIL:
            presentes.add(fm[k])
    orden = [e for e in ORDEN_DEBIL if e in presentes]
    return {'estados_presentes': orden, 'estado_mas_debil': orden[0] if orden else None}


notas = []
for p in sorted(V.rglob('*.md')):
    if p.name == 'CONTEXT_INDEX_DATOS.md':
        continue
    t = p.read_text(encoding='utf-8')
    fm = frontmatter(t)
    notas.append({'id': fm.get('id'), 'ruta': p.relative_to(V).as_posix(), 'titulo': fm.get('titulo'),
                  'tipo': fm.get('tipo'), 'nivel': fm.get('nivel'), 'modulos': fm.get('modulos', []),
                  'estado_conocimiento': fm.get('estado_conocimiento'), 'confianza': fm.get('confianza'),
                  'resumen': fm.get('resumen'), 'tags': fm.get('tags', []), 'generada': 'generado_por' in fm,
                  'tokens_aprox': len(t) // 4, **estados_de(t, fm)})
notas.sort(key=lambda n: (n['nivel'] if isinstance(n['nivel'], int) else 9, n['ruta']))
cabecera = json.dumps({'generado': datetime.datetime.now().isoformat(timespec='seconds'),
                       'uso': 'Una nota por línea. Filtrar por nivel/tipo/modulos/tags/estado_mas_debil; leer resumen; abrir solo lo necesario. tokens_aprox = costo de lectura.',
                       'total_notas': len(notas)}, ensure_ascii=False)[:-1]
escribir_md_datos(V / 'CONTEXT_INDEX_DATOS.md', meta_datos('PV-INDEX-DATOS', 'Índice de contexto: datos', f'Índice programático de {len(notas)} notas, una por línea: nivel, tipo, módulos, resumen, estados y costo en tokens.', 'herramientas/generar_indice.md', nivel=0), 'json', cabecera + ', "notas": [\n' + ',\n'.join(
    json.dumps({k: v for k, v in n.items() if not (n['generada'] and k in ('titulo', 'tags'))}, ensure_ascii=False, separators=(',', ':'))
    for n in notas) + '\n]}', 'Versión programática de [[CONTEXT_INDEX]]: una nota por línea dentro del bloque JSON, para buscar con grep (p. ej. `"modulos":["caja"` o `"nivel":2`) sin cargarlo entero. **No editar a mano.**')


def miles(n):
    return f'{n:,}'.replace(',', '.')


def reemplazar_bloque(ruta, marca, contenido):
    texto = ruta.read_text(encoding='utf-8')
    ini, fin = f'<!-- AUTO:{marca}:INICIO -->', f'<!-- AUTO:{marca}:FIN -->'
    nuevo = re.sub(re.escape(ini) + r'.*?' + re.escape(fin), lambda _: f'{ini}\n{contenido}\n{fin}', texto, flags=re.S)
    ruta.write_text(nuevo, encoding='utf-8')


# --- Bloque del índice: notas manuales completas + resumen de las generadas
herramientas_n = [n for n in notas if n['tipo'] == 'herramienta']
datos_n = [n for n in notas if n['tipo'] in ('evidencia', 'datos')]
manuales = [n for n in notas if not n['generada'] and n['tipo'] not in ('herramienta', 'evidencia', 'datos') and not n['ruta'].startswith('00_sistema/plantillas/')]
generadas = [n for n in notas if n['generada'] and n['tipo'] not in ('evidencia', 'datos')]
filas = ['| Nivel | Nota | Tipo | Resumen | ~tokens |', '|---|---|---|---|---|']
for n in manuales:
    stem = pathlib.Path(n['ruta']).stem
    filas.append(f"| {n['nivel']} | [[{stem}]] | {n['tipo']} | {(n['resumen'] or '').replace('|', '/')} | {n['tokens_aprox']} |")
grupos = collections.Counter(pathlib.Path(n['ruta']).parent.as_posix() for n in generadas)
filas_gen = ['| Carpeta | Notas generadas | Índice |', '|---|---|---|']
indices = {'04_datos/tablas': '[[INDICE_DATOS]]', '04_datos/vistas': '[[INDICE_DATOS]]', '05_ejecutable/objetos': '[[INDICE_EJECUTABLE]]'}
for g, c in sorted(grupos.items()):
    filas_gen.append(f'| `{g}` | {c} | {indices.get(g, "—")} |')
filas_herr = ['| Herramienta | Resumen |', '|---|---|'] + [f"| [[{pathlib.Path(n['ruta']).stem}]] | {(n['resumen'] or '').replace('|', '/')} |" for n in herramientas_n]
filas_datos = ['| Nota | Resumen | ~tokens |', '|---|---|---|'] + [f"| `{n['ruta']}` | {(n['resumen'] or '').replace('|', '/')} | {miles(n['tokens_aprox'])} |" for n in datos_n]
total_tokens = sum(n['tokens_aprox'] for n in notas)
reemplazar_bloque(V / 'CONTEXT_INDEX.md', 'INDICE',
                  f"Generado el {datetime.date.today().isoformat()} por `herramientas/generar_indice.md`. "
                  f"{len(notas)} notas ({len(manuales)} de análisis, {len(generadas)} generadas, {len(herramientas_n)} herramientas y {len(datos_n)} de datos), ~{miles(total_tokens)} tokens en total." + '\n\n### Notas de análisis\n' + '\n'.join(filas) +
                  '\n\n### Notas generadas (nivel 3–4)\n' + '\n'.join(filas_gen) + '\n\n### Herramientas (código en bloques)\n' + '\n'.join(filas_herr) + '\n\n### Evidencia y datos de máquina (nivel 4)\n' + '\n'.join(filas_datos))

# --- Bloque de cobertura
DX, EX = V / '04_datos' / '_extraccion', V / '05_ejecutable' / '_extraccion'


def csvn(n):
    return leer_csv_md(DX / f'{n}.md')


tablas = {r['tabla'] for r in csvn('filas')}
vistas = {r['nombre'] for r in csvn('modulos_sql') if r['tipo'] == 'V'}
procs = [r for r in csvn('modulos_sql') if r['tipo'] == 'P']
columnas_u = [c for c in csvn('columnas') if c['tipo_obj'] == 'U']
compl = csvn('completitud')
exe = leer_json_md(EX / 'exe_estructura.md')
cad = leer_json_md(EX / 'exe_cadenas.md')
notas_tab = {pathlib.Path(n['ruta']).stem[7:] for n in notas if n['ruta'].startswith('04_datos/tablas/')}
notas_vis = {pathlib.Path(n['ruta']).stem[7:] for n in notas if n['ruta'].startswith('04_datos/vistas/')}
notas_obj = {pathlib.Path(n['ruta']).stem[7:] for n in notas if n['ruta'].startswith('05_ejecutable/objetos/')}
objs = {o['nombre'] for o in exe['objetos']}
metodos = sum(o['metodos_declarados'] for o in exe['objetos'])
metodos_n = sum(len(o['metodos_con_nombre']) for o in exe['objetos'])
gui_con_texto = sum(1 for f in exe['formularios_gui'] if len(f['cadenas']) > 1)
tot = cad['totales']
clasif = sum(v for k, v in tot.items() if k not in ('cadenas_crudas', 'sin_clasificar_no_guardadas'))
grafo = leer_json_md(V / '08_grafo' / 'grafo-datos.md') if (V / '08_grafo' / 'grafo-datos.md').exists() else {'estadisticas': {}}
estados = collections.Counter()
NORMAL = {'VERIFICADO': 'VERIFICADA', 'INFERIDO': 'INFERIDA', 'DESCONOCIDO': 'DESCONOCIDA', 'DECLARADO': 'DECLARADA'}
for n in manuales:
    t = (V / n['ruta']).read_text(encoding='utf-8')
    for e in ('VERIFICADA', 'INFERIDA', 'DECLARADA', 'PROPUESTA', 'PLANIFICADA', 'CONTRADICTORIA', 'OBSOLETA', 'DESCONOCIDA',
              'VERIFICADO', 'INFERIDO', 'DESCONOCIDO', 'DECLARADO'):
        estados[NORMAL.get(e, e)] += len(re.findall(rf'\b{e}\b', t))
unk = len(re.findall(r'^\| U-\d{3}', (V / 'UNKNOWNS.md').read_text(encoding='utf-8'), re.M))
contr = (V / 'UNKNOWNS.md').read_text(encoding='utf-8').count('CONTRADICTORIA')
rsk = len(re.findall(r'^\| R-\d{3}', (V / '09_riesgos' / 'registro-de-riesgos.md').read_text(encoding='utf-8'), re.M))


def pct(a, b):
    return f'{100 * a / b:.1f} %'.replace('.', ',') if b else '—'


lineas = [
    f'Calculado el {datetime.date.today().isoformat()} por `herramientas/generar_indice.md` (denominadores explícitos).', '',
    '| Dimensión | Analizado | Total | Cobertura | Nota |', '|---|---|---|---|---|',
    f'| Tablas con nota atómica | {miles(len(notas_tab & tablas))} | {miles(len(tablas))} | {pct(len(notas_tab & tablas), len(tablas))} | esquema + perfiles |',
    f'| Vistas con nota y SQL | {miles(len(notas_vis & vistas))} | {miles(len(vistas))} | {pct(len(notas_vis & vistas), len(vistas))} | definición completa |',
    f'| Procedimientos documentados | {miles(len(procs))} | {miles(len(procs))} | {pct(len(procs), len(procs))} | todos `dt_*` (1 nota agrupada) |',
    f'| Columnas con completitud medida | {miles(len(compl))} | {miles(len(columnas_u))} | {pct(len(compl), len(columnas_u))} | excluye image/text |',
    f'| Objetos del exe con nota | {miles(len(notas_obj & objs))} | {miles(len(objs))} | {pct(len(notas_obj & objs), len(objs))} | estructura, no lógica |',
    f'| Formularios con textos de interfaz recuperados | {miles(gui_con_texto)} | {miles(len(exe["formularios_gui"]))} | {pct(gui_con_texto, len(exe["formularios_gui"]))} | heurística |',
    f'| Procedimientos del exe con nombre | {miles(metodos_n)} | {miles(metodos)} | {pct(metodos_n, metodos)} | código nativo: el resto no tiene nombre |',
    f'| Lógica del exe descompilada | 0 | {miles(metodos)} | 0,0 % | limitación declarada |',
    f'| Cadenas del exe clasificadas | {miles(clasif)} | {miles(tot["cadenas_crudas"])} | {pct(clasif, tot["cadenas_crudas"])} | el resto no se guarda (seguridad) |',
    f'| Informes `.rpt` analizados | 0 | 187 | 0,0 % | archivos ausentes |',
    f'| Ejecución dinámica de módulos | 0 | 11 | 0,0 % | el exe no arranca (OCX) |', '',
    f'**Grafo:** {miles(grafo["estadisticas"].get("nodos", 0))} nodos y {miles(grafo["estadisticas"].get("aristas", 0))} aristas. '
    f'**Riesgos:** {rsk}. **Desconocidos:** {unk} (contradicciones abiertas: {contr}). '
    f'**Menciones de estado en notas de análisis:** ' + ', '.join(f'{k} {v}' for k, v in estados.most_common() if v) + '.',
]
kpi = ('| 🧩 Notas de análisis | 🗄️ Tablas | 🔎 Vistas | 🖥️ Objetos del exe | ⚠️ Riesgos | ❓ Desconocidos | 🔧 Herramientas | 📄 Notas totales |\n'
       '|---|---|---|---|---|---|---|---|\n'
       f'| {len(manuales)} | {len(notas_tab & tablas)} | {len(notas_vis & vistas)} | {len(notas_obj & objs)} | {rsk} | {unk} | {len(herramientas_n)} | {len(notas)} |\n\n'
       f'*Actualizado el {datetime.date.today().isoformat()} por [[generar_indice]]. Grafo: {miles(grafo["estadisticas"].get("nodos", 0))} nodos y {miles(grafo["estadisticas"].get("aristas", 0))} aristas.*')
if (V / 'Home.md').exists():
    reemplazar_bloque(V / 'Home.md', 'KPI', kpi)
reemplazar_bloque(V / 'COVERAGE.md', 'METRICAS', '\n'.join(lineas).replace(',0 %', ',0 %'))
print(f'{len(notas)} notas indexadas ({len(manuales)} manuales, {len(generadas)} generadas); ~{total_tokens} tokens')
print('ids duplicados:', [k for k, v in collections.Counter(n['id'] for n in notas).items() if v > 1])
````
