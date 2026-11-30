/** Lista de productos con stock: resalta negativos y bajo el mínimo (con texto, no solo color). */
import type { Pagina, ProductoResumen } from '@franco/contratos';
import { Download, Percent, Plus } from 'lucide-react';
import { useState } from 'react';
import { comoFilas, totalDe } from '../../api/cliente.ts';
import { useConsulta } from '../../api/consultas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import { Boton, BotonEnlace, CabeceraPagina, Campo, Casilla, Entrada, Insignia, Paginacion, Tabla } from '../../ds/index.ts';
import { Enlace, useParametrosBusqueda } from '../../enrutador.tsx';
import { useSesion } from '../../sesion.tsx';
import { descargarCsv } from '../../util/csv.ts';
import { formatearCantidad, gs } from '../../util/formato.ts';

const POR_PAGINA = 50;

export function estadoStock(p: Pick<ProductoResumen, 'stock' | 'stockMinimo'>): 'negativo' | 'bajo' | 'ok' {
  if (p.stock < 0) return 'negativo';
  if (p.stockMinimo !== null && p.stockMinimo !== undefined && p.stock <= p.stockMinimo) return 'bajo';
  return 'ok';
}

export function CeldaStock({ p }: { p: Pick<ProductoResumen, 'stock' | 'stockMinimo'> }) {
  const e = estadoStock(p);
  return (
    <span className="fila" style={{ gap: '6px', justifyContent: 'flex-end' }}>
      {e === 'negativo' && <Insignia tono="peligro">Negativo</Insignia>}
      {e === 'bajo' && <Insignia tono="alerta">Bajo mínimo</Insignia>}
      <span>{formatearCantidad(p.stock)}</span>
    </span>
  );
}

export default function ListaProductos() {
  const { tiene } = useSesion();
  const [busqueda, fijar] = useParametrosBusqueda();
  const pagina = Number(busqueda.get('pagina') ?? 1) || 1;
  const soloActivos = busqueda.get('todos') !== '1';
  const [q, setQ] = useState(busqueda.get('q') ?? '');
  const consulta = useConsulta<Pagina<ProductoResumen>>('productos', {
    query: { q: busqueda.get('q') ?? '', pagina, porPagina: POR_PAGINA, activos: soloActivos ? 'true' : undefined },
    conservarAnterior: true,
  });
  const filas = comoFilas<ProductoResumen>(consulta.data);

  return (
    <div className="pagina">
      <CabeceraPagina
        titulo="Productos"
        descripcion="Precios con IVA incluido. El stock es la suma de los movimientos del libro de stock."
        acciones={
          <>
            <Boton icono={<Download size={16} aria-hidden="true" />} disabled={!filas.length} onClick={() => descargarCsv('productos', filas as unknown as Record<string, unknown>[])}>
              CSV
            </Boton>
            {tiene('productos.precios') && (
              <BotonEnlace a="/productos/precios" icono={<Percent size={16} aria-hidden="true" />}>
                Cambio de precios
              </BotonEnlace>
            )}
            {tiene('productos.editar') && (
              <BotonEnlace a="/productos/nuevo" variante="primario" icono={<Plus size={16} aria-hidden="true" />}>
                Nuevo producto
              </BotonEnlace>
            )}
          </>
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
          <Campo etiqueta="Buscar (código de barras o descripción)" className="campo-busqueda">
            {(p) => <Entrada {...p} type="search" value={q} onChange={(e) => setQ(e.target.value)} autoFocus />}
          </Campo>
          <Casilla etiqueta="Solo activos" checked={soloActivos} onChange={(e) => fijar({ todos: e.target.checked ? null : '1', pagina: null })} />
          <Boton type="submit">Buscar</Boton>
        </form>
      </section>
      {consulta.isError && <ErrorCarga error={consulta.error} reintentar={() => void consulta.refetch()} />}
      <section className="tarjeta" aria-label="Resultados">
        <Tabla
          titulo="Productos"
          filas={consulta.data ? filas : undefined}
          cargando={consulta.isFetching}
          claveFila={(p) => p.id}
          vacio="No hay productos con esa búsqueda."
          resaltar={(p) => (estadoStock(p) === 'negativo' ? 'peligro' : estadoStock(p) === 'bajo' ? 'alerta' : undefined)}
          columnas={[
            { clave: 'codigoBarras', titulo: 'Código', celda: (p) => <span className="mono">{p.codigoBarras ?? '—'}</span>, ocultarMovil: true },
            { clave: 'descripcion', titulo: 'Descripción', celda: (p) => <Enlace a={`/productos/${p.id}`} className="enlace-fila">{p.descripcion}</Enlace> },
            { clave: 'rubro', titulo: 'Rubro', ocultarMovil: true, celda: (p) => p.rubro ?? '—' },
            { clave: 'marca', titulo: 'Marca', ocultarMovil: true, celda: (p) => p.marca ?? '—' },
            { clave: 'precioVenta', titulo: 'Precio', num: true, celda: (p) => gs(p.precioVenta) },
            { clave: 'tasa', titulo: 'IVA', num: true, celda: (p) => (p.tasa === 0 ? 'Exenta' : `${p.tasa} %`), ocultarMovil: true },
            { clave: 'stock', titulo: 'Stock', num: true, celda: (p) => <CeldaStock p={p} /> },
            { clave: 'activo', titulo: 'Estado', celda: (p) => (p.activo ? <Insignia tono="exito">Activo</Insignia> : <Insignia tono="neutro">Inactivo</Insignia>) },
          ]}
        />
        <Paginacion pagina={pagina} porPagina={POR_PAGINA} total={totalDe(consulta.data)} alCambiar={(n) => fijar({ pagina: n })} />
      </section>
    </div>
  );
}
