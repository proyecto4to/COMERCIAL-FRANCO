---
id: "PV-HERR-extraer_exe"
titulo: "Herramienta extraer_exe"
tipo: "herramienta"
nivel: 4
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Extrae sin ejecutarlo la estructura de PuntoV.exe (VB6) y sus cadenas clasificadas y redactadas."
tags: ["puntov/herramienta"]
actualizado: "2026-11-29"
---

# Herramienta `extraer_exe`

Extrae sin ejecutarlo la estructura de PuntoV.exe (VB6) y sus cadenas clasificadas y redactadas.

```text
Extrae la estructura de un ejecutable Visual Basic 6 (PE32) SIN ejecutarlo.

Uso (con el lanzador de la sección «Ejecutar»): extraer_exe.md <ruta_PuntoV.exe> <carpeta_salida>

Genera en <carpeta_salida>:
  exe_estructura.md  cabeceras PE/VB6, objetos (formularios, módulos, clases), métodos,
                       controles por objeto, Declares de API, componentes externos y datos de formularios.
  exe_cadenas.md     cadenas clasificadas (SQL, mensajes, rutas, URLs, reportes, tablas y columnas
                       referenciadas), ya REDACTADAS. Las cadenas sin clasificar solo se cuentan.

Seguridad: es de solo lectura sobre el exe, escribe únicamente en <carpeta_salida> y redacta
contraseñas, IPs y correos antes de guardar nada.
```

## Ejecutar
Desde la carpeta `PROJECT_VAULT` (PowerShell o Git Bash):

```text
python -I -c "import re,sys;p=sys.argv[1];sys.argv=sys.argv[1:];t=open(p,encoding='utf-8').read();m=re.search(r'(\x60{3,})python\n(.*?)\n\1(\n|$)',t,re.S);exec(compile(m.group(2),p,'exec'))" herramientas/extraer_exe.md ../PuntoV.exe 05_ejecutable/_extraccion
```

El lanzador extrae el bloque `python` de esta nota y lo ejecuta en modo aislado (`-I`). `sys.argv` recibe los argumentos como si fuera un script normal.

Ver también [[mantenimiento-de-la-boveda]].

## Código

````python
"""Extrae la estructura de un ejecutable Visual Basic 6 (PE32) SIN ejecutarlo.

Uso (con el lanzador de la sección «Ejecutar»): extraer_exe.md <ruta_PuntoV.exe> <carpeta_salida>

Genera en <carpeta_salida>:
  exe_estructura.md  cabeceras PE/VB6, objetos (formularios, módulos, clases), métodos,
                       controles por objeto, Declares de API, componentes externos y datos de formularios.
  exe_cadenas.md     cadenas clasificadas (SQL, mensajes, rutas, URLs, reportes, tablas y columnas
                       referenciadas), ya REDACTADAS. Las cadenas sin clasificar solo se cuentan.

Seguridad: es de solo lectura sobre el exe, escribe únicamente en <carpeta_salida> y redacta
contraseñas, IPs y correos antes de guardar nada.
"""
import json
import pathlib
import re
import struct
import sys
import hashlib
import datetime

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


REDACCIONES = [
    (re.compile(r'(?i)((?:jet oledb:)?(?:database\s+)?password|pwd|bdpw)\s*=\s*[^;\'"\s]*'), r'\1=[REDACTADO]'),
    (re.compile(r'\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b'), '[IP-REDACTADA]'),
    (re.compile(r'[\w.+-]+@[\w-]+\.[\w.]+'), '[EMAIL-REDACTADO]'),
    (re.compile(r'(?<!\d)\d{9,}(?!\d)'), '[NUMERO-REDACTADO]'),
    (re.compile(r'(?<!\d)09\d{2}[\s-]?\d{2,3}[\s-]?\d{2,3}[\s-]?\d{2,3}(?!\d)'), '[TELEFONO-REDACTADO]'),
]


def redactar(s):
    for patron, reemplazo in REDACCIONES:
        s = patron.sub(reemplazo, s)
    return s


FUENTES = {'MS Sans Serif', 'Tahoma', 'Arial', 'Verdana', 'Courier New', 'Times New Roman', 'MS Serif',
           'Microsoft Sans Serif', 'Arial Black', 'Calibri', 'Segoe UI', 'Lucida Console', 'Comic Sans MS'}
PERMITIDOS = re.compile(r"^[A-Za-zÁÉÍÓÚÑÜáéíóúñü0-9 .,:;()/%#&+\-?¿!¡'\"*=_\[\]°ºª$]+$")


def es_texto_interfaz(t):
    """Heurística para separar textos de pantalla (captions, nombres de control) del ruido binario."""
    t = t.strip()
    if len(t) < 3 or t.rstrip(';\')"`') in FUENTES or not PERMITIDOS.match(t):
        return False
    letras = sum(ch.isalpha() for ch in t)
    if letras < 3 or letras / len(t) < 0.55:
        return False
    if not re.search(r'[AEIOUaeiouÁÉÍÓÚáéíóú]', t):
        return False
    if re.fullmatch(r'(.)\1{2,}.*|.*(.)\2{3,}.*', t):  # 'www', 'fffff`'
        return False
    if re.fullmatch(r'[A-Z]{2,4}', t) and t not in {'IVA', 'RUC', 'CDC', 'OK'}:
        return False
    return True


def main():
    exe = pathlib.Path(sys.argv[1])
    salida = pathlib.Path(sys.argv[2])
    salida.mkdir(parents=True, exist_ok=True)
    d = exe.read_bytes()

    u16 = lambda o: struct.unpack_from('<H', d, o)[0]
    u32 = lambda o: struct.unpack_from('<I', d, o)[0]

    # ---------- PE ----------
    pe = u32(0x3C)
    nsec, ts = u16(pe + 6), u32(pe + 8)
    sizeopt = u16(pe + 20)
    opt = pe + 24
    entry, imagebase = u32(opt + 16), u32(opt + 28)
    secciones = []
    s = opt + sizeopt
    for _ in range(nsec):
        nombre = d[s:s + 8].rstrip(b'\0').decode('latin1')
        vsz, va, rsz, rptr = struct.unpack_from('<IIII', d, s + 8)
        secciones.append({'nombre': nombre, 'va': va, 'vsize': vsz, 'raw_ptr': rptr, 'raw_size': rsz})
        s += 40

    def off(vaddr):
        if not vaddr:
            return None
        rva = vaddr - imagebase
        for sec in secciones:
            if sec['va'] <= rva < sec['va'] + max(sec['vsize'], sec['raw_size']):
                o = rva - sec['va']
                return sec['raw_ptr'] + o if o < sec['raw_size'] else None
        return None

    def cstr(vaddr, maxlen=512):
        o = off(vaddr)
        if o is None:
            return None
        fin = d.find(b'\0', o, o + maxlen)
        return d[o:fin].decode('cp1252', 'replace') if fin != -1 else None

    def guid(vaddr):
        o = off(vaddr)
        if o is None:
            return None
        a, b, c = struct.unpack_from('<IHH', d, o)
        r = d[o + 8:o + 16]
        return '{%08X-%04X-%04X-%s-%s}' % (a, b, c, r[:2].hex().upper(), r[2:].hex().upper())

    # ---------- Cabecera VB6 ----------
    eo = off(imagebase + entry)
    if d[eo] == 0x68:  # push VBHeader ; call ThunRTMain
        vbh_va = u32(eo + 1)
    else:
        vbh_va = imagebase + d.find(b'VB5!')  # respaldo aproximado
    vbh = off(vbh_va)
    assert d[vbh:vbh + 4] == b'VB5!', 'No es un ejecutable VB5/VB6'

    def hstr(campo):
        o = u32(vbh + campo)
        if not o:
            return None
        fin = d.find(b'\0', vbh + o)
        return d[vbh + o:fin].decode('cp1252', 'replace')

    proj_info = off(u32(vbh + 0x30))
    form_count, comp_count = u16(vbh + 0x44), u16(vbh + 0x46)
    gui_va, comp_va = u32(vbh + 0x4C), u32(vbh + 0x50)

    ruta_raw = d[proj_info + 0x24:proj_info + 0x24 + 528]
    if len(ruta_raw) > 1 and ruta_raw[1] == 0:
        ruta = ruta_raw.decode('utf-16le', 'ignore').split('\0')[0]
    else:
        ruta = ruta_raw.split(b'\0')[0].decode('cp1252', 'replace')

    cabecera = {
        'archivo': exe.name,
        'tamano_bytes': len(d),
        'sha256': hashlib.sha256(d).hexdigest(),
        'pe_timestamp_utc': datetime.datetime.fromtimestamp(ts, datetime.timezone.utc).isoformat(),
        'image_base': hex(imagebase),
        'entry_point_rva': hex(entry),
        'secciones': secciones,
        'vb_header_va': hex(vbh_va),
        'vb_runtime_build': u16(vbh + 4),
        'vb_lenguaje_dll': d[vbh + 6:vbh + 20].split(b'\0')[0].decode('latin1'),
        'vb_lcid': u32(vbh + 0x24),
        'sub_main_va': hex(u32(vbh + 0x2C)),
        'formularios_gui': form_count,
        'componentes_externos': comp_count,
        'nombre_exe': hstr(0x58),
        'titulo_proyecto': hstr(0x5C),
        'archivo_ayuda': hstr(0x60),
        'nombre_proyecto': hstr(0x64),
        'codigo_nativo': u32(proj_info + 0x20) != 0,
        'ruta_informacion_proyecto': ruta,
    }

    # ---------- Tabla de objetos ----------
    ot = off(u32(proj_info + 4))
    total = u16(ot + 0x2A)
    arr = off(u32(ot + 0x30))
    cabecera['objetos_totales'] = total
    cabecera['objetos_compilados'] = u16(ot + 0x2C)
    cabecera['nombre_proyecto_tabla'] = cstr(u32(ot + 0x40))

    ident = re.compile(r'[A-Za-z_][A-Za-z0-9_]{0,63}')

    def controles(va, cantidad):
        co = off(va)
        if co is None or not 0 < cantidad < 3000:
            return [], None
        for paso in (0x28, 0x24):
            for desp in (0x20, 0x1C, 0x24):
                nombres = []
                for k in range(cantidad):
                    p = u32(co + k * paso + desp)
                    t = cstr(p, 128) if p else None
                    if not t or not ident.fullmatch(t):
                        break
                    nombres.append({'nombre': t,
                                    'tipo_guid': guid(u32(co + k * paso + 0x08)),
                                    'eventos_con_codigo': u16(co + k * paso + 0x02)})
                if len(nombres) == cantidad:
                    return nombres, {'paso': hex(paso), 'desplazamiento_nombre': hex(desp)}
        return [], None

    objetos = []
    formato_ctrl = None
    for i in range(total):
        b = arr + i * 0x30
        campos = struct.unpack_from('<12I', d, b)
        info_va, nombre_va, mcount, mnames_va, tipo = campos[0], campos[6], campos[7], campos[8], campos[10]
        metodos = []
        mo = off(mnames_va) if mnames_va and mcount < 20000 else None
        if mo is not None:
            for j in range(mcount):
                p = u32(mo + 4 * j)
                metodos.append(cstr(p, 256) if p else None)
        ctrls = []
        info = off(info_va)
        if tipo & 0x02 and info is not None:
            opcional = info + 0x38
            ctrls, fmt = controles(u32(opcional + 0x24), u32(opcional + 0x20))
            formato_ctrl = formato_ctrl or fmt
        objetos.append({
            'indice': i,
            'nombre': cstr(nombre_va),
            'tipo_flags': hex(tipo),
            'metodos_declarados': mcount,
            'metodos_con_nombre': [m for m in metodos if m],
            'controles': ctrls,
        })
    cabecera['formato_controles_detectado'] = formato_ctrl

    # ---------- Declares de API (tabla externa del ProjectInfo) ----------
    declares, otros_externos = [], {}
    ext_o, ext_n = off(u32(proj_info + 0x234)), u32(proj_info + 0x238)
    if ext_o is not None and ext_n < 5000:
        for i in range(ext_n):
            t, dva = struct.unpack_from('<II', d, ext_o + 8 * i)
            if t == 7 and off(dva) is not None:
                do = off(dva)
                declares.append({'libreria': cstr(u32(do)), 'funcion': cstr(u32(do + 4))})
            else:
                otros_externos[t] = otros_externos.get(t, 0) + 1

    # ---------- Componentes externos (OCX) ----------
    componentes = []
    p = off(comp_va)
    for _ in range(comp_count if p is not None else 0):
        largo = u32(p)
        if not 0 < largo < 0x2000:
            break
        bloque = d[p:p + largo]
        cad = [c.decode('cp1252') for c in re.findall(rb'[\x20-\x7e]{3,}', bloque)]
        cad += [c.decode('utf-16le') for c in re.findall(rb'(?:[\x20-\x7e]\x00){3,}', bloque)]
        componentes.append({'largo': largo, 'cadenas': cad})
        p += largo

    # ---------- Datos de diseño de formularios (tabla GUI) ----------
    formularios = []
    go = off(gui_va)
    punteros = []
    for i in range(form_count if go is not None else 0):
        e = go + i * 0x50
        punteros.append((i, u32(e + 0x48), u32(e + 0x44), u32(e + 0x40)))
    inicios = sorted(off(x[1]) for x in punteros if off(x[1]) is not None)
    for i, fva, campo44, campo40 in punteros:
        fo = off(fva)
        if fo is None:
            continue
        siguientes = [x for x in inicios if x > fo]
        # El último formulario (MDI con íconos) no tiene un "siguiente": se lee hasta 512 KB.
        fin = min(siguientes[0] if siguientes else fo + 0x80000, fo + 0x80000, len(d))
        bloque = d[fo:fin]
        cad = []
        for c in re.findall(rb'[\x20-\x7e\xa1-\xff]{3,}', bloque):
            t = c.decode('cp1252').strip()
            if es_texto_interfaz(t):
                cad.append(redactar(t))
        formularios.append({'indice_gui': i, 'va': hex(fva), 'campo_0x40': campo40, 'campo_0x44': campo44,
                            'nombre': cad[0] if cad else None, 'cadenas': cad[:800]})

    escribir_md_datos(salida / 'exe_estructura.md', meta_datos('PV-EXT-exe_estructura', 'Extracción: estructura de PuntoV.exe', 'Cabeceras PE y VB6, objetos, métodos, controles, Declares, componentes y textos de formularios (redactados).', 'herramientas/extraer_exe.md', tipo='evidencia'), 'json', json.dumps({
        'cabecera': cabecera, 'objetos': objetos, 'declares': declares,
        'otros_externos_por_tipo': otros_externos, 'componentes': componentes,
        'formularios_gui': formularios}, ensure_ascii=False, indent=1))

    # ---------- Cadenas clasificadas ----------
    crudas = []
    for m in re.finditer(rb'[\x20-\x7e]{5,}', d):
        crudas.append((m.start(), 'ascii', m.group().decode('latin1')))
    for m in re.finditer(rb'(?:[\x20-\x7e\xa0-\xff]\x00){4,}', d):
        crudas.append((m.start(), 'utf16', m.group().decode('utf-16le', 'ignore')))
    crudas.sort()

    cat = {k: [] for k in ('sql_ddl', 'sql_dml', 'conexion', 'mensajes', 'rutas_archivos', 'urls',
                           'registro', 'atajos', 'reportes')}
    tablas, columnas = {}, {}
    sin_clasificar = 0
    for o, cod, s in crudas:
        r = redactar(s.strip())
        if not r:
            continue
        for t in re.findall(r'\b([TMSV]_[A-Za-z0-9_]+)', r):
            tablas[t] = tablas.get(t, 0) + 1
        for t, c in re.findall(r'\bdbo\.([TMSV]_[A-Za-z0-9_]+)\.\[?([A-Za-z_][A-Za-z0-9_]*)', r):
            columnas[f'{t}.{c}'] = columnas.get(f'{t}.{c}', 0) + 1
        item = {'off': hex(o), 'cod': cod, 'texto': r}
        u = r.upper()
        if re.match(r'\s*(CREATE|ALTER|DROP)\b', u):
            cat['sql_ddl'].append(item)
        elif re.match(r"\s*(SELECT|INSERT|UPDATE|DELETE|EXEC|BACKUP|RESTORE|CALL EJECUTASQL)\b", u) or \
                re.match(r'\s*(FROM|WHERE|INNER JOIN|LEFT|ORDER BY|GROUP BY|SET)\b', u) and len(r) > 25:
            cat['sql_dml'].append(item)
        elif re.search(r'(?i)provider\s*=|data source\s*=|dsn\s*=|initial catalog', r):
            cat['conexion'].append(item)
        elif re.search(r'(?i)https?://|wa\.me', r):
            cat['urls'].append(item)
        elif re.search(r'(?i)\.rpt\b', r):
            cat['reportes'].append(item)
        elif re.search(r'(?i)^(software|hkey_)', r):
            cat['registro'].append(item)
        elif re.search(r'(?i)^(f\d{1,2}|ctrl\s*\+|alt\s*\+|shift\s*\+)\s*[=:]', r) or re.search(r'(?i)\b(F\d{1,2}|Ctrl \+ \w+)\s*=\s*\w', r):
            cat['atajos'].append(item)
        elif re.search(r'(?i)\.(ini|bmp|jpg|png|ico|exe|dll|ocx|mdb|txt|pdf|xml|json|rar|zip|bak)\b', r) or re.match(r'^\\', r):
            cat['rutas_archivos'].append(item)
        elif cod == 'utf16' and len(r) >= 12 and ' ' in r and re.search(r'[a-záéíóúñ]{3}', r):
            cat['mensajes'].append(item)
        else:
            sin_clasificar += 1

    escribir_md_datos(salida / 'exe_cadenas.md', meta_datos('PV-EXT-exe_cadenas', 'Extracción: cadenas clasificadas de PuntoV.exe', 'Cadenas del exe clasificadas (SQL, mensajes, rutas, URLs, informes, tablas y columnas referenciadas), redactadas.', 'herramientas/extraer_exe.md', tipo='evidencia'), 'json', json.dumps({
        'nota': 'Cadenas redactadas (contraseñas, IPs, correos y números largos). Las no clasificadas no se guardan.',
        'totales': {'cadenas_crudas': len(crudas), 'sin_clasificar_no_guardadas': sin_clasificar,
                    **{k: len(v) for k, v in cat.items()}},
        'tablas_referenciadas': dict(sorted(tablas.items())),
        'columnas_referenciadas': dict(sorted(columnas.items())),
        **cat}, ensure_ascii=False, indent=1))

    # Resumen breve por consola
    tipos = {}
    for ob in objetos:
        tipos[ob['tipo_flags']] = tipos.get(ob['tipo_flags'], 0) + 1
    print(json.dumps({k: cabecera[k] for k in ('pe_timestamp_utc', 'nombre_proyecto', 'titulo_proyecto', 'nombre_exe',
                                                'codigo_nativo', 'objetos_totales', 'formularios_gui',
                                                'componentes_externos', 'ruta_informacion_proyecto',
                                                'formato_controles_detectado')}, ensure_ascii=False))
    print('tipos de objeto:', tipos)
    print('declares:', len(declares), 'otros externos:', otros_externos)
    print('controles totales:', sum(len(o['controles']) for o in objetos),
          '| métodos con nombre:', sum(len(o['metodos_con_nombre']) for o in objetos))
    print('cadenas:', {k: len(v) for k, v in cat.items()}, 'sin clasificar:', sin_clasificar)
    print('tablas referenciadas:', len(tablas), '| columnas referenciadas:', len(columnas))


if __name__ == '__main__':
    main()
````
