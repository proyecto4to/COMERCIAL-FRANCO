/**
 * Catálogos: alta y edición de marcas, rubros, ciudades, tipos de cliente, vendedores, bancos, grupos y tipos de egreso,
 * beneficiarios y motivos de ajuste. El formulario se arma con los metadatos del contrato (CATALOGOS_EDITABLES),
 * la misma definición con que valida la API.
 */
import { CATALOGOS_EDITABLES, TIPOS_CATALOGO, esquemaCatalogo, type CampoCatalogo, type TipoCatalogo } from '@franco/contratos';
import { Pencil, Plus } from 'lucide-react';
import { useState } from 'react';
import { comoFilas } from '../../api/cliente.ts';
import { useConsulta, useMutacion } from '../../api/consultas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import { Boton, CabeceraPagina, Campo, Casilla, Dialogo, Entrada, ResumenErrores, Selector, Tabla, useAvisos } from '../../ds/index.ts';
import { useParametrosBusqueda } from '../../enrutador.tsx';
import { erroresDeServidor, numeroOpcional, validar, type Errores } from '../../util/formularios.ts';

type Fila = { id: number } & Record<string, unknown>;

export default function Catalogos() {
  const { avisar } = useAvisos();
  const [busqueda, fijar] = useParametrosBusqueda();
  const pedido = busqueda.get('tipo') as TipoCatalogo | null;
  const tipo: TipoCatalogo = pedido && (TIPOS_CATALOGO as readonly string[]).includes(pedido) ? pedido : 'marcas';
  const def = CATALOGOS_EDITABLES[tipo];
  const conGrupo = def.campos.some((c) => c.tipo === 'grupo');
  const c = useConsulta<unknown>('catalogo', { params: { tipo } });
  const grupos = useConsulta<unknown>('catalogo', { params: { tipo: 'grupos-egreso' }, habilitada: conGrupo });
  const [editando, setEditando] = useState<Fila | 'nuevo' | null>(null);
  const [f, setF] = useState<Record<string, string | boolean>>({});
  const [errores, setErrores] = useState<Errores>({});
  const crear = useMutacion<unknown, unknown>('catalogoCrear', { invalidar: ['catalogo', 'catalogos'] });
  const editar = useMutacion<unknown, unknown>('catalogoEditar', { invalidar: ['catalogo', 'catalogos'] });
  const nombresGrupo = new Map(comoFilas<Fila>(grupos.data).map((g) => [g.id, String(g.nombre ?? '')]));

  const abrir = (fila: Fila | 'nuevo') => {
    setErrores({});
    setF(Object.fromEntries(def.campos.map((x) => {
      const v = fila === 'nuevo' ? undefined : fila[x.campo];
      if (x.tipo === 'booleano') return [x.campo, v === undefined || v === null ? true : Boolean(v)];
      if (x.tipo === 'signo') return [x.campo, v === undefined || v === null ? '1' : String(v)];
      return [x.campo, v === undefined || v === null ? '' : String(v)];
    })));
    setEditando(fila);
  };

  const guardar = () => {
    const datos: Record<string, unknown> = {};
    for (const x of def.campos) {
      const v = f[x.campo];
      if (x.tipo === 'booleano') datos[x.campo] = Boolean(v);
      else if (x.tipo === 'signo') datos[x.campo] = Number(v);
      else if (x.tipo === 'entero' || x.tipo === 'grupo') datos[x.campo] = numeroOpcional(String(v ?? ''));
      else if (String(v ?? '').trim()) datos[x.campo] = String(v).trim();
    }
    const r = validar(esquemaCatalogo(tipo), datos);
    if (!r.ok) {
      setErrores(r.errores);
      return;
    }
    const opciones = {
      onSuccess: () => {
        avisar({ tono: 'exito', titulo: editando === 'nuevo' ? 'Registro creado' : 'Registro actualizado' });
        setEditando(null);
      },
      onError: (e: { detalles?: unknown; message: string }) => {
        const s = erroresDeServidor(e.detalles);
        setErrores(Object.keys(s).length ? s : { _: e.message });
      },
    };
    if (editando === 'nuevo') crear.mutate({ cuerpo: r.datos, params: { tipo } }, opciones);
    else if (editando) editar.mutate({ cuerpo: r.datos, params: { tipo, id: editando.id } }, opciones);
  };

  const valorCelda = (x: CampoCatalogo, fila: Fila) => {
    const v = fila[x.campo];
    if (x.tipo === 'booleano') return v ? 'Sí' : 'No';
    if (x.tipo === 'signo') return Number(v) === -1 ? 'Negativo (resta stock)' : 'Positivo (suma stock)';
    if (x.tipo === 'grupo') return v ? nombresGrupo.get(Number(v)) ?? `Grupo ${v}` : '—';
    return v === null || v === undefined || v === '' ? '—' : String(v);
  };
  const fijarCampo = (k: string, v: string | boolean) => setF((o) => ({ ...o, [k]: v }));

  return (
    <div className="pagina">
      <CabeceraPagina
        titulo="Catálogos"
        descripcion="Datos de referencia que usan los formularios. Los registros no se borran: un vendedor que ya no trabaja se marca inactivo."
        acciones={
          <Boton variante="primario" icono={<Plus size={16} aria-hidden="true" />} onClick={() => abrir('nuevo')}>
            Agregar
          </Boton>
        }
      />
      <section className="tarjeta" aria-label="Elegir catálogo">
        <div className="filtros">
          <Campo etiqueta="Catálogo">
            {(p) => (
              <Selector {...p} value={tipo} onChange={(e) => fijar({ tipo: e.target.value })}>
                {TIPOS_CATALOGO.map((t) => (
                  <option key={t} value={t}>{CATALOGOS_EDITABLES[t].titulo}</option>
                ))}
              </Selector>
            )}
          </Campo>
        </div>
      </section>
      {c.isError && <ErrorCarga error={c.error} reintentar={() => void c.refetch()} />}
      <section className="tarjeta" aria-label={def.titulo}>
        <Tabla<Fila>
          titulo={def.titulo}
          filas={c.data === undefined ? undefined : comoFilas<Fila>(c.data)}
          cargando={c.isFetching}
          claveFila={(fila) => fila.id}
          vacio="Este catálogo todavía no tiene registros."
          columnas={[
            ...def.campos.map((x) => ({ clave: x.campo, titulo: x.etiqueta, celda: (fila: Fila) => valorCelda(x, fila) })),
            {
              clave: 'acciones',
              titulo: <span className="sr">Acciones</span>,
              celda: (fila: Fila) => (
                <Boton tamano="compacto" variante="fantasma" icono={<Pencil size={14} aria-hidden="true" />} aria-label={`Editar ${String(fila.nombre ?? fila.id)}`} onClick={() => abrir(fila)}>
                  Editar
                </Boton>
              ),
            },
          ]}
        />
      </section>
      <Dialogo
        abierto={editando !== null}
        alCerrar={() => setEditando(null)}
        titulo={`${editando === 'nuevo' ? 'Agregar a' : 'Editar en'} ${def.titulo.toLowerCase()}`}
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
          {def.campos.map((x) =>
            x.tipo === 'booleano' ? (
              <Casilla key={x.campo} etiqueta={x.etiqueta} checked={Boolean(f[x.campo])} onChange={(e) => fijarCampo(x.campo, e.target.checked)} />
            ) : (
              <Campo key={x.campo} etiqueta={x.etiqueta} obligatorio={x.obligatorio} error={errores[x.campo]}>
                {(p) =>
                  x.tipo === 'signo' ? (
                    <Selector {...p} value={String(f[x.campo] ?? '1')} onChange={(e) => fijarCampo(x.campo, e.target.value)}>
                      <option value="1">Positivo (suma stock)</option>
                      <option value="-1">Negativo (resta stock)</option>
                    </Selector>
                  ) : x.tipo === 'grupo' ? (
                    <Selector {...p} value={String(f[x.campo] ?? '')} onChange={(e) => fijarCampo(x.campo, e.target.value)}>
                      <option value="">Sin grupo</option>
                      {[...nombresGrupo].map(([id, n]) => (
                        <option key={id} value={id}>{n}</option>
                      ))}
                    </Selector>
                  ) : (
                    <Entrada {...p} inputMode={x.tipo === 'entero' ? 'numeric' : undefined} maxLength={x.max} value={String(f[x.campo] ?? '')}
                      onChange={(e) => fijarCampo(x.campo, e.target.value)} />
                  )
                }
              </Campo>
            ),
          )}
        </div>
      </Dialogo>
    </div>
  );
}
