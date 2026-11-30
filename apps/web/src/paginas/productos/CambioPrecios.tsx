/** Cambio de precios en lote por rubro, marca o lista de productos, con vista previa del efecto y confirmación. */
import { zCambioPrecios, type CambioPrecios as Cambio, type Pagina, type ProductoResumen } from '@franco/contratos';
import { ArrowLeft, Percent, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { comoFilas } from '../../api/cliente.ts';
import { useCatalogos, useConsulta, useMutacion } from '../../api/consultas.ts';
import { buscarProductos } from '../../componentes/busquedas.ts';
import { Aviso, Boton, BuscadorCombo, CabeceraPagina, Campo, Dialogo, Entrada, Insignia, Radio, ResumenErrores, Selector, Tabla, Tarjeta, useAvisos } from '../../ds/index.ts';
import { Enlace } from '../../enrutador.tsx';
import { gs } from '../../util/formato.ts';
import { erroresDeServidor, validar, type Errores } from '../../util/formularios.ts';

const REDONDEOS = [1, 10, 50, 100, 500, 1000] as const;

function precioNuevo(precio: number, porcentaje: number, redondearA: number): number {
  return Math.max(0, Math.round((precio * (1 + porcentaje / 100)) / redondearA) * redondearA);
}

export default function CambioPrecios() {
  const { avisar } = useAvisos();
  const cat = useCatalogos();
  const [rubroId, setRubroId] = useState('');
  const [marcaId, setMarcaId] = useState('');
  const [elegidos, setElegidos] = useState<ProductoResumen[]>([]);
  const [porcentaje, setPorcentaje] = useState('10');
  const [redondearA, setRedondearA] = useState<(typeof REDONDEOS)[number]>(50);
  const [aplicarA, setAplicarA] = useState<'venta' | 'minimo' | 'ambos'>('venta');
  const [errores, setErrores] = useState<Errores>({});
  const [confirmar, setConfirmar] = useState(false);
  const aplicar = useMutacion<{ actualizados?: number }, Cambio>('cambioPrecios', { invalidar: ['productos', 'producto'] });

  const nombreRubro = cat.data?.rubros.find((r) => String(r.id) === rubroId)?.nombre;
  const nombreMarca = cat.data?.marcas.find((m) => String(m.id) === marcaId)?.nombre;
  const porFiltro = Boolean(rubroId || marcaId);
  const previa = useConsulta<Pagina<ProductoResumen>>('productos', {
    query: { porPagina: 200, activos: 'true', rubroId: rubroId || undefined, marcaId: marcaId || undefined },
    habilitada: porFiltro,
  });
  // La vista previa filtra también en el navegador por nombre de rubro/marca (por si la API no filtra por id).
  const muestra = useMemo(() => {
    if (!porFiltro) return elegidos;
    return comoFilas<ProductoResumen>(previa.data).filter((p) => (!nombreRubro || p.rubro === nombreRubro) && (!nombreMarca || p.marca === nombreMarca));
  }, [porFiltro, elegidos, previa.data, nombreRubro, nombreMarca]);

  const pct = Number(porcentaje.replace(',', '.'));
  const datos = {
    rubroId: rubroId ? Number(rubroId) : undefined,
    marcaId: marcaId ? Number(marcaId) : undefined,
    productoIds: !porFiltro && elegidos.length ? elegidos.map((p) => p.id) : undefined,
    porcentaje: pct,
    redondearA,
    aplicarA,
  };

  const revisar = () => {
    const v = validar(zCambioPrecios, datos);
    setErrores(v.ok ? {} : v.errores);
    if (v.ok) setConfirmar(true);
  };

  const ejecutar = () => {
    const v = validar(zCambioPrecios, datos);
    if (!v.ok) return;
    aplicar.mutate(
      { cuerpo: v.datos },
      {
        onSuccess: (r) => {
          setConfirmar(false);
          avisar({ tono: 'exito', titulo: 'Precios actualizados', texto: r?.actualizados !== undefined ? `${r.actualizados.toLocaleString('es-PY')} productos` : undefined });
        },
        onError: (e) => {
          setConfirmar(false);
          const s = erroresDeServidor(e.detalles);
          setErrores(Object.keys(s).length ? s : { _: e.message });
        },
      },
    );
  };

  return (
    <div className="pagina">
      <CabeceraPagina
        titulo="Cambio de precios en lote"
        miga={
          <Enlace a="/productos" className="miga">
            <ArrowLeft size={14} aria-hidden="true" /> Productos
          </Enlace>
        }
        descripcion="Aumente o rebaje precios por porcentaje, con redondeo. Cada cambio queda en la auditoría."
      />
      <ResumenErrores errores={errores} />
      <div className="dos-columnas">
        <Tarjeta titulo="Qué productos" id="t-alcance">
          <div className="pila">
            <div className="rejilla">
              <Campo etiqueta="Rubro" error={errores.rubroId}>
                {(p) => (
                  <Selector {...p} value={rubroId} onChange={(e) => setRubroId(e.target.value)}>
                    <option value="">Todos los rubros</option>
                    {cat.data?.rubros.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.nombre}
                      </option>
                    ))}
                  </Selector>
                )}
              </Campo>
              <Campo etiqueta="Marca" error={errores.marcaId}>
                {(p) => (
                  <Selector {...p} value={marcaId} onChange={(e) => setMarcaId(e.target.value)}>
                    <option value="">Todas las marcas</option>
                    {cat.data?.marcas.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.nombre}
                      </option>
                    ))}
                  </Selector>
                )}
              </Campo>
            </div>
            {!porFiltro && (
              <>
                <BuscadorCombo<ProductoResumen>
                  etiqueta="O elija productos uno por uno"
                  claveCache="productos-precios"
                  buscar={(q, s) => buscarProductos(q, s)}
                  aOpcion={(p) => ({ id: p.id, texto: p.descripcion, detalle: gs(p.precioVenta) })}
                  alSeleccionar={(p) => setElegidos((l) => (l.some((x) => x.id === p.id) ? l : [...l, p]))}
                  limpiarAlSeleccionar
                />
                {elegidos.length > 0 && (
                  <ul className="fila" style={{ listStyle: 'none', margin: 0, padding: 0 }} aria-label="Productos elegidos">
                    {elegidos.map((p) => (
                      <li key={p.id}>
                        <Boton tamano="compacto" variante="fantasma" icono={<X size={14} aria-hidden="true" />} aria-label={`Quitar ${p.descripcion}`} onClick={() => setElegidos((l) => l.filter((x) => x.id !== p.id))}>
                          {p.descripcion}
                        </Boton>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
            {errores._ && <Aviso tono="peligro">{errores._}</Aviso>}
          </div>
        </Tarjeta>
        <Tarjeta titulo="Cuánto" id="t-cuanto">
          <div className="pila">
            <Campo etiqueta="Porcentaje (negativo para rebajar)" obligatorio error={errores.porcentaje} ayuda="Entre −90 % y 500 %.">
              {(p) => (
                <span className="entrada-con-sufijo">
                  <Entrada {...p} className="num" inputMode="decimal" value={porcentaje} onChange={(e) => setPorcentaje(e.target.value.replace(/[^\d,.-]/g, ''))} />
                  <span className="entrada-sufijo" aria-hidden="true">
                    %
                  </span>
                </span>
              )}
            </Campo>
            <Campo etiqueta="Redondear al múltiplo de" error={errores.redondearA}>
              {(p) => (
                <Selector {...p} value={redondearA} onChange={(e) => setRedondearA(Number(e.target.value) as (typeof REDONDEOS)[number])}>
                  {REDONDEOS.map((r) => (
                    <option key={r} value={r}>
                      {gs(r)}
                    </option>
                  ))}
                </Selector>
              )}
            </Campo>
            <fieldset className="grupo-opciones">
              <legend>Aplicar a</legend>
              <div className="opciones-en-linea">
                <Radio name="aplicarA" etiqueta="Precio de venta" checked={aplicarA === 'venta'} onChange={() => setAplicarA('venta')} />
                <Radio name="aplicarA" etiqueta="Precio mínimo" checked={aplicarA === 'minimo'} onChange={() => setAplicarA('minimo')} />
                <Radio name="aplicarA" etiqueta="Ambos" checked={aplicarA === 'ambos'} onChange={() => setAplicarA('ambos')} />
              </div>
            </fieldset>
            <Boton variante="primario" icono={<Percent size={16} aria-hidden="true" />} onClick={revisar}>
              Revisar y aplicar
            </Boton>
          </div>
        </Tarjeta>
      </div>
      <Tarjeta titulo="Vista previa" id="t-previa" sinRelleno acciones={porFiltro && <Insignia tono="info">Muestra de hasta 200 productos activos</Insignia>}>
        <Tabla
          titulo="Vista previa del cambio de precios"
          filas={muestra}
          cargando={porFiltro && previa.isFetching}
          claveFila={(p) => p.id}
          vacio={porFiltro ? 'No hay productos activos con ese filtro.' : 'Elija un rubro, una marca o productos para ver el efecto.'}
          columnas={[
            { clave: 'descripcion', titulo: 'Producto' },
            { clave: 'precioVenta', titulo: 'Precio actual', num: true, celda: (p) => gs(aplicarA === 'minimo' ? p.precioVentaMinimo : p.precioVenta) },
            {
              clave: 'nuevo',
              titulo: 'Precio nuevo',
              num: true,
              valorOrden: (p) => precioNuevo(p.precioVenta, pct || 0, redondearA),
              celda: (p) => {
                const base = aplicarA === 'minimo' ? p.precioVentaMinimo : p.precioVenta;
                return base === null || !Number.isFinite(pct) ? '—' : <strong>{gs(precioNuevo(base, pct, redondearA))}</strong>;
              },
            },
          ]}
        />
      </Tarjeta>
      <Dialogo
        abierto={confirmar}
        alCerrar={() => setConfirmar(false)}
        titulo="¿Aplicar el cambio de precios?"
        descripcion={`Se ${pct >= 0 ? 'aumentarán' : 'rebajarán'} un ${Math.abs(pct).toLocaleString('es-PY')} % los precios (${aplicarA === 'venta' ? 'de venta' : aplicarA === 'minimo' ? 'mínimos' : 'de venta y mínimos'}) de ${porFiltro ? [nombreRubro && `el rubro ${nombreRubro}`, nombreMarca && `la marca ${nombreMarca}`].filter(Boolean).join(' y ') : `${elegidos.length} productos elegidos`}, redondeando a ${gs(redondearA)}.`}
        pie={
          <>
            <Boton onClick={() => setConfirmar(false)}>Volver</Boton>
            <Boton variante="primario" cargando={aplicar.isPending} onClick={ejecutar}>
              Aplicar
            </Boton>
          </>
        }
      >
        <Aviso tono="alerta">El cambio afecta a todos los productos activos que cumplan el filtro, no solo a los de la vista previa.</Aviso>
      </Dialogo>
    </div>
  );
}
