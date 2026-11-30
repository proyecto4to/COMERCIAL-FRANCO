---
id: "PV-TOBE-OPS"
titulo: "Calidad, rendimiento y operación del sistema nuevo"
tipo: "operacion"
nivel: 2
modulos: ["todos"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "80 pruebas automáticas y 5 E2E con accesibilidad en verde; la API nueva es entre 1,4 y ~630 veces más rápida que las vistas del sistema anterior en 7 de 8 operaciones; respaldo con recuperación probada; npm audit sin vulnerabilidades."
fuentes: ["10_operacion/entorno-de-analisis.md"]
tags: ["puntov/tobe", "puntov/operacion"]
actualizado: "2026-11-30"
---

# Calidad, rendimiento y operación

Volver a [[modernizacion]]. Los documentos completos están en el repositorio: `docs/pruebas.md`, `docs/rendimiento.md`, `docs/manual-tecnico.md` y `docs/seguridad/`.

## Pruebas (todas en verde al 2026-11-30)

| Tipo | Cantidad | Qué cubre |
|---|---:|---|
| Unitarias del dominio | 26 | IVA incluido, redondeos, cuotas e intereses, caja, timbrado, RUC, stock |
| Integración de la API | 42 | Seguridad (CSRF, bloqueo, permisos, inyección SQL), ventas, cobros, anulaciones, caja, compras, catálogos, numeración concurrente, auditoría inmutable |
| Migración | 12 | Normalización, mapeo, y reconciliación de solo lectura sobre la base migrada |
| E2E con axe (WCAG 2.2 AA) | 5 | Ingreso, cambio de clave, un día de caja completo con lector de barras, 12 pantallas de administración, catálogos |

Las pruebas E2E encontraron y ayudaron a corregir 3 defectos reales:
- un parámetro de búsqueda que no coincidía entre la web y la API;
- contraste insuficiente;
- un nombre accesible que no contenía el texto visible (WCAG 2.5.3).

## Rendimiento (mismos datos, mismo equipo)

| Operación | Anterior (SQL de sus vistas) | Nuevo (API completa) |
|---|---:|---:|
| Ventas de un mes por día | 8.376 ms | **13 ms** |
| Libro IVA de un mes | 177 ms | **34 ms** |
| Cuentas por cobrar | 120 ms | **48 ms** |
| Listado de ventas (50) | 397 ms | **15 ms** |
| Ventas del año por producto | 142 ms | 195 ms (variable entre corridas) |

Son medianas. Facturar una venta completa tarda 35 ms. Detalle y método en `docs/rendimiento.md`.

## Operación

- **Respaldo:** `ops/respaldo.ps1 respaldar|verificar|restaurar`. La prueba de recuperación real restauró 133 tablas y 635.117 filas idénticas, con las huellas de 6 tablas clave iguales, en 22 s.
- **Servicio:** `ops/servicio.ps1` arranca la API al iniciar sesión, hace un respaldo diario y una prueba de recuperación semanal. Está escrito, pero se instala recién en el servidor definitivo.
- **Revisión independiente de seguridad** (un agente sin el contexto de la construcción): 0 hallazgos críticos ni altos, 5 medios y 8 bajos. Todos se corrigieron, salvo 4 riesgos residuales documentados como L-25 a L-28. Detalle en `docs/seguridad/informe-seguridad.md`.
- **Dependencias:** `npm audit` da 0 vulnerabilidades en 203 paquetes, todos con licencias permisivas.
- **Administración por consola:** `apps/api/src/cli-admin.ts listar|restablecer|crear` muestra la clave temporal una sola vez y nunca la guarda.
