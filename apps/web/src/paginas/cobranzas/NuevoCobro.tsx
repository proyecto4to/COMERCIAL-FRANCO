/**
 * Registrar cobro: elegir cliente → cuotas y ventas pendientes con intereses sugeridos (editables) → imputación.
 * La imputación automática reparte un monto de la deuda más antigua a la más nueva (regla del dominio).
 */
import { zCobro, type Cliente, type ClienteResumen, type CobroEntrada, type CuentaCliente } from '@franco/contratos';
import { imputarPago } from '@franco/dominio';
import { Calculator, Wallet } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useConsulta, useMutacion } from '../../api/consultas.ts';
import { buscarClientes } from '../../componentes/busquedas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import {
  Aviso, Boton, BotonEnlace, BuscadorCombo, CabeceraPagina, Campo, Casilla, Entrada, EntradaGuaranies, Insignia, Kpi, ResumenErrores, Tabla, Tarjeta, useAvisos,
} from '../../ds/index.ts';
import { Enlace, useParametrosBusqueda } from '../../enrutador.tsx';
import { formatearFecha, gs } from '../../util/formato.ts';
import { erroresDeServidor, validar, type Errores } from '../../util/formularios.ts';

interface Partida {
  clave: string;
  ventaId: number;
  cuotaId?: number;
  descripcion: string;
  fecha: string;
  saldo: number;
  diasAtraso: number;
  moratorio: number;
  punitorio: number;
}

interface Imputacion { incluida: boolean; importe: number | null; moratorio: number | null; punitorio: number | null }

function partidasDe(cuenta: CuentaCliente): Partida[] {
  const conCuotas = new Set(cuenta.cuotas.map((c) => c.ventaId));
  const cuotas: Partida[] = cuenta.cuotas
    .filter((c) => c.saldo > 0)
    .map((c) => ({ clave: `c${c.id}`, ventaId: c.ventaId, cuotaId: c.id, descripcion: `Venta N.º ${c.ventaNumero ?? c.ventaId} · cuota ${c.numero}`, fecha: c.vencimiento, saldo: c.saldo, diasAtraso: c.diasAtraso, moratorio: c.moratorio, punitorio: c.punitorio }));
  const ventas: Partida[] = cuenta.ventasPendientes
    .filter((v) => v.saldo > 0 && !conCuotas.has(v.id))
    .map((v) => ({ clave: `v${v.id}`, ventaId: v.id, descripcion: `Venta ${v.numero}`, fecha: v.fecha.slice(0, 10), saldo: v.saldo, diasAtraso: 0, moratorio: 0, punitorio: 0 }));
  return [...cuotas, ...ventas].sort((a, b) => a.fecha.localeCompare(b.fecha));
}

export default function NuevoCobro() {
  const { avisar } = useAvisos();
  const [busqueda, fijar] = useParametrosBusqueda();
  const clienteId = Number(busqueda.get('cliente')) || null;
  const cliente = useConsulta<Cliente>('cliente', { params: { id: clienteId ?? '' }, habilitada: clienteId !== null });
  const cuenta = useConsulta<CuentaCliente>('clienteCuenta', { params: { id: clienteId ?? '' }, habilitada: clienteId !== null });
  const [imp, setImp] = useState<Record<string, Imputacion>>({});
  const [monto, setMonto] = useState<number | null>(null);
  const [descripcion, setDescripcion] = useState('');
  const [errores, setErrores] = useState<Errores>({});
  const [ultimo, setUltimo] = useState<{ id?: number; numeroRecibo?: number; total?: number } | null>(null);
  const cobrar = useMutacion<{ id?: number; numeroRecibo?: number; total?: number }, CobroEntrada>('cobroCrear', {
    invalidar: ['clienteCuenta', 'deudores', 'cobros', 'ventas', 'venta', 'tablero', 'turno', 'clientes'],
  });

  const partidas = useMemo(() => (cuenta.data ? partidasDe(cuenta.data) : []), [cuenta.data]);
  useEffect(() => setImp({}), [clienteId]);

  const estado = (p: Partida): Imputacion => imp[p.clave] ?? { incluida: false, importe: null, moratorio: null, punitorio: null };
  const fijarImp = (p: Partida, cambios: Partial<Imputacion>) => setImp((m) => ({ ...m, [p.clave]: { ...estado(p), ...cambios } }));
  const incluir = (p: Partida, si: boolean) => fijarImp(p, si ? { incluida: true, importe: estado(p).importe ?? p.saldo, moratorio: estado(p).moratorio ?? p.moratorio, punitorio: estado(p).punitorio ?? p.punitorio } : { incluida: false });

  const incluidas = partidas.filter((p) => estado(p).incluida);
  const capital = incluidas.reduce((a, p) => a + (estado(p).importe ?? 0), 0);
  const intereses = incluidas.reduce((a, p) => a + (estado(p).moratorio ?? 0) + (estado(p).punitorio ?? 0), 0);

  const imputarAutomatico = () => {
    if (!monto || monto <= 0) return;
    const indice = new Map(partidas.map((p, i) => [i + 1, p]));
    const r = imputarPago(partidas.map((p, i) => ({ id: i + 1, saldo: p.saldo, vencimiento: p.fecha })), monto);
    const nuevo: Record<string, Imputacion> = {};
    for (const x of r.imputaciones) {
      const p = indice.get(x.id)!;
      nuevo[p.clave] = { incluida: true, importe: x.importe, moratorio: x.saldoRestante === 0 ? p.moratorio : 0, punitorio: x.saldoRestante === 0 ? p.punitorio : 0 };
    }
    setImp(nuevo);
    if (r.sobrante > 0) avisar({ tono: 'alerta', titulo: 'El monto supera la deuda', texto: `Sobran ${gs(r.sobrante)}; no se imputan.` });
  };

  const registrar = () => {
    if (!clienteId) return;
    const aplicaciones = incluidas.map((p) => ({ ventaId: p.ventaId, cuotaId: p.cuotaId, importe: estado(p).importe ?? 0, interesMoratorio: estado(p).moratorio ?? 0, interesPunitorio: estado(p).punitorio ?? 0 }));
    const errs: Errores = {};
    incluidas.forEach((p) => {
      const i = estado(p).importe ?? 0;
      if (i <= 0) errs[`imp-${p.clave}`] = 'Importe mayor que 0';
      else if (i > p.saldo) errs[`imp-${p.clave}`] = `Supera el saldo (${gs(p.saldo)})`;
    });
    const v = validar(zCobro, { clienteId, aplicaciones, descripcion: descripcion.trim() || undefined });
    if (!v.ok) Object.assign(errs, aplicaciones.length ? v.errores : { _: 'Elija al menos una cuota o venta a cobrar' });
    setErrores(errs);
    if (!v.ok || Object.keys(errs).length) return;
    cobrar.mutate(
      { cuerpo: v.datos },
      {
        onSuccess: (r) => {
          setUltimo(r ?? {});
          setImp({});
          setMonto(null);
          setDescripcion('');
          avisar({ tono: 'exito', titulo: 'Cobro registrado', texto: `${r?.numeroRecibo ? `Recibo N.º ${r.numeroRecibo} · ` : ''}${gs(r?.total ?? capital + intereses)}` });
        },
        onError: (e) => {
          const s = erroresDeServidor(e.detalles);
          setErrores(Object.keys(s).length ? s : { _: e.message });
        },
      },
    );
  };

  return (
    <div className="pagina">
      <CabeceraPagina titulo="Registrar cobro" descripcion="Los intereses se sugieren con la regla del sistema anterior y se pueden ajustar o condonar." />
      <ResumenErrores errores={errores._ ? { _: errores._ } : {}} />
      {ultimo && (
        <Aviso tono="exito" titulo={`Cobro registrado${ultimo.numeroRecibo ? `: recibo N.º ${ultimo.numeroRecibo}` : ''}`} accion={<BotonEnlace a="/cobranzas/recibos" tamano="compacto">Ver recibos</BotonEnlace>}>
          {ultimo.total !== undefined ? `Total ${gs(ultimo.total)}.` : null}
        </Aviso>
      )}
      <Tarjeta titulo="Cliente" id="t-cliente-cobro">
        <BuscadorCombo<ClienteResumen>
          etiqueta="Cliente"
          obligatorio
          claveCache="clientes-cobro"
          buscar={(q, s) => buscarClientes(q, s)}
          aOpcion={(c) => ({ id: c.id, texto: c.nombre, detalle: `${c.ruc ?? 'sin RUC'} · saldo ${gs(c.saldo)}` })}
          alSeleccionar={(c) => {
            setUltimo(null);
            fijar({ cliente: c.id });
          }}
          valorInicial={cliente.data?.nombre ?? ''}
          autoFocus={!clienteId}
        />
      </Tarjeta>
      {clienteId && (cuenta.isError ? <ErrorCarga error={cuenta.error} reintentar={() => void cuenta.refetch()} /> : null)}
      {clienteId && cuenta.data && (
        <>
          <div className="kpis">
            <Kpi etiqueta="Saldo del cliente" valor={gs(cuenta.data.saldoTotal)} />
            <Kpi etiqueta="Capital a cobrar" valor={gs(capital)} tono="primario" />
            <Kpi etiqueta="Intereses a cobrar" valor={gs(intereses)} />
            <Kpi etiqueta="Total del recibo" valor={gs(capital + intereses)} tono="exito" />
          </div>
          <Tarjeta titulo="Imputación automática" id="t-auto">
            <div className="filtros" style={{ padding: 0 }}>
              <Campo etiqueta="Monto que entrega el cliente (capital)">{(p) => <EntradaGuaranies {...p} valor={monto} alCambiar={setMonto} />}</Campo>
              <Boton icono={<Calculator size={16} aria-hidden="true" />} onClick={imputarAutomatico} disabled={!monto}>
                Repartir de lo más antiguo a lo más nuevo
              </Boton>
            </div>
          </Tarjeta>
          <Tarjeta titulo="Deuda pendiente" id="t-deuda" sinRelleno>
            <Tabla<Partida>
              titulo="Cuotas y ventas pendientes"
              filas={partidas}
              claveFila={(p) => p.clave}
              ordenable={false}
              vacio="El cliente no tiene deuda pendiente."
              resaltar={(p) => (p.diasAtraso > 0 ? 'alerta' : undefined)}
              columnas={[
                { clave: 'sel', titulo: <span className="sr">Cobrar</span>, celda: (p) => <Casilla etiqueta={<span className="sr">Cobrar {p.descripcion}</span>} checked={estado(p).incluida} onChange={(e) => incluir(p, e.target.checked)} /> },
                { clave: 'descripcion', titulo: 'Concepto', celda: (p) => <Enlace a={`/ventas/${p.ventaId}`}>{p.descripcion}</Enlace> },
                { clave: 'fecha', titulo: 'Vence / fecha', celda: (p) => formatearFecha(p.fecha) },
                { clave: 'diasAtraso', titulo: 'Atraso', num: true, celda: (p) => (p.diasAtraso > 0 ? <Insignia tono="peligro">{p.diasAtraso} días</Insignia> : <Insignia tono="exito">Al día</Insignia>) },
                { clave: 'saldo', titulo: 'Saldo', num: true, celda: (p) => gs(p.saldo) },
                {
                  clave: 'importe',
                  titulo: 'Capital',
                  num: true,
                  celda: (p) => (
                    <div className="pila" style={{ gap: '2px' }}>
                      <EntradaGuaranies aria-label={`Capital a cobrar de ${p.descripcion}`} valor={estado(p).incluida ? estado(p).importe : null} disabled={!estado(p).incluida} aria-invalid={errores[`imp-${p.clave}`] ? true : undefined} alCambiar={(v) => fijarImp(p, { importe: v })} />
                      {errores[`imp-${p.clave}`] && <span className="campo-error">{errores[`imp-${p.clave}`]}</span>}
                    </div>
                  ),
                },
                { clave: 'moratorio', titulo: 'Moratorio', num: true, celda: (p) => <EntradaGuaranies aria-label={`Interés moratorio de ${p.descripcion}`} valor={estado(p).incluida ? estado(p).moratorio : null} disabled={!estado(p).incluida} alCambiar={(v) => fijarImp(p, { moratorio: v })} /> },
                { clave: 'punitorio', titulo: 'Punitorio', num: true, celda: (p) => <EntradaGuaranies aria-label={`Interés punitorio de ${p.descripcion}`} valor={estado(p).incluida ? estado(p).punitorio : null} disabled={!estado(p).incluida} alCambiar={(v) => fijarImp(p, { punitorio: v })} /> },
              ]}
            />
          </Tarjeta>
          <Tarjeta titulo="Confirmar" id="t-confirmar-cobro">
            <div className="pila">
              <Campo etiqueta="Descripción del recibo (opcional)" error={errores.descripcion}>
                {(p) => <Entrada {...p} maxLength={100} value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />}
              </Campo>
              <div>
                <Boton variante="primario" tamano="grande" icono={<Wallet size={18} aria-hidden="true" />} cargando={cobrar.isPending} disabled={!incluidas.length} onClick={registrar}>
                  Registrar cobro por {gs(capital + intereses)}
                </Boton>
              </div>
            </div>
          </Tarjeta>
        </>
      )}
    </div>
  );
}
