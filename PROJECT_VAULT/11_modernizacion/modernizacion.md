---
id: "PV-TOBE-MOC"
titulo: "Modernización (TO-BE): Franco Gestión"
tipo: "moc"
nivel: 1
modulos: ["todos"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Mapa de la reconstrucción de PuntoV como Franco Gestión (web en la LAN con Node 24 y PostgreSQL 18): arquitectura, migración verificada, equivalencia funcional, decisiones pendientes, calidad y operación."
fuentes: ["04_datos/calidad-de-datos.md", "03_funcional/mapa-funcional.md"]
tags: ["puntov/tobe", "puntov/moc"]
actualizado: "2026-11-30"
---

# Modernización (TO-BE): Franco Gestión

> **AS-IS** es lo que describe el resto de esta bóveda: PuntoV, hecho en VB6 sobre SQL Server 2008.
> **TO-BE** es el sistema nuevo, Franco Gestión. Esta carpeta lo resume; la documentación completa vive junto al código.

| Tema | Nota | Documento completo (en el repositorio) |
|---|---|---|
| Arquitectura y tecnología | [[arquitectura-to-be]] | `docs/arquitectura.md` y `docs/adr/` |
| Migración de datos | [[migracion-resultados]] | `docs/migracion.md` y `migracion/informes/` |
| Equivalencia funcional y decisiones | [[equivalencia-y-decisiones]] | `docs/equivalencia-funcional.md` y `docs/decisiones-pendientes.md` |
| Calidad, rendimiento y operación | [[operacion-y-calidad]] | `docs/pruebas.md`, `docs/rendimiento.md` y `docs/manual-tecnico.md` |

**Dónde está:**
- Código: `C:\Users\Dell Vostro\FrancoGestion`, en un repositorio propio.
- Base nueva: PostgreSQL 18 en `127.0.0.1:55432`, con los datos en `%USERPROFILE%\FrancoGestionDatos`.
- El sistema original (la base PUNTOV y la carpeta del comercio) solo se leyó; no se modificó.

**Estado al 2026-11-30:**
- Está construido y probado en la PC de desarrollo.
- **No reemplaza a PuntoV** hasta un corte autorizado. Hay dos decisiones bloqueantes: D-02 (timbrado) y D-18 (respaldo actual); ver [[equivalencia-y-decisiones]].
- Los hallazgos sobre los datos heredados que surgieron de la migración se sumaron al AS-IS en [[calidad-de-datos]] (Q-17 a Q-21).
