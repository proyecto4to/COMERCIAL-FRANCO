---
id: "PV-FUN-RUBROS"
titulo: "Rubros de otros clientes del producto"
tipo: "modulo"
nivel: 2
modulos: ["rubros"]
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Funciones de PuntoV para ganadería, veterinaria, clínica, gastronomía, transporte, educación y servicio técnico que Comercial Franco no usa, con su evidencia."
fuentes: ["05_ejecutable/brecha-exe-vs-base.md", "04_datos/_extraccion/principales.md"]
tags: ["puntov/funcional", "modulo/rubros"]
actualizado: "2026-11-29"
---

# Rubros de otros clientes del producto

PuntoV es **un solo exe para muchos tipos de negocio**. Comercial Franco usa la parte comercial. El resto conviene conocerlo para no confundirlo con funciones del comercio y para estimar el alcance real si se reemplaza el sistema.

| Rubro | Evidencia en el exe (VERIFICADA) | Evidencia en la base | Uso en Franco |
|---|---|---|---|
| **Ganadería / centro de inseminación** | Menú «Central de I.A.» (existencia de semen), informes «Propietario y Raza», `M_Estancia`, `SelectEstancia` en el login | `M_Raza` (13 razas bovinas, de 2009), `M_Propietario` (0), principal `CIATER\Invitado` (2009) | No. Son restos de la base modelo |
| **Veterinaria / mascotas** | Botones «Mascota/Mascotas», «Consulta» y «Avisos» en la factura; `M_ClienteMascota`, `V_MascotaCliente*`, `IdClienteMascota` | Rubro VETERINARIA con 12 productos | Vende productos veterinarios, pero no usa la ficha de mascotas |
| **Clínica / consultorio** | `M_Paciente`, `T_InternacionProcedimientos`, `M_TipoAnalisisClinicoDetalle`, clave `CONSULTORIO` del ini | — | No |
| **Gastronomía** | `M_Mesa`, `V_MesaDisponible`, [[PV-OBJ-V_Cocina\|V_Cocina]], comandas (`F5 = Nueva Comanda`), clave `PISO` del ini | — | No |
| **Transporte / taller** | [[PV-OBJ-T_Viaje\|T_Viaje]], `M_Itinerario`, `M_Movil`, [[PV-OBJ-V_VehiHist\|V_VehiHist]], `M_Vehiculo` | — | No |
| **Educación** | `M_Alumno`, `M_Grado`, `M_Periodo`, `V_ClienteAlumno` | — | No |
| **Servicio técnico** | [[PV-OBJ-T_ReciboEquipo\|T_ReciboEquipo]], `M_Tecnico`, `V_FiltroEspecialTrabajoRealizado`, cámara web ([[PV-OBJ-MdlWebCam\|MdlWebCam]]) | — | No |
| **Editorial / distribución** | `V_NotaRemisionDetalleEditorial`, `V_NotaRemisionDetallePeso`, suscripciones (`V_ProductoSuscripto`) | — | No |

**Estado:** las referencias son VERIFICADAS. Que sean de otros clientes es INFERIDA alta: no hay datos en la base y algunas tienen nombres de rubros ajenos. Las bases `PUNTOV-UISA` y `DAVORIO` del exe apuntan a otras instalaciones del mismo producto ([[configuracion-abase-ini]]).
