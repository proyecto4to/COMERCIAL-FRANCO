# Arquitectura de Franco Gestión

Monolito modular web en la red local ([ADR-001](adr/ADR-001-monolito-web-lan.md)):

- **servidor:** Node.js 24 + Fastify 5;
- **base de datos:** PostgreSQL 18 local;
- **interfaz:** React 19 en el navegador.

El sistema anterior (PuntoV) se lee **solo** durante la migración, y siempre en modo lectura.

## 1. Contexto

```mermaid
flowchart LR
  personal([Personal del comercio<br/>caja · administración · dueño]) -->|navegador, HTTP/HTTPS en la LAN| fg[Franco Gestión<br/>servidor Windows]
  fg -->|impresión desde el navegador| imp[(Impresora)]
  tec([Técnico]) -->|consola del servidor:<br/>migración, respaldo, cli-admin| fg
  fg -. solo lectura, solo durante la migración .-> pv[(PUNTOV en SQL Server<br/>copia restaurada)]
  pv --- pvexe[PuntoV.exe<br/>sistema anterior, intacto]
```

## 2. Contenedores

```mermaid
flowchart TB
  subgraph Navegador["PC de la LAN (navegador)"]
    spa["SPA React 19<br/>apps/web · design system propio<br/>TanStack Query · router propio"]
  end
  subgraph Servidor["Servidor Windows"]
    api["API Fastify 5 (Node 24)<br/>apps/api · sirve también apps/web/dist"]
    dom["packages/dominio<br/>reglas puras"]
    con["packages/contratos<br/>esquemas Zod"]
    pg[("PostgreSQL 18<br/>127.0.0.1:55432<br/>base franco")]
    mig["Motor de migración<br/>migracion/ (CLI)"]
    cli["cli-admin.ts<br/>usuarios desde la consola"]
  end
  ss[("SQL Server<br/>PUNTOV (copia)")]
  spa -->|"JSON /api · cookie fg_sesion<br/>X-Requested-With: fetch"| api
  spa -. usa .-> con
  spa -. usa .-> dom
  api --> dom
  api --> con
  api -->|"rol franco_app<br/>solo DML en app"| pg
  cli -->|rol franco_app| pg
  mig -->|"rol franco_owner<br/>origen · app · migracion"| pg
  mig -. "ODBC 17 · solo SELECT/WITH" .-> ss
```

Esquemas de la base `franco` ([ADR-006](adr/ADR-006-dos-capas.md)):

| Esquema | Contenido |
|---|---|
| `origen` (capa A) | Réplica fiel de PUNTOV: 61 tablas y 57 vistas |
| `app` (capa B) | Modelo que usa la aplicación |
| `migracion` | Control, reconciliación y anomalías |

## 3. Módulos de la API

Las rutas exactas están en `RUTAS` (`packages/contratos/src/index.ts`).

| Módulo (`apps/api/src/rutas/`) | Rutas principales | Permisos |
|---|---|---|
| `auth.ts` | `POST /api/auth/ingresar`, `POST /api/auth/salir`, `GET /api/auth/yo`, `POST /api/auth/cambiar-clave` | Sesión |
| `catalogos.ts` | `GET /api/catalogos` (impuestos, condiciones, vendedores, marcas, rubros, ciudades, bancos, tipos, beneficiarios, motivos, puntos de expedición) | Sesión |
| `maestros.ts` | Clientes (`/api/clientes`), proveedores (`/api/proveedores`), productos (`/api/productos`, movimientos, cambio de precios en lote) | `clientes.*`, `compras.*`, `productos.*` |
| `ventas.ts` | `/api/ventas` (alta, detalle, anulación) y `/api/presupuestos` (alta, detalle, conversión en venta) | `ventas.*`, `presupuestos.gestionar` |
| `cobranzas.ts` | `/api/cobranzas/deudores`, `/api/clientes/:id/cuenta`, `/api/cobros` (alta y anulación) | `cobranzas.*`, `ventas.anular` |
| `caja.ts` | `/api/caja/turno` (abrir y cerrar), `/api/caja/turnos`, `/api/caja/egresos` | `caja.operar`, `caja.supervisar` |
| `compras.ts` | `/api/compras`, `/api/pagos-proveedor`, `/api/ajustes` | `compras.*`, `stock.ajustar` |
| `informes.ts` | `/api/informes/tablero`, `ventas`, `iva`, `cuentas-por-cobrar`, `stock`, `caja` | `informes.ver` y relacionados |
| `admin.ts` | `/api/admin/usuarios`, `roles`, `auditoria`, `empresa`, `timbrados`, `puntos-expedicion`, `migracion` | `admin.*` |

Piezas transversales:

- `seguridad.ts`: claves, sesiones, CSRF, `requiere(...)` y `auditar(...)`.
- `errores.ts`: formato `{ error: { codigo, mensaje, detalles? } }`.
- `db.ts`: pool, transacciones, paginación y contadores.
- `app.ts`: Helmet/CSP, límite de frecuencia, cookies y archivos de la web.

Roles iniciales (`db/sql/0003_app_seguridad.sql`):

- **administrador:** los 20 permisos.
- **cajero:** factura, cobra, opera su turno, gestiona clientes y presupuestos.
- **consulta:** solo lectura e informes.

## 4. Flujo de una venta

```mermaid
sequenceDiagram
  autonumber
  participant N as Navegador
  participant A as API (ventas.ts)
  participant D as dominio
  participant P as PostgreSQL
  N->>A: POST /api/ventas (cookie + X-Requested-With)
  A->>A: CSRF, sesión, permiso ventas.crear, zVenta.parse
  A->>P: BEGIN · turno abierto del usuario (si no hay: 409 turno_cerrado)
  A->>P: condición, cliente (suspendido + crédito: 409), productos activos
  A->>D: validarVenta (líneas, ítems por factura, precio mínimo) · totalesVenta (IVA incluido)
  A->>P: UPDATE puntos_expedicion SET proximo_numero = proximo_numero + 1 (bloqueo de fila)
  A->>D: validarTimbrado (vigencia y rango)
  A->>D: generarPlan (si es crédito)
  A->>P: INSERT ventas, venta_items (costo congelado), cuotas
  A->>P: INSERT movimientos_stock (trigger: actualiza stock)
  A->>P: INSERT auditoria (venta_creada)
  A->>P: COMMIT
  A-->>N: 201 { id, numero, numeroFormateado 001-001-0000123, total, avisos }
```

Si algo falla, la transacción se revierte completa y **el número no se consume**. La prueba «numera sin repetir con ventas simultáneas» lo comprueba con 6 ventas a la vez.

## 5. Modelo de datos (capa B, entidades principales)

```mermaid
erDiagram
  clientes ||--o{ ventas : compra
  ventas ||--|{ venta_items : contiene
  productos ||--o{ venta_items : "se vende en"
  impuestos ||--o{ productos : grava
  ventas ||--o{ cuotas : "se paga en"
  clientes ||--o{ cobros : paga
  cobros ||--|{ cobro_aplicaciones : imputa
  ventas ||--o{ cobro_aplicaciones : recibe
  cuotas ||--o{ cobro_aplicaciones : recibe
  turnos_caja ||--o{ ventas : registra
  turnos_caja ||--o{ cobros : registra
  turnos_caja ||--o{ egresos : registra
  usuarios ||--o{ turnos_caja : abre
  puntos_expedicion ||--o{ ventas : numera
  timbrados ||--o{ puntos_expedicion : autoriza
  timbrados ||--o{ ventas : "emitida con"
  productos ||--o{ movimientos_stock : "su saldo es la suma"
  proveedores ||--o{ compras : vende
  compras ||--|{ compra_items : contiene
  compras ||--o{ pago_proveedor_aplicaciones : recibe
  pagos_proveedor ||--|{ pago_proveedor_aplicaciones : imputa
  ajustes_stock ||--|{ ajuste_items : contiene
  motivos_ajuste ||--o{ ajustes_stock : explica
  presupuestos ||--|{ presupuesto_items : contiene
  presupuestos |o--o| ventas : "se convierte en"
  usuarios ||--o{ usuario_roles : tiene
  roles ||--o{ usuario_roles : asigna
  roles ||--o{ rol_permisos : otorga
  usuarios ||--o{ auditoria : genera
  ventas {
    int id PK "id original conservado"
    int numero "series históricas conservadas"
    text condicion "contado | credito"
    text estado "cobrada | pendiente | anulada"
    numeric total
    int turno_caja_id FK
    int punto_expedicion_id FK
    int timbrado_id FK
  }
  movimientos_stock {
    bigint id PK
    int producto_id FK
    text tipo "saldo_inicial_migracion | venta | compra | ajuste_..."
    numeric cantidad "con signo"
  }
  auditoria {
    bigint id PK
    timestamptz ocurrido_en
    text accion
    jsonb datos
  }
```

Más el resto de los catálogos y de las tablas `legado_*` (`db/sql/0002_app_modelo.sql`).

Vistas de negocio:

| Vista | Para qué sirve |
|---|---|
| `app.v_ventas` | `total_vigente` (una anulada vale 0, como en el sistema anterior) y `serie_historica` |
| `app.v_saldos_venta` | Total menos lo cobrado con recibos no anulados |
| `app.v_migracion_reconciliacion` y `app.v_migracion_anomalias` | Estado de la migración, sin datos personales |

## 6. Seguridad en capas

| Capa | Control | Dónde |
|---|---|---|
| Red | PostgreSQL escucha solo en 127.0.0.1:55432. La API escucha en el puerto 8080 (en la LAN, con `HOST=0.0.0.0`). | `ops/postgres-local.ps1`, `.env` |
| Transporte | HTTPS opcional con `TLS_CERT`/`TLS_KEY`. Con TLS: cookie `Secure` y HSTS. | `apps/api/src/config.ts`, `app.ts` |
| Navegador | CSP estricta (`default-src 'self'`, `script-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`), `nosniff` y demás cabeceras de Helmet | `app.ts` |
| Sesión | Token opaco aleatorio con SHA-256 en la base; cookie `HttpOnly` + `SameSite=Strict`; 12 h de duración y 2 h de inactividad | `seguridad.ts` |
| CSRF | Cabecera `X-Requested-With: fetch` obligatoria y verificación de `Origin` | `seguridad.ts` |
| Ingreso | scrypt, mensaje único, hash ficticio, bloqueo de 15 min al quinto fallo, 10 intentos/min por IP | `rutas/auth.ts` |
| Autorización | Roles y permisos por ruta (`requiere(...)`); cambio de clave obligatorio | `seguridad.ts`, `0003` |
| Entrada | Esquemas Zod en toda entrada; cuerpo de 1 MB como máximo; consultas parametrizadas | `packages/contratos`, `db.ts` |
| Datos | `franco_app` no tiene `DELETE` sobre documentos ni acceso a `origen`/`migracion`; la auditoría solo admite inserción (trigger) | `0001`, `0003`, `0006` |
| Registro | Logs JSON con cookies y autorización ocultas; auditoría con usuario e IP | `app.ts`, `seguridad.ts` |
| Secretos | `.env` con permisos solo del usuario y fuera de git; clave del superusuario en `FrancoGestionDatos\secretos` | `ops/postgres-local.ps1`, `.gitignore` |

Detalle en [seguridad/modelo-amenazas.md](seguridad/modelo-amenazas.md).

## 7. Despliegue en la LAN

```mermaid
flowchart LR
  subgraph LAN["Red local del comercio"]
    c1[Caja 1<br/>navegador] -->|"http(s)://servidor:8080"| srv
    c2[Caja 2<br/>navegador] --> srv
    adm[Administración<br/>navegador] --> srv
    subgraph srv["Servidor Windows"]
      node["node apps/api/src/servidor.ts<br/>HOST=0.0.0.0 · PORT=8080"]
      db[("PostgreSQL 18<br/>127.0.0.1:55432<br/>%USERPROFILE%\FrancoGestionDatos\pg")]
      resp[("Respaldos<br/>pg_dump")]
      node --> db
      db --> resp
    end
  end
```

- Un solo servidor ejecuta la API y la base. Las PC solo necesitan un navegador.
- El firewall debe abrir el puerto 8080 **solo para la red privada**. El 55432 no se abre.
- Instalación, servicio, respaldo y monitoreo: [manual-tecnico.md](manual-tecnico.md).
- Respaldo con `ops/respaldo.ps1`: la prueba de recuperación está superada.
- Arranque automático: `ops/servicio.ps1` con el Programador de tareas. Está escrito y se instala en el servidor definitivo, con autorización.
