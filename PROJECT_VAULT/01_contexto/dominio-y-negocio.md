---
id: "PV-CTX-NEGOCIO"
titulo: "Dominio y modelo de negocio"
tipo: "contexto"
nivel: 2
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Comercio multirrubro paraguayo: farmacia, electrodomésticos y ferretería; contado y crédito con cuotas; cobro de servicios (Pagoexpress, cargas); reglas fiscales de Paraguay."
fuentes: ["04_datos/metricas-del-negocio.md", "04_datos/_extraccion/catalogo_M_TipoProducto.md"]
tags: ["puntov/contexto", "negocio"]
actualizado: "2026-11-29"
---

# Dominio y modelo de negocio

## El comercio
- **Nombre en el sistema:** «FRANCO COMERCIAL» (`S_Parametro.Compania`). La dirección registrada es la localidad «FRANCO ISLA»; el README del repositorio la repite. VERIFICADA.
- **Tipo:** comercio minorista **multirrubro**, con 17 rubros de producto. Los que más venden son FARMACIA (Gs 1.458 M acumulados, 1.487 productos), ELECTRODOMÉSTICOS (Gs 1.191 M) y FERRETERÍA (Gs 421 M). Le siguen electrónica, electricidad, plomería, perfumería, bazar, librería, mueblería, cargas de celular, alquiler, veterinaria y juguetería. VERIFICADA · [[metricas-del-negocio]].
- **Clientes:** 1.081 registrados, de tipo minorista o mayorista. El «CLIENTE OCASIONAL» concentra el 58 % de las facturas: es venta de mostrador. VERIFICADA.
- **País y moneda:** Paraguay, en guaraníes sin decimales (`S_Parametro.IVA = 10`, `FactDecimal`). VERIFICADA.

## Cómo gana dinero (INFERIDA alta, con datos VERIFICADOS)
| Línea | Evidencia |
|---|---|
| Venta de mercadería de contado | `T_FacturaCliente.TipoFactura='C'`: 47.893 facturas |
| Venta a crédito en cuotas, con intereses | `TipoFactura='R'`: 6.780 facturas; `T_FacturaClienteCuota`; 3 % moratorio + 0,2 % diario ([[creditos-y-cobranzas]]) |
| Electrodomésticos financiados | La mayor parte de las ventas grandes son electrodomésticos Tokyo, con margen de alrededor del 28–35 % |
| Cobro de servicios y billeteras | Productos «INGRESO/EGRESO PAGO EXPRESS» (neto −Gs 25,8 M) y «MINI CARGA TIGO / MAXI CARGA PERSONAL» ([[caja-y-arqueo]]) |
| Fotocopias y alquiler | Rubros FOTOCOPIAS y ALQUILER |

## Reglas del dominio paraguayo que el sistema implementa
- **IVA incluido en el precio:** tasas 10 %, 5 % y exentas. Ver [[fiscal-paraguay]].
- **RUC** del cliente en cada factura. Hay una utilidad para «Actualizar-Importar RUC de DNIT».
- **Timbrado** y numeración de facturas `001-00X-…` («Modificar Nro de Facturas 001-005»).
- **RG 90/2021:** registro de comprobantes ante la DNIT, con vistas `V_RG90_*` en el exe; no están en la base de 2022.
- **Factura electrónica SIFEN:** botones «ECDC», «Tipos de Pagos Fact. Electronica» y «Inutilizacion por Problema de Sistema» en el exe de 2026.

## Operación diaria (de los datos)
- Dos turnos de caja (`T_Arqueo`): desde oct/2019 dos cajeras hacen el 96 % de los arqueos. La planilla de 2026 confirma los turnos de mañana y tarde ([[prototipo-caja-html]], DECLARADA por la memoria del proyecto).
- Ventas de lunes a domingo, con menos movimiento el domingo (3.848 facturas frente a ~9.000 de lunes a viernes).
- Egresos de caja: sueldos, préstamos, cargas de saldo, publicidad, ANDE, internet y telefonía (`T_OtroEgreso`).
