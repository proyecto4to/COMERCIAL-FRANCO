<#
.SYNOPSIS
  Administra el clúster PostgreSQL propio de Franco Gestión (aislado del PostgreSQL ya instalado en la PC).
.DESCRIPTION
  init   : crea el clúster (UTF-8, ICU es-PY, checksums, scram-sha-256, solo localhost), la base 'franco',
           los roles franco_owner / franco_app y escribe .env con contraseñas aleatorias (permisos solo del usuario).
           Es idempotente: si un paso ya está hecho, lo saltea (se puede reanudar).
  start  : inicia el clúster.   stop: lo detiene.   status: estado.
  Los datos viven en %USERPROFILE%\FrancoGestionDatos\pg (fuera de OneDrive y del repositorio).
.NOTES
  pg_ctl se lanza con Start-Process: si se invoca directo, el servidor hereda la tubería de salida de la consola
  y el comando nunca termina (problema clásico de procesos hijos en Windows).
.EXAMPLE
  pwsh -File ops/postgres-local.ps1 init
#>
param([ValidateSet('init', 'start', 'stop', 'status', 'pruebas', 'demo')][string]$Accion = 'status')
$ErrorActionPreference = 'Stop'
$Bin = 'C:\Program Files\PostgreSQL\18\bin'
$Base = Join-Path $env:USERPROFILE 'FrancoGestionDatos'
$Datos = Join-Path $Base 'pg'
$Secretos = Join-Path $Base 'secretos'
$Log = Join-Path $Base 'logs\postgres.log'
$Puerto = 55432
$Repo = Split-Path $PSScriptRoot -Parent
$PwSuper = Join-Path $Secretos 'superusuario.txt'

function New-Clave([int]$n = 32) {
  $bytes = [byte[]]::new($n); [Security.Cryptography.RandomNumberGenerator]::Fill($bytes)
  $s = [Convert]::ToBase64String($bytes) -replace '[+/=]', ''
  $s.Substring(0, [Math]::Min(40, $s.Length))
}
function Set-SoloUsuario([string]$ruta) {
  # Carpetas: permiso heredable (OI)(CI) para que las subcarpetas y archivos sigan accesibles al usuario.
  $permiso = if (Test-Path $ruta -PathType Container) { '(OI)(CI)(F)' } else { '(F)' }
  icacls $ruta /inheritance:r /grant:r "$($env:USERDOMAIN)\$($env:USERNAME):$permiso" | Out-Null
}
function Invoke-PgCtl([string[]]$argumentos) {
  # UseShellExecute: el servidor no hereda los manejadores de esta consola.
  # WaitForExit() espera solo a pg_ctl (Start-Process -Wait esperaría también al servidor, que nunca termina).
  $psi = [Diagnostics.ProcessStartInfo]::new("$Bin\pg_ctl.exe", ($argumentos -join ' '))
  $psi.UseShellExecute = $true
  $psi.WindowStyle = [Diagnostics.ProcessWindowStyle]::Hidden
  $p = [Diagnostics.Process]::Start($psi)
  $p.WaitForExit()
  return $p.ExitCode
}
function Test-Corriendo { (Invoke-PgCtl @('-D', "`"$Datos`"", 'status')) -eq 0 }
function Start-Cluster {
  if (-not (Test-Corriendo)) {
    $c = Invoke-PgCtl @('-D', "`"$Datos`"", '-l', "`"$Log`"", '-w', '-t', '60', 'start')
    if ($c -ne 0) { throw "No se pudo iniciar PostgreSQL (código $c). Ver $Log" }
  }
}
function Invoke-SqlSuper([string]$sql, [string]$db = 'postgres') {
  $env:PGPASSWORD = (Get-Content $PwSuper -Raw).Trim()
  try {
    $salida = $sql | & "$Bin\psql.exe" -h 127.0.0.1 -p $Puerto -U franco_super -d $db -v ON_ERROR_STOP=1 -q -t -A
    # PowerShell 7 no detiene el script cuando falla un programa externo: se verifica el código de salida.
    if ($LASTEXITCODE -ne 0) { throw "psql falló (código $LASTEXITCODE) ejecutando: $($sql.Substring(0, [Math]::Min(60, $sql.Length)))…" }
    return $salida
  }
  finally { Remove-Item Env:PGPASSWORD -ErrorAction SilentlyContinue }
}

switch ($Accion) {
  'init' {
    New-Item -ItemType Directory -Force $Base, $Secretos, (Split-Path $Log) | Out-Null
    Set-SoloUsuario $Base
    if (-not (Test-Path (Join-Path $Datos 'PG_VERSION'))) {
      Set-Content -Path $PwSuper -Value (New-Clave) -NoNewline -Encoding ascii
      & "$Bin\initdb.exe" -D $Datos -U franco_super --pwfile=$PwSuper -A scram-sha-256 -E UTF8 `
        --locale=C --locale-provider=icu --icu-locale=es-PY --data-checksums | Out-Null
      Add-Content (Join-Path $Datos 'postgresql.conf') @"

# --- Franco Gestión ---
port = $Puerto
listen_addresses = '127.0.0.1'
password_encryption = scram-sha-256
log_line_prefix = '%m [%p] %u@%d '
log_min_duration_statement = 500
timezone = 'America/Asuncion'
"@
      'clúster creado'
    } else { 'clúster existente: se reutiliza' }
    Start-Cluster
    $envRuta = Join-Path $Repo '.env'
    if (-not (Test-Path $envRuta)) {
      $claveOwner = New-Clave; $claveApp = New-Clave
      $existe = Invoke-SqlSuper "SELECT count(*) FROM pg_roles WHERE rolname IN ('franco_owner','franco_app');"
      if ([int]$existe -gt 0) { throw 'Los roles ya existen pero falta .env: restablecer contraseñas manualmente (ALTER ROLE).' }
      Invoke-SqlSuper "CREATE ROLE franco_owner LOGIN PASSWORD '$claveOwner'; CREATE ROLE franco_app LOGIN PASSWORD '$claveApp';"
      Invoke-SqlSuper "CREATE DATABASE franco OWNER franco_owner ENCODING 'UTF8' TEMPLATE template0 LOCALE_PROVIDER icu ICU_LOCALE 'es-PY' LOCALE 'C';"
      Invoke-SqlSuper "REVOKE ALL ON DATABASE franco FROM PUBLIC; GRANT CONNECT, TEMPORARY ON DATABASE franco TO franco_owner; GRANT CONNECT ON DATABASE franco TO franco_app;"
      Invoke-SqlSuper "REVOKE CREATE ON SCHEMA public FROM PUBLIC; REVOKE ALL ON SCHEMA public FROM PUBLIC;" 'franco'
      $envTxt = (Get-Content (Join-Path $Repo '.env.example') -Raw) `
        -replace '(?m)^APP_DB_PASSWORD=.*$', "APP_DB_PASSWORD=$claveApp" `
        -replace '(?m)^OWNER_DB_PASSWORD=.*$', "OWNER_DB_PASSWORD=$claveOwner" `
        -replace '(?m)^SESSION_SECRET=.*$', "SESSION_SECRET=$(New-Clave 48)$(New-Clave 48)"
      Set-Content -Path $envRuta -Value $envTxt -Encoding utf8
      Set-SoloUsuario $envRuta
      'roles, base franco y .env creados'
    } else { '.env existente: no se tocan roles ni contraseñas' }
    "Listo: PostgreSQL 18 en 127.0.0.1:$Puerto, datos en $Datos"
  }
  'pruebas' {
    # Base aislada para las pruebas de integración y E2E: nunca se prueba sobre la base migrada.
    if (-not (Test-Corriendo)) { Start-Cluster }
    $existe = Invoke-SqlSuper "SELECT count(*) FROM pg_database WHERE datname = 'franco_prueba';"
    if ([int]$existe -eq 0) {
      Invoke-SqlSuper "CREATE DATABASE franco_prueba OWNER franco_owner ENCODING 'UTF8' TEMPLATE template0 LOCALE_PROVIDER icu ICU_LOCALE 'es-PY' LOCALE 'C';"
      Invoke-SqlSuper "REVOKE ALL ON DATABASE franco_prueba FROM PUBLIC; GRANT CONNECT, TEMPORARY ON DATABASE franco_prueba TO franco_owner; GRANT CONNECT ON DATABASE franco_prueba TO franco_app;"
      Invoke-SqlSuper "REVOKE CREATE ON SCHEMA public FROM PUBLIC; REVOKE ALL ON SCHEMA public FROM PUBLIC;" 'franco_prueba'
      'base franco_prueba creada'
    } else { 'base franco_prueba existente' }
  }
  'demo' {
    # Copia de la base migrada para mirar la aplicación con datos reales sin tocar «franco»
    # (la actividad de una demo haría que la recarga de la capa B se niegue). Se recrea cada vez.
    if (-not (Test-Corriendo)) { Start-Cluster }
    Invoke-SqlSuper "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname IN ('franco', 'franco_demo') AND pid <> pg_backend_pid();" | Out-Null
    Invoke-SqlSuper "DROP DATABASE IF EXISTS franco_demo;" | Out-Null
    Invoke-SqlSuper "CREATE DATABASE franco_demo TEMPLATE franco OWNER franco_owner;" | Out-Null
    Invoke-SqlSuper "REVOKE ALL ON DATABASE franco_demo FROM PUBLIC; GRANT CONNECT, TEMPORARY ON DATABASE franco_demo TO franco_owner; GRANT CONNECT ON DATABASE franco_demo TO franco_app;" | Out-Null
    'base franco_demo creada como copia de franco'
  }
  'start' { Start-Cluster; 'iniciado' }
  'stop' { Invoke-PgCtl @('-D', "`"$Datos`"", '-m', 'fast', '-w', 'stop') | Out-Null; 'detenido' }
  'status' { if (Test-Corriendo) { "corriendo en 127.0.0.1:$Puerto" } else { 'detenido' } }
}
