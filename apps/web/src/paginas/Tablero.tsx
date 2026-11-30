/** Tablero: indicadores del día y del mes, ventas por día y últimas ventas. */
import type { Tablero as DatosTablero } from '@franco/contratos';
import { Banknote, CalendarDays, CircleAlert, Package, Receipt, ShoppingCart, TrendingUp, Wallet } from 'lucide-react';
import { esError } from '../api/cliente.ts';
import { useConsulta } from '../api/consultas.ts';
import { columnasVentas } from '../componentes/columnasVentas.tsx';
import { ErrorCarga } from '../componentes/estados.tsx';
import { GraficoBarras } from '../componentes/GraficoBarras.tsx';
import { Aviso, BotonEnlace, CabeceraPagina, Esqueleto, Insignia, Kpi, Tabla, Tarjeta } from '../ds/index.ts';
import { Enlace } from '../enrutador.tsx';
import { useSesion } from '../sesion.tsx';
import { formatearEntero, gs } from '../util/formato.ts';

export default function Tablero() {
  const { usuario, tiene } = useSesion();
  const consulta = useConsulta<DatosTablero>('tablero', { habilitada: tiene('informes.ver') || tiene('ventas.ver'), refrescarCada: 60_000 });
  const d = consulta.data;
  const sinPermiso = esError(consulta.error, 403) || (!tiene('informes.ver') && !tiene('ventas.ver'));

  return (
    <div className="pagina">
      <CabeceraPagina
        titulo="Tablero"
        descripcion={`Hola, ${usuario.nombre}.`}
        acciones={
          <>
            {tiene('ventas.crear') && (
              <BotonEnlace a="/ventas/nueva" variante="primario" icono={<ShoppingCart size={16} aria-hidden="true" />}>
                Nueva venta
              </BotonEnlace>
            )}
            {tiene('cobranzas.cobrar') && (
              <BotonEnlace a="/cobranzas/nuevo" icono={<Wallet size={16} aria-hidden="true" />}>
                Registrar cobro
              </BotonEnlace>
            )}
            {tiene('caja.operar') && (
              <BotonEnlace a="/caja" icono={<Banknote size={16} aria-hidden="true" />}>
                Caja
              </BotonEnlace>
            )}
          </>
        }
      />
      {sinPermiso ? (
        <Aviso tono="info" titulo="Accesos rápidos">
          Use el menú para trabajar. Los indicadores del negocio se muestran a quienes tienen permiso de informes.
        </Aviso>
      ) : consulta.isError ? (
        <ErrorCarga error={consulta.error} reintentar={() => void consulta.refetch()} />
      ) : (
        <>
          {d && !d.turnoAbierto && tiene('caja.operar') && (
            <Aviso tono="alerta" titulo="No hay un turno de caja abierto" accion={<BotonEnlace a="/caja" tamano="compacto">Abrir turno</BotonEnlace>}>
              Las ventas de contado se asocian al turno abierto del cajero.
            </Aviso>
          )}
          <section aria-label="Indicadores">
            {d ? (
              <div className="kpis">
                <Kpi etiqueta="Ventas de hoy" icono={<Receipt size={16} aria-hidden="true" />} valor={gs(d.ventasHoy)} detalle={`${formatearEntero(d.cantidadVentasHoy)} comprobantes`} tono="primario" />
                <Kpi etiqueta="Ventas del mes" icono={<CalendarDays size={16} aria-hidden="true" />} valor={gs(d.ventasMes)} />
                <Kpi etiqueta="Cobros del mes" icono={<TrendingUp size={16} aria-hidden="true" />} valor={gs(d.cobrosMes)} />
                <Kpi etiqueta="Saldo por cobrar" icono={<Wallet size={16} aria-hidden="true" />} valor={gs(d.saldoPorCobrar)} />
                <Kpi
                  etiqueta="Cuotas vencidas"
                  icono={<CircleAlert size={16} aria-hidden="true" />}
                  valor={formatearEntero(d.cuotasVencidas)}
                  tono={d.cuotasVencidas > 0 ? 'alerta' : undefined}
                  detalle={tiene('cobranzas.ver') ? <Enlace a="/cobranzas">Ver deudores</Enlace> : undefined}
                />
                <Kpi
                  etiqueta="Productos bajo el mínimo"
                  icono={<Package size={16} aria-hidden="true" />}
                  valor={formatearEntero(d.productosBajoMinimo)}
                  tono={d.productosBajoMinimo > 0 ? 'alerta' : undefined}
                  detalle={d.turnoAbierto ? <Insignia tono="info">Turno de caja abierto</Insignia> : <Insignia tono="neutro">Sin turno abierto</Insignia>}
                />
              </div>
            ) : (
              <div className="kpis">
                {Array.from({ length: 6 }, (_, i) => (
                  <div className="kpi" key={i}>
                    <Esqueleto lineas={2} />
                  </div>
                ))}
              </div>
            )}
          </section>
          <div className="dos-columnas">
            <Tarjeta titulo="Ventas por día" id="t-grafico">
              {d ? <GraficoBarras datos={d.ventasPorDia} titulo="Ventas por día del período reciente" /> : <Esqueleto lineas={6} />}
            </Tarjeta>
            <Tarjeta titulo="Últimas ventas" id="t-ultimas" sinRelleno acciones={tiene('ventas.ver') && <BotonEnlace a="/ventas" tamano="compacto">Ver todas</BotonEnlace>}>
              <Tabla
                columnas={columnasVentas.filter((c) => ['numero', 'cliente', 'estado', 'total'].includes(c.clave))}
                filas={d?.ultimasVentas}
                cargando={consulta.isPending}
                claveFila={(v) => v.id}
                titulo="Últimas ventas"
                compacta
                ordenable={false}
              />
            </Tarjeta>
          </div>
        </>
      )}
    </div>
  );
}
