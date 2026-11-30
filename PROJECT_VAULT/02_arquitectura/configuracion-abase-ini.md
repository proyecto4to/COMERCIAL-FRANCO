---
id: "PV-ARQ-INI"
titulo: "Configuración aBase.ini"
tipo: "configuracion"
nivel: 2
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Formato, claves y significado de aBase.ini; las tres variantes del proyecto (local, remota, adaptada); TIPO → proveedor OLE DB verificado."
fuentes: ["aBase.ini", "Sin confirmar 484255.crdownload", "Sin confirmar 513077.crdownload", "05_ejecutable/_extraccion/exe_cadenas.md"]
tags: ["puntov/arquitectura", "configuracion"]
actualizado: "2026-11-29"
---

# `aBase.ini`

PuntoV lo busca en la carpeta del exe (`App.Path & "\aBase.ini"`). Si no lo encuentra, muestra «No se encontro el archivo aBase.ini, Verifique». Es un INI estándar con sección `[DATABASE]`, ANSI y saltos CRLF. VERIFICADA.

## Las tres variantes del proyecto (valores sensibles redactados)
| Clave | `484255` · local del comercio | `513077` · remota | `aBase.ini` · adaptada en el análisis |
|---|---|---|---|
| `SERVIDOR` | `FRANCO01` | IP pública `[REDACTADA]` | `BLASTEC\SQLEXPRESS` |
| `CATALOG` | `PUNTOV` | `PUNTOV` | `PUNTOV` |
| `DATEFORMAT` | `dd/mm/yyyy` | `dd/mm/yyyy` | `dd/mm/yyyy` |
| `DNS` | `PUNTOV` | `PUNTOV` | `PUNTOV` |
| `TIPO` | `SQLSERVER2005` | `SQLSERVER` | `SQLSERVER2022` |
| `USR` | *(vacío → autenticación de Windows)* | `sa` | *(vacío)* |
| `BDPW` | `[REDACTADO]` | `[REDACTADO]` (el mismo valor) | `[REDACTADO]` (copiado de la local) |
| `TipoSucursal` | `001` | `001` | `001` |
| `TipoCaja` | `002` | `001` | `002` |
| `DEPOSITO` | `0` | `0` | `0` |
| `NS` | `T` | `T` | `T` |

⚠️ La primera línea de `513077` es una **lista de IP=contraseña de cinco servidores ajenos** y una instancia `\SQLEXPRESS`. No forma parte del formato INI: son notas de alguien. Ver [[seguridad]] R-002.

## `TIPO` → proveedor OLE DB (VERIFICADO)
Por la posición de las cadenas en el exe (`0x61320`–`0x62d5c`), y probado con una conexión real de 32 bits para `SQLSERVER` y `SQLSERVER2022`:

| `TIPO` | Proveedor | ¿Instalado en la PC de análisis? |
|---|---|---|
| `SQLSERVER` | `SQLOLEDB.1` (con usuario o con SSPI) | ✅ (conexión probada) |
| `SQLSERVER2005` | `SQLNCLI.1` | ❌ |
| `SQLSERVER2008` | `SQLNCLI.1` / `SQLNCLI10.1` | ❌ |
| `SQLSERVER2012` | `SQLNCLI11` | ❌ |
| `SQLSERVER2022` | `MSOLEDBSQL` (`Encrypt=Optional;TrustServerCertificate=yes`) | ✅ (conexión probada) |

## Significado de las claves
| Clave | Significado | Estado |
|---|---|---|
| `SERVIDOR`, `CATALOG`, `USR`, `BDPW` | Servidor, base, usuario y contraseña SQL. Con `USR` vacío se usa SSPI | INFERIDA alta (cadenas de conexión del exe) |
| `TIPO` | Elige el proveedor OLE DB | VERIFICADA |
| `DNS` | Nombre del **DSN ODBC** (escrito «DNS»). Lo usan los informes Crystal (`DSN=PUNTOV; UID=`) | INFERIDA alta |
| `DATEFORMAT` | Formato de fecha para armar el SQL | INFERIDA alta |
| `TipoCaja`, `TipoSucursal` | Puesto de caja y sucursal: se graban en `T_FacturaCliente.TipoCaja` | INFERIDA alta. En la base todas las facturas tienen `001`, aunque el ini local dice `002` ([[UNKNOWNS]] U-006) |
| `DEPOSITO` | Depósito por defecto, para multidepósito | INFERIDA media |
| `NS` | Desconocido (¿«número de serie» o «no sucursal»?) | DESCONOCIDA |
| `BDPW` | Contraseña. No queda claro si es la del SQL o la de una base Access auxiliar | CONTRADICTORIA/DESCONOCIDA ([[UNKNOWNS]] U-002) |

**El exe lee además** (cadenas cerca de `\aBase.ini`, offset `0x794d8`): `URGENCIA`, `SISTEGRA`, `CUOTAS`, `MONEDAEXTRANJERA`, `INTERES`, `TipoMoneda`, `TipoPagoSoloEfec`, `TIPOPRODVARI`, `PISO`, `CONSULTORIO`. Son banderas de funciones por rubro: consultorio, pisos (¿gastronomía u hotelería?), moneda extranjera, cuotas e intereses. **INFERIDA media:** por esto el mismo exe se comporta distinto en cada cliente ([[rubros-no-usados]]).
