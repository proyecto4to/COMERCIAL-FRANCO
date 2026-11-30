---
id: "PV-TOBE-EQ"
titulo: "Equivalencia funcional y decisiones pendientes"
tipo: "decision"
nivel: 2
modulos: ["todos"]
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Qué función del sistema anterior está equivalente, mejorada, parcial o retirada en Franco Gestión, y las 21 decisiones del negocio (D-01 a D-21) que deben tomarse antes o después del corte; D-02 y D-18 son bloqueantes."
fuentes: ["03_funcional/mapa-funcional.md", "09_riesgos/registro-de-riesgos.md"]
tags: ["puntov/tobe", "puntov/decisiones"]
actualizado: "2026-11-30"
---

# Equivalencia funcional y decisiones pendientes

Volver a [[modernizacion]]. La matriz completa, función por función, con evidencia, está en `docs/equivalencia-funcional.md`. Las decisiones con contexto y opciones, en `docs/decisiones-pendientes.md`.

**Estado del conocimiento:**
- Las equivalencias son **VERIFICADA**: cada una está respaldada por pruebas automáticas o por controles de la migración.
- El significado de algunas reglas del sistema anterior es **INFERIDA**, por ejemplo las series de numeración y el plan de cuotas.
- Lo que hace hoy el sistema nuevo en cada decisión es una **PROPUESTA** del equipo técnico, pendiente de que la apruebe el negocio.

**Equivalentes o mejoradas** (con prueba automática o control de migración):
- Ventas y cobranzas:
  - facturación de contado y a crédito, anulación, IVA incluido (10 %, 5 % y exentas), cuotas e intereses por atraso;
  - cobros con imputación a cuotas;
  - presupuestos con conversión a venta.
- Caja:
  - turno con conteo por denominaciones y egresos;
  - cierre administrativo de turnos de otros usuarios.
- Compras y stock:
  - compras y pagos a proveedores;
  - anulación de compras, que devuelve el stock;
  - ajustes de stock, con libro de movimientos.
- Administración:
  - usuarios con roles y auditoría;
  - alta y edición de catálogos;
  - informes de ventas, libro IVA, cuentas por cobrar, stock y caja, con CSV.

**Parciales o pendientes de implementación:**
- cheques nuevos;
- comisiones;
- informes dedicados de compras y de listas de precios;
- envío de presupuestos por correo o WhatsApp (D-20);
- notas de crédito y devoluciones nuevas (D-07): las heredadas están migradas y se pueden consultar.

**Retiradas por seguridad (requieren autorización expresa):** las utilidades destructivas del sistema anterior, como «Vaciar tablas», «Eliminar facturas hasta la fecha», «Activar sistema» y «Modificar IVA de vista» (D-12).

## Decisiones del negocio

| ID | Decisión | Qué hace hoy el sistema nuevo | Quién decide | Prioridad |
|---|---|---|---|---|
| D-01 | Cuenta del proveedor anterior | Inactiva | Dueño | Alta |
| D-02 | Timbrado y número inicial del punto 001-001 | Punto **inactivo** | Dueño + Contador | **Bloqueante** |
| D-03 | Series de numeración histórica y «nota interna» | Se conservan sin interpretar | Dueño + Contador | Media |
| D-04 | Estado de los vendedores | Todos activos | Dueño | Baja |
| D-05 | Líneas con cantidades atípicas | Se conservan | Dueño + Contador | Media |
| D-06 | Cálculo del arqueo | Se muestran los dos | Dueño | Alta |
| D-07 | Notas de crédito y devoluciones | Migradas, sin emisión | Dueño + Contador | Media |
| D-08 | Regla de saldos | Un recibo anulado no descuenta | Dueño + Contador | Alta |
| D-09 | Intereses por atraso | 3 % + 0,2 % diario | Dueño | Media |
| D-10 | Plan de cuotas y precio con interés | Cuotas iguales mensuales, sin recargo | Dueño | Alta |
| D-11 | Stock negativo | Se permite con aviso | Dueño | Baja |
| D-12 | Funciones destructivas del sistema anterior | Retiradas | Dueño | Alta |
| D-13 | Multimoneda | No implementada | Dueño | Baja |
| D-14 | Costo al comprar | Último costo | Dueño + Contador | Media |
| D-15 | HTTPS en la LAN | HTTP | Técnico + Dueño | Alta |
| D-16 | Cuotas heredadas de ventas ya cobradas o anuladas | Ocultas | Dueño | Baja |
| D-17 | Factura electrónica (SIFEN) y RG 90 | Fuera de esta versión | Dueño + Contador | Alta |
| D-18 | Respaldo actual para el corte | Datos hasta jun/2022 | Dueño + Técnico | **Bloqueante** |
| D-19 | Autorización de precio bajo el mínimo | Por permiso del usuario | Dueño | Media |
| D-20 | Envío de presupuestos por correo o WhatsApp | No implementado | Dueño | Baja |
| D-21 | Corrección de datos heredados con errores | Nada se corrige | Dueño + Contador | Media |

**Transición:** `docs/transicion.md` detalla el ensayo, la operación en paralelo, los criterios para pasar o no, el corte y el **rollback a PuntoV**, que es posible porque el original nunca se modificó. No se reemplaza el sistema en producción ni se redirige a nadie sin autorización expresa.
