---
id: "PV-HERR-extraer_bd"
titulo: "Herramienta extraer_bd"
tipo: "herramienta"
nivel: 4
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Extrae de la base montada (solo SELECT) esquema, SQL, dependencias, perfiles y catálogos sin datos personales, como notas .md con bloques CSV."
tags: ["puntov/herramienta"]
actualizado: "2026-11-29"
---

# Herramienta `extraer_bd`

Extrae de la base montada (solo SELECT) esquema, SQL, dependencias, perfiles y catálogos sin datos personales, como notas .md con bloques CSV.

Parámetros: `-Servidor` (por defecto `.\SQLEXPRESS`), `-Base` (por defecto `PUNTOV`), `-Salida` (obligatorio) y `-FechaCorte` (por defecto hoy; las fechas posteriores se cuentan como sospechosas).

## Ejecutar
Desde la carpeta `PROJECT_VAULT` (PowerShell o Git Bash):

```text
$t = Get-Content -Raw herramientas/extraer_bd.md; $m = [regex]::Match($t, '(?s)(`{3,})powershell\r?\n(.*?)\r?\n\1(\r?\n|$)'); & ([scriptblock]::Create($m.Groups[2].Value)) -Servidor '.\SQLEXPRESS' -Base PUNTOV -Salida '04_datos/_extraccion'
```

Ejecutar en PowerShell 7 desde la carpeta `PROJECT_VAULT`.

Ver también [[mantenimiento-de-la-boveda]].

## Código

````powershell
<#
.SYNOPSIS
  Extrae el esquema, el código SQL y perfiles agregados de la base PUNTOV a notas .md con bloques CSV. SOLO LECTURA.
.DESCRIPTION
  No modifica la base: únicamente ejecuta SELECT sobre vistas de catálogo y tablas.
  No exporta datos personales: de las tablas de clientes/proveedores solo salen conteos y perfiles.
  De S_Usuario solo salen agregados (sin nombres ni claves). De S_Parametro no salen RUC ni teléfonos.
  Los nombres de equipo de los principales que podrían ser nombres de persona se enmascaran.
.EXAMPLE
  Ver la sección «Ejecutar» de herramientas/extraer_bd.md
#>
param(
  [string]$Servidor = '.\SQLEXPRESS',
  [string]$Base = 'PUNTOV',
  [Parameter(Mandatory)][string]$Salida,
  [string]$FechaCorte = (Get-Date).ToString('yyyy-MM-dd')   # fechas posteriores = sospechosas
)
$ErrorActionPreference = 'Stop'
New-Item -ItemType Directory -Force $Salida | Out-Null
$cn = New-Object System.Data.SqlClient.SqlConnection "Server=$Servidor;Database=$Base;Integrated Security=True;TrustServerCertificate=True;Application Name=PROJECT_VAULT-extractor"
$cn.Open()

function Invoke-Consulta([string]$sql) {
  $cmd = $cn.CreateCommand(); $cmd.CommandText = $sql; $cmd.CommandTimeout = 300
  $dt = New-Object System.Data.DataTable
  (New-Object System.Data.SqlClient.SqlDataAdapter $cmd).Fill($dt) | Out-Null
  , $dt
}
$GEN = 'herramientas/extraer_bd.md'
$HOY = (Get-Date).ToString('yyyy-MM-dd')
$DESC = @{
  base = 'Propiedades de la base y del motor'; principales = 'Principales de la base: equipos y cuentas de Windows que la usaron (nombres de persona enmascarados)'
  objetos = 'Catálogo de objetos (tablas, vistas, procedimientos, restricciones) con fechas de creación y modificación'
  columnas = 'Columnas de tablas y vistas con tipo, nulabilidad, identidad y valor por defecto'; indices = 'Índices y claves primarias y únicas'
  claves_foraneas = 'Claves foráneas declaradas'; modulos_sql = 'Definición SQL completa de vistas y procedimientos'
  dependencias = 'Dependencias declaradas por SQL Server (sys.sql_expression_dependencies)'; propiedades_extendidas = 'Propiedades extendidas (diagramas)'
  filas = 'Cantidad de filas por tabla'; completitud = 'Valores no nulos por columna (completitud)'
  perfil_fechas = 'Mínimo, máximo y fechas fuera de rango por columna de fecha'; perfil_codigos = 'Distribución de los códigos cortos (TipoEstado, TipoFactura…)'
  usuarios_agregado = 'Usuarios por tipo, sin nombres'; claves_agregado = 'Distribución de largos de clave, sin nombres ni claves'
  parametros_sin_contacto = 'Parámetros del sistema sin RUC ni teléfonos'
}
function ConvertTo-Fm([string]$s) { $s | ConvertTo-Json -Compress }
function Export-Tabla([System.Data.DataTable]$dt, [string]$nombre) {
  $filas = foreach ($r in $dt.Rows) {
    $o = [ordered]@{}
    foreach ($c in $dt.Columns) { $v = $r[$c]; $o[$c.ColumnName] = if ($v -is [datetime]) { $v.ToString('yyyy-MM-dd HH:mm:ss') } elseif ($v -is [DBNull]) { '' } else { "$v" } }
    [pscustomobject]$o
  }
  $csv = if ($filas) { ($filas | ConvertTo-Csv) -join "`n" } else { ($dt.Columns | ForEach-Object ColumnName) -join ',' }
  $cerca = '```'; while ($csv.Contains($cerca)) { $cerca += '`' }
  $desc = if ($DESC.ContainsKey($nombre)) { $DESC[$nombre] } elseif ($nombre -like 'catalogo_*') { "Contenido del catálogo $($nombre.Substring(9)), sin datos personales" } else { "Extracción $nombre" }
  $res = "$desc ($($dt.Rows.Count) filas)."
  $fm = @('---', "id: $(ConvertTo-Fm "PV-EXT-$nombre")", "titulo: $(ConvertTo-Fm "Extracción: $nombre")", 'tipo: "evidencia"', 'nivel: 4',
          'estado_conocimiento: "VERIFICADA"', 'confianza: "alta"', "resumen: $(ConvertTo-Fm $res)", "generado_por: $(ConvertTo-Fm $GEN)",
          "actualizado: $(ConvertTo-Fm $HOY)", 'tags: ["puntov/datos-maquina"]', '---') -join "`n"
  $md = "$fm`n`n# Extracción: $nombre`n`n$res Evidencia de nivel 4 generada por ``$GEN``. **No editar a mano.**`n`n${cerca}csv`n$csv`n$cerca`n"
  [IO.File]::WriteAllText((Join-Path $Salida "$nombre.md"), $md, [Text.UTF8Encoding]::new($false))
  "{0,-26} {1,6} filas" -f $nombre, $dt.Rows.Count
}

# --- Catálogo -------------------------------------------------------------
Export-Tabla (Invoke-Consulta @"
SELECT DB_NAME() base, d.compatibility_level, d.collation_name, d.recovery_model_desc, d.create_date fecha_adjuntada,
  (SELECT SUM(size)*8/1024 FROM sys.database_files) tamano_mb, @@VERSION motor
FROM sys.databases d WHERE d.name = DB_NAME()
"@) 'base'
$pr = Invoke-Consulta "SELECT name, type_desc, create_date, authentication_type_desc FROM sys.database_principals WHERE type IN ('S','U','G') AND principal_id > 4"
foreach ($r in $pr.Rows) { if ("$($r['name'])" -match '^(?<eq>[^\\]+)\\(?<us>.+)$' -and $Matches['eq'] -notmatch '^(FRANCO|CIATER)') { $r['name'] = $Matches['eq'].Substring(0,1) + '***\' + $Matches['us'] } }
Export-Tabla $pr 'principales'
Export-Tabla (Invoke-Consulta "SELECT o.name nombre, RTRIM(o.type) tipo, o.type_desc, o.create_date, o.modify_date, o.is_ms_shipped, OBJECT_NAME(o.parent_object_id) padre FROM sys.objects o WHERE o.type IN ('U','V','P','TR','FN','IF','TF','F','PK','UQ','D','C') ORDER BY o.type, o.name") 'objetos'
Export-Tabla (Invoke-Consulta @"
SELECT o.name tabla, RTRIM(o.type) tipo_obj, c.column_id, c.name columna, ty.name tipo, c.max_length, c.precision, c.scale,
  c.is_nullable, c.is_identity, c.is_computed, dc.definition valor_defecto
FROM sys.columns c JOIN sys.objects o ON o.object_id = c.object_id
JOIN sys.types ty ON ty.user_type_id = c.user_type_id
LEFT JOIN sys.default_constraints dc ON dc.parent_object_id = c.object_id AND dc.parent_column_id = c.column_id
WHERE o.type IN ('U','V') AND o.is_ms_shipped = 0 ORDER BY o.name, c.column_id
"@) 'columnas'
Export-Tabla (Invoke-Consulta @"
SELECT t.name tabla, i.name indice, i.type_desc, i.is_primary_key, i.is_unique, i.is_unique_constraint, ic.key_ordinal, c.name columna
FROM sys.indexes i JOIN sys.tables t ON t.object_id = i.object_id
JOIN sys.index_columns ic ON ic.object_id = i.object_id AND ic.index_id = i.index_id
JOIN sys.columns c ON c.object_id = ic.object_id AND c.column_id = ic.column_id
WHERE i.type > 0 AND t.is_ms_shipped = 0 ORDER BY t.name, i.name, ic.key_ordinal
"@) 'indices'
Export-Tabla (Invoke-Consulta @"
SELECT fk.name fk, tp.name tabla, cp.name columna, tr.name tabla_ref, cr.name columna_ref, fk.is_disabled, fk.create_date
FROM sys.foreign_keys fk JOIN sys.foreign_key_columns fkc ON fkc.constraint_object_id = fk.object_id
JOIN sys.tables tp ON tp.object_id = fkc.parent_object_id JOIN sys.columns cp ON cp.object_id = fkc.parent_object_id AND cp.column_id = fkc.parent_column_id
JOIN sys.tables tr ON tr.object_id = fkc.referenced_object_id JOIN sys.columns cr ON cr.object_id = fkc.referenced_object_id AND cr.column_id = fkc.referenced_column_id
"@) 'claves_foraneas'
Export-Tabla (Invoke-Consulta "SELECT o.name nombre, RTRIM(o.type) tipo, o.is_ms_shipped, m.definition FROM sys.sql_modules m JOIN sys.objects o ON o.object_id = m.object_id ORDER BY o.type, o.name") 'modulos_sql'
Export-Tabla (Invoke-Consulta "SELECT OBJECT_NAME(d.referencing_id) referenciador, RTRIM(o.type) tipo, d.referenced_entity_name referenciado, d.is_ambiguous FROM sys.sql_expression_dependencies d JOIN sys.objects o ON o.object_id = d.referencing_id WHERE o.is_ms_shipped = 0") 'dependencias'
Export-Tabla (Invoke-Consulta "SELECT OBJECT_NAME(ep.major_id) objeto, COL_NAME(ep.major_id, ep.minor_id) columna, ep.name propiedad, CAST(ep.value AS nvarchar(4000)) valor FROM sys.extended_properties ep WHERE ep.class = 1") 'propiedades_extendidas'
Export-Tabla (Invoke-Consulta "SELECT t.name tabla, SUM(p.rows) filas FROM sys.tables t JOIN sys.partitions p ON p.object_id = t.object_id AND p.index_id IN (0,1) WHERE t.is_ms_shipped = 0 GROUP BY t.name ORDER BY t.name") 'filas'

# --- Perfiles dinámicos (agregados, sin valores personales) -------------------
$cols = Invoke-Consulta "SELECT o.name tabla, c.name columna, ty.name tipo, c.max_length FROM sys.columns c JOIN sys.objects o ON o.object_id=c.object_id JOIN sys.types ty ON ty.user_type_id=c.user_type_id WHERE o.type='U' AND o.is_ms_shipped=0 ORDER BY o.name, c.column_id"
$porTabla = $cols.Rows | Group-Object { $_['tabla'] }
$compl = New-Object System.Data.DataTable; 'tabla','columna','no_nulos','total' | ForEach-Object { [void]$compl.Columns.Add($_) }
$fechas = New-Object System.Data.DataTable; 'tabla','columna','minimo','maximo','no_nulos','antes_2004','despues_corte','fecha_corte' | ForEach-Object { [void]$fechas.Columns.Add($_) }
$codigos = New-Object System.Data.DataTable; 'tabla','columna','valor','cantidad' | ForEach-Object { [void]$codigos.Columns.Add($_) }
foreach ($g in $porTabla) {
  $t = $g.Name
  $sel = ($g.Group | Where-Object { $_['tipo'] -notin 'image','text','ntext','xml' } | ForEach-Object { "COUNT([$($_['columna'])]) AS [$($_['columna'])]" }) -join ', '
  if ($sel) {
    $r = (Invoke-Consulta "SELECT COUNT(*) AS __total, $sel FROM [dbo].[$t]").Rows[0]
    foreach ($c in $g.Group) { if ($c['tipo'] -notin 'image','text','ntext','xml') { [void]$compl.Rows.Add($t, $c['columna'], $r[$c['columna']], $r['__total']) } }
  }
  foreach ($c in ($g.Group | Where-Object { $_['tipo'] -in 'datetime','smalldatetime','date','datetime2' })) {
    $q = "SELECT MIN([$($c['columna'])]) mn, MAX([$($c['columna'])]) mx, COUNT([$($c['columna'])]) n, SUM(CASE WHEN [$($c['columna'])] < '2004-01-01' THEN 1 ELSE 0 END) a, SUM(CASE WHEN [$($c['columna'])] > '$FechaCorte' THEN 1 ELSE 0 END) b FROM [dbo].[$t]"
    $r = (Invoke-Consulta $q).Rows[0]
    $f = { param($v) if ($v -is [datetime]) { $v.ToString('yyyy-MM-dd HH:mm') } else { '' } }
    [void]$fechas.Rows.Add($t, $c['columna'], (& $f $r['mn']), (& $f $r['mx']), $r['n'], $r['a'], $r['b'], $FechaCorte)
  }
  foreach ($c in ($g.Group | Where-Object { $_['tipo'] -in 'char','nchar','varchar','nvarchar' -and [int]$_['max_length'] -le 6 -and [int]$_['max_length'] -gt 0 })) {
    $q = "SELECT TOP 25 ISNULL(CAST([$($c['columna'])] AS nvarchar(10)), '<NULL>') v, COUNT(*) n FROM [dbo].[$t] GROUP BY [$($c['columna'])] ORDER BY COUNT(*) DESC"
    foreach ($r in (Invoke-Consulta $q).Rows) { [void]$codigos.Rows.Add($t, $c['columna'], $r['v'], $r['n']) }
  }
}
Export-Tabla $compl 'completitud'
Export-Tabla $fechas 'perfil_fechas'
Export-Tabla $codigos 'perfil_codigos'

# --- Contenido de catálogos pequeños sin datos personales ---------------------
$catalogos = 'M_TipoProducto','M_CondicionVenta','M_Impuesto','M_TipoCliente','M_TipoEgreso','M_TipoGrupoEgreso',
  'M_TipoAjustePositivo','M_TipoAjusteNegativo','M_Raza','M_Banco','S_Formulario','S_Permiso','S_Diccionario'
foreach ($c in $catalogos) { Export-Tabla (Invoke-Consulta "SELECT * FROM [dbo].[$c]") "catalogo_$c" }
Export-Tabla (Invoke-Consulta "SELECT Tipo, COUNT(*) usuarios, MIN(FechaReg) primer_alta, MAX(FechaReg) ultima_alta FROM S_Usuario GROUP BY Tipo") 'usuarios_agregado'
Export-Tabla (Invoke-Consulta "SELECT LEN(ClaveSeguridad) largo_clave, CASE WHEN ClaveSeguridad LIKE '%[^0-9]%' THEN 'alfanumerica' ELSE 'solo_digitos' END forma_clave, COUNT(*) usuarios FROM S_Usuario GROUP BY LEN(ClaveSeguridad), CASE WHEN ClaveSeguridad LIKE '%[^0-9]%' THEN 'alfanumerica' ELSE 'solo_digitos' END") 'claves_agregado'
Export-Tabla (Invoke-Consulta "SELECT Compania, Direccion, EmpresaSoftware, UltimaVerifAct, UltimaVerifDB, EstaFechaHora, Moneda, IVA, CantidadItemFact, MontoCompra, UtilizaMultiMoneda, UtilizaRepartidor, IdTimbrado, FactDecimal, FactRapida, FactCantImpr, FactBarrPrVe, CantDecimal, FechaReg FROM S_Parametro") 'parametros_sin_contacto'
$cn.Close()
````
