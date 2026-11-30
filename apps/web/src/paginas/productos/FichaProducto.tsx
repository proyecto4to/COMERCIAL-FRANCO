/** Ficha de producto (alta/edición) y movimientos del libro de stock. */
import { zProducto, type MovimientoStock, type Producto, type ProductoEntrada } from '@franco/contratos';
import { ArrowLeft, Save } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { comoFilas } from '../../api/cliente.ts';
import { useCatalogos, useConsulta, useMutacion } from '../../api/consultas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import {
  Aviso, Boton, BotonEnlace, CabeceraPagina, Campo, Casilla, Entrada, EntradaGuaranies, Esqueleto, Insignia, Kpi, PanelPestana, Pestanas, ResumenErrores, Selector, Tabla,
  Tarjeta, useAvisos,
} from '../../ds/index.ts';
import { Enlace, navegar, useParametrosBusqueda } from '../../enrutador.tsx';
import type { PropsPagina } from '../../rutas.tsx';
import { useSesion } from '../../sesion.tsx';
import { formatearCantidad, formatearFechaHora, gs, tituloDeClave } from '../../util/formato.ts';
import { erroresDeServidor, leerCantidad, limpiar, numeroOpcional, validar, type Errores } from '../../util/formularios.ts';
import { CeldaStock } from './ListaProductos.tsx';

interface Formulario {
  codigoBarras: string; descripcion: string; precioVenta: number | null; precioCompra: number | null; precioVentaMinimo: number | null; impuestoId: string;
  marcaId: string; rubroId: string; stockMinimo: string; activo: boolean;
}

const VACIO: Formulario = { codigoBarras: '', descripcion: '', precioVenta: null, precioCompra: null, precioVentaMinimo: null, impuestoId: '', marcaId: '', rubroId: '', stockMinimo: '', activo: true };

const TIPOS_MOV: Record<string, string> = {
  saldo_inicial_migracion: 'Saldo inicial (migración)', venta: 'Venta', anulacion_venta: 'Anulación de venta', compra: 'Compra', anulacion_compra: 'Anulación de compra',
  ajuste_positivo: 'Ajuste positivo', ajuste_negativo: 'Ajuste negativo', nota_credito: 'Nota de crédito', devolucion: 'Devolución',
};

function Movimientos({ id }: { id: string }) {
  const c = useConsulta<unknown>('productoMovimientos', { params: { id }, query: { porPagina: 200 } });
  if (c.isError) return <ErrorCarga error={c.error} reintentar={() => void c.refetch()} />;
  const filas = c.data === undefined ? undefined : comoFilas<MovimientoStock>(c.data);
  return (
    <Tarjeta titulo="Libro de stock" id="t-mov" sinRelleno>
      <Tabla
        titulo="Movimientos de stock del producto"
        filas={filas}
        cargando={c.isPending}
        claveFila={(m) => m.id}
        vacio="Sin movimientos."
        columnas={[
          { clave: 'fecha', titulo: 'Fecha', celda: (m) => formatearFechaHora(m.fecha) },
          { clave: 'tipo', titulo: 'Tipo', celda: (m) => TIPOS_MOV[m.tipo] ?? tituloDeClave(m.tipo) },
          {
            clave: 'cantidad',
            titulo: 'Cantidad',
            num: true,
            celda: (m) => <span className={m.cantidad < 0 ? 'texto-peligro' : 'texto-exito'}>{`${m.cantidad > 0 ? '+' : ''}${formatearCantidad(m.cantidad)}`}</span>,
          },
          {
            clave: 'documento',
            titulo: 'Documento',
            celda: (m) =>
              m.documentoTipo === 'venta' && m.documentoId ? <Enlace a={`/ventas/${m.documentoId}`}>Venta N.º {m.documentoId}</Enlace> : m.documentoTipo ? `${tituloDeClave(m.documentoTipo)} ${m.documentoId ?? ''}` : '—',
          },
          { clave: 'usuario', titulo: 'Usuario', ocultarMovil: true, celda: (m) => m.usuario ?? '—' },
          { clave: 'observacion', titulo: 'Observación', ocultarMovil: true, celda: (m) => m.observacion ?? '—' },
        ]}
      />
    </Tarjeta>
  );
}

export default function FichaProducto({ params }: PropsPagina) {
  const esNuevo = !params.id;
  const { tiene } = useSesion();
  const { avisar } = useAvisos();
  const cat = useCatalogos();
  const [busqueda, fijar] = useParametrosBusqueda();
  const pestana = busqueda.get('vista') === 'movimientos' && !esNuevo ? 'movimientos' : 'datos';
  const consulta = useConsulta<Producto>('producto', { params: { id: params.id }, habilitada: !esNuevo });
  const [f, setF] = useState<Formulario>(VACIO);
  const [errores, setErrores] = useState<Errores>({});
  const crear = useMutacion<{ id: number }, ProductoEntrada>('productoCrear', { invalidar: ['productos'] });
  const editar = useMutacion<unknown, ProductoEntrada>('productoEditar', { invalidar: ['productos', 'producto'] });
  const puedeEditar = tiene('productos.editar');

  useEffect(() => {
    const p = consulta.data;
    if (!p) return;
    setF({
      codigoBarras: p.codigoBarras ?? '', descripcion: p.descripcion, precioVenta: p.precioVenta, precioCompra: p.precioCompra, precioVentaMinimo: p.precioVentaMinimo,
      impuestoId: String(p.impuestoId), marcaId: p.marcaId ? String(p.marcaId) : '', rubroId: p.rubroId ? String(p.rubroId) : '',
      stockMinimo: p.stockMinimo === null || p.stockMinimo === undefined ? '' : String(p.stockMinimo), activo: p.activo,
    });
  }, [consulta.data]);

  useEffect(() => {
    if (esNuevo && !f.impuestoId && cat.data?.impuestos.length) setF((x) => ({ ...x, impuestoId: String(cat.data!.impuestos.find((i) => i.tasa === 10)?.id ?? cat.data!.impuestos[0].id) }));
  }, [esNuevo, f.impuestoId, cat.data]);

  const cambiar = <K extends keyof Formulario>(k: K, v: Formulario[K]) => setF((x) => ({ ...x, [k]: v }));
  const margen = f.precioVenta && f.precioCompra ? ((f.precioVenta - f.precioCompra) / f.precioVenta) * 100 : null;

  const guardar = (e: FormEvent) => {
    e.preventDefault();
    const datos = limpiar({
      codigoBarras: f.codigoBarras, descripcion: f.descripcion, precioVenta: f.precioVenta ?? undefined, precioCompra: f.precioCompra ?? undefined,
      precioVentaMinimo: f.precioVentaMinimo ?? undefined, impuestoId: numeroOpcional(f.impuestoId), marcaId: numeroOpcional(f.marcaId), rubroId: numeroOpcional(f.rubroId),
      stockMinimo: f.stockMinimo.trim() ? leerCantidad(f.stockMinimo) : undefined, activo: f.activo,
    });
    const v = validar(zProducto, datos);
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
          avisar({ tono: 'exito', titulo: 'Producto creado' });
          navegar(r?.id ? `/productos/${r.id}` : '/productos', { reemplazar: true });
        },
        onError: alFallar,
      });
    } else {
      editar.mutate({ cuerpo: v.datos, params: { id: params.id } }, { onSuccess: () => avisar({ tono: 'exito', titulo: 'Cambios guardados' }), onError: alFallar });
    }
  };

  if (!esNuevo && consulta.isError) return <ErrorCarga error={consulta.error} reintentar={() => void consulta.refetch()} titulo="No se pudo abrir el producto" />;
  if (!esNuevo && !consulta.data) return <Esqueleto lineas={8} />;
  const p = consulta.data;

  const formulario = (
    <form className="pila" onSubmit={guardar} noValidate>
      <ResumenErrores errores={errores} />
      {p && (
        <div className="kpis">
          <Kpi etiqueta="Stock actual" valor={<CeldaStock p={p} />} detalle={p.stockMinimo !== null ? `Mínimo: ${formatearCantidad(p.stockMinimo)}` : 'Sin mínimo definido'} />
          <Kpi etiqueta="Precio de venta" valor={gs(p.precioVenta)} detalle={p.tasa === 0 ? 'Exenta' : `IVA ${p.tasa} % incluido`} />
          <Kpi etiqueta="Margen sobre venta" valor={margen === null ? '—' : `${margen.toFixed(1).replace('.', ',')} %`} />
        </div>
      )}
      <Tarjeta titulo="Datos del producto" id="t-prod" nivel={2}>
        <div className="rejilla rejilla-2">
          <Campo etiqueta="Descripción" obligatorio error={errores.descripcion}>
            {(pp) => <Entrada {...pp} maxLength={100} value={f.descripcion} disabled={!puedeEditar} onChange={(e) => cambiar('descripcion', e.target.value)} />}
          </Campo>
          <Campo etiqueta="Código de barras" error={errores.codigoBarras} ayuda="Puede escanearlo con el lector.">
            {(pp) => <Entrada {...pp} className="mono" maxLength={20} value={f.codigoBarras} disabled={!puedeEditar} onChange={(e) => cambiar('codigoBarras', e.target.value)} />}
          </Campo>
          <Campo etiqueta="Precio de venta (IVA incluido)" obligatorio error={errores.precioVenta}>
            {(pp) => <EntradaGuaranies {...pp} valor={f.precioVenta} disabled={!puedeEditar || !tiene('productos.precios') && !esNuevo} alCambiar={(v) => cambiar('precioVenta', v)} />}
          </Campo>
          <Campo etiqueta="Precio mínimo de venta" error={errores.precioVentaMinimo} ayuda="Vender por debajo requiere autorización.">
            {(pp) => <EntradaGuaranies {...pp} valor={f.precioVentaMinimo} disabled={!puedeEditar} alCambiar={(v) => cambiar('precioVentaMinimo', v)} />}
          </Campo>
          <Campo etiqueta="Costo (precio de compra)" obligatorio error={errores.precioCompra}>
            {(pp) => <EntradaGuaranies {...pp} valor={f.precioCompra} disabled={!puedeEditar} alCambiar={(v) => cambiar('precioCompra', v)} />}
          </Campo>
          <Campo etiqueta="IVA" obligatorio error={errores.impuestoId}>
            {(pp) => (
              <Selector {...pp} value={f.impuestoId} disabled={!puedeEditar} onChange={(e) => cambiar('impuestoId', e.target.value)}>
                {cat.data?.impuestos.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.nombre.trim()} ({i.tasa === 0 ? 'exenta' : `${i.tasa} %`})
                  </option>
                ))}
              </Selector>
            )}
          </Campo>
          <Campo etiqueta="Rubro" error={errores.rubroId}>
            {(pp) => (
              <Selector {...pp} value={f.rubroId} disabled={!puedeEditar} onChange={(e) => cambiar('rubroId', e.target.value)}>
                <option value="">Sin rubro</option>
                {cat.data?.rubros.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.nombre}
                  </option>
                ))}
              </Selector>
            )}
          </Campo>
          <Campo etiqueta="Marca" error={errores.marcaId}>
            {(pp) => (
              <Selector {...pp} value={f.marcaId} disabled={!puedeEditar} onChange={(e) => cambiar('marcaId', e.target.value)}>
                <option value="">Sin marca</option>
                {cat.data?.marcas.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.nombre}
                  </option>
                ))}
              </Selector>
            )}
          </Campo>
          <Campo etiqueta="Stock mínimo" error={errores.stockMinimo}>
            {(pp) => <Entrada {...pp} className="num" inputMode="decimal" value={f.stockMinimo} disabled={!puedeEditar} onChange={(e) => cambiar('stockMinimo', e.target.value)} />}
          </Campo>
          <div className="campo" style={{ justifyContent: 'flex-end' }}>
            <Casilla etiqueta="Producto activo (aparece en ventas)" checked={f.activo} disabled={!puedeEditar} onChange={(e) => cambiar('activo', e.target.checked)} />
          </div>
        </div>
      </Tarjeta>
      {esNuevo && <Aviso tono="info">El stock inicial se carga con un ajuste positivo o con una compra: así queda registrado en el libro de stock.</Aviso>}
      {puedeEditar ? (
        <div className="grupo-botones">
          <Boton type="submit" variante="primario" cargando={crear.isPending || editar.isPending} icono={<Save size={16} aria-hidden="true" />}>
            {esNuevo ? 'Crear producto' : 'Guardar cambios'}
          </Boton>
          <BotonEnlace a="/productos">Volver</BotonEnlace>
        </div>
      ) : (
        <Aviso tono="info">Solo lectura: no tiene permiso para editar productos.</Aviso>
      )}
    </form>
  );

  return (
    <div className="pagina">
      <CabeceraPagina
        titulo={esNuevo ? 'Nuevo producto' : p!.descripcion}
        miga={
          <Enlace a="/productos" className="miga">
            <ArrowLeft size={14} aria-hidden="true" /> Productos
          </Enlace>
        }
        descripcion={p ? <span className="fila"><span className="mono">{p.codigoBarras ?? 'sin código'}</span>{!p.activo && <Insignia tono="neutro">Inactivo</Insignia>}</span> : undefined}
      />
      {esNuevo ? (
        formulario
      ) : (
        <>
          <Pestanas
            idBase="producto"
            etiqueta="Secciones del producto"
            activa={pestana}
            alCambiar={(id) => fijar({ vista: id === 'movimientos' ? 'movimientos' : null })}
            pestanas={[
              { id: 'datos', etiqueta: 'Datos' },
              { id: 'movimientos', etiqueta: 'Movimientos de stock' },
            ]}
          />
          <PanelPestana idBase="producto" id="datos" activa={pestana}>
            {formulario}
          </PanelPestana>
          <PanelPestana idBase="producto" id="movimientos" activa={pestana}>
            <Movimientos id={params.id} />
          </PanelPestana>
        </>
      )}
    </div>
  );
}
