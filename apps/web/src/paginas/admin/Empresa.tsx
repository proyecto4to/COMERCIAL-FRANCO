/** Empresa y facturación: datos de la empresa, timbrados y puntos de expedición (numeración de comprobantes). */
import { zEmpresa, zPuntoExpedicion, zTimbrado } from '@franco/contratos';
import { formatearNumero } from '@franco/dominio';
import { Pencil, Plus, Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import { comoFilas } from '../../api/cliente.ts';
import { useConsulta, useMutacion } from '../../api/consultas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import { Aviso, Boton, CabeceraPagina, Campo, Casilla, Dialogo, Entrada, EntradaFecha, Insignia, PanelPestana, Pestanas, ResumenErrores, Selector, Tabla, TablaGenerica, Tarjeta, useAvisos } from '../../ds/index.ts';
import { useParametrosBusqueda } from '../../enrutador.tsx';
import { formatearFecha } from '../../util/formato.ts';
import { erroresDeServidor, limpiar, validar, type Errores } from '../../util/formularios.ts';

interface Timbrado { id: number; numero?: string | null; vigenteDesde?: string | null; vigenteHasta?: string | null; numeroDesde?: number | null; numeroHasta?: number | null; [k: string]: unknown }
interface Punto { id: number; establecimiento: string; punto: string; descripcion: string; proximoNumero: number; timbradoId?: number | null; activo: boolean; [k: string]: unknown }

const alFallar = (set: (e: Errores) => void) => (e: { detalles?: unknown; message: string }) => {
  const s = erroresDeServidor(e.detalles);
  set(Object.keys(s).length ? s : { _: e.message });
};

function DatosEmpresa() {
  const { avisar } = useAvisos();
  const c = useConsulta<Record<string, unknown>>('empresa');
  const [f, setF] = useState<Record<string, string>>({});
  const [errores, setErrores] = useState<Errores>({});
  const guardar = useMutacion('empresaEditar', { invalidar: ['empresa'] });
  useEffect(() => {
    if (c.data) setF(Object.fromEntries(['razonSocial', 'ruc', 'telefono', 'direccion', 'itemsPorFactura', 'copiasFactura'].map((k) => [k, c.data![k] === null || c.data![k] === undefined ? '' : String(c.data![k])])));
  }, [c.data]);
  if (c.isError) return <ErrorCarga error={c.error} reintentar={() => void c.refetch()} />;
  const enviar = () => {
    const v = validar(zEmpresa, limpiar({ ...f, itemsPorFactura: f.itemsPorFactura ? Number(f.itemsPorFactura) : undefined, copiasFactura: f.copiasFactura ? Number(f.copiasFactura) : undefined }));
    if (!v.ok) return setErrores(v.errores);
    setErrores({});
    guardar.mutate({ cuerpo: v.datos }, { onSuccess: () => avisar({ tono: 'exito', titulo: 'Datos de la empresa guardados' }), onError: alFallar(setErrores) });
  };
  const campo = (k: string, etiqueta: string, extra: { obligatorio?: boolean; max?: number; num?: boolean } = {}) => (
    <Campo etiqueta={etiqueta} obligatorio={extra.obligatorio} error={errores[k]}>
      {(p) => <Entrada {...p} className={extra.num ? 'num' : undefined} inputMode={extra.num ? 'numeric' : undefined} maxLength={extra.max} value={f[k] ?? ''} onChange={(e) => setF((x) => ({ ...x, [k]: extra.num ? e.target.value.replace(/\D/g, '') : e.target.value }))} />}
    </Campo>
  );
  return (
    <Tarjeta titulo="Datos para los comprobantes" id="t-empresa">
      <div className="pila">
        <ResumenErrores errores={errores._ ? { _: errores._ } : {}} />
        <div className="rejilla rejilla-2">
          {campo('razonSocial', 'Razón social', { obligatorio: true, max: 100 })}
          {campo('ruc', 'RUC', { max: 20 })}
          {campo('telefono', 'Teléfono', { max: 50 })}
          {campo('direccion', 'Dirección', { max: 150 })}
          {campo('itemsPorFactura', 'Líneas por comprobante', { obligatorio: true, num: true })}
          {campo('copiasFactura', 'Copias a imprimir', { obligatorio: true, num: true })}
        </div>
        <div>
          <Boton variante="primario" icono={<Save size={16} aria-hidden="true" />} cargando={guardar.isPending} onClick={enviar}>
            Guardar
          </Boton>
        </div>
      </div>
    </Tarjeta>
  );
}

function Timbrados() {
  const { avisar } = useAvisos();
  const c = useConsulta<unknown>('timbrados');
  const [abierto, setAbierto] = useState(false);
  const [f, setF] = useState({ numero: '', vigenteDesde: '', vigenteHasta: '', numeroDesde: '1', numeroHasta: '' });
  const [errores, setErrores] = useState<Errores>({});
  const crear = useMutacion('timbradoCrear', { invalidar: ['timbrados', 'catalogos'] });
  const enviar = () => {
    const v = validar(zTimbrado, { ...f, numeroDesde: Number(f.numeroDesde), numeroHasta: Number(f.numeroHasta) });
    if (!v.ok) return setErrores(v.errores);
    crear.mutate({ cuerpo: v.datos }, { onSuccess: () => { setAbierto(false); avisar({ tono: 'exito', titulo: 'Timbrado cargado' }); }, onError: alFallar(setErrores) });
  };
  return (
    <Tarjeta titulo="Timbrados" id="t-timbrados" sinRelleno acciones={<Boton tamano="compacto" icono={<Plus size={14} aria-hidden="true" />} onClick={() => { setErrores({}); setAbierto(true); }}>Cargar timbrado</Boton>}>
      {c.isError ? <ErrorCarga error={c.error} reintentar={() => void c.refetch()} /> : <TablaGenerica filas={c.data === undefined ? undefined : comoFilas<Timbrado>(c.data)} cargando={c.isPending} titulo="Timbrados" vacio="No hay timbrados cargados (el respaldo del sistema anterior no tenía)." />}
      <Dialogo
        abierto={abierto}
        alCerrar={() => setAbierto(false)}
        titulo="Cargar timbrado"
        descripcion="Copie los datos de la constancia de timbrado de la DNIT."
        pie={
          <>
            <Boton onClick={() => setAbierto(false)}>Cancelar</Boton>
            <Boton variante="primario" cargando={crear.isPending} onClick={enviar}>
              Guardar
            </Boton>
          </>
        }
      >
        <ResumenErrores errores={errores} />
        <div className="rejilla">
          <Campo etiqueta="N.º de timbrado (8 dígitos)" obligatorio error={errores.numero}>
            {(p) => <Entrada {...p} className="mono" inputMode="numeric" maxLength={8} value={f.numero} onChange={(e) => setF((x) => ({ ...x, numero: e.target.value.replace(/\D/g, '') }))} />}
          </Campo>
          <Campo etiqueta="Vigente desde" obligatorio error={errores.vigenteDesde}>
            {(p) => <EntradaFecha {...p} value={f.vigenteDesde} onChange={(e) => setF((x) => ({ ...x, vigenteDesde: e.target.value }))} />}
          </Campo>
          <Campo etiqueta="Vigente hasta" obligatorio error={errores.vigenteHasta}>
            {(p) => <EntradaFecha {...p} value={f.vigenteHasta} onChange={(e) => setF((x) => ({ ...x, vigenteHasta: e.target.value }))} />}
          </Campo>
          <Campo etiqueta="Desde el número" obligatorio error={errores.numeroDesde}>
            {(p) => <Entrada {...p} className="num" inputMode="numeric" value={f.numeroDesde} onChange={(e) => setF((x) => ({ ...x, numeroDesde: e.target.value.replace(/\D/g, '') }))} />}
          </Campo>
          <Campo etiqueta="Hasta el número" obligatorio error={errores.numeroHasta}>
            {(p) => <Entrada {...p} className="num" inputMode="numeric" value={f.numeroHasta} onChange={(e) => setF((x) => ({ ...x, numeroHasta: e.target.value.replace(/\D/g, '') }))} />}
          </Campo>
        </div>
      </Dialogo>
    </Tarjeta>
  );
}

function Puntos() {
  const { avisar } = useAvisos();
  const c = useConsulta<unknown>('puntos');
  const t = useConsulta<unknown>('timbrados');
  const timbrados = comoFilas<Timbrado>(t.data);
  const [editando, setEditando] = useState<Punto | 'nuevo' | null>(null);
  const [f, setF] = useState({ establecimiento: '', punto: '', descripcion: '', proximoNumero: '', timbradoId: '', activo: false });
  const [errores, setErrores] = useState<Errores>({});
  const editar = useMutacion('puntoEditar', { invalidar: ['puntos', 'catalogos'] });
  const crear = useMutacion('puntoCrear', { invalidar: ['puntos', 'catalogos'] });
  const abrirNuevo = () => {
    setErrores({});
    setF({ establecimiento: '001', punto: '', descripcion: '', proximoNumero: '1', timbradoId: '', activo: false });
    setEditando('nuevo');
  };
  const abrir = (p: Punto) => {
    setErrores({});
    setF({ establecimiento: p.establecimiento, punto: p.punto, descripcion: p.descripcion, proximoNumero: String(p.proximoNumero), timbradoId: p.timbradoId ? String(p.timbradoId) : '', activo: p.activo });
    setEditando(p);
  };
  const enviar = () => {
    if (!editando) return;
    const v = validar(zPuntoExpedicion, { ...f, proximoNumero: Number(f.proximoNumero), timbradoId: f.timbradoId ? Number(f.timbradoId) : undefined });
    if (!v.ok) return setErrores(v.errores);
    if (v.datos.activo && !v.datos.timbradoId) return setErrores({ timbradoId: 'Para activar el punto, asigne un timbrado vigente' });
    if (editando === 'nuevo') crear.mutate({ cuerpo: v.datos }, { onSuccess: () => { setEditando(null); avisar({ tono: 'exito', titulo: 'Punto de expedición creado' }); }, onError: alFallar(setErrores) });
    else editar.mutate({ cuerpo: v.datos, params: { id: editando.id } }, { onSuccess: () => { setEditando(null); avisar({ tono: 'exito', titulo: 'Punto de expedición actualizado' }); }, onError: alFallar(setErrores) });
  };
  const ejemplo = (() => {
    try {
      return formatearNumero(f.establecimiento, f.punto, Number(f.proximoNumero));
    } catch {
      return null;
    }
  })();
  return (
    <Tarjeta titulo="Puntos de expedición" id="t-puntos" sinRelleno acciones={<Boton tamano="compacto" icono={<Plus size={14} aria-hidden="true" />} onClick={abrirNuevo}>Nuevo punto</Boton>}>
      {c.isError ? (
        <ErrorCarga error={c.error} reintentar={() => void c.refetch()} />
      ) : (
        <Tabla<Punto>
          titulo="Puntos de expedición"
          filas={c.data === undefined ? undefined : comoFilas<Punto>(c.data)}
          cargando={c.isPending}
          claveFila={(p) => p.id}
          columnas={[
            { clave: 'codigo', titulo: 'Código', celda: (p) => <span className="mono">{p.establecimiento}-{p.punto}</span> },
            { clave: 'descripcion', titulo: 'Descripción' },
            { clave: 'proximoNumero', titulo: 'Próximo número', num: true, celda: (p) => <span className="mono">{String(p.proximoNumero).padStart(7, '0')}</span> },
            { clave: 'timbradoId', titulo: 'Timbrado', celda: (p) => timbrados.find((x) => x.id === p.timbradoId)?.numero ?? (p.timbradoId ? `N.º ${p.timbradoId}` : '—') },
            { clave: 'activo', titulo: 'Estado', celda: (p) => (p.activo ? <Insignia tono="exito">Activo</Insignia> : <Insignia tono="alerta">Inactivo</Insignia>) },
            { clave: 'acciones', titulo: <span className="sr">Acciones</span>, celda: (p) => <Boton tamano="compacto" variante="fantasma" icono={<Pencil size={14} aria-hidden="true" />} aria-label={`Editar el punto ${p.establecimiento}-${p.punto}`} onClick={() => abrir(p)}>Editar</Boton> },
          ]}
        />
      )}
      <Dialogo
        abierto={editando !== null}
        alCerrar={() => setEditando(null)}
        titulo={editando === 'nuevo' ? 'Nuevo punto de expedición' : 'Punto de expedición'}
        pie={
          <>
            <Boton onClick={() => setEditando(null)}>Cancelar</Boton>
            <Boton variante="primario" cargando={editar.isPending || crear.isPending} onClick={enviar}>
              Guardar
            </Boton>
          </>
        }
      >
        <ResumenErrores errores={errores} />
        <div className="rejilla">
          <Campo etiqueta="Establecimiento" obligatorio error={errores.establecimiento}>
            {(p) => <Entrada {...p} className="mono" maxLength={3} value={f.establecimiento} onChange={(e) => setF((x) => ({ ...x, establecimiento: e.target.value.replace(/\D/g, '') }))} />}
          </Campo>
          <Campo etiqueta="Punto" obligatorio error={errores.punto}>
            {(p) => <Entrada {...p} className="mono" maxLength={3} value={f.punto} onChange={(e) => setF((x) => ({ ...x, punto: e.target.value.replace(/\D/g, '') }))} />}
          </Campo>
          <Campo etiqueta="Próximo número de factura" obligatorio error={errores.proximoNumero} ayuda={ejemplo ? `El próximo comprobante será ${ejemplo}` : undefined}>
            {(p) => <Entrada {...p} className="num" inputMode="numeric" value={f.proximoNumero} onChange={(e) => setF((x) => ({ ...x, proximoNumero: e.target.value.replace(/\D/g, '') }))} />}
          </Campo>
          <Campo etiqueta="Timbrado" error={errores.timbradoId}>
            {(p) => (
              <Selector {...p} value={f.timbradoId} onChange={(e) => setF((x) => ({ ...x, timbradoId: e.target.value }))}>
                <option value="">Sin timbrado</option>
                {timbrados.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.numero ?? `N.º ${x.id}`}
                    {x.vigenteHasta ? ` (vence ${formatearFecha(x.vigenteHasta)})` : ''}
                  </option>
                ))}
              </Selector>
            )}
          </Campo>
          <Campo etiqueta="Descripción" obligatorio error={errores.descripcion} className="ocupa-todo">
            {(p) => <Entrada {...p} maxLength={100} value={f.descripcion} onChange={(e) => setF((x) => ({ ...x, descripcion: e.target.value }))} />}
          </Campo>
        </div>
        <Casilla etiqueta="Punto activo (se puede facturar)" checked={f.activo} onChange={(e) => setF((x) => ({ ...x, activo: e.target.checked }))} />
      </Dialogo>
    </Tarjeta>
  );
}

export default function Empresa() {
  const [busqueda, fijar] = useParametrosBusqueda();
  const vista = (['datos', 'timbrados', 'puntos'] as const).find((v) => v === busqueda.get('vista')) ?? 'puntos';
  return (
    <div className="pagina">
      <CabeceraPagina titulo="Empresa y facturación" descripcion="Datos de la empresa, timbrados de la DNIT y numeración de comprobantes por punto de expedición." />
      <Aviso tono="info" titulo="Antes de facturar">
        El punto de expedición 001-001 nace <strong>inactivo</strong> a propósito: el sistema no adivina el próximo número a partir de las series históricas del sistema
        anterior (negativa, 10.000.000+ y normal). Cargue el timbrado vigente, confirme el próximo número de factura según el talonario o la DNIT y recién entonces active el punto.
      </Aviso>
      <Pestanas
        idBase="empresa"
        etiqueta="Empresa y facturación"
        activa={vista}
        alCambiar={(id) => fijar({ vista: id })}
        pestanas={[
          { id: 'puntos', etiqueta: 'Puntos de expedición' },
          { id: 'timbrados', etiqueta: 'Timbrados' },
          { id: 'datos', etiqueta: 'Datos de la empresa' },
        ]}
      />
      <PanelPestana idBase="empresa" id="puntos" activa={vista}>
        <Puntos />
      </PanelPestana>
      <PanelPestana idBase="empresa" id="timbrados" activa={vista}>
        <Timbrados />
      </PanelPestana>
      <PanelPestana idBase="empresa" id="datos" activa={vista}>
        <DatosEmpresa />
      </PanelPestana>
    </div>
  );
}
