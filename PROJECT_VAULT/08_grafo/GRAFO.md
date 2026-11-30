---
id: "PV-GRAFO"
titulo: "Grafo de conocimiento"
tipo: "grafo"
nivel: 2
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Entidades y relaciones del proyecto (artefactos, base, módulos, tablas, vistas, objetos, componentes, riesgos, notas) en Mermaid y en grafo-datos.md, y cómo usarlo para evaluar el impacto de un cambio."
fuentes: ["08_grafo/grafo-datos.md", "08_grafo/modulos.md"]
tags: ["puntov/grafo", "tipo/moc"]
actualizado: "2026-11-29"
---

# Grafo de conocimiento

Versión programática: [[grafo-datos]] (JSON dentro de un bloque de código), regenerada con [[construir_grafo]]. Cada arista tiene `tipo`, `estado`, `confianza` y `evidencia`. Cada nodo tiene `grado_entrada` y `grado_salida`: un grado de entrada alto indica que **cambiar ese nodo impacta a muchos**.

## Tipos
| Nodos | Aristas |
|---|---|
| `artefacto`, `base_de_datos`, `servidor_externo`, `servicio_externo` | `contiene`, `configura_conexion`, `lee_configuracion`, `se_conecta`, `versiona`, `credencial_embebida`, `usa_http` |
| `modulo` | `incluye` (módulo → tabla, vista u objeto; INFERIDA) |
| `tabla`, `vista` | `referencia_fk` (declarada), `referencia_implicita` (INFERIDA), `lee` (vista → tabla o vista) |
| `formulario`, `modulo_codigo`, `clase`, `control_usuario` | `contiene` (exe → objeto), `opera_sobre` (formulario → tabla homónima; INFERIDA) |
| `componente` (OCX), `libreria_api` | `requiere`, `llama_api`, `referencia_sql` (exe → tabla o vista nombrada en cadenas) |
| `riesgo` | `afecta` |
| `nota` | `documenta` (nota → entidad), `enlaza` (wikilink) |

## Vista general
```mermaid
flowchart LR
  REPO[(repo git)] -->|versiona| EXE[PuntoV.exe]
  REPO -->|versiona| RAR[BaseDeDatos.rar]
  REPO -->|versiona| INIR[ini remoto]
  RAR -->|contiene| BD[(PUNTOV)]
  INI[aBase.ini] -->|configura| BD
  INIL[ini local] -->|configura| BD
  INIR -->|configura| BD
  EXE -->|lee| INI
  EXE -->|se conecta| BD
  EXE -->|requiere| OCX[9 OCX]
  EXE -->|contiene| OBJ[109 objetos VB6]
  EXE -.->|credencial embebida| DAV[(DAVORIO ajeno)]
  BD -->|contiene| TAB[60 tablas]
  BD -->|contiene| VIS[61 vistas]
  VIS -->|lee| TAB
  OBJ -->|opera sobre| TAB
  MOD[11 módulos] -->|incluye| TAB
  MOD -->|incluye| OBJ
  RSK[17 riesgos] -->|afecta| EXE
  RSK -->|afecta| REPO
  PROTO[prototipo caja HTML] -.->|modela| CAJA[módulo caja]
```

## Núcleo de dependencias de datos (lo más impactante de cambiar)
```mermaid
flowchart TD
  FC[T_FacturaCliente] --> VFC[V_FacturaCliente]
  FCD[T_FacturaClienteDetalle] --> VFC
  MC[M_Cliente] --> VFC
  VFC --> VSALDO[V_FacturaClienteSaldo]
  PCF[T_PagoClienteFactura] --> VSALDO
  VSALDO --> VPAGO[V_FacturaClientePago]
  VFC --> VAIE[V_ArqueoIE]
  VOE[V_OtroEgreso] --> VAIE
  OE[T_OtroEgreso] --> VOE
  CUO[T_FacturaClienteCuota] --> VDA[V_FacturaClienteCuotaDiasAtraso] --> VINT[V_FacturaClienteCuotaIntereses]
  FCD --> VIVA[V_FacturaClienteIVA105]
  FC --> VIVA
  PROD[M_Producto] --> FCD
```

## Cómo evaluar el impacto de un cambio
1. Buscar el nodo en [[grafo-datos]] (p. ej. `tab:T_FacturaCliente`).
2. Seguir las aristas **entrantes** de tipo `lee`, `opera_sobre`, `referencia_fk`, `referencia_implicita` y `referencia_sql`: son los consumidores que se rompen o cambian.
3. Seguir `documenta` para saber qué notas actualizar.

Los nodos más dependidos están en `estadisticas.top_dependidos` y las cantidades por tipo en `estadisticas`, dentro de [[grafo-datos]].
