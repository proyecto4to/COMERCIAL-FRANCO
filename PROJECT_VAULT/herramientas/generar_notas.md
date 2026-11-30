---
id: "PV-HERR-generar_notas"
titulo: "Herramienta generar_notas"
tipo: "herramienta"
nivel: 4
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Genera las notas atómicas de tablas, vistas y objetos del exe, los índices y los análisis derivados (menú, informes, brecha, SQL, API, mensajes)."
tags: ["puntov/herramienta"]
actualizado: "2026-11-29"
---

# Herramienta `generar_notas`

Genera las notas atómicas de tablas, vistas y objetos del exe, los índices y los análisis derivados (menú, informes, brecha, SQL, API, mensajes).

```text
Genera las notas atómicas de datos (tablas, vistas) y del ejecutable (objetos, menú, informes, brecha)
a partir de las extracciones. Idempotente: reescribe solo archivos generados (marcados con generado_por).

Uso (con el lanzador de la sección «Ejecutar»): generar_notas.md <ruta_PROJECT_VAULT>

Entradas:  04_datos/_extraccion/*.md, 05_ejecutable/_extraccion/*.md, 08_grafo/modulos.md
Salidas:   04_datos/tablas/PV-TAB-*.md, 04_datos/vistas/PV-VIS-*.md, 04_datos/INDICE_DATOS.md,
           04_datos/procedimientos-heredados-dt.md, 05_ejecutable/objetos/PV-OBJ-*.md,
           05_ejecutable/INDICE_EJECUTABLE.md, 05_ejecutable/{menu-principal,informes-crystal,
           brecha-exe-vs-base,sql-embebido,api-y-componentes,mensajes-relevantes}.md
```

## Ejecutar
Desde la carpeta `PROJECT_VAULT` (PowerShell o Git Bash):

```text
python -I -c "import re,sys;p=sys.argv[1];sys.argv=sys.argv[1:];t=open(p,encoding='utf-8').read();m=re.search(r'(\x60{3,})python\n(.*?)\n\1(\n|$)',t,re.S);exec(compile(m.group(2),p,'exec'))" herramientas/generar_notas.md .
```

El lanzador extrae el bloque `python` de esta nota y lo ejecuta en modo aislado (`-I`). `sys.argv` recibe los argumentos como si fuera un script normal.

Ver también [[mantenimiento-de-la-boveda]].

## Código

````python
"""Genera las notas atómicas de datos (tablas, vistas) y del ejecutable (objetos, menú, informes, brecha)
a partir de las extracciones. Idempotente: reescribe solo archivos generados (marcados con generado_por).

Uso (con el lanzador de la sección «Ejecutar»): generar_notas.md <ruta_PROJECT_VAULT>

Entradas:  04_datos/_extraccion/*.md, 05_ejecutable/_extraccion/*.md, 08_grafo/modulos.md
Salidas:   04_datos/tablas/PV-TAB-*.md, 04_datos/vistas/PV-VIS-*.md, 04_datos/INDICE_DATOS.md,
           04_datos/procedimientos-heredados-dt.md, 05_ejecutable/objetos/PV-OBJ-*.md,
           05_ejecutable/INDICE_EJECUTABLE.md, 05_ejecutable/{menu-principal,informes-crystal,
           brecha-exe-vs-base,sql-embebido,api-y-componentes,mensajes-relevantes}.md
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
HOY = datetime.date.today().isoformat()
GEN = 'herramientas/generar_notas.md'
DX = V / '04_datos' / '_extraccion'
EX = V / '05_ejecutable' / '_extraccion'


def leer(n):
    return leer_csv_md(DX / f'{n}.md')


def num(n):
    try:
        n = float(n)
    except (TypeError, ValueError):
        return str(n)
    return f'{n:,.0f}'.replace(',', '.') if n == int(n) else f'{n:,.2f}'.replace(',', 'X').replace('.', ',').replace('X', '.')


def yaml(meta):
    out = ['---']
    for k, v in meta.items():
        if isinstance(v, list):
            out.append(f'{k}: [' + ', '.join(json.dumps(x, ensure_ascii=False) for x in v) + ']')
        elif isinstance(v, (int, float)):
            out.append(f'{k}: {v}')
        else:
            out.append(f'{k}: {json.dumps(str(v), ensure_ascii=False)}')
    out.append('---')
    return '\n'.join(out) + '\n'


def escribir(ruta, meta, cuerpo):
    ruta.parent.mkdir(parents=True, exist_ok=True)
    meta = {**meta, 'generado_por': GEN, 'actualizado': HOY}
    ruta.write_text(yaml(meta) + '\n' + cuerpo.strip() + '\n', encoding='utf-8')


def esc(s):
    return str(s).replace('|', '\\|').replace('\n', ' ')


# ------------------------------------------------------------------ carga
filas = {r['tabla']: int(r['filas']) for r in leer('filas')}
objetos = leer('objetos')
obj_fechas = {o['nombre']: o for o in objetos}
cols = collections.defaultdict(list)
for c in leer('columnas'):
    cols[c['tabla']].append(c)
compl = {(r['tabla'], r['columna']): (int(r['no_nulos']), int(r['total'])) for r in leer('completitud')}
fechas = collections.defaultdict(list)
for r in leer('perfil_fechas'):
    fechas[r['tabla']].append(r)
codigos = collections.defaultdict(list)
for r in leer('perfil_codigos'):
    codigos[(r['tabla'], r['columna'])].append(f"`{r['valor']}`={num(r['cantidad'])}")
indices = collections.defaultdict(lambda: collections.defaultdict(list))
pk_de = {}
for r in leer('indices'):
    indices[r['tabla']][(r['indice'], r['type_desc'], r['is_primary_key'], r['is_unique'])].append(r['columna'])
for t, idx in indices.items():
    for (nombre, _, es_pk, _), cs in idx.items():
        if es_pk == 'True' and len(cs) == 1:
            pk_de[t] = cs[0]
fks = leer('claves_foraneas')
modulos_sql = {m['nombre']: m for m in leer('modulos_sql')}
vistas = sorted(n for n, m in modulos_sql.items() if m['tipo'] == 'V')
deps = collections.defaultdict(set)
for d in leer('dependencias'):
    deps[d['referenciador']].add(d['referenciado'])
mapa = leer_json_md(V / '08_grafo' / 'modulos.md')
desc = mapa['descripciones']
exe = leer_json_md(EX / 'exe_estructura.md')
cad = leer_json_md(EX / 'exe_cadenas.md')
ref_exe = cad['tablas_referenciadas']
existentes = set(filas) | set(vistas)
nombres_obj = {o['nombre'] for o in exe['objetos']}


def modulos_de(nombre, clase):
    salida = []
    for m in mapa['modulos']:
        patron = m.get(clase) or '^$'
        if re.match(patron, nombre):
            salida.append(m['id'])
    return salida


def link_mod(mid, tabla=True):
    """Enlace a la nota del módulo. Dentro de tablas Markdown el | del alias va escapado."""
    m = next(x for x in mapa['modulos'] if x['id'] == mid)
    sep = '\\|' if tabla else '|'
    return f"[[{m['nota'].split('/')[-1]}{sep}{m['nombre']}]]"


def ref_vista(nombre, tabla=True):
    sep = '\\|' if tabla else '|'
    if nombre in filas:
        return f'[[PV-TAB-{nombre}{sep}{nombre}]]'
    if nombre in modulos_sql:
        return f'[[PV-VIS-{nombre}{sep}{nombre}]]'
    return f'`{nombre}`'


# Referencias de cada vista: dependencias del catálogo + análisis por expresión regular de la definición
refs_vista = {}
for v in vistas:
    texto = modulos_sql[v]['definition']
    # Se quita el encabezado CREATE VIEW <nombre> AS: en vistas renombradas nombra a OTRA vista (falsa dependencia).
    cuerpo_sql = re.sub(r'(?is)^\s*CREATE\s+VIEW\s+\S+\s+AS\b', '', texto, count=1)
    por_regex = set(re.findall(r'\b([TMSV]_[A-Za-z0-9_]+)\b', cuerpo_sql)) & existentes
    refs_vista[v] = sorted((deps.get(v, set()) | por_regex) - {v})
usada_por = collections.defaultdict(set)
for v, rs in refs_vista.items():
    for r in rs:
        usada_por[r].add(v)

# Relaciones inferidas por nombre de columna (IdX -> tabla cuya PK es IdX)
pk_inv = collections.defaultdict(list)
for t, c in pk_de.items():
    pk_inv[c].append(t)
fk_decl = {(f['tabla'], f['columna']): f"{f['tabla_ref']}.{f['columna_ref']}" for f in fks}


def destino_inferido(tabla, columna):
    if (tabla, columna) in fk_decl:
        return fk_decl[(tabla, columna)], 'declarada'
    cands = [t for t in pk_inv.get(columna, []) if t != tabla]
    if not cands and columna.startswith('Id'):
        base = columna[2:]
        cands = [t for t in (f'M_{base}', f'T_{base}', f'S_{base}') if t in filas and t != tabla]
    if cands:
        cands.sort(key=lambda t: (not t.startswith('M_'), t))
        return f'{cands[0]}.{pk_de.get(cands[0], columna)}', 'inferida'
    return None, None


relaciones = []  # para el grafo: (origen, destino, tipo)

# ------------------------------------------------------------------ tablas
for t in sorted(filas):
    mods = modulos_de(t, 'tablas')
    o = obj_fechas.get(t, {})
    lineas = []
    for c in cols[t]:
        nn, tot = compl.get((t, c['columna']), (0, 0))
        pct = f'{100 * nn / tot:.0f} %' if tot else '—'
        tipo = c['tipo'] + (f"({c['max_length']})" if c['tipo'] in ('char', 'nchar', 'varchar', 'nvarchar') and c['max_length'] not in ('-1',) else '')
        dest, clase = destino_inferido(t, c['columna'])
        if dest:
            relaciones.append((t, dest.split('.')[0], 'FK declarada' if clase == 'declarada' else 'FK inferida', c['columna']))
        marca = ' 🔑' if pk_de.get(t) == c['columna'] else ''
        rel = f"→ {ref_vista(dest.split('.')[0])} ({clase})" if dest else ''
        lineas.append(f"| {c['column_id']} | `{c['columna']}`{marca} | {tipo} | {'sí' if c['is_nullable'] == 'True' else 'no'} | {'sí' if c['is_identity'] == 'True' else ''} | {esc(c['valor_defecto'] or '')} | {pct} | {rel} |")
    idx_txt = [f"- `{n}` ({td.lower()}{', PK' if pk == 'True' else ''}{', única' if u == 'True' and pk != 'True' else ''}): {', '.join(cs)}"
               for (n, td, pk, u), cs in indices.get(t, {}).items()]
    fe = [f"| `{r['columna']}` | {r['minimo']} | {r['maximo']} | {num(r['no_nulos'])} | {num(r['antes_2004'])} | {num(r['despues_corte'])} |" for r in fechas.get(t, [])]
    cod = [f"- `{c}`: {', '.join(v)}" for (tt, c), v in codigos.items() if tt == t]
    rango = ''
    principal = next((r for r in fechas.get(t, []) if r['columna'] in ('Fecha', 'FechaHoraApertura', 'FechaHora')), None)
    if principal:
        raras = int(principal['antes_2004'] or 0) + int(principal['despues_corte'] or 0)
        rango = f"; fechas {principal['minimo'][:10]} → {principal['maximo'][:10]}" + (f' ({raras} fuera de rango: fechas inválidas)' if raras else '')
    resumen = f"{desc.get(t, 'Propósito no documentado.')} {num(filas[t])} filas{rango}."
    forms = [n for n in nombres_obj if n == t]
    cuerpo = f"""
# Tabla `{t}`

> {desc.get(t, 'Propósito no documentado en la fuente; inferir por nombre y columnas.')}
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **{'INFERIDA' if t in desc else 'DESCONOCIDA'}**

| Dato | Valor |
|---|---|
| Filas | {num(filas[t])} |
| Creada / última modificación del esquema | {o.get('create_date', '')[:10]} / {o.get('modify_date', '')[:10]} |
| Módulos | {', '.join(link_mod(m) for m in mods) or '—'} |
| Referencias en el exe | {ref_exe.get(t, 0)} cadenas{' · formulario homónimo: [[PV-OBJ-' + t + chr(92) + '|' + t + ']]' if forms else ''} |
| Vistas que la usan | {', '.join(ref_vista(x) for x in sorted(usada_por.get(t, []))) or '—'} |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
{chr(10).join(lineas)}

## Índices y claves
{chr(10).join(idx_txt) or '- Sin índices.'}

## Perfil de fechas
{('| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |' + chr(10) + '|---|---|---|---|---|---|' + chr(10) + chr(10).join(fe)) if fe else 'Sin columnas de fecha.'}

## Códigos observados
{chr(10).join(cod) or 'Sin columnas de código corto.'}

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
"""
    escribir(V / '04_datos' / 'tablas' / f'PV-TAB-{t}.md', {
        'id': f'PV-TAB-{t}', 'titulo': f'Tabla {t}', 'tipo': 'tabla', 'nivel': 3, 'modulos': mods,
        'estado_conocimiento': 'MIXTA', 'estado_esquema': 'VERIFICADA', 'estado_proposito': 'INFERIDA' if t in desc else 'DESCONOCIDA',
        'confianza': 'alta', 'resumen': resumen,
        'fuentes': ['04_datos/_extraccion/columnas.md', '04_datos/_extraccion/filas.md'],
        'tags': ['puntov/datos/tabla'] + [f'modulo/{m}' for m in mods]}, cuerpo)

# ------------------------------------------------------------------ vistas
for v in vistas:
    mods = modulos_de(v, 'vistas')
    texto = modulos_sql[v]['definition'].strip()
    nombre_def = re.search(r'(?i)CREATE\s+VIEW\s+(?:\[?dbo\]?\.)?\[?([\w]+)', texto)
    renombrada = nombre_def and nombre_def.group(1) != v
    o = obj_fechas.get(v, {})
    for r in refs_vista[v]:
        relaciones.append((v, r, 'lee', ''))
    cs = ', '.join(f"`{c['columna']}`" for c in cols.get(v, []))
    aviso = (f"\n> ⚠️ **Definición renombrada**: el texto guardado dice `CREATE VIEW {nombre_def.group(1)}`. "
             f"La vista se creó con otro nombre y luego se renombró; regenerarla desde este script crearía otro objeto. "
             f"Ver [[deuda-tecnica]].\n") if renombrada else ''
    resumen = f"Vista sobre {', '.join(refs_vista[v][:4])}{'…' if len(refs_vista[v]) > 4 else ''}." + (' Definición renombrada.' if renombrada else '')
    cuerpo = f"""
# Vista `{v}`
{aviso}
| Dato | Valor |
|---|---|
| Creada / modificada | {o.get('create_date', '')[:10]} / {o.get('modify_date', '')[:10]} |
| Módulos | {', '.join(link_mod(m) for m in mods) or '—'} |
| Lee de | {', '.join(ref_vista(x) for x in refs_vista[v]) or '—'} |
| La usan | {', '.join(ref_vista(x) for x in sorted(usada_por.get(v, []))) or '—'} |
| Referencias en el exe | {ref_exe.get(v, 0)} cadenas{' (ninguna: probablemente la usan informes .rpt externos)' if not ref_exe.get(v) else ''} |
| Columnas | {cs} |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
{texto}
```
"""
    escribir(V / '04_datos' / 'vistas' / f'PV-VIS-{v}.md', {
        'id': f'PV-VIS-{v}', 'titulo': f'Vista {v}', 'tipo': 'vista', 'nivel': 4, 'modulos': mods,
        'estado_conocimiento': 'VERIFICADA', 'confianza': 'alta', 'resumen': resumen,
        'fuentes': ['04_datos/_extraccion/modulos_sql.md', '04_datos/_extraccion/dependencias.md'],
        'tags': ['puntov/datos/vista'] + [f'modulo/{m}' for m in mods]}, cuerpo)

# ------------------------------------------------------------------ procedimientos dt_*
procs = sorted(n for n, m in modulos_sql.items() if m['tipo'] == 'P')
escribir(V / '04_datos' / 'procedimientos-heredados-dt.md', {
    'id': 'PV-DAT-PROCS-DT', 'titulo': 'Procedimientos dt_* heredados de SQL Server 2000', 'tipo': 'hallazgo', 'nivel': 2,
    'estado_conocimiento': 'VERIFICADA', 'confianza': 'alta',
    'resumen': f'Los {len(procs)} procedimientos de la base son dt_* de SQL Server 2000 (diagramas y control de código); no hay lógica de negocio en procedimientos.',
    'fuentes': ['04_datos/_extraccion/modulos_sql.md'], 'tags': ['puntov/datos', 'historia']},
    f"""
# Procedimientos almacenados: solo restos `dt_*`

La base tiene **{len(procs)} procedimientos y ninguno es del sistema PuntoV**. Todos son `dt_*`: los creaba SQL Server 2000 para los diagramas de base de datos y la integración con control de código (Visual SourceSafe). Están marcados como `is_ms_shipped = 1`.

**Consecuencias:**
- **VERIFICADA:** la lógica de negocio no está en procedimientos. Está en el exe (SQL embebido, ver [[sql-embebido]]) y en las [[INDICE_DATOS|vistas]].
- **INFERIDA (alta):** junto con la tabla `dtproperties` (13 filas, propiedades de diagramas), prueban que la base **nació en SQL Server 2000** antes de pasar a 2008. Ver [[linea-de-tiempo]].
- Se pueden borrar sin afectar a PuntoV. Eso queda como propuesta: no se tocó nada.

Lista: {', '.join(f'`{p}`' for p in procs)}
""")

# ------------------------------------------------------------------ índice de datos
filas_idx = []
for t in sorted(filas):
    mods = modulos_de(t, 'tablas')
    filas_idx.append(f"| [[PV-TAB-{t}\\|{t}]] | {num(filas[t])} | {', '.join(mods) or '—'} | {esc(desc.get(t, '—'))} |")
vistas_idx = [f"| [[PV-VIS-{v}\\|{v}]] | {', '.join(modulos_de(v, 'vistas')) or '—'} | {', '.join(refs_vista[v][:5])} |" for v in vistas]
vacias = [t for t in filas if filas[t] == 0]
escribir(V / '04_datos' / 'INDICE_DATOS.md', {
    'id': 'PV-DAT-INDICE', 'titulo': 'Índice de tablas y vistas', 'tipo': 'indice', 'nivel': 2,
    'estado_conocimiento': 'VERIFICADA', 'confianza': 'alta',
    'resumen': f'{len(filas)} tablas ({len(vacias)} vacías) y {len(vistas)} vistas de la base PUNTOV, con filas, módulo y propósito.',
    'fuentes': ['04_datos/_extraccion/filas.md'], 'tags': ['puntov/datos', 'indice', 'tipo/moc']},
    f"""
# Índice de datos de PUNTOV

{len(filas)} tablas de usuario ({len(vacias)} sin filas) · {len(vistas)} vistas · {len(procs)} procedimientos heredados ([[procedimientos-heredados-dt]]) · {len(fks)} claves foráneas declaradas.
Para el panorama general, leer primero [[modelo-de-datos]].

## Tablas
| Tabla | Filas | Módulos | Propósito |
|---|---|---|---|
{chr(10).join(filas_idx)}

## Vistas
| Vista | Módulos | Lee de (primeras 5) |
|---|---|---|
{chr(10).join(vistas_idx)}
""")

# ------------------------------------------------------------------ ejecutable: objetos
TIPOS = {'0x18083': 'Formulario', '0x180c3': 'Formulario (variante)', '0x18001': 'Módulo de código (.bas)',
         '0x118003': 'Clase (.cls)', '0x1da003': 'Control de usuario (.ctl)'}
guis = {f['nombre']: f for f in exe['formularios_gui'] if f.get('nombre')}
PROGIDS = re.compile(r'^(MSComDlg|ComctlLib|MSComctlLib|MSComCtl2|Crystal|MSChart20Lib|MSAdodcLib|MSDataListLib|GridEX20|PuntoV)\.')


PROPOSITOS = {
    'MenuPrin': 'Ventana principal MDI: menú, barra de herramientas, informes y conexión a la base',
    'PantInic': 'Pantalla de presentación al iniciar', 'EstaFeHr': 'Establecer fecha y hora de trabajo del sistema',
    'AcercaDe': 'Acerca de: versión e información del sistema', 'frmBackRest': 'Copia de seguridad y restauración de la base',
    'MantDicc': 'Mantenimiento del diccionario de datos (S_Diccionario)', 'A_ModifarDicc': 'Edición de una entrada del diccionario de datos',
    'MantGral': 'Mantenimiento genérico de maestros (ABM conducido por S_Diccionario)', 'MantGralRR': 'Mantenimiento genérico de maestros (variante)',
    'NuevoRegistro': 'Alta genérica de un registro', 'EditarRegistro': 'Edición genérica de un registro', 'EditarTexto': 'Editor de texto auxiliar',
    'CodigoBarra': 'Ingreso por lector de código de barras', 'GenerarFacturas': 'Generación de facturas en lote',
    'AumeDismPrecios': 'Aumentar o disminuir precios en lote', 'AccesoLoginEJECTUASQL': 'Ejecución de sentencias SQL desde el acceso (consola)',
    'JanusCADTbar': 'Control de usuario: barra de herramientas de las grillas Janus', 'cStringBuilder': 'Clase utilitaria para armar texto largo',
    'cJSONScript': 'Clase para evaluar JSON o script', 'ClsQrCode': 'Clase de códigos QR (generar y decodificar)',
    'DBBynary': 'Guardar y leer binarios (imágenes) en la base', 'JSON': 'Serialización JSON', 'Grafico': 'Gráficos (MSChart)',
    'MdlWebCam': 'Captura de cámara web (avicap32)', 'IngrContraseña': 'Ingreso de contraseña', 'Contraseña': 'Contraseña de acceso',
    'IngrContrase\ufffda': 'Ingreso de contraseña', 'Contrase\ufffda': 'Contraseña de acceso',
}


def proposito(n):
    if n in PROPOSITOS:
        return PROPOSITOS[n]
    if n in desc:
        return f'Pantalla de la transacción/maestro `{n}`: {desc[n]}'
    if n.startswith('Contrase') or n.startswith('IngrContrase'):
        return 'Ingreso o cambio de contraseña'
    reglas = [(r'^T_', 'Formulario transaccional'), (r'^M_', 'Mantenimiento de un maestro'), (r'^V_', 'Consulta o filtro'),
              (r'^Info', 'Informe con filtros'), (r'^frm', 'Utilidad de grilla (buscar, ordenar, agrupar, imprimir)'),
              (r'^A_', 'Diálogo auxiliar'), (r'^(Modulo|New_Funciones|Grafico|JSON|DBBynary|MdlWebCam)', 'Código compartido'),
              (r'^(ClSe|Contrase|IngrContrase|AccesoLogin)', 'Acceso y claves')]
    for p, t in reglas:
        if re.match(p, n):
            return t
    return 'Propósito no determinado'


filas_obj = []
for o in exe['objetos']:
    n = o['nombre']
    mods = modulos_de(n, 'objetos')
    tipo = TIPOS.get(o['tipo_flags'], o['tipo_flags'])
    textos = []
    if n in guis:
        vistos = set()
        for x in guis[n]['cadenas'][1:]:
            if x in vistos or PROGIDS.match(x) or x in nombres_obj:
                continue
            vistos.add(x)
            textos.append(x)
    ctrl = collections.Counter(re.sub(r'\d+$', '', c['nombre']) for c in o['controles'])
    tabla_hom = n if n in filas else None
    titulo_ui = textos[0] if textos and n in guis else ''
    resumen = f"{tipo}. {proposito(n)}." + (f" Título: «{titulo_ui}»." if titulo_ui else '')
    filas_obj.append(f"| [[PV-OBJ-{n}\\|{n}]] | {tipo} | {len(o['controles'])} | {o['metodos_declarados']} | {', '.join(mods) or '—'} | {esc(titulo_ui)[:60]} |")
    cuerpo = f"""
# {tipo} `{n}`

| Dato | Valor |
|---|---|
| Propósito | {proposito(n)} (**INFERIDA** por nombre y textos) |
| Módulos | {', '.join(link_mod(m) for m in mods) or '—'} |
| Bandera de tipo VB6 | `{o['tipo_flags']}` |
| Controles | {len(o['controles'])} |
| Procedimientos declarados | {o['metodos_declarados']} (con nombre recuperado: {len(o['metodos_con_nombre'])}) |
| Tabla homónima | {ref_vista(tabla_hom) if tabla_hom else '—'} |

## Procedimientos con nombre
{', '.join(f'`{m}`' for m in o['metodos_con_nombre']) or 'Ninguno recuperable (el código es nativo y los procedimientos privados no guardan nombre).'}

## Controles (agrupados por nombre base)
{', '.join(f'`{k}`×{v}' if v > 1 else f'`{k}`' for k, v in ctrl.most_common()) or '—'}

## Textos de interfaz recuperados (captions, etiquetas, nombres)
{(' · '.join(esc(x) for x in textos[:80])) if textos else '—'}

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice {o['indice']}{', formulario GUI ' + str(guis[n]['indice_gui']) if n in guis else ''}.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
"""
    escribir(V / '05_ejecutable' / 'objetos' / f'PV-OBJ-{n}.md', {
        'id': f'PV-OBJ-{n}', 'titulo': f'{tipo} {n}', 'tipo': 'objeto-vb6', 'nivel': 3, 'modulos': mods,
        'estado_conocimiento': 'MIXTA', 'estado_estructura': 'VERIFICADA',
        'estado_proposito': 'DESCONOCIDA' if proposito(n) == 'Propósito no determinado' else 'INFERIDA',
        'confianza': 'alta', 'resumen': resumen,
        'fuentes': ['05_ejecutable/_extraccion/exe_estructura.md'],
        'tags': ['puntov/exe/objeto'] + [f'modulo/{m}' for m in mods]}, cuerpo)

cab = exe['cabecera']
tipos_cnt = collections.Counter(TIPOS.get(o['tipo_flags'], o['tipo_flags']) for o in exe['objetos'])
escribir(V / '05_ejecutable' / 'INDICE_EJECUTABLE.md', {
    'id': 'PV-EXE-INDICE', 'titulo': 'Índice de objetos del ejecutable', 'tipo': 'indice', 'nivel': 2,
    'estado_conocimiento': 'VERIFICADA', 'confianza': 'alta',
    'resumen': f"{cab['objetos_totales']} objetos VB6 de PuntoV.exe: " + ', '.join(f'{v} {k.lower()}' for k, v in tipos_cnt.items()) + '.',
    'fuentes': ['05_ejecutable/_extraccion/exe_estructura.md'], 'tags': ['puntov/exe', 'indice', 'tipo/moc']},
    f"""
# Índice del ejecutable `PuntoV.exe`

Proyecto VB6 «{cab['nombre_proyecto']}» compilado a **código nativo** el {cab['pe_timestamp_utc'][:10]} (marca PE, UTC).
{cab['objetos_totales']} objetos: {', '.join(f'{v} {k.lower()}' for k, v in tipos_cnt.items())}.
{sum(len(o['controles']) for o in exe['objetos'])} controles · {len(exe['declares'])} Declares de API · {cab['componentes_externos']} componentes externos.
Contexto: [[estructura-del-ejecutable]] · [[menu-principal]] · [[api-y-componentes]] · [[brecha-exe-vs-base]].

| Objeto | Tipo | Controles | Procs | Módulos | Título de ventana |
|---|---|---|---|---|---|
{chr(10).join(filas_obj)}
""")

# ------------------------------------------------------------------ menú principal
mp = guis.get('MenuPrin', {'cadenas': []})['cadenas']
ctrl_menu = {c['nombre'] for o in exe['objetos'] if o['nombre'] == 'MenuPrin' for c in o['controles']}
inicio = next((i for i, x in enumerate(mp) if x == '&Informes'), None)
items, actual = [], None
if inicio is not None:
    for x in mp[inicio - 1:]:
        if x in ('UTF-8', 'Sistema de Gestión de Punto de Venta', 'AdodcAConectar'):
            break
        if x in ctrl_menu:
            actual = x
            continue
        items.append((actual, x))
lineas_menu = []
PRIMER_NIVEL = {'Info': 'Informes', 'Util': 'Utilidades', 'Ven': 'Ventanas', 'Salir': 'Salir'}
anterior = None
for ctrl, texto in items:
    limpio = texto.replace('&', '')
    if ctrl in PRIMER_NIVEL and ctrl != anterior:
        lineas_menu.append(f'\n### {PRIMER_NIVEL[ctrl]}\n')
    elif ctrl == 'SopTec' and ctrl != anterior:
        lineas_menu.append('\n#### Soporte Técnico (submenú de Utilidades; ítems de un mismo arreglo de controles)\n')
    elif limpio == 'Accesos Directos':
        lineas_menu.append('\n### Accesos Directos (barra de herramientas)\n')
    anterior = ctrl
    if limpio in PRIMER_NIVEL.values() or limpio == 'Accesos Directos':
        continue
    lineas_menu.append(f"- {esc(limpio)}" + (f' · `{ctrl}`' if ctrl else ''))
escribir(V / '05_ejecutable' / 'menu-principal.md', {
    'id': 'PV-EXE-MENU', 'titulo': 'Menú principal reconstruido', 'tipo': 'interfaz', 'nivel': 2, 'modulos': ['informes', 'administracion'],
    'estado_conocimiento': 'VERIFICADA', 'confianza': 'media',
    'resumen': f'Menú del MDI MenuPrin reconstruido desde el binario: {len(items)} entradas (informes, utilidades, soporte técnico, ventanas, accesos directos).',
    'fuentes': ['05_ejecutable/_extraccion/exe_estructura.md'], 'tags': ['puntov/exe', 'interfaz']},
    f"""
# Menú principal (`MenuPrin`, formulario MDI)

Título de la ventana: «Sistema de Gestión de PuntoV - Desarrollado por TURING INFORMATICA» (el teléfono se omite).
Se reconstruyó leyendo, en orden, los textos del formulario en el binario: nombre del control de menú → título.
**Confianza media:** el orden y los textos son exactos, pero la jerarquía (qué es submenú de qué) se infiere.
Los menús de «Soporte Técnico» incluyen operaciones destructivas; ver [[administracion-y-utilidades]] y [[registro-de-riesgos]].

{chr(10).join(lineas_menu)}
""")

# ------------------------------------------------------------------ informes .rpt
rpts = sorted({m for it in cad['reportes'] for m in re.findall(r'[\w\-]+\.rpt', it['texto'], re.I)}, key=str.lower)
dirs_rpt = sorted({it['texto'] for it in cad['rutas_archivos'] if re.search(r'(?i)report|\\rpt', it['texto'])})[:20]
escribir(V / '05_ejecutable' / 'informes-crystal.md', {
    'id': 'PV-EXE-RPT', 'titulo': 'Informes Crystal Reports referenciados', 'tipo': 'dependencia', 'nivel': 3, 'modulos': ['informes'],
    'estado_conocimiento': 'VERIFICADA', 'confianza': 'alta',
    'resumen': f'El exe referencia {len(rpts)} archivos .rpt de Crystal Reports que no están en la carpeta del proyecto.',
    'fuentes': ['05_ejecutable/_extraccion/exe_cadenas.md'], 'tags': ['puntov/exe', 'informes', 'faltante']},
    f"""
# Informes de Crystal Reports (`.rpt`)

- **VERIFICADA:** el exe nombra **{len(rpts)} archivos `.rpt` distintos**. Los abre con el control `Crystl32.OCX`.
- **VERIFICADA:** ninguno está en `COMERCIAL-FRANCO` ni en el repositorio. Sin ellos los informes no funcionan, aunque se registren los OCX. Ver [[UNKNOWNS]] U-004.
- **INFERIDA:** los `.rpt` leen las vistas directamente. Eso explicaría por qué 31 objetos de la base no aparecen en las cadenas del exe ([[brecha-exe-vs-base]]).

Rutas relacionadas que aparecen en el exe: {', '.join(f'`{esc(x)}`' for x in dirs_rpt) or 'no se encontró una carpeta explícita'}.

## Lista
{chr(10).join(f'- `{r}`' for r in rpts)}
""")

# ------------------------------------------------------------------ brecha exe vs base
formularios_ref = sorted(x for x in ref_exe if x not in existentes and x in nombres_obj)
ausentes = sorted(x for x in ref_exe if x not in existentes and x.lower() not in {e.lower() for e in existentes} and x not in nombres_obj)
variantes = sorted(x for x in ref_exe if x not in existentes and x.lower() in {e.lower() for e in existentes})
no_ref = sorted(x for x in existentes if x not in ref_exe)
GRUPOS = [('Fiscal: RG 90 y factura electrónica', r'RG90|PDF|Firmadas|ConsecutivoFactura|Timbrado'),
          ('Depósitos, lotes y stock histórico', r'Deposito|Lote|CantHist|HistCant|HistTotal|MoviStock|ProductoEntrada|ProductoSalida|Inventario|Transferencia'),
          ('Salud y mascotas (veterinaria / clínica)', r'Paciente|Mascota|Internacion|AnalisisClinico|Procedimientos'),
          ('Gastronomía', r'Mesa|Cocina|Comanda'),
          ('Transporte y vehículos', r'Viaje|Itinerario|Vehi|Movil'),
          ('Agro (estancias, ganado)', r'Estancia|Raza|Propietario'),
          ('Educación', r'Alumno|Grado|Periodo|Planes'),
          ('Servicio técnico', r'ReciboEquipo|Tecnico|TrabajoRealizado'),
          ('Compras, órdenes e importación', r'OrdenCompra|OrdenPago|Importacion|Compras|Nesecidad|ProveedorProductoCosto'),
          ('Ventas y cobranzas ampliadas', r'FacturaCliente|PagoCliente|Cuota|Cheque|Tarjeta|TipoPago|Resumen|Cotizacion|Prestamo|SolicitudCredito|LibroBanco|CuentaBancaria|CuentaCorriente|Cobros|Egreso|Arqueo|Aviso|Consumo|Ventas'),
          ('Productos ampliados', r'Producto|TipoPrecio|Unidad|NroDesdeNroHasta|Produccion|Combo|Compuesto'),
          ('Clientes ampliados', r'Cliente|Contador|Funcionarios|Ciudad|NS$')]
grupos = collections.OrderedDict((g, []) for g, _ in GRUPOS)
grupos['Otros'] = []
for x in ausentes:
    for g, p in GRUPOS:
        if re.search(p, x):
            grupos[g].append(x)
            break
    else:
        grupos['Otros'].append(x)
cols_ref = cad['columnas_referenciadas']
cols_exist = {(c['tabla'], c['columna']) for t in cols for c in cols[t]}
cols_faltan = sorted(k for k in cols_ref if k.split('.')[0] in existentes and tuple(k.split('.', 1)) not in cols_exist)
escribir(V / '05_ejecutable' / 'brecha-exe-vs-base.md', {
    'id': 'PV-EXE-BRECHA', 'titulo': 'Brecha entre el exe de 2026 y la base de 2022', 'tipo': 'analisis', 'nivel': 2,
    'estado_conocimiento': 'VERIFICADA', 'confianza': 'alta',
    'resumen': f'El exe nombra hasta {len(ausentes)} tablas/vistas ausentes en la base (más {len(formularios_ref)} nombres que son de formularios) y {len(cols_faltan)} columnas inexistentes; {len(no_ref)} objetos de la base no aparecen en el exe.',
    'fuentes': ['05_ejecutable/_extraccion/exe_cadenas.md', '04_datos/_extraccion/objetos.md'], 'tags': ['puntov/exe', 'puntov/datos', 'riesgo']},
    f"""
# Brecha entre el exe (compilado en nov/2026) y la base (respaldo de jun/2022)

**Método (VERIFICADO):** se extrajeron todos los identificadores `T_*`, `M_*`, `S_*`, `V_*` de las cadenas del exe y se compararon con los objetos de la base montada. Es una **cota superior**: una cadena puede pertenecer a código que nunca se ejecuta para este cliente.

| Medida | Valor |
|---|---|
| Identificadores distintos en el exe | {len(ref_exe)} |
| Presentes en la base | {len([x for x in ref_exe if x in existentes])} |
| Nombres que coinciden con formularios del exe (no se cuentan como objetos de base) | {len(formularios_ref)} |
| Ausentes en la base (cota superior) | **hasta {len(ausentes)}** |
| Variantes de mayúsculas o plural de objetos existentes | {len(variantes)} |
| Columnas `dbo.Tabla.Columna` citadas que no existen | {len(cols_faltan)} |
| Objetos de la base que el exe no nombra | {len(no_ref)} |

## Interpretación
- **INFERIDA (alta):** el exe es **genérico y multirrubro**. Atiende veterinarias, clínicas, gastronomía, transporte, agro, educación y servicio técnico, y prende o apaga funciones según `aBase.ini` y los datos ([[configuracion-abase-ini]], [[rubros-no-usados]]).
- **INFERIDA (alta):** la cifra es una **cota superior**. Los {len(formularios_ref)} nombres de formularios del exe que coinciden con el patrón ya se descontaron. Algunos de los restantes pueden pertenecer a código que este cliente nunca ejecuta.
- **INFERIDA (alta):** el exe incorporó módulos posteriores a 2022, como RG 90, factura electrónica, depósitos y cotizaciones. Si se conecta a esta base vieja, esos módulos fallan o muestran «SOPORTE TECNICO REQUERIDO…».
- **VERIFICADA:** el exe trae su propia migración parcial (71 `CREATE VIEW`, 7 `CREATE TABLE`, 3 `ALTER TABLE`; ver [[sql-embebido]]), pero no alcanza para crear todo lo que falta.
- **DECLARADA en el exe:** las vistas `V_Ventas18082025` y `V_Compras18082025` llevan una fecha (18/08/2025) en el nombre. Es evidencia de trabajo del proveedor en 2025.
- Los objetos de la base que el exe no nombra probablemente los usan los informes `.rpt` ([[informes-crystal]]).

## Ausentes en la base, por grupo
{chr(10).join(f'- **{g}** ({len(v)}): ' + ', '.join(f'`{x}`' for x in v) for g, v in grupos.items() if v)}

## Nombres de formularios del exe que coinciden con el patrón (descontados)
{', '.join(f'`{x}`' for x in formularios_ref) or '—'}

## Variantes de nombre (mayúsculas o plural)
{', '.join(f'`{x}`' for x in variantes) or '—'}

## Columnas citadas por el exe que no existen en tablas presentes
{', '.join(f'`{x}`' for x in cols_faltan) or '—'}

## Objetos de la base que el exe no nombra
{', '.join(ref_vista(x, tabla=False) for x in no_ref)}
""")

# ------------------------------------------------------------------ SQL embebido
ddl = cad['sql_ddl']
dml = cad['sql_dml']
verbos = collections.Counter(re.match(r'\s*(\w+)', x['texto']).group(1).upper() for x in dml if re.match(r'\s*\w+', x['texto']))
peligrosas = [x for x in ddl + dml if re.search(r'(?i)\b(DROP\s+DATABASE|CREATE\s+DATABASE|RESTORE\s+DATABASE|BACKUP\s+DATABASE|TRUNCATE|DELETE\s+FROM|DELETE\s+\[)', x['texto'])]
concatenadas = [x for x in dml if re.search(r"=\s*'?\s*$", x['texto'].rstrip()) and re.search(r'(?i)where', x['texto'])]
escribir(V / '05_ejecutable' / 'sql-embebido.md', {
    'id': 'PV-EXE-SQL', 'titulo': 'SQL embebido en el ejecutable', 'tipo': 'analisis', 'nivel': 3, 'modulos': ['administracion'],
    'estado_conocimiento': 'VERIFICADA', 'confianza': 'alta',
    'resumen': f'{len(ddl)} sentencias DDL (migración parcial de vistas y tablas) y {len(dml)} fragmentos DML armados por concatenación; {len(peligrosas)} operaciones destructivas.',
    'fuentes': ['05_ejecutable/_extraccion/exe_cadenas.md'], 'tags': ['puntov/exe', 'sql', 'seguridad']},
    f"""
# SQL embebido en `PuntoV.exe`

- **VERIFICADA:** {len(ddl)} fragmentos DDL y {len(dml)} fragmentos DML. Verbos DML: {', '.join(f'{k} {v}' for k, v in verbos.most_common(12))}.
- **VERIFICADA:** el SQL se arma **concatenando texto**. Hay {len(concatenadas)} fragmentos que terminan en `= '` o `=` esperando un valor, por ejemplo el login: `… WHERE IdUsuario = ` + `… AND ClaveSeguridad = '`.
- **INFERIDA (alta):** por la concatenación es **posible la inyección SQL**, incluida la del login. No se probó en ejecución porque el exe no arranca. Ver [[seguridad]] y [[registro-de-riesgos]] R-006.
- Las cadenas se redactaron: contraseñas, IPs, correos y números largos quedan como `[REDACTADO]`.

## Operaciones destructivas o de administración ({len(peligrosas)})
{chr(10).join(f"- `{x['off']}` {esc(x['texto'][:180])}" for x in peligrosas[:60])}

## DDL: migraciones que el exe aplica por su cuenta
{chr(10).join(f"- `{x['off']}` {esc(re.sub(r'\s+', ' ', x['texto'])[:160])}" for x in ddl)}
""")

# ------------------------------------------------------------------ API y componentes
por_lib = collections.defaultdict(set)
for d in exe['declares']:
    por_lib[(d['libreria'] or '?').lower().replace('.dll', '')].add(d['funcion'])
PROPOSITO_API = {'advapi32': 'Leer y escribir el registro de Windows (configuración y, probablemente, activación).',
                 'avicap32': 'Capturar video de la cámara web (fotos de presupuestos o recepción de equipos).',
                 'gdi32': 'Captura y manejo de imágenes de pantalla.', 'gdiplus': 'Cargar y guardar imágenes (JPG/PNG), QR.',
                 'msvfw32': 'Dibujar cuadros de video (cámara).', 'kernel32': 'Memoria, nombre del equipo y número de serie del disco (GetVolumeInformationA).',
                 'ole32': 'Flujos COM para imágenes.', 'oleaut32': 'Colores OLE.', 'olepro32': 'Crear imágenes OLE.',
                 'user32': 'Ventanas: buscar, posicionar, capturar.', 'wininet': 'HTTP: descargar recursos web (QR, decodificación, consultas).',
                 'msvbvm60': 'Punteros del runtime VB6.'}
filas_api = [f"| `{k}` | {', '.join(sorted(x for x in v if x))} | {PROPOSITO_API.get(k, '—')} |" for k, v in sorted(por_lib.items())]
comps = []
for c in exe['componentes']:
    ocx = next((x for x in c['cadenas'] if re.search(r'(?i)\.ocx$', x)), None)
    progid = next((x for x in c['cadenas'] if re.match(r'^[\w]+\.[\w]+$', x) and not x.lower().endswith('.ocx')), None)
    comps.append(f"| `{ocx or 'interno'}` | `{progid or '—'}` |")
escribir(V / '05_ejecutable' / 'api-y-componentes.md', {
    'id': 'PV-EXE-API', 'titulo': 'API de Windows y componentes ActiveX', 'tipo': 'dependencia', 'nivel': 3,
    'estado_conocimiento': 'VERIFICADA', 'confianza': 'alta',
    'resumen': f"{len(exe['declares'])} Declares de API en {len(por_lib)} librerías y {len(exe['componentes'])} referencias a componentes ActiveX (9 OCX).",
    'fuentes': ['05_ejecutable/_extraccion/exe_estructura.md'], 'tags': ['puntov/exe', 'dependencias']},
    f"""
# API de Windows y componentes ActiveX

## Declares de API ({len(exe['declares'])}) — VERIFICADO por la tabla externa del proyecto VB6
| Librería | Funciones | Uso probable (INFERIDO) |
|---|---|---|
{chr(10).join(filas_api)}

## Componentes ActiveX referenciados ({len(exe['componentes'])}) — VERIFICADO por la tabla de componentes de la cabecera VB6
| Archivo | ProgID |
|---|---|
{chr(10).join(comps)}

Estado en la PC de análisis y cómo instalarlos: [[dependencias-y-ejecucion]].
""")

# ------------------------------------------------------------------ mensajes relevantes
clave = re.compile(r'(?i)soporte|urgente|no funcionar|activ|licen|venc|bloque|copia de seguridad|backup|restaur|elimin|vaciar|dnit|sifen|electr|timbrad|inutiliz|caja|arqueo|stock|seguro de')
msgs = []
vistos = set()
for x in cad['mensajes']:
    t = re.sub(r'\s+', ' ', x['texto']).strip()
    if clave.search(t) and t not in vistos and len(t) < 260:
        vistos.add(t)
        msgs.append(f"- `{x['off']}` {esc(t)}")
escribir(V / '05_ejecutable' / 'mensajes-relevantes.md', {
    'id': 'PV-EXE-MSG', 'titulo': 'Mensajes relevantes del ejecutable', 'tipo': 'evidencia', 'nivel': 4,
    'estado_conocimiento': 'VERIFICADA', 'confianza': 'alta',
    'resumen': f'{len(msgs)} mensajes de usuario filtrados por tema (soporte, activación, borrados, fiscal, caja, stock) de {len(cad["mensajes"])} totales.',
    'fuentes': ['05_ejecutable/_extraccion/exe_cadenas.md'], 'tags': ['puntov/exe', 'evidencia']},
    f"""
# Mensajes relevantes del ejecutable

Filtro: soporte, urgencias, activación y licencia, vencimientos, bloqueos, respaldo, eliminación, temas fiscales (DNIT, SIFEN, timbrado, inutilización), caja y stock.
El texto está redactado. El offset sirve para ubicar el mensaje en el binario.

{chr(10).join(msgs[:250])}
""")

escribir_md_datos(V / 'estado' / 'relaciones_generadas.md', meta_datos('PV-EST-RELACIONES', 'Relaciones generadas', f'{len(relaciones)} relaciones (FK declaradas, FK inferidas y lecturas de vistas) que usa el grafo.', GEN), 'json', json.dumps(relaciones, ensure_ascii=False))
print('tablas', len(filas), '| vistas', len(vistas), '| objetos', len(exe['objetos']), '| informes', len(rpts),
      '| ausentes', len(ausentes), '| formularios', len(formularios_ref), '| columnas faltantes', len(cols_faltan), '| peligrosas', len(peligrosas),
      '| mensajes', len(msgs), '| relaciones', len(relaciones), '| menú', len(items))
````
