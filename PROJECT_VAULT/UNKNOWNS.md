---
id: "PV-UNKNOWNS"
titulo: "Información desconocida o pendiente"
tipo: "pendientes"
nivel: 1
estado_conocimiento: "DESCONOCIDA"
confianza: "alta"
resumen: "16 preguntas abiertas (U-001…U-017; U-014 resuelta) con hipótesis, impacto y cómo resolverlas; incluye la contradicción abierta U-006."
tags: ["puntov/pendientes"]
actualizado: "2026-11-29"
---

# Información desconocida o pendiente

| ID | Pregunta | Hipótesis (no verificadas) | Impacto | Cómo resolverla |
|---|---|---|---|---|
| U-001 | ¿Cómo está hoy (2026) la base del comercio? ¿Usa factura electrónica, RG 90, depósitos? | El exe de 2026 lo soporta; la base vieja no | Todas las métricas son de 2022 | Respaldo actual (`Ctrl+F1`) |
| U-002 | ¿Qué significan `NS`, `SISTEGRA`, `URGENCIA`, `PISO`, `TIPOPRODVARI`? ¿`BDPW` es la clave de SQL o de Access? | Banderas por rubro | Configurar un entorno idéntico | Preguntar al proveedor o decompilar |
| U-003 | ¿Por qué hay **13.046 facturas sin detalle** (12.615 cobradas), casi todas de 2011–2018? | (a) purga con «Eliminar Facturas de Venta Hasta la Fecha», (b) borrado de líneas (8.736 registradas, menos que las faltantes), (c) cabeceras creadas y abandonadas | Ventas subestimadas antes de 2019 | Preguntar al dueño o soporte; ver los `.rpt`; decompilar la purga |
| U-004 | ¿Dónde están los 187 `.rpt`, `CopiaSegRestaurar.exe`, `Logo.bmp` e `INICACCE.bmp`? | En la carpeta de instalación del comercio | Informes y ejecución | Copiarlos del comercio |
| U-005 | ¿Cómo se protege el submenú Soporte Técnico y cómo funciona la activación? | Clave del proveedor por número de serie | Riesgo R-007 y licencia | Decompilar o preguntar al proveedor |
| U-006 | **CONTRADICTORIA:** el ini local dice `TipoCaja=002`, pero las 54.673 facturas tienen `001` | La columna se creó con `'001'` para todo; o el respaldo viene de la caja 001; o la caja 002 se agregó después de 2022 | Multicaja | Respaldo actual |
| U-007 | El servidor del ini remoto (IP pública, `sa`): ¿es del comercio o del proveedor? ¿Sigue expuesto? | Acceso remoto al SQL del comercio | Riesgo R-005 | Preguntar al dueño (sin escanear) |
| U-008 | ¿`TipoImpresion='N'` equivale a «nota interna sin valor fiscal»? | Antes de 2015 nada se imprimía por sistema; tal vez se usaban talonarios | Lectura fiscal de 2011–2018 | Preguntar al dueño |
| U-009 | ¿Por qué casi no se usan las notas de crédito (3 en 11 años)? | Las devoluciones se resuelven borrando o anulando facturas | Control interno | Preguntar |
| U-010 | ¿TURING INFORMATICA y «EGsys» son la misma empresa? | Mismo teléfono | Contacto de soporte y licencia | Confirmar con el comercio |
| U-011 | ¿Cómo funciona por dentro el código nativo (stock, intereses en factura, impresión)? | — | Requisitos exactos para reemplazarlo | Decompilación autorizada |
| U-012 | ¿El comercio usa la ficha de mascotas o la de consultas (botones en la factura)? | No (no hay tablas) | Alcance de un reemplazo | Preguntar |
| U-013 | En 2026, ¿la caja se lleva en Excel **además** del arqueo de PuntoV o **en lugar** de él? | Además (plataformas de cobro) | Diseño del módulo de caja | Preguntar a las cajeras o al dueño |
| U-015 | ¿Qué significan `S` y `N` en `T_PagoCliente.TipoEstado`? | ¿Rendido a caja? ¿Impreso? | Lectura de las cobranzas | Decompilar o preguntar |
| U-016 | ¿Cómo entran los cobros de recibos (`T_PagoCliente`) al arqueo, si `V_ArqueoIE` solo suma facturas de contado y egresos? | Otra vista o cálculo dentro del exe; o no entran | Diseño de un módulo de caja | Decompilar `T_Arqueo` o mirar el `.rpt` del arqueo |
| U-017 | ¿Cómo actualiza el exe el costo de un producto al comprar (último costo o promedio)? | Último costo (por «Precio de Costo Nuevo») | Margen y valuación de stock | Decompilar o comparar compras sucesivas con `M_Producto.PrecioCompra` |

## Resueltas
- **U-014 (resuelta el 29/11/2026 con VQ-22):** el saldo por cuotas (Gs 130,8 M) superaba al de facturas (Gs 110,8 M) porque 273 cuotas siguen pendientes aunque su factura está cobrada (247, Gs 65,7 M) o anulada (26, Gs 4,6 M). Además, 6 facturas pendientes sin detalle tienen cuotas por Gs 13,3 M que VQ-02 no suma. Ver [[creditos-y-cobranzas]].

Al resolver una, marcarla como resuelta aquí (con fecha y evidencia), actualizar la nota afectada y anotarlo en [[CHANGELOG]].
