# ADR-001 · Monolito modular web en la red local

- **Estado:** Aceptada (29/11/2026)
- **Decide:** equipo de reingeniería. Falta la validación del dueño del comercio antes del corte (ver [transicion.md](../transicion.md)).

## Contexto

- PuntoV es una aplicación de escritorio VB6 con un MDI, 109 objetos y Crystal Reports 8. No hay código fuente y faltan 9 OCX y 187 `.rpt` (bóveda: `09_riesgos/registro-de-riesgos.md`, R-010 y R-011).
- El comercio trabaja en una red local con pocas PC: cajas y administración. Los volúmenes reales son modestos: 54.673 facturas y 164.869 líneas en 11 años (bóveda: `03_funcional/mapa-funcional.md`).
- Hay cortes de Internet y no se puede depender de servicios externos para facturar.
- La base actual quedó expuesta con credenciales embebidas (R-001, R-005). Hay que reducir la superficie de ataque.
- La instalación por equipo, con licencia atada al número de serie del disco (R-017), es un costo operativo.

## Decisión

Una sola aplicación (monolito) con módulos internos claros, servida por HTTP en la LAN desde **un servidor Windows**:

- `apps/api`: API Fastify y servidor de los archivos de la web.
- `apps/web`: aplicación de una página (SPA) que corre en el navegador de cada PC.
- `packages/dominio`: reglas de negocio puras, sin E/S.
- `packages/contratos`: esquemas de entrada y tipos compartidos.
- PostgreSQL local, accesible solo desde el propio servidor.

Los clientes no instalan nada: basta un navegador moderno.

## Alternativas consideradas

| Alternativa | Motivo para descartarla |
|---|---|
| Escritorio nuevo (.NET WinForms/WPF o VB.NET) | Exige instalar y actualizar en cada PC. Los datos van por la red de la PC a la base, lo que obliga a exponer el motor a la LAN. Además duplica la lógica de presentación. |
| Seguir con VB6 y parchar | Sin fuente, sin componentes y sin soporte (R-010). No es viable. |
| Microservicios | Volumen y equipo demasiado chicos: más piezas, más fallas posibles y más operación, sin beneficio medible. |
| SaaS en la nube | Depende de Internet para facturar. Costo recurrente. Datos fiscales fuera del comercio. |
| Electron | Sigue exigiendo instalar en cada PC y suma un runtime pesado. No aporta frente al navegador. |

## Consecuencias

- **Positivas:**
  - una sola instalación y actualizaciones centralizadas;
  - la base escucha solo en 127.0.0.1;
  - la lógica de negocio vive en un único lugar, probado;
  - funciona sin Internet.
- **Negativas:**
  - el servidor es un punto único de falla, lo que exige respaldo, restauración probada y un plan de reemplazo de hardware (ver [manual-tecnico.md](../manual-tecnico.md));
  - la impresión depende del navegador (PENDIENTE: probar con las impresoras del comercio);
  - sin certificado, el tráfico en la LAN viaja en HTTP: es un riesgo residual del [modelo de amenazas](../seguridad/modelo-amenazas.md).
- **Para crecer:** varias cajas usan el mismo servidor. La numeración ya es concurrente y segura (prueba «numera sin repetir con ventas simultáneas»).

## Evidencia

`apps/api/src/app.ts` (registra la API y sirve `apps/web/dist`), `apps/api/src/config.ts` (`HOST`, `PORT`, TLS opcional), `ops/postgres-local.ps1` (`listen_addresses = '127.0.0.1'`).
