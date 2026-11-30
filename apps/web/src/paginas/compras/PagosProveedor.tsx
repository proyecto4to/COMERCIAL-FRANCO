/** Pagos a proveedores: imputación a compras pendientes (sale de la caja: requiere turno abierto) e historial. */
import { zPagoProveedor, type PagoProveedorEntrada } from '@franco/contratos';
import { Coins } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { comoFilas } from '../../api/cliente.ts';
import { useConsulta, useMutacion } from '../../api/consultas.ts';
import { buscarProveedores, type ProveedorResumen } from '../../componentes/busquedas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import { FiltroFechas } from '../../componentes/FiltroFechas.tsx';
import {
  Aviso, Boton, BotonEnlace, BuscadorCombo, CabeceraPagina, Casilla, EntradaGuaranies, PanelPestana, Pestanas, ResumenErrores, Tabla, TablaGenerica, Tarjeta, useAvisos,
} from '../../ds/index.ts';
import { useParametrosBusqueda } from '../../enrutador.tsx';
import { useSesion } from '../../sesion.tsx';
import { formatearFecha, gs, haceDias, hoy } from '../../util/formato.ts';
import { erroresDeServidor, validar, type Errores } from '../../util/formularios.ts';
import type { CompraFila } from './tipos.ts';

function NuevoPago({ proveedorInicial, compraInicial }: { proveedorInicial?: number; compraInicial?: number }) {
  const { avisar } = useAvisos();
  const { tiene } = useSesion();
  const [proveedor, setProveedor] = useState<ProveedorResumen | null>(proveedorInicial ? { id: proveedorInicial, nombre: `Proveedor N.º ${proveedorInicial}` } : null);
  const [importes, setImportes] = useState<Record<number, number | null>>({});
  const [incluidas, setIncluidas] = useState<Set<number>>(new Set());
  const [errores, setErrores] = useState<Errores>({});
  const pendientes = useConsulta<unknown>('compras', { query: { proveedorId: proveedor?.id, estado: 'pendiente', porPagina: 200 }, habilitada: Boolean(proveedor) });
  const compras = useMemo(() => comoFilas<CompraFila>(pendientes.data).filter((c) => c.estado === 'pendiente' && (c.saldo ?? 0) > 0 && (!proveedor || c.proveedorId === undefined || c.proveedorId === proveedor.id)), [pendientes.data, proveedor]);
  const pagar = useMutacion<{ id?: number; numeroRecibo?: number; total?: number }, PagoProveedorEntrada>('pagoProveedorCrear', { invalidar: ['compras', 'compra', 'pagosProveedor', 'turno'] });

  // Al cargar: nombre real del proveedor y la compra preseleccionada desde la lista de compras.
  useEffect(() => {
    if (!compras.length) return;
    const nombre = compras.find((c) => c.proveedor)?.proveedor;
    if (nombre && proveedor && proveedor.nombre.startsWith('Proveedor N.º')) setProveedor({ ...proveedor, nombre });
    if (compraInicial && compras.some((c) => c.id === compraInicial) && !incluidas.size) {
      setIncluidas(new Set([compraInicial]));
      setImportes({ [compraInicial]: compras.find((c) => c.id === compraInicial)?.saldo ?? null });
    }
  }, [compras, compraInicial, incluidas.size, proveedor]);

  const total = [...incluidas].reduce((a, id) => a + (importes[id] ?? 0), 0);

  const alternar = (c: CompraFila, si: boolean) => {
    setIncluidas((s) => {
      const n = new Set(s);
      if (si) n.add(c.id);
      else n.delete(c.id);
      return n;
    });
    if (si && importes[c.id] == null) setImportes((m) => ({ ...m, [c.id]: c.saldo ?? null }));
  };

  const confirmar = () => {
    const aplicaciones = [...incluidas].map((id) => ({ compraId: id, importe: importes[id] ?? 0 }));
    const errs: Errores = {};
    for (const a of aplicaciones) {
      const saldo = compras.find((c) => c.id === a.compraId)?.saldo ?? Infinity;
      if (a.importe > saldo) errs[`imp-${a.compraId}`] = `Supera el saldo (${gs(saldo)})`;
    }
    const v = validar(zPagoProveedor, { proveedorId: proveedor?.id, aplicaciones });
    if (!v.ok) Object.assign(errs, aplicaciones.length ? v.errores : { _: 'Elija al menos una compra a pagar' });
    setErrores(errs);
    if (!v.ok || Object.keys(errs).length) return;
    pagar.mutate(
      { cuerpo: v.datos },
      {
        onSuccess: (r) => {
          avisar({ tono: 'exito', titulo: 'Pago registrado', texto: `${r?.numeroRecibo ? `Recibo N.º ${r.numeroRecibo} · ` : ''}${gs(r?.total ?? total)}` });
          setIncluidas(new Set());
          setImportes({});
        },
        onError: (e) => {
          const s = erroresDeServidor(e.detalles);
          setErrores(Object.keys(s).length ? s : { _: e.message });
        },
      },
    );
  };

  return (
    <div className="pila">
      <Aviso tono="info" accion={tiene('caja.operar') && <BotonEnlace a="/caja" tamano="compacto">Ir a la caja</BotonEnlace>}>
        El pago sale del efectivo de la caja: necesita un turno de caja abierto.
      </Aviso>
      <ResumenErrores errores={errores._ ? { _: errores._ } : {}} />
      <Tarjeta titulo="Proveedor" id="t-prov-pago">
        <BuscadorCombo<ProveedorResumen>
          etiqueta="Proveedor"
          obligatorio
          claveCache="proveedores-pago"
          buscar={(q, s) => buscarProveedores(q, s)}
          aOpcion={(p) => ({ id: p.id, texto: p.nombre, detalle: p.ruc ?? '' })}
          alSeleccionar={(p) => {
            setProveedor(p);
            setIncluidas(new Set());
            setImportes({});
          }}
          valorInicial={proveedor?.nombre ?? ''}
          error={errores.proveedorId}
        />
      </Tarjeta>
      {proveedor && (
        <Tarjeta titulo="Compras pendientes" id="t-pend-pago" sinRelleno acciones={<strong>Total a pagar: {gs(total)}</strong>}>
          {pendientes.isError ? (
            <ErrorCarga error={pendientes.error} reintentar={() => void pendientes.refetch()} />
          ) : (
            <Tabla<CompraFila>
              titulo="Compras pendientes del proveedor"
              filas={pendientes.data === undefined ? undefined : compras}
              cargando={pendientes.isFetching}
              claveFila={(c) => c.id}
              vacio="Este proveedor no tiene compras pendientes de pago."
              ordenable={false}
              columnas={[
                { clave: 'sel', titulo: <span className="sr">Pagar</span>, celda: (c) => <Casilla etiqueta={<span className="sr">Pagar factura {c.numero}</span>} checked={incluidas.has(c.id)} onChange={(e) => alternar(c, e.target.checked)} /> },
                { clave: 'numero', titulo: 'Factura', celda: (c) => <span className="mono">{c.numero ?? c.id}</span> },
                { clave: 'fecha', titulo: 'Fecha', celda: (c) => formatearFecha(c.fecha) },
                { clave: 'total', titulo: 'Total', num: true, celda: (c) => gs(c.total) },
                { clave: 'saldo', titulo: 'Saldo', num: true, celda: (c) => gs(c.saldo) },
                {
                  clave: 'importe',
                  titulo: 'Importe a pagar',
                  num: true,
                  celda: (c) => (
                    <div className="pila" style={{ gap: '2px' }}>
                      <EntradaGuaranies
                        aria-label={`Importe a pagar de la factura ${c.numero ?? c.id}`}
                        valor={incluidas.has(c.id) ? importes[c.id] ?? null : null}
                        disabled={!incluidas.has(c.id)}
                        aria-invalid={errores[`imp-${c.id}`] ? true : undefined}
                        alCambiar={(v) => setImportes((m) => ({ ...m, [c.id]: v }))}
                      />
                      {errores[`imp-${c.id}`] && <span className="campo-error">{errores[`imp-${c.id}`]}</span>}
                    </div>
                  ),
                },
              ]}
            />
          )}
        </Tarjeta>
      )}
      {proveedor && (
        <div>
          <Boton variante="primario" tamano="grande" icono={<Coins size={18} aria-hidden="true" />} cargando={pagar.isPending} disabled={!incluidas.size} onClick={confirmar}>
            Registrar pago por {gs(total)}
          </Boton>
        </div>
      )}
    </div>
  );
}

function Historial() {
  const [busqueda, fijar] = useParametrosBusqueda();
  const desde = busqueda.get('desde') ?? haceDias(89);
  const hasta = busqueda.get('hasta') ?? hoy();
  const c = useConsulta<unknown>('pagosProveedor', { query: { desde, hasta, porPagina: 200 } });
  return (
    <div className="pila">
      <section className="tarjeta" aria-label="Filtros">
        <div className="filtros">
          <FiltroFechas desde={desde} hasta={hasta} alCambiar={(r) => fijar(r)} />
        </div>
      </section>
      {c.isError && <ErrorCarga error={c.error} reintentar={() => void c.refetch()} />}
      <section className="tarjeta" aria-label="Pagos del período">
        <TablaGenerica filas={c.data === undefined ? undefined : comoFilas(c.data)} cargando={c.isPending} titulo="Pagos a proveedores del período" totales vacio="No hay pagos en el período." />
      </section>
    </div>
  );
}

export default function PagosProveedor() {
  const { tiene } = useSesion();
  const [busqueda, fijar] = useParametrosBusqueda();
  const puedePagar = tiene('compras.registrar');
  const vista = busqueda.get('vista') === 'historial' || !puedePagar ? 'historial' : 'nuevo';
  const proveedorInicial = Number(busqueda.get('proveedor')) || undefined;
  const compraInicial = Number(busqueda.get('compra')) || undefined;
  return (
    <div className="pagina">
      <CabeceraPagina titulo="Pagos a proveedores" descripcion="Imputación de pagos a facturas de compra a crédito." />
      <Pestanas
        idBase="pagos"
        etiqueta="Pagos a proveedores"
        activa={vista}
        alCambiar={(id) => fijar({ vista: id === 'historial' ? 'historial' : null })}
        pestanas={[...(puedePagar ? [{ id: 'nuevo', etiqueta: 'Nuevo pago' }] : []), { id: 'historial', etiqueta: 'Pagos realizados' }]}
      />
      <PanelPestana idBase="pagos" id="nuevo" activa={vista}>
        <NuevoPago key={`${proveedorInicial}-${compraInicial}`} proveedorInicial={proveedorInicial} compraInicial={compraInicial} />
      </PanelPestana>
      <PanelPestana idBase="pagos" id="historial" activa={vista}>
        <Historial />
      </PanelPestana>
    </div>
  );
}
