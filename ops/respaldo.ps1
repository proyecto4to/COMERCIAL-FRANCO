<#
.SYNOPSIS
  Respaldo y prueba de recuperación de la base de Franco Gestión.
.DESCRIPTION
  respaldar : pg_dump en formato personalizado (comprimido) a %USERPROFILE%\FrancoGestionDatos\respaldos, con su huella
              SHA-256 al lado. Conserva los últimos -Conservar respaldos (por defecto 30); solo borra respaldos viejos
              de esa carpeta.
  verificar : PRUEBA DE RECUPERACIÓN. Restaura el respaldo más reciente (o -Archivo) en una base temporal
              'franco_restauracion', compara el conteo exacto de filas de TODAS las tablas y las huellas de contenido
              de las tablas clave contra la base viva, y borra la base temporal. Nunca toca la base 'franco'.
  restaurar : reemplaza la base 'franco' por un respaldo. Destructivo: exige -Confirmar y antes guarda un respaldo
              de seguridad del estado actual. Se usa solo en un rollback autorizado.
.EXAMPLE
  pwsh -File ops/respaldo.ps1 respaldar
  pwsh -File ops/respaldo.ps1 verificar
  pwsh -File ops/respaldo.ps1 restaurar -Archivo C:\...\franco_20261129_201500.dump -Confirmar
.NOTES
  Programar el respaldo diario: ver docs/manual-tecnico.md (Programador de tareas de Windows).
#>
param(
  [ValidateSet('respaldar', 'verificar', 'restaurar')][string]$Accion = 'respaldar',
  [string]$Archivo,
  [ValidateRange(1, 365)][int]$Conservar = 30,
  [switch]$Confirmar
)
$ErrorActionPreference = 'Stop'
$Bin = 'C:\Program Files\PostgreSQL\18\bin'
$Base = Join-Path $env:USERPROFILE 'FrancoGestionDatos'
$DirRespaldos = Join-Path $Base 'respaldos'
$LogRespaldos = Join-Path $Base 'logs\respaldos.log'
$PwSuper = Join-Path $Base 'secretos\superusuario.txt'
$Puerto = 55432
$BaseViva = 'franco'
$BaseTemporal = 'franco_restauracion'

function Write-Registro([string]$texto) {
  $linea = "$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') [$Accion] $texto"
  Add-Content -Path $LogRespaldos -Value $linea -Encoding utf8
  $linea
}

function Invoke-Herramienta([string]$exe, [string[]]$argumentos, [string]$entrada = $null) {
  $env:PGPASSWORD = (Get-Content $PwSuper -Raw).Trim()
  try {
    # La entrada se pasa explícita: lo que se canaliza a una función no llega solo al programa externo de adentro.
    $salida = if ($null -ne $entrada -and $entrada -ne '') { $entrada | & "$Bin\$exe" @argumentos 2>&1 } else { & "$Bin\$exe" @argumentos 2>&1 }
    # PowerShell 7 no detiene el script cuando falla un programa externo: se verifica el código de salida.
    if ($LASTEXITCODE -ne 0) { throw "$exe falló (código $LASTEXITCODE): $($salida | Select-Object -Last 5 | Out-String)" }
    return $salida
  }
  finally { Remove-Item Env:PGPASSWORD -ErrorAction SilentlyContinue }
}

function Invoke-Sql([string]$sql, [string]$db) {
  Invoke-Herramienta 'psql.exe' @('-h', '127.0.0.1', '-p', $Puerto, '-U', 'franco_super', '-d', $db, '-v', 'ON_ERROR_STOP=1', '-q', '-t', '-A') $sql
}

function Test-Huella([string]$archivo) {
  $huella = "$archivo.sha256"
  if (-not (Test-Path $huella)) { throw "Falta la huella $huella`: no se usa un respaldo sin verificar." }
  $esperado = ((Get-Content $huella -Raw) -split '\s+')[0]
  $real = (Get-FileHash -Algorithm SHA256 $archivo).Hash.ToLower()
  if ($esperado -ne $real) { throw "La huella del archivo no coincide: el respaldo está dañado ($archivo)" }
}

function New-Respaldo([string]$prefijo = 'franco') {
  New-Item -ItemType Directory -Force $DirRespaldos, (Split-Path $LogRespaldos) | Out-Null
  $destino = Join-Path $DirRespaldos "$($prefijo)_$(Get-Date -Format 'yyyyMMdd_HHmmss').dump"
  Invoke-Herramienta 'pg_dump.exe' @('-h', '127.0.0.1', '-p', $Puerto, '-U', 'franco_super', '-d', $BaseViva, '-Fc', '-Z', '6', '-f', $destino) | Out-Null
  $hash = (Get-FileHash -Algorithm SHA256 $destino).Hash.ToLower()
  Set-Content -Path "$destino.sha256" -Value "$hash  $(Split-Path $destino -Leaf)" -Encoding ascii
  return $destino
}

# Conteo exacto de filas de cada tabla y huellas de contenido de las tablas clave (mismo texto en ambas bases).
$SqlHuella = @'
SELECT table_schema || '.' || table_name || '=' || (xpath('/row/c/text()', query_to_xml(format('SELECT count(*) AS c FROM %I.%I', table_schema, table_name), false, true, '')))[1]::text
FROM information_schema.tables WHERE table_schema IN ('app', 'origen', 'migracion') AND table_type = 'BASE TABLE'
UNION ALL SELECT 'huella.app.ventas=' || md5(string_agg(v::text, '|' ORDER BY v.id)) FROM app.ventas v
UNION ALL SELECT 'huella.app.venta_items=' || md5(string_agg(i::text, '|' ORDER BY i.id)) FROM app.venta_items i
UNION ALL SELECT 'huella.app.clientes=' || md5(string_agg(c::text, '|' ORDER BY c.id)) FROM app.clientes c
UNION ALL SELECT 'huella.app.productos=' || md5(string_agg(p::text, '|' ORDER BY p.id)) FROM app.productos p
UNION ALL SELECT 'huella.app.auditoria=' || md5(string_agg(a::text, '|' ORDER BY a.id)) FROM app.auditoria a
UNION ALL SELECT 'huella.origen.t_facturacliente=' || md5(string_agg(f::text, '|' ORDER BY f.idfacturacliente)) FROM origen.t_facturacliente f
ORDER BY 1;
'@

switch ($Accion) {
  'respaldar' {
    $t0 = Get-Date
    $archivo = New-Respaldo
    $mb = [Math]::Round((Get-Item $archivo).Length / 1MB, 2)
    $viejos = Get-ChildItem $DirRespaldos -Filter 'franco_*.dump' | Sort-Object LastWriteTime -Descending | Select-Object -Skip $Conservar
    foreach ($v in $viejos) { Remove-Item $v.FullName, "$($v.FullName).sha256" -ErrorAction SilentlyContinue }
    Write-Registro "OK $archivo ($mb MB, $([Math]::Round(((Get-Date) - $t0).TotalSeconds, 1)) s; $($viejos.Count) respaldos viejos eliminados)"
  }
  'verificar' {
    $t0 = Get-Date
    if (-not $Archivo) { $Archivo = (Get-ChildItem $DirRespaldos -Filter 'franco_*.dump' | Sort-Object LastWriteTime -Descending | Select-Object -First 1).FullName }
    if (-not $Archivo -or -not (Test-Path $Archivo)) { throw 'No hay respaldo para verificar: ejecute primero «respaldar».' }
    Test-Huella $Archivo
    Invoke-Herramienta 'pg_restore.exe' @('--list', $Archivo) | Out-Null
    Invoke-Sql "DROP DATABASE IF EXISTS $BaseTemporal;" 'postgres' | Out-Null
    Invoke-Sql "CREATE DATABASE $BaseTemporal OWNER franco_owner ENCODING 'UTF8' TEMPLATE template0 LOCALE_PROVIDER icu ICU_LOCALE 'es-PY' LOCALE 'C';" 'postgres' | Out-Null
    try {
      Invoke-Herramienta 'pg_restore.exe' @('-h', '127.0.0.1', '-p', $Puerto, '-U', 'franco_super', '-d', $BaseTemporal, '--exit-on-error', $Archivo) | Out-Null
      $viva = Invoke-Sql $SqlHuella $BaseViva
      $restaurada = Invoke-Sql $SqlHuella $BaseTemporal
      $diferencias = Compare-Object $viva $restaurada
      $tablas = ($viva | Where-Object { $_ -notlike 'huella.*' }).Count
      $filas = ($viva | Where-Object { $_ -notlike 'huella.*' } | ForEach-Object { [long]($_ -split '=')[1] } | Measure-Object -Sum).Sum
      if ($diferencias) {
        Write-Registro "FALLA: el respaldo restaurado difiere de la base viva en $($diferencias.Count) líneas (¿hubo actividad durante la prueba?): $($diferencias | Select-Object -First 5 | Out-String)"
        exit 1
      }
      Write-Registro "OK recuperación verificada: $(Split-Path $Archivo -Leaf) restaurado en $BaseTemporal; $tablas tablas y $filas filas idénticas, huellas de 6 tablas clave iguales ($([Math]::Round(((Get-Date) - $t0).TotalSeconds, 1)) s)"
    }
    finally {
      Invoke-Sql "DROP DATABASE IF EXISTS $BaseTemporal;" 'postgres' | Out-Null
    }
  }
  'restaurar' {
    if (-not $Confirmar) { throw 'restaurar REEMPLAZA la base franco. Repita con -Confirmar (solo en un rollback autorizado).' }
    if (-not $Archivo -or -not (Test-Path $Archivo)) { throw 'Indique el respaldo con -Archivo.' }
    Test-Huella $Archivo
    # 1) Se restaura en una base NUEVA y en una sola transacción: si algo falla, la base en uso queda intacta.
    $nueva = 'franco_restaurando'
    $anterior = "franco_antes_$(Get-Date -Format 'yyyyMMdd_HHmmss')"
    Invoke-Sql "DROP DATABASE IF EXISTS $nueva;" 'postgres' | Out-Null
    Invoke-Sql "CREATE DATABASE $nueva OWNER franco_owner ENCODING 'UTF8' TEMPLATE template0 LOCALE_PROVIDER icu ICU_LOCALE 'es-PY' LOCALE 'C';" 'postgres' | Out-Null
    Invoke-Herramienta 'pg_restore.exe' @('-h', '127.0.0.1', '-p', $Puerto, '-U', 'franco_super', '-d', $nueva, '--single-transaction', '--exit-on-error', $Archivo) | Out-Null
    $seguridad = New-Respaldo 'antes_de_restaurar'
    Write-Registro "respaldo de seguridad previo: $seguridad"
    # 2) Intercambio: no se aceptan conexiones nuevas (la API no puede reconectarse a mitad), se cortan las abiertas
    #    y se renombran las bases. La anterior queda guardada para volver atrás.
    Invoke-Sql "ALTER DATABASE $BaseViva WITH ALLOW_CONNECTIONS false;" 'postgres' | Out-Null
    try {
      Invoke-Sql "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = '$BaseViva' AND pid <> pg_backend_pid();" 'postgres' | Out-Null
      Invoke-Sql "ALTER DATABASE $BaseViva RENAME TO $anterior;" 'postgres' | Out-Null
      Invoke-Sql "ALTER DATABASE $nueva RENAME TO $BaseViva;" 'postgres' | Out-Null
      Invoke-Sql "REVOKE ALL ON DATABASE $BaseViva FROM PUBLIC; GRANT CONNECT, TEMPORARY ON DATABASE $BaseViva TO franco_owner; GRANT CONNECT ON DATABASE $BaseViva TO franco_app;" 'postgres' | Out-Null
    }
    catch {
      # Si el intercambio quedó a mitad, se devuelve la base original a su nombre y vuelve a aceptar conexiones.
      if ([int](Invoke-Sql "SELECT count(*) FROM pg_database WHERE datname = '$BaseViva';" 'postgres') -eq 0) {
        Invoke-Sql "ALTER DATABASE $anterior RENAME TO $BaseViva;" 'postgres' | Out-Null
      }
      Invoke-Sql "ALTER DATABASE $BaseViva WITH ALLOW_CONNECTIONS true;" 'postgres' | Out-Null
      throw
    }
    Write-Registro "OK base $BaseViva restaurada desde $Archivo; la anterior quedó como $anterior (sin conexiones; borrarla a mano cuando ya no haga falta)"
  }
}
