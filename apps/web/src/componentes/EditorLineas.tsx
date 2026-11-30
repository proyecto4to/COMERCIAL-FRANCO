/**
 * Editor de líneas de documento (venta, presupuesto, compra, ajuste): buscador con lector de código de barras,
 * cantidades con hasta 3 decimales, precios en guaraníes, importe y avisos por línea.
 */
import type { Producto, ProductoResumen } from '@franco/contratos';
import { importeLinea, type Tasa } from '@franco/dominio';
import { Trash2 } from 'lucide-react';
import { useRef, type Ref } from 'react';
import { llamar } from '../api/cliente.ts';
import { Boton, BuscadorCombo, EntradaGuaranies, Insignia } from '../ds/index.ts';
import { formatearCantidad, gs } from '../util/formato.ts';
import { leerCantidad } from '../util/formularios.ts';
import { buscarProductos, productoPorCodigo } from './busquedas.ts';

export type ModoLineas = 'venta' | 'presupuesto' | 'compra' | 'ajuste';

export interface LineaEditable {
  clave: string;
  productoId: number;
  descripcion: string;
  codigoBarras: string | null;
  cantidadTexto: string;
  precioUnitario: number | null;
  precioMinimo: number | null;
  tasa: Tasa;
  stock: number | null;
}

let contador = 0;
const nuevaClave = () => `l${Date.now().toString(36)}${(contador++).toString(36)}`;

const tasaSegura = (t: number): Tasa => (t === 5 || t === 10 ? t : 0);

export function lineaDesdeProducto(p: ProductoResumen, modo: ModoLineas): LineaEditable {
  return {
    clave: nuevaClave(),
    productoId: p.id,
    descripcion: p.descripcion,
    codigoBarras: p.codigoBarras,
    cantidadTexto: '1',
    precioUnitario: modo === 'compra' ? ('precioCompra' in p ? Number((p as Producto).precioCompra) : null) : Number(p.precioVenta),
    precioMinimo: p.precioVentaMinimo === null || p.precioVentaMinimo === undefined ? null : Number(p.precioVentaMinimo),
    tasa: tasaSegura(Number(p.tasa)),
    stock: p.stock === null || p.stock === undefined ? null : Number(p.stock),
  };
}

/** Cantidad numérica de la línea (NaN si está mal escrita). */
export const cantidadDe = (l: LineaEditable) => leerCantidad(l.cantidadTexto);

/** Importe redondeado a guaraníes o null si la línea todavía no es válida. */
export function importeDe(l: LineaEditable): number | null {
  const c = cantidadDe(l);
  if (!(c > 0) || l.precioUnitario === null) return null;
  try {
    return importeLinea(c, l.precioUnitario);
  } catch {
    return null;
  }
}

interface Props {
  lineas: LineaEditable[];
  alCambiar: (lineas: LineaEditable[]) => void;
  modo: ModoLineas;
  refBuscador?: Ref<HTMLInputElement>;
  maxLineas?: number;
  errores?: Record<string, string>;
}

export function EditorLineas({ lineas, alCambiar, modo, refBuscador, maxLineas = 50, errores = {} }: Props) {
  const refsCantidad = useRef(new Map<string, HTMLInputElement>());
  // Última versión de las líneas para completar datos que llegan de forma asíncrona sin pisar cambios posteriores.
  const ultimo = useRef({ lineas, alCambiar });
  ultimo.current = { lineas, alCambiar };
  const conPrecio = modo !== 'ajuste';
  const actualizar = (clave: string, cambios: Partial<LineaEditable>) => alCambiar(lineas.map((l) => (l.clave === clave ? { ...l, ...cambios } : l)));

  const agregar = (p: ProductoResumen) => {
    const existente = lineas.find((l) => l.productoId === p.id);
    if (existente) {
      const c = cantidadDe(existente);
      actualizar(existente.clave, { cantidadTexto: formatearCantidad((Number.isFinite(c) ? c : 0) + 1).replace(/\./g, '') });
      window.setTimeout(() => refsCantidad.current.get(existente.clave)?.select(), 0);
      return;
    }
    if (lineas.length >= maxLineas) return;
    const nueva = lineaDesdeProducto(p, modo);
    alCambiar([...lineas, nueva]);
    if (modo === 'compra' && nueva.precioUnitario === null) {
      // El costo no viene en el resumen: se completa con la ficha del producto (si el usuario no lo escribió antes).
      void llamar<Producto>('producto', { params: { id: p.id } })
        .then((det) => {
          const { lineas: actuales, alCambiar: cambiar } = ultimo.current;
          cambiar(actuales.map((l) => (l.clave === nueva.clave && l.precioUnitario === null ? { ...l, precioUnitario: Number(det.precioCompra ?? 0) } : l)));
        })
        .catch(() => undefined);
    }
  };

  return (
    <div className="pila">
      <BuscadorCombo<ProductoResumen>
        etiqueta="Agregar producto (código de barras o descripción)"
        claveCache={`productos-${modo}`}
        buscar={(q, s) => buscarProductos(q, s)}
        alEnter={(q, previos) => productoPorCodigo(q, previos)}
        aOpcion={(p) => ({
          id: p.id,
          texto: p.descripcion,
          detalle: (
            <>
              {p.codigoBarras ? `${p.codigoBarras} · ` : ''}
              {gs(p.precioVenta)} · stock {formatearCantidad(p.stock)}
            </>
          ),
        })}
        alSeleccionar={agregar}
        limpiarAlSeleccionar
        refEntrada={refBuscador}
        ayuda={lineas.length >= maxLineas ? `Se alcanzó el máximo de ${maxLineas} líneas.` : 'Con lector de código de barras: escanee y el producto se agrega solo.'}
        deshabilitado={lineas.length >= maxLineas}
      />
      {errores.items && <p className="campo-error">{errores.items}</p>}
      <div className="tabla-contenedor lineas">
        <table className="tabla tabla-compacta">
          <caption className="sr">Líneas del documento</caption>
          <thead>
            <tr>
              <th scope="col">Producto</th>
              <th scope="col" className="num col-cantidad">
                Cantidad
              </th>
              {conPrecio && (
                <th scope="col" className="num col-precio">
                  Precio unitario
                </th>
              )}
              {conPrecio && (
                <th scope="col" className="num ocultar-movil">
                  IVA
                </th>
              )}
              {conPrecio && (
                <th scope="col" className="num col-importe">
                  Importe
                </th>
              )}
              <th scope="col">
                <span className="sr">Acciones</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {!lineas.length && (
              <tr>
                <td className="celda-vacia" colSpan={conPrecio ? 6 : 3}>
                  Todavía no hay productos. Escanee un código o busque por descripción.
                </td>
              </tr>
            )}
            {lineas.map((l, i) => {
              const c = cantidadDe(l);
              const cantidadMal = !(c > 0) || Math.abs(Math.round(c * 1000) - c * 1000) > 1e-6;
              const bajoMinimo = (modo === 'venta' || modo === 'presupuesto') && l.precioMinimo !== null && l.precioUnitario !== null && l.precioUnitario < l.precioMinimo;
              const sinStock = (modo === 'venta' || (modo === 'ajuste')) && l.stock !== null && Number.isFinite(c) && c > l.stock;
              const errCantidad = errores[`items.${i}.cantidad`] ?? (cantidadMal && l.cantidadTexto !== '' ? 'Cantidad inválida (mayor que 0, hasta 3 decimales)' : undefined);
              const errPrecio = errores[`items.${i}.precioUnitario`];
              const importe = importeDe(l);
              return (
                <tr key={l.clave} data-resaltado={bajoMinimo ? 'alerta' : undefined}>
                  <td>
                    <div className="pila" style={{ gap: '2px' }}>
                      <strong>{l.descripcion}</strong>
                      <span className="texto-pequeno texto-secundario">
                        {l.codigoBarras ?? 'sin código'}
                        {l.stock !== null && ` · stock ${formatearCantidad(l.stock)}`}
                      </span>
                      <span className="fila" style={{ gap: '4px' }}>
                        {bajoMinimo && <Insignia tono="alerta">Bajo el precio mínimo ({gs(l.precioMinimo)})</Insignia>}
                        {sinStock && <Insignia tono="alerta">Stock insuficiente</Insignia>}
                      </span>
                    </div>
                  </td>
                  <td className="num">
                    <input
                      ref={(el) => {
                        if (el) refsCantidad.current.set(l.clave, el);
                        else refsCantidad.current.delete(l.clave);
                      }}
                      className="entrada num"
                      inputMode="decimal"
                      autoComplete="off"
                      aria-label={`Cantidad de ${l.descripcion}`}
                      aria-invalid={errCantidad ? true : undefined}
                      title={errCantidad}
                      value={l.cantidadTexto}
                      onChange={(e) => actualizar(l.clave, { cantidadTexto: e.target.value.replace(/[^\d.,]/g, '') })}
                      onFocus={(e) => e.target.select()}
                    />
                    {errCantidad && <span className="campo-error">{errCantidad}</span>}
                  </td>
                  {conPrecio && (
                    <td className="num">
                      <EntradaGuaranies
                        valor={l.precioUnitario}
                        alCambiar={(v) => actualizar(l.clave, { precioUnitario: v })}
                        aria-label={`Precio unitario de ${l.descripcion}`}
                        aria-invalid={errPrecio || l.precioUnitario === null ? true : undefined}
                      />
                      {errPrecio && <span className="campo-error">{errPrecio}</span>}
                    </td>
                  )}
                  {conPrecio && <td className="num ocultar-movil">{l.tasa === 0 ? 'Exenta' : `${l.tasa} %`}</td>}
                  {conPrecio && <td className="num">{importe === null ? '—' : gs(importe)}</td>}
                  <td className="celda-acciones">
                    <Boton
                      variante="fantasma"
                      tamano="compacto"
                      soloIcono
                      aria-label={`Quitar ${l.descripcion}`}
                      icono={<Trash2 size={16} aria-hidden="true" />}
                      onClick={() => alCambiar(lineas.filter((x) => x.clave !== l.clave))}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Líneas listas para el contrato ({ productoId, cantidad, precioUnitario }). */
export function lineasParaEnviar(lineas: LineaEditable[], conPrecio = true) {
  return lineas.map((l) => (conPrecio ? { productoId: l.productoId, cantidad: cantidadDe(l), precioUnitario: l.precioUnitario ?? Number.NaN } : { productoId: l.productoId, cantidad: cantidadDe(l) }));
}
