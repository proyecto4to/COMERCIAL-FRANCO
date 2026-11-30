---
id: "PV-HERR-construir_grafo"
titulo: "Herramienta construir_grafo"
tipo: "herramienta"
nivel: 4
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Construye el grafo de conocimiento (nodos, aristas con estado y evidencia, grados de impacto) en 08_grafo/grafo-datos.md."
tags: ["puntov/herramienta"]
actualizado: "2026-11-29"
---

# Herramienta `construir_grafo`

Construye el grafo de conocimiento (nodos, aristas con estado y evidencia, grados de impacto) en 08_grafo/grafo-datos.md.

```text
Construye el grafo de conocimiento de la bóveda (08_grafo/grafo-datos.md).

Uso (con el lanzador de la sección «Ejecutar»): construir_grafo.md <ruta_PROJECT_VAULT>

Nodos: artefactos, base, módulos, tablas, vistas, objetos del exe, componentes, librerías API, riesgos y notas.
Aristas con tipo semántico, estado de conocimiento, confianza y evidencia. Solo escribe 08_grafo/grafo-datos.md.
```

## Ejecutar
Desde la carpeta `PROJECT_VAULT` (PowerShell o Git Bash):

```text
python -I -c "import re,sys;p=sys.argv[1];sys.argv=sys.argv[1:];t=open(p,encoding='utf-8').read();m=re.search(r'(\x60{3,})python\n(.*?)\n\1(\n|$)',t,re.S);exec(compile(m.group(2),p,'exec'))" herramientas/construir_grafo.md .
```

El lanzador extrae el bloque `python` de esta nota y lo ejecuta en modo aislado (`-I`). `sys.argv` recibe los argumentos como si fuera un script normal.

Ver también [[mantenimiento-de-la-boveda]].

## Código

````python
"""Construye el grafo de conocimiento de la bóveda (08_grafo/grafo-datos.md).

Uso (con el lanzador de la sección «Ejecutar»): construir_grafo.md <ruta_PROJECT_VAULT>

Nodos: artefactos, base, módulos, tablas, vistas, objetos del exe, componentes, librerías API, riesgos y notas.
Aristas con tipo semántico, estado de conocimiento, confianza y evidencia. Solo escribe 08_grafo/grafo-datos.md.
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
DX, EX = V / '04_datos' / '_extraccion', V / '05_ejecutable' / '_extraccion'
nodos, aristas = {}, []


def nodo(nid, tipo, nombre, **props):
    nodos.setdefault(nid, {'id': nid, 'tipo': tipo, 'nombre': nombre, **props})


def arista(o, d, tipo, estado='VERIFICADA', confianza='alta', evidencia=''):
    aristas.append({'origen': o, 'destino': d, 'tipo': tipo, 'estado': estado, 'confianza': confianza, 'evidencia': evidencia})


def leer(n):
    return leer_csv_md(DX / f'{n}.md')


# --- artefactos y base
ART = {'art:exe': 'PuntoV.exe', 'art:rar': 'BaseDeDatos.rar', 'art:ini': 'aBase.ini',
       'art:ini-local': 'Sin confirmar 484255.crdownload', 'art:ini-remoto': 'Sin confirmar 513077.crdownload',
       'art:repo': 'COMERCIAL-FRANCO/ (git)', 'art:prototipo': 'HTML_FRANCO/Caja Comercial Franco.html'}
for k, v in ART.items():
    nodo(k, 'artefacto', v)
nodo('bd:PUNTOV', 'base_de_datos', 'PUNTOV (SQL Server, respaldo 2022-06-11)')
arista('art:rar', 'bd:PUNTOV', 'contiene', evidencia='7-Zip: PUNTOV_Data.MDF / PUNTOV_Log.LDF')
for k in ('art:ini', 'art:ini-local', 'art:ini-remoto'):
    arista(k, 'bd:PUNTOV', 'configura_conexion', evidencia='claves SERVIDOR/CATALOG')
arista('art:exe', 'art:ini', 'lee_configuracion', evidencia='cadena \\aBase.ini @0x794d8')
arista('art:exe', 'bd:PUNTOV', 'se_conecta', evidencia='cadenas Provider=… Initial Catalog=PUNTOV')
arista('art:repo', 'art:exe', 'versiona', evidencia='git ls-tree HEAD')
arista('art:repo', 'art:rar', 'versiona', evidencia='git ls-tree HEAD')
arista('art:repo', 'art:ini-remoto', 'versiona', evidencia='git ls-tree HEAD')
nodo('ext:DAVORIO', 'servidor_externo', 'SQL Server remoto ajeno (base DAVORIO, IP redactada)')
arista('art:exe', 'ext:DAVORIO', 'credencial_embebida', evidencia='PuntoV.exe@0xae050')
nodo('ext:servicios-web', 'servicio_externo', 'api.qrserver.com · zxing.org · wa.me')
arista('art:exe', 'ext:servicios-web', 'usa_http', evidencia='exe_cadenas.md → urls')

# --- módulos
mapa = leer_json_md(V / '08_grafo' / 'modulos.md')
for m in mapa['modulos']:
    nodo(f"mod:{m['id']}", 'modulo', m['nombre'], nota=m['nota'])

# --- tablas, vistas, relaciones
filas = {r['tabla']: int(r['filas']) for r in leer('filas')}
vistas = sorted({r['nombre'] for r in leer('modulos_sql') if r['tipo'] == 'V'})
for t, n in filas.items():
    nodo(f'tab:{t}', 'tabla', t, filas=n, nota=f'04_datos/tablas/PV-TAB-{t}.md')
    arista('bd:PUNTOV', f'tab:{t}', 'contiene', evidencia='filas.md')
for v in vistas:
    nodo(f'vis:{v}', 'vista', v, nota=f'04_datos/vistas/PV-VIS-{v}.md')
    arista('bd:PUNTOV', f'vis:{v}', 'contiene', evidencia='objetos.md')


def ref(nombre):
    return f'tab:{nombre}' if nombre in filas else f'vis:{nombre}'


for o, d, tipo, col in leer_json_md(V / 'estado' / 'relaciones_generadas.md'):
    if tipo == 'lee':
        arista(f'vis:{o}', ref(d), 'lee', evidencia='sql_expression_dependencies + definición')
    elif tipo == 'FK declarada':
        arista(f'tab:{o}', f'tab:{d}', 'referencia_fk', evidencia=f'claves_foraneas.md ({col})')
    else:
        arista(f'tab:{o}', f'tab:{d}', 'referencia_implicita', 'INFERIDA', 'media', f'columna {col} = PK destino')

for m in mapa['modulos']:
    for t in filas:
        if re.match(m['tablas'] or '^$', t):
            arista(f"mod:{m['id']}", f'tab:{t}', 'incluye', 'INFERIDA', 'alta', 'modulos.md')
    for v in vistas:
        if re.match(m['vistas'] or '^$', v):
            arista(f"mod:{m['id']}", f'vis:{v}', 'incluye', 'INFERIDA', 'alta', 'modulos.md')

# --- ejecutable
exe = leer_json_md(EX / 'exe_estructura.md')
cad = leer_json_md(EX / 'exe_cadenas.md')
TIPOS = {'0x18083': 'formulario', '0x180c3': 'formulario', '0x18001': 'modulo_codigo', '0x118003': 'clase', '0x1da003': 'control_usuario'}
for o in exe['objetos']:
    n = o['nombre']
    nodo(f'obj:{n}', TIPOS.get(o['tipo_flags'], 'objeto'), n, controles=len(o['controles']),
         procedimientos=o['metodos_declarados'], nota=f'05_ejecutable/objetos/PV-OBJ-{n}.md')
    arista('art:exe', f'obj:{n}', 'contiene', evidencia='exe_estructura.md')
    if n in filas:
        arista(f'obj:{n}', f'tab:{n}', 'opera_sobre', 'INFERIDA', 'alta', 'mismo nombre formulario/tabla')
    for m in mapa['modulos']:
        if re.match(m['objetos'] or '^$', n):
            arista(f"mod:{m['id']}", f'obj:{n}', 'incluye', 'INFERIDA', 'alta', 'modulos.md')
for c in exe['componentes']:
    ocx = next((x for x in c['cadenas'] if x.lower().endswith('.ocx')), None)
    if ocx:
        nodo(f'ocx:{ocx.lower()}', 'componente', ocx)
        arista('art:exe', f'ocx:{ocx.lower()}', 'requiere', evidencia='tabla de componentes VB6')
for d in exe['declares']:
    lib = (d['libreria'] or '?').lower().replace('.dll', '')
    nodo(f'api:{lib}', 'libreria_api', lib)
    if not any(a['origen'] == 'art:exe' and a['destino'] == f'api:{lib}' for a in aristas):
        arista('art:exe', f'api:{lib}', 'llama_api', evidencia='tabla externa VB6 (Declare)')
for t, n in cad['tablas_referenciadas'].items():
    if t in filas or t in vistas:
        arista('art:exe', ref(t), 'referencia_sql', evidencia=f'{n} cadenas')

# --- riesgos (curado; ver 09_riesgos/registro-de-riesgos.md)
RIESGOS = {
    'R-001': ('Credencial sa embebida', ['art:exe', 'ext:DAVORIO']), 'R-002': ('Credenciales de terceros en archivo y git', ['art:ini-remoto', 'art:repo']),
    'R-003': ('Claves débiles en texto plano', ['tab:S_Usuario']), 'R-004': ('Contraseña Access embebida', ['art:exe']),
    'R-005': ('SQL Server expuesto con sa', ['art:ini-remoto', 'bd:PUNTOV']), 'R-006': ('Inyección SQL', ['art:exe', 'obj:AccesoLogin']),
    'R-007': ('Operaciones destructivas en menú', ['obj:MenuPrin']), 'R-008': ('Borrado en vez de anulación', ['tab:S_RegistroBorrado', 'tab:T_FacturaCliente']),
    'R-009': ('TLS sin validar', ['art:ini']), 'R-010': ('Pila obsoleta', ['ocx:gridex20.ocx', 'ocx:crystl32.ocx', 'art:exe']),
    'R-011': ('Componentes faltantes', ['ocx:comdlg32.ocx', 'ocx:gridex20.ocx', 'ocx:crystl32.ocx']), 'R-012': ('Base desactualizada', ['bd:PUNTOV']),
    'R-013': ('Datos personales en OneDrive/GitHub', ['art:rar', 'art:repo', 'tab:M_Cliente']), 'R-014': ('Redistribución de software ajeno', ['art:repo', 'art:exe']),
    'R-015': ('Calidad de datos', ['tab:T_FacturaProveedorDetalle', 'tab:M_Producto', 'tab:T_FacturaCliente']),
    'R-016': ('Dependencia de proveedor', ['art:exe']), 'R-017': ('Licencia atada al equipo', ['art:exe'])}
for rid, (nombre, afectados) in RIESGOS.items():
    nodo(f'rsk:{rid}', 'riesgo', f'{rid} {nombre}', nota='09_riesgos/registro-de-riesgos.md')
    for a in afectados:
        if a in nodos:
            arista(f'rsk:{rid}', a, 'afecta', evidencia='registro-de-riesgos.md')

# --- notas y enlaces
basenames = {}
for p in V.rglob('*.md'):
    rel = p.relative_to(V).as_posix()
    if '_extraccion' in p.parts or rel.startswith('estado/') or rel in ('08_grafo/grafo-datos.md', '08_grafo/modulos.md', 'CONTEXT_INDEX_DATOS.md'):
        continue
    basenames[p.stem] = rel
    nodo(f'nota:{rel}', 'nota', p.stem)
for stem, rel in basenames.items():
    texto = sin_codigo((V / rel).read_text(encoding='utf-8'))
    for destino in set(re.findall(r'\[\[([^\]|\\#]+)', texto)):
        if destino in basenames and basenames[destino] != rel:
            arista(f'nota:{rel}', f'nota:{basenames[destino]}', 'enlaza', evidencia='wikilink')
for nid, n in list(nodos.items()):
    if n.get('nota') and f"nota:{n['nota']}" in nodos:
        arista(f"nota:{n['nota']}", nid, 'documenta', evidencia='frontmatter/nombre')

# --- grados (impacto de un cambio)
entrada, salida = collections.Counter(), collections.Counter()
for a in aristas:
    salida[a['origen']] += 1
    entrada[a['destino']] += 1
for nid, n in nodos.items():
    n['grado_entrada'] = entrada[nid]
    n['grado_salida'] = salida[nid]

escribir_md_datos(V / '08_grafo' / 'grafo-datos.md', meta_datos('PV-GRAFO-DATOS', 'Grafo de conocimiento: datos', f'{len(nodos)} nodos y {len(aristas)} aristas con tipo, estado y evidencia. Representación programática de [[GRAFO]].', 'herramientas/construir_grafo.md'), 'json', json.dumps({
    'generado': datetime.datetime.now().isoformat(timespec='seconds'),
    'descripcion': 'Grafo de conocimiento de PuntoV/Comercial Franco. Aristas con estado y evidencia. Ver 08_grafo/GRAFO.md.',
    'estadisticas': {'nodos': len(nodos), 'aristas': len(aristas),
                     'nodos_por_tipo': dict(collections.Counter(n['tipo'] for n in nodos.values())),
                     'aristas_por_tipo': dict(collections.Counter(a['tipo'] for a in aristas)),
                     'top_dependidos': [{'id': n['id'], 'grado_entrada': n['grado_entrada']} for n in sorted(
                         (n for n in nodos.values() if n['tipo'] in ('tabla', 'vista')), key=lambda n: -n['grado_entrada'])[:15]]},
    'nodos': list(nodos.values()), 'aristas': aristas}, ensure_ascii=False, indent=1))
print(json.dumps({'nodos': len(nodos), 'aristas': len(aristas)}, ensure_ascii=False))
print('por tipo de nodo:', dict(collections.Counter(n['tipo'] for n in nodos.values())))
print('por tipo de arista:', dict(collections.Counter(a['tipo'] for a in aristas)))
top = sorted((n for n in nodos.values() if n['tipo'] in ('tabla', 'vista')), key=lambda n: -n['grado_entrada'])[:8]
print('más dependidos:', [(n['nombre'], n['grado_entrada']) for n in top])
````
