/** Proveedores: búsqueda, alta y edición en diálogo. */
import { zProveedor, type ProveedorEntrada } from '@franco/contratos';
import { Pencil, Plus } from 'lucide-react';
import { useState } from 'react';
import { comoFilas, totalDe } from '../../api/cliente.ts';
import { useConsulta, useMutacion } from '../../api/consultas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import { Boton, CabeceraPagina, Campo, Dialogo, Entrada, Paginacion, ResumenErrores, Tabla, useAvisos } from '../../ds/index.ts';
import { useParametrosBusqueda } from '../../enrutador.tsx';
import { useSesion } from '../../sesion.tsx';
import { erroresDeServidor, limpiar, validar, type Errores } from '../../util/formularios.ts';

interface ProveedorFila { id: number; nombre: string; ruc?: string | null; direccion?: string | null; telefono?: string | null; email?: string | null; contacto?: string | null }

const POR_PAGINA = 50;
const CAMPOS: { k: keyof ProveedorEntrada; etiqueta: string; max: number; obligatorio?: boolean; tipo?: string }[] = [
  { k: 'nombre', etiqueta: 'Nombre o razón social', max: 150, obligatorio: true },
  { k: 'ruc', etiqueta: 'RUC', max: 20, obligatorio: true },
  { k: 'direccion', etiqueta: 'Dirección', max: 100 },
  { k: 'telefono', etiqueta: 'Teléfono', max: 50, tipo: 'tel' },
  { k: 'email', etiqueta: 'Correo electrónico', max: 100, tipo: 'email' },
  { k: 'contacto', etiqueta: 'Persona de contacto', max: 50 },
];

export default function Proveedores() {
  const { tiene } = useSesion();
  const { avisar } = useAvisos();
  const [busqueda, fijar] = useParametrosBusqueda();
  const pagina = Number(busqueda.get('pagina') ?? 1) || 1;
  const [q, setQ] = useState(busqueda.get('q') ?? '');
  const c = useConsulta<unknown>('proveedores', { query: { q: busqueda.get('q') ?? '', pagina, porPagina: POR_PAGINA }, conservarAnterior: true });
  const [editando, setEditando] = useState<ProveedorFila | 'nuevo' | null>(null);
  const [f, setF] = useState<Record<string, string>>({});
  const [errores, setErrores] = useState<Errores>({});
  const crear = useMutacion<unknown, ProveedorEntrada>('proveedorCrear', { invalidar: ['proveedores'] });
  const editar = useMutacion<unknown, ProveedorEntrada>('proveedorEditar', { invalidar: ['proveedores'] });
  const puedeEditar = tiene('compras.registrar');

  const abrir = (p: ProveedorFila | 'nuevo') => {
    setErrores({});
    setF(p === 'nuevo' ? {} : Object.fromEntries(CAMPOS.map((x) => [x.k, String(p[x.k as keyof ProveedorFila] ?? '')])));
    setEditando(p);
  };

  const guardar = () => {
    const v = validar(zProveedor, limpiar(f));
    if (!v.ok) {
      setErrores(v.errores);
      return;
    }
    const opciones = {
      onSuccess: () => {
        avisar({ tono: 'exito', titulo: editando === 'nuevo' ? 'Proveedor creado' : 'Proveedor actualizado' });
        setEditando(null);
      },
      onError: (e: { detalles?: unknown; message: string }) => {
        const s = erroresDeServidor(e.detalles);
        setErrores(Object.keys(s).length ? s : { _: e.message });
      },
    };
    if (editando === 'nuevo') crear.mutate({ cuerpo: v.datos }, opciones);
    else if (editando) editar.mutate({ cuerpo: v.datos, params: { id: editando.id } }, opciones);
  };

  return (
    <div className="pagina">
      <CabeceraPagina
        titulo="Proveedores"
        acciones={
          puedeEditar && (
            <Boton variante="primario" icono={<Plus size={16} aria-hidden="true" />} onClick={() => abrir('nuevo')}>
              Nuevo proveedor
            </Boton>
          )
        }
      />
      <section className="tarjeta" aria-label="Búsqueda">
        <form
          className="filtros"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            fijar({ q, pagina: null });
          }}
        >
          <Campo etiqueta="Buscar proveedor" className="campo-busqueda">
            {(p) => <Entrada {...p} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Nombre o RUC" />}
          </Campo>
          <Boton type="submit">Buscar</Boton>
        </form>
      </section>
      {c.isError && <ErrorCarga error={c.error} reintentar={() => void c.refetch()} />}
      <section className="tarjeta" aria-label="Resultados">
        <Tabla<ProveedorFila>
          titulo="Proveedores"
          filas={c.data === undefined ? undefined : comoFilas<ProveedorFila>(c.data)}
          cargando={c.isFetching}
          claveFila={(p) => p.id}
          vacio="No hay proveedores con esa búsqueda."
          columnas={[
            { clave: 'nombre', titulo: 'Nombre' },
            { clave: 'ruc', titulo: 'RUC', celda: (p) => <span className="mono">{p.ruc ?? '—'}</span> },
            { clave: 'telefono', titulo: 'Teléfono', ocultarMovil: true, celda: (p) => p.telefono ?? '—' },
            { clave: 'contacto', titulo: 'Contacto', ocultarMovil: true, celda: (p) => p.contacto ?? '—' },
            {
              clave: 'acciones',
              titulo: <span className="sr">Acciones</span>,
              celda: (p) =>
                puedeEditar ? (
                  <Boton tamano="compacto" variante="fantasma" icono={<Pencil size={14} aria-hidden="true" />} aria-label={`Editar ${p.nombre}`} onClick={() => abrir(p)}>
                    Editar
                  </Boton>
                ) : null,
            },
          ]}
        />
        <Paginacion pagina={pagina} porPagina={POR_PAGINA} total={totalDe(c.data)} alCambiar={(n) => fijar({ pagina: n })} />
      </section>
      <Dialogo
        abierto={editando !== null}
        alCerrar={() => setEditando(null)}
        titulo={editando === 'nuevo' ? 'Nuevo proveedor' : 'Editar proveedor'}
        pie={
          <>
            <Boton onClick={() => setEditando(null)}>Cancelar</Boton>
            <Boton variante="primario" cargando={crear.isPending || editar.isPending} onClick={guardar}>
              Guardar
            </Boton>
          </>
        }
      >
        <ResumenErrores errores={errores._ ? { _: errores._ } : {}} />
        <div className="rejilla">
          {CAMPOS.map((x) => (
            <Campo key={x.k} etiqueta={x.etiqueta} obligatorio={x.obligatorio} error={errores[x.k]}>
              {(p) => <Entrada {...p} type={x.tipo ?? 'text'} maxLength={x.max} value={f[x.k] ?? ''} onChange={(e) => setF((o) => ({ ...o, [x.k]: e.target.value }))} />}
            </Campo>
          ))}
        </div>
      </Dialogo>
    </div>
  );
}
