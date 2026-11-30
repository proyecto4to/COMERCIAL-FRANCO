---
id: "PV-MASTER"
titulo: "Contexto maestro del proyecto"
tipo: "contexto"
nivel: 1
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Qué es el proyecto, para qué existe, con qué está hecho, cómo funciona, en qué estado está y qué riesgos tiene, en una página."
fuentes: ["01_contexto/naturaleza-del-proyecto.md", "02_arquitectura/arquitectura.md", "PROJECT_STATE.md"]
tags: ["puntov/contexto", "tipo/moc"]
actualizado: "2026-11-29"
---

# Contexto maestro

## Qué es
`COMERCIAL-FRANCO` es un **proyecto de comprensión y posible reemplazo de un sistema legado**. No es código propio. Reúne los artefactos de **PuntoV**, el sistema de gestión comercial de escritorio que usa «FRANCO COMERCIAL», un comercio multirrubro de Paraguay (farmacia, electrodomésticos, ferretería, librería, cobro de servicios). Además incluye un **prototipo web de caja** hecho por el usuario y un **repositorio git privado** que los contiene. Detalle: [[naturaleza-del-proyecto]] · [[inventario-de-artefactos]].

| Pieza | Qué es | Estado |
|---|---|---|
| `PuntoV.exe` | Cliente VB6 nativo (109 objetos, 98 formularios), de TURING INFORMATICA / «EGsys» | VERIFICADA · no arranca en esta PC (no están instalados sus 9 OCX) |
| `BaseDeDatos.rar` | Respaldo de la base SQL Server `PUNTOV` (feb/2011 a 11/06/2022) | VERIFICADA · montada como copia en `.\SQLEXPRESS` |
| `aBase.ini` y dos `.crdownload` | Configuración de conexión: local, remota y la adaptada en el análisis | VERIFICADA · contienen secretos (no se copian aquí) |
| `COMERCIAL-FRANCO/` (git) | Repositorio privado en GitHub con los mismos archivos | VERIFICADA · 2 commits del 29/11/2026 |
| `HTML_FRANCO/` | Prototipo de caja basado en la planilla de noviembre de 2026 | VERIFICADA · autocontenido |

## Para qué existe (intención)
- **INFERIDA (media):** el usuario quiere entender el sistema del comercio para darle soporte, migrar sus datos y, probablemente, ofrecer un sistema propio. En la misma sesión preguntó cuánto vale un sistema así y qué licencia usar para crear uno ([[decisiones]] D-A01).
- **DECLARADA:** el prototipo de caja se hizo «para mostrarlo» al comercio ([[prototipo-caja-html]]).

## Cómo funciona PuntoV (en 6 líneas)
1. **Cliente-servidor de dos capas:** el exe VB6 se conecta por ADO/OLE DB a SQL Server. El servidor y la base salen de `aBase.ini` ([[arquitectura]], [[configuracion-abase-ini]]).
2. **No hay procedimientos almacenados propios.** La lógica está en el exe (SQL concatenado) y en **61 vistas** ([[procedimientos-heredados-dt]], [[sql-embebido]]).
3. **Producto genérico multirrubro:** el mismo exe sirve a veterinarias, clínicas, gastronomía, transporte, agro y servicio técnico. Este comercio usa la parte comercial ([[rubros-no-usados]]).
4. **Flujo central:** factura de venta (contado o crédito) → cuotas e intereses → cobranzas imputadas a facturas → arqueo del turno de caja → informes de Crystal Reports ([[mapa-funcional]]).
5. **Precios con IVA incluido:** base = precio/1,1 (10 %) o precio/1,05 (5 %), además de exentas ([[fiscal-paraguay]]).
6. **Auditoría de borrados** en `S_RegistroBorrado`. Las claves de usuario se guardan en texto plano ([[usuarios-permisos-auditoria]]).

## Números clave (respaldo de jun/2022) — VERIFICADOS
54.673 facturas · 164.869 líneas · 4.010 productos · 1.081 clientes · 1.635 arqueos · ventas 2021 **Gs 568,7 M** con margen bruto aproximado del **34 %** · cuentas por cobrar **Gs 110,8 M** (731 facturas; hasta 124,0 M contando 6 facturas sin detalle). Ver [[metricas-del-negocio]].

## Estado (29/11/2026) — detalle en [[PROJECT_STATE]]
- El exe **no arranca**: error 339 por falta de `comdlg32.ocx`. También faltan GridEX20, Crystl32 y otros 6 OCX, los 187 informes `.rpt` y archivos auxiliares ([[dependencias-y-ejecucion]]).
- La base se analizó completa en esquema y en perfiles. El exe se analizó por estructura y cadenas; su código nativo **no se descompiló**.
- El exe (2026) nombra **hasta 231 tablas o vistas** que la base de 2022 no tiene. Es una cota superior (INFERIDA alta): una parte es código que este cliente no usa ([[brecha-exe-vs-base]]).

## Restricciones
- No hay código fuente. PuntoV es **propiedad de su proveedor**: no se puede redistribuir.
- Los artefactos contienen **secretos** (`sa` de servidores ajenos, claves) y **datos personales** de clientes.
- La base es de hace más de 4 años. Para conclusiones actuales hace falta un respaldo nuevo ([[UNKNOWNS]] U-001).

## Riesgos principales — [[registro-de-riesgos]]
R-001 credencial `sa` embebida en el exe · R-002 archivo con credenciales de 5 servidores ajenos dentro del repo · R-003 claves de 1 a 4 dígitos en texto plano · R-006 inyección SQL por concatenación · R-007 vaciado y borrado masivo accesibles desde el menú · R-011 dependencias faltantes u obsoletas.
