/** Ficha de cliente: alta/edición (aviso de RUC por dígito verificador) y cuenta corriente con intereses. */
import { zCliente, type Cliente, type ClienteEntrada, type CuentaCliente } from '@franco/contratos';
import { revisarRuc } from '@franco/dominio';
import { ArrowLeft, Save, Wallet } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useCatalogos, useConsulta, useMutacion } from '../../api/consultas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import {
  AreaTexto, Aviso, Boton, BotonEnlace, CabeceraPagina, Campo, Casilla, Entrada, EntradaGuaranies, Esqueleto, Insignia, Kpi, PanelPestana, Pestanas, ResumenErrores, Selector,
  Tabla, Tarjeta, useAvisos,
} from '../../ds/index.ts';
import { Enlace, navegar, useParametrosBusqueda } from '../../enrutador.tsx';
import type { PropsPagina } from '../../rutas.tsx';
import { useSesion } from '../../sesion.tsx';
import { formatearFecha, gs } from '../../util/formato.ts';
import { erroresDeServidor, limpiar, numeroOpcional, validar, type Errores } from '../../util/formularios.ts';

type Formulario = Record<keyof ClienteEntrada, string | boolean | number | null>;

const VACIO: Formulario = {
  nombre: '', ruc: '', direccion: '', telefono: '', ciudadId: '', tipoClienteId: '', vendedorId: '', limiteCredito: null, observaciones: '', codeudorNombre: '',
  codeudorTelefono: '', codeudorDireccion: '', referencia1: '', referencia2: '', suspendido: false, suspendidoObs: '',
};

const TEXTO_RUC = {
  valido: { tono: 'exito', texto: 'RUC con dígito verificador correcto.' },
  dv_incorrecto: { tono: 'alerta', texto: 'El dígito verificador no coincide: revise el RUC (se puede guardar igual).' },
  sin_dv: { tono: 'info', texto: 'Sin dígito verificador (CI o RUC incompleto).' },
  formato: { tono: 'alerta', texto: 'Formato no reconocido. Use 1234567-8 o solo el número de CI.' },
} as const;

function desdeCliente(c: Cliente): Formulario {
  return {
    nombre: c.nombre, ruc: c.ruc ?? '', direccion: c.direccion ?? '', telefono: c.telefono ?? '', ciudadId: c.ciudadId ?? '', tipoClienteId: c.tipoClienteId ?? '',
    vendedorId: c.vendedorId ?? '', limiteCredito: c.limiteCredito, observaciones: c.observaciones ?? '', codeudorNombre: c.codeudorNombre ?? '',
    codeudorTelefono: c.codeudorTelefono ?? '', codeudorDireccion: c.codeudorDireccion ?? '', referencia1: c.referencia1 ?? '', referencia2: c.referencia2 ?? '',
    suspendido: c.suspendido, suspendidoObs: c.suspendidoObs ?? '',
  };
}

function CuentaCorriente({ id }: { id: string }) {
  const { tiene } = useSesion();
  const cuenta = useConsulta<CuentaCliente>('clienteCuenta', { params: { id } });
  if (cuenta.isError) return <ErrorCarga error={cuenta.error} reintentar={() => void cuenta.refetch()} />;
  const c = cuenta.data;
  const vencidas = c?.cuotas.filter((q) => q.diasAtraso > 0) ?? [];
  const intereses = vencidas.reduce((a, q) => a + q.moratorio + q.punitorio, 0);
  return (
    <div className="pila">
      <div className="kpis">
        <Kpi etiqueta="Saldo total" valor={c ? gs(c.saldoTotal) : '…'} tono={c && c.saldoTotal > 0 ? 'alerta' : undefined} />
        <Kpi etiqueta="Cuotas vencidas" valor={c ? String(vencidas.length) : '…'} tono={vencidas.length ? 'peligro' : undefined} />
        <Kpi etiqueta="Intereses a la fecha" valor={c ? gs(intereses) : '…'} detalle="3 % moratorio + 0,2 % diario" />
      </div>
      {tiene('cobranzas.cobrar') && c && c.saldoTotal > 0 && (
        <div>
          <BotonEnlace a={`/cobranzas/nuevo?cliente=${id}`} variante="primario" icono={<Wallet size={16} aria-hidden="true" />}>
            Registrar cobro
          </BotonEnlace>
        </div>
      )}
      <Tarjeta titulo="Cuotas pendientes" id="t-cuotas" sinRelleno nivel={3}>
        <Tabla
          titulo="Cuotas pendientes"
          filas={c?.cuotas}
          cargando={cuenta.isPending}
          claveFila={(q) => q.id}
          vacio="No tiene cuotas pendientes."
          resaltar={(q) => (q.diasAtraso > 0 ? 'peligro' : undefined)}
          columnas={[
            { clave: 'ventaId', titulo: 'Venta', celda: (q) => <Enlace a={`/ventas/${q.ventaId}`}>N.º {q.ventaNumero ?? q.ventaId}</Enlace> },
            { clave: 'numero', titulo: 'Cuota', num: true },
            { clave: 'vencimiento', titulo: 'Vence', celda: (q) => formatearFecha(q.vencimiento) },
            { clave: 'diasAtraso', titulo: 'Atraso', num: true, celda: (q) => (q.diasAtraso > 0 ? <Insignia tono="peligro">{q.diasAtraso} días</Insignia> : <Insignia tono="exito">Al día</Insignia>) },
            { clave: 'monto', titulo: 'Monto', num: true, celda: (q) => gs(q.monto) },
            { clave: 'saldo', titulo: 'Saldo', num: true, celda: (q) => gs(q.saldo) },
            { clave: 'moratorio', titulo: 'Moratorio', num: true, celda: (q) => gs(q.moratorio) },
            { clave: 'punitorio', titulo: 'Punitorio', num: true, celda: (q) => gs(q.punitorio) },
          ]}
        />
      </Tarjeta>
      <Tarjeta titulo="Ventas con saldo" id="t-ventas" sinRelleno nivel={3}>
        <Tabla
          titulo="Ventas con saldo pendiente"
          filas={c?.ventasPendientes}
          cargando={cuenta.isPending}
          claveFila={(v) => v.id}
          vacio="No tiene ventas pendientes."
          columnas={[
            { clave: 'numero', titulo: 'Número', celda: (v) => <Enlace a={`/ventas/${v.id}`} className="mono">{v.numero}</Enlace> },
            { clave: 'fecha', titulo: 'Fecha', celda: (v) => formatearFecha(v.fecha) },
            { clave: 'total', titulo: 'Total', num: true, celda: (v) => gs(v.total) },
            { clave: 'cobrado', titulo: 'Cobrado', num: true, celda: (v) => gs(v.cobrado) },
            { clave: 'saldo', titulo: 'Saldo', num: true, celda: (v) => gs(v.saldo) },
          ]}
        />
      </Tarjeta>
    </div>
  );
}

export default function FichaCliente({ params }: PropsPagina) {
  const esNuevo = !params.id;
  const { tiene } = useSesion();
  const { avisar } = useAvisos();
  const cat = useCatalogos();
  const [busqueda, fijar] = useParametrosBusqueda();
  const pestana = busqueda.get('vista') === 'cuenta' && !esNuevo ? 'cuenta' : 'datos';
  const consulta = useConsulta<Cliente>('cliente', { params: { id: params.id }, habilitada: !esNuevo });
  const [f, setF] = useState<Formulario>(VACIO);
  const [errores, setErrores] = useState<Errores>({});
  const crear = useMutacion<{ id: number }, ClienteEntrada>('clienteCrear', { invalidar: ['clientes'] });
  const editar = useMutacion<unknown, ClienteEntrada>('clienteEditar', { invalidar: ['clientes', 'cliente'] });
  const puedeEditar = tiene('clientes.editar');

  useEffect(() => {
    if (consulta.data) setF(desdeCliente(consulta.data));
  }, [consulta.data]);

  const cambiar = (k: keyof Formulario, v: Formulario[keyof Formulario]) => setF((x) => ({ ...x, [k]: v }));
  const texto = (k: keyof Formulario) => String(f[k] ?? '');
  const estadoRuc = texto('ruc').trim() ? revisarRuc(texto('ruc')) : null;

  const guardar = (e: FormEvent) => {
    e.preventDefault();
    const datos = limpiar({
      ...f,
      ciudadId: numeroOpcional(f.ciudadId as string | number),
      tipoClienteId: numeroOpcional(f.tipoClienteId as string | number),
      vendedorId: numeroOpcional(f.vendedorId as string | number),
      limiteCredito: f.limiteCredito === null || f.limiteCredito === '' ? undefined : Number(f.limiteCredito),
    } as Record<string, unknown>);
    const v = validar(zCliente, datos);
    if (!v.ok) {
      setErrores(v.errores);
      return;
    }
    setErrores({});
    const alFallar = (err: { detalles?: unknown; message: string }) => {
      const s = erroresDeServidor(err.detalles);
      setErrores(Object.keys(s).length ? s : { _: err.message });
    };
    if (esNuevo) {
      crear.mutate({ cuerpo: v.datos }, {
        onSuccess: (r) => {
          avisar({ tono: 'exito', titulo: 'Cliente creado' });
          navegar(r?.id ? `/clientes/${r.id}` : '/clientes', { reemplazar: true });
        },
        onError: alFallar,
      });
    } else {
      editar.mutate({ cuerpo: v.datos, params: { id: params.id } }, { onSuccess: () => avisar({ tono: 'exito', titulo: 'Cambios guardados' }), onError: alFallar });
    }
  };

  if (!esNuevo && consulta.isError) return <ErrorCarga error={consulta.error} reintentar={() => void consulta.refetch()} titulo="No se pudo abrir el cliente" />;
  if (!esNuevo && !consulta.data) return <Esqueleto lineas={8} />;

  const campoTexto = (k: keyof Formulario, etiqueta: string, extra: { max?: number; obligatorio?: boolean; tipo?: string; ayuda?: string; auto?: string } = {}) => (
    <Campo etiqueta={etiqueta} error={errores[k]} obligatorio={extra.obligatorio} ayuda={extra.ayuda}>
      {(p) => <Entrada {...p} type={extra.tipo ?? 'text'} maxLength={extra.max} autoComplete={extra.auto ?? 'off'} value={texto(k)} disabled={!puedeEditar} onChange={(e) => cambiar(k, e.target.value)} />}
    </Campo>
  );

  const formulario = (
    <form className="pila" onSubmit={guardar} noValidate>
      <ResumenErrores errores={errores} />
      <Tarjeta titulo="Datos principales" id="t-principal" nivel={2}>
        <div className="rejilla rejilla-2">
          {campoTexto('nombre', 'Nombre o razón social', { max: 100, obligatorio: true })}
          <div className="pila" style={{ gap: 'var(--esp-1)' }}>
            {campoTexto('ruc', 'RUC o CI', { max: 20, ayuda: 'Formato 1234567-8' })}
            {estadoRuc && (
              <span role="status" className="texto-pequeno">
                <Insignia tono={TEXTO_RUC[estadoRuc].tono}>{TEXTO_RUC[estadoRuc].texto}</Insignia>
              </span>
            )}
          </div>
          {campoTexto('telefono', 'Teléfono', { max: 255, tipo: 'tel', auto: 'tel' })}
          {campoTexto('direccion', 'Dirección', { max: 255, auto: 'street-address' })}
          <Campo etiqueta="Ciudad" error={errores.ciudadId}>
            {(p) => (
              <Selector {...p} value={texto('ciudadId')} disabled={!puedeEditar} onChange={(e) => cambiar('ciudadId', e.target.value)}>
                <option value="">Sin ciudad</option>
                {cat.data?.ciudades.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombre}
                  </option>
                ))}
              </Selector>
            )}
          </Campo>
          <Campo etiqueta="Tipo de cliente" error={errores.tipoClienteId}>
            {(p) => (
              <Selector {...p} value={texto('tipoClienteId')} disabled={!puedeEditar} onChange={(e) => cambiar('tipoClienteId', e.target.value)}>
                <option value="">Sin tipo</option>
                {cat.data?.tiposCliente.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombre}
                  </option>
                ))}
              </Selector>
            )}
          </Campo>
          <Campo etiqueta="Vendedor asignado" error={errores.vendedorId}>
            {(p) => (
              <Selector {...p} value={texto('vendedorId')} disabled={!puedeEditar} onChange={(e) => cambiar('vendedorId', e.target.value)}>
                <option value="">Sin vendedor</option>
                {cat.data?.vendedores.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.nombre}
                    {v.activo ? '' : ' (inactivo)'}
                  </option>
                ))}
              </Selector>
            )}
          </Campo>
          <Campo etiqueta="Límite de crédito" error={errores.limiteCredito}>
            {(p) => <EntradaGuaranies {...p} valor={f.limiteCredito === '' ? null : (f.limiteCredito as number | null)} disabled={!puedeEditar || !tiene('clientes.credito')} alCambiar={(v) => cambiar('limiteCredito', v)} />}
          </Campo>
          <Campo etiqueta="Observaciones" error={errores.observaciones} className="ocupa-todo">
            {(p) => <AreaTexto {...p} maxLength={255} rows={2} value={texto('observaciones')} disabled={!puedeEditar} onChange={(e) => cambiar('observaciones', e.target.value)} />}
          </Campo>
        </div>
      </Tarjeta>
      <Tarjeta titulo="Codeudor y referencias" id="t-codeudor" nivel={2}>
        <div className="rejilla rejilla-2">
          {campoTexto('codeudorNombre', 'Codeudor: nombre', { max: 100 })}
          {campoTexto('codeudorTelefono', 'Codeudor: teléfono', { max: 20, tipo: 'tel' })}
          {campoTexto('codeudorDireccion', 'Codeudor: dirección', { max: 100 })}
          {campoTexto('referencia1', 'Referencia 1', { max: 100 })}
          {campoTexto('referencia2', 'Referencia 2', { max: 100 })}
        </div>
      </Tarjeta>
      <Tarjeta titulo="Suspensión" id="t-suspension" nivel={2}>
        <div className="pila">
          <Casilla etiqueta="Cliente suspendido (no se le debe vender a crédito)" checked={Boolean(f.suspendido)} disabled={!puedeEditar || !tiene('clientes.credito')} onChange={(e) => cambiar('suspendido', e.target.checked)} />
          {Boolean(f.suspendido) && (
            <Campo etiqueta="Motivo de la suspensión" error={errores.suspendidoObs}>
              {(p) => <AreaTexto {...p} maxLength={500} rows={2} value={texto('suspendidoObs')} disabled={!puedeEditar} onChange={(e) => cambiar('suspendidoObs', e.target.value)} />}
            </Campo>
          )}
        </div>
      </Tarjeta>
      {puedeEditar && (
        <div className="grupo-botones">
          <Boton type="submit" variante="primario" cargando={crear.isPending || editar.isPending} icono={<Save size={16} aria-hidden="true" />}>
            {esNuevo ? 'Crear cliente' : 'Guardar cambios'}
          </Boton>
          <BotonEnlace a="/clientes">Volver</BotonEnlace>
        </div>
      )}
      {!puedeEditar && <Aviso tono="info">Solo lectura: no tiene permiso para editar clientes.</Aviso>}
    </form>
  );

  return (
    <div className="pagina">
      <CabeceraPagina
        titulo={esNuevo ? 'Nuevo cliente' : consulta.data!.nombre}
        miga={
          <Enlace a="/clientes" className="miga">
            <ArrowLeft size={14} aria-hidden="true" /> Clientes
          </Enlace>
        }
        descripcion={!esNuevo && consulta.data!.suspendido ? <Insignia tono="alerta">Suspendido</Insignia> : undefined}
      />
      {esNuevo ? (
        formulario
      ) : (
        <>
          <Pestanas
            idBase="cliente"
            etiqueta="Secciones del cliente"
            activa={pestana}
            alCambiar={(id) => fijar({ vista: id === 'cuenta' ? 'cuenta' : null })}
            pestanas={[
              { id: 'datos', etiqueta: 'Datos' },
              { id: 'cuenta', etiqueta: 'Cuenta corriente' },
            ]}
          />
          <PanelPestana idBase="cliente" id="datos" activa={pestana}>
            {formulario}
          </PanelPestana>
          <PanelPestana idBase="cliente" id="cuenta" activa={pestana}>
            <CuentaCorriente id={params.id} />
          </PanelPestana>
        </>
      )}
    </div>
  );
}
