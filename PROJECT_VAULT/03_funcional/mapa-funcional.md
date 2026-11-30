---
id: "PV-FUN-MAPA"
titulo: "Mapa funcional"
tipo: "indice"
nivel: 2
estado_conocimiento: "INFERIDA"
confianza: "alta"
resumen: "Los 11 módulos de PuntoV, su flujo de negocio, sus tablas y pantallas, y cuánto los usa Comercial Franco."
fuentes: ["08_grafo/modulos.md", "04_datos/_extraccion/filas.md", "05_ejecutable/menu-principal.md"]
tags: ["puntov/funcional", "indice", "tipo/moc"]
actualizado: "2026-11-29"
---

# Mapa funcional

## Flujo principal del negocio (INFERIDA alta: vistas, formularios y datos)
```mermaid
flowchart LR
  PRE[Presupuesto] -->|se convierte| FAC[Factura de venta]
  FAC -->|Contado 'C'| ARQ[Arqueo del turno de caja]
  FAC -->|Crédito 'R'| CUO[Cuotas + intereses]
  CUO --> REC[Recibo de cobro]
  REC -->|imputa importes| FAC
  REC --> ARQ
  EGR[Otros egresos] --> ARQ
  COM[Factura de compra] --> STK[(Stock en M_Producto)]
  FAC --> STK
  AJU[Ajustes + / -] --> STK
  FAC --> FIS[IVA · RG 90 · Factura electrónica]
  ARQ --> INF[Informes Crystal]
  FAC --> INF
```

## Módulos
| Módulo | Nota | Tablas principales (filas) | Uso en Franco |
|---|---|---|---|
| Ventas y facturación | [[ventas-y-facturacion]] | `T_FacturaCliente` (54.673), `T_FacturaClienteDetalle` (164.869) | **Intensivo** |
| Créditos, cuotas y cobranzas | [[creditos-y-cobranzas]] | `T_FacturaClienteCuota` (2.012), `T_PagoCliente` (8.347), `T_PagoClienteFactura` (8.740) | Alto |
| Compras, proveedores y pagos | [[compras-y-proveedores]] | `T_FacturaProveedor` (3.564), detalle (26.523), `T_PagoProveedor` (36) | Compras alto; pagos bajo |
| Productos, precios y stock | [[productos-y-stock]] | `M_Producto` (4.010), ajustes (5.193 − / 1.986 +) | Alto |
| Caja: arqueo, ingresos y egresos | [[caja-y-arqueo]] | `T_Arqueo` (1.635), `T_OtroEgreso` (858) | Alto desde oct/2019 |
| Presupuestos, remisiones y notas de crédito | [[presupuestos-remisiones-notas-credito]] | `T_Presupuesto` (982), notas de crédito (3 + 2) | Medio / casi nulo |
| Fiscal Paraguay | [[fiscal-paraguay]] | vistas IVA; `M_Timbrado` (0) | IVA sí; RG 90/FE no están en la base de 2022 |
| Usuarios, permisos y auditoría | [[usuarios-permisos-auditoria]] | `S_Usuario` (5), `S_RegistroBorrado` (15.746) | Alto (borrados) |
| Administración y utilidades | [[administracion-y-utilidades]] | `S_Parametro`, `S_Diccionario` (640) | Soporte |
| Informes y gráficos | [[informes]] | (lee vistas) · 187 `.rpt` | No verificable sin los `.rpt` |
| Rubros de otros clientes | [[rubros-no-usados]] | `M_Raza` (13) y tablas ausentes | **No usado** |

La asignación de tablas, vistas y pantallas a cada módulo está en `08_grafo/modulos.md`, con patrones por nombre, y se refleja en cada nota generada (`modulos:` en el frontmatter).
