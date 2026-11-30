<#
.SYNOPSIS
  Registra Franco Gestión en el Programador de tareas de Windows (servidor del comercio).
.DESCRIPTION
  instalar    : crea tres tareas del usuario actual:
                  FrancoGestion-Servidor     al iniciar sesión: inicia PostgreSQL y la API (se reinicia si se cae)
                  FrancoGestion-Respaldo     todos los días a las 23:00: ops/respaldo.ps1 respaldar
                  FrancoGestion-Recuperacion los domingos a las 23:30: ops/respaldo.ps1 verificar (prueba de recuperación)
  desinstalar : elimina las tres tareas (no toca datos ni respaldos).
  estado      : muestra las tareas y su último resultado.
  NO se ejecuta automáticamente: instalarlo cambia la configuración del equipo y se hace solo en el servidor
  definitivo, con autorización (ver docs/transicion.md).
.EXAMPLE
  pwsh -File ops/servicio.ps1 instalar
#>
param([ValidateSet('instalar', 'desinstalar', 'estado')][string]$Accion = 'estado')
$ErrorActionPreference = 'Stop'
$Repo = Split-Path $PSScriptRoot -Parent
$Pwsh = (Get-Command pwsh).Source
$Node = (Get-Command node).Source
$Tareas = 'FrancoGestion-Servidor', 'FrancoGestion-Respaldo', 'FrancoGestion-Recuperacion'
$Log = Join-Path $env:USERPROFILE 'FrancoGestionDatos\logs\api.log'

switch ($Accion) {
  'instalar' {
    $usuario = "$env:USERDOMAIN\$env:USERNAME"
    $config = New-ScheduledTaskSettingsSet -StartWhenAvailable -RestartCount 10 -RestartInterval (New-TimeSpan -Minutes 1) -ExecutionTimeLimit ([TimeSpan]::Zero) -MultipleInstances IgnoreNew
    # El servidor: primero PostgreSQL, después la API con registro en archivo.
    $cmdServidor = "& '$Repo\ops\postgres-local.ps1' -Accion start; Set-Location '$Repo'; & '$Node' --env-file=.env apps/api/src/servidor.ts *>> '$Log'"
    Register-ScheduledTask -TaskName $Tareas[0] -User $usuario -Settings $config -Force `
      -Trigger (New-ScheduledTaskTrigger -AtLogOn -User $usuario) `
      -Action (New-ScheduledTaskAction -Execute $Pwsh -Argument "-NoProfile -WindowStyle Hidden -Command `"$cmdServidor`"") | Out-Null
    Register-ScheduledTask -TaskName $Tareas[1] -User $usuario -Force -Settings (New-ScheduledTaskSettingsSet -StartWhenAvailable) `
      -Trigger (New-ScheduledTaskTrigger -Daily -At '23:00') `
      -Action (New-ScheduledTaskAction -Execute $Pwsh -Argument "-NoProfile -File `"$Repo\ops\respaldo.ps1`" -Accion respaldar") | Out-Null
    Register-ScheduledTask -TaskName $Tareas[2] -User $usuario -Force -Settings (New-ScheduledTaskSettingsSet -StartWhenAvailable) `
      -Trigger (New-ScheduledTaskTrigger -Weekly -DaysOfWeek Sunday -At '23:30') `
      -Action (New-ScheduledTaskAction -Execute $Pwsh -Argument "-NoProfile -File `"$Repo\ops\respaldo.ps1`" -Accion verificar") | Out-Null
    'Tareas instaladas. Iniciar ahora: Start-ScheduledTask FrancoGestion-Servidor'
  }
  'desinstalar' {
    foreach ($t in $Tareas) { Unregister-ScheduledTask -TaskName $t -Confirm:$false -ErrorAction SilentlyContinue }
    'Tareas eliminadas (los datos y respaldos no se tocaron).'
  }
  'estado' {
    foreach ($t in $Tareas) {
      $x = Get-ScheduledTask -TaskName $t -ErrorAction SilentlyContinue
      if (-not $x) { "${t}: no instalada"; continue }
      $i = $x | Get-ScheduledTaskInfo
      "${t}: $($x.State) · última ejecución $($i.LastRunTime) · resultado $($i.LastTaskResult) · próxima $($i.NextRunTime)"
    }
  }
}
