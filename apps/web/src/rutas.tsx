/** Tabla de rutas (con permiso requerido y carga diferida) y menú lateral. */
import type { Permiso } from '@franco/contratos';
import { Tags,
  Banknote, ChartColumn, Coins, Database, FileText, KeyRound, LayoutDashboard, Package, Receipt, Settings, ShieldCheck, ShoppingCart, SlidersHorizontal,
  Store, Truck, Users, Wallet, type LucideIcon,
} from 'lucide-react';
import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

export interface PropsPagina { params: Record<string, string> }

export interface DefRuta {
  patron: string;
  titulo: string;
  permiso?: Permiso;
  componente: LazyExoticComponent<ComponentType<PropsPagina>>;
}

const p = (f: () => Promise<{ default: ComponentType<PropsPagina> }>) => lazy(f);

// El orden importa: las rutas fijas («/productos/precios») van antes que las de parámetro («/productos/:id»).
export const RUTAS_APP: DefRuta[] = [
  { patron: '/', titulo: 'Tablero', componente: p(() => import('./paginas/Tablero.tsx')) },
  { patron: '/cuenta/clave', titulo: 'Cambiar mi clave', componente: p(() => import('./paginas/CambioClave.tsx')) },
  { patron: '/ventas', titulo: 'Ventas', permiso: 'ventas.ver', componente: p(() => import('./paginas/ventas/ListaVentas.tsx')) },
  { patron: '/ventas/nueva', titulo: 'Nueva venta', permiso: 'ventas.crear', componente: p(() => import('./paginas/ventas/NuevaVenta.tsx')) },
  { patron: '/ventas/:id', titulo: 'Detalle de venta', permiso: 'ventas.ver', componente: p(() => import('./paginas/ventas/DetalleVenta.tsx')) },
  { patron: '/clientes', titulo: 'Clientes', permiso: 'clientes.ver', componente: p(() => import('./paginas/clientes/ListaClientes.tsx')) },
  { patron: '/clientes/nuevo', titulo: 'Nuevo cliente', permiso: 'clientes.editar', componente: p(() => import('./paginas/clientes/FichaCliente.tsx')) },
  { patron: '/clientes/:id', titulo: 'Cliente', permiso: 'clientes.ver', componente: p(() => import('./paginas/clientes/FichaCliente.tsx')) },
  { patron: '/productos', titulo: 'Productos', permiso: 'productos.ver', componente: p(() => import('./paginas/productos/ListaProductos.tsx')) },
  { patron: '/productos/nuevo', titulo: 'Nuevo producto', permiso: 'productos.editar', componente: p(() => import('./paginas/productos/FichaProducto.tsx')) },
  { patron: '/productos/precios', titulo: 'Cambio de precios', permiso: 'productos.precios', componente: p(() => import('./paginas/productos/CambioPrecios.tsx')) },
  { patron: '/productos/:id', titulo: 'Producto', permiso: 'productos.ver', componente: p(() => import('./paginas/productos/FichaProducto.tsx')) },
  { patron: '/ajustes', titulo: 'Ajustes de stock', permiso: 'stock.ajustar', componente: p(() => import('./paginas/productos/Ajustes.tsx')) },
  { patron: '/compras', titulo: 'Compras', permiso: 'compras.ver', componente: p(() => import('./paginas/compras/ListaCompras.tsx')) },
  { patron: '/compras/nueva', titulo: 'Nueva compra', permiso: 'compras.registrar', componente: p(() => import('./paginas/compras/NuevaCompra.tsx')) },
  { patron: '/compras/:id', titulo: 'Detalle de compra', permiso: 'compras.ver', componente: p(() => import('./paginas/compras/DetalleCompra.tsx')) },
  { patron: '/pagos-proveedor', titulo: 'Pagos a proveedores', permiso: 'compras.ver', componente: p(() => import('./paginas/compras/PagosProveedor.tsx')) },
  { patron: '/proveedores', titulo: 'Proveedores', permiso: 'compras.ver', componente: p(() => import('./paginas/compras/Proveedores.tsx')) },
  { patron: '/cobranzas', titulo: 'Deudores', permiso: 'cobranzas.ver', componente: p(() => import('./paginas/cobranzas/Deudores.tsx')) },
  { patron: '/cobranzas/nuevo', titulo: 'Registrar cobro', permiso: 'cobranzas.cobrar', componente: p(() => import('./paginas/cobranzas/NuevoCobro.tsx')) },
  { patron: '/cobranzas/recibos', titulo: 'Recibos', permiso: 'cobranzas.ver', componente: p(() => import('./paginas/cobranzas/Recibos.tsx')) },
  { patron: '/caja', titulo: 'Caja', permiso: 'caja.operar', componente: p(() => import('./paginas/caja/Caja.tsx')) },
  { patron: '/caja/egresos', titulo: 'Egresos de caja', permiso: 'caja.operar', componente: p(() => import('./paginas/caja/Egresos.tsx')) },
  { patron: '/caja/turnos', titulo: 'Historial de turnos', permiso: 'caja.supervisar', componente: p(() => import('./paginas/caja/Turnos.tsx')) },
  { patron: '/presupuestos', titulo: 'Presupuestos', permiso: 'presupuestos.gestionar', componente: p(() => import('./paginas/presupuestos/ListaPresupuestos.tsx')) },
  { patron: '/presupuestos/nuevo', titulo: 'Nuevo presupuesto', permiso: 'presupuestos.gestionar', componente: p(() => import('./paginas/presupuestos/NuevoPresupuesto.tsx')) },
  { patron: '/presupuestos/:id', titulo: 'Presupuesto', permiso: 'presupuestos.gestionar', componente: p(() => import('./paginas/presupuestos/DetallePresupuesto.tsx')) },
  { patron: '/informes', titulo: 'Informes', permiso: 'informes.ver', componente: p(() => import('./paginas/Informes.tsx')) },
  { patron: '/admin/usuarios', titulo: 'Usuarios', permiso: 'admin.usuarios', componente: p(() => import('./paginas/admin/Usuarios.tsx')) },
  { patron: '/admin/empresa', titulo: 'Empresa y facturación', permiso: 'admin.empresa', componente: p(() => import('./paginas/admin/Empresa.tsx')) },
  { patron: '/admin/catalogos', titulo: 'Catálogos', permiso: 'admin.empresa', componente: p(() => import('./paginas/admin/Catalogos.tsx')) },
  { patron: '/admin/auditoria', titulo: 'Auditoría', permiso: 'admin.auditoria', componente: p(() => import('./paginas/admin/Auditoria.tsx')) },
  { patron: '/admin/migracion', titulo: 'Estado de la migración', permiso: 'admin.auditoria', componente: p(() => import('./paginas/admin/Migracion.tsx')) },
];

export interface ItemMenu { a: string; etiqueta: string; icono: LucideIcon; permiso?: Permiso }

export const MENU: { grupo: string; items: ItemMenu[] }[] = [
  {
    grupo: 'Operación',
    items: [
      { a: '/', etiqueta: 'Tablero', icono: LayoutDashboard },
      { a: '/ventas/nueva', etiqueta: 'Nueva venta', icono: ShoppingCart, permiso: 'ventas.crear' },
      { a: '/ventas', etiqueta: 'Ventas', icono: Receipt, permiso: 'ventas.ver' },
      { a: '/cobranzas', etiqueta: 'Cobranzas', icono: Wallet, permiso: 'cobranzas.ver' },
      { a: '/caja', etiqueta: 'Caja', icono: Banknote, permiso: 'caja.operar' },
      { a: '/presupuestos', etiqueta: 'Presupuestos', icono: FileText, permiso: 'presupuestos.gestionar' },
    ],
  },
  { grupo: 'Clientes', items: [{ a: '/clientes', etiqueta: 'Clientes', icono: Users, permiso: 'clientes.ver' }] },
  {
    grupo: 'Inventario y compras',
    items: [
      { a: '/productos', etiqueta: 'Productos', icono: Package, permiso: 'productos.ver' },
      { a: '/ajustes', etiqueta: 'Ajustes de stock', icono: SlidersHorizontal, permiso: 'stock.ajustar' },
      { a: '/compras', etiqueta: 'Compras', icono: Truck, permiso: 'compras.ver' },
      { a: '/pagos-proveedor', etiqueta: 'Pagos a proveedores', icono: Coins, permiso: 'compras.ver' },
      { a: '/proveedores', etiqueta: 'Proveedores', icono: Store, permiso: 'compras.ver' },
    ],
  },
  { grupo: 'Informes', items: [{ a: '/informes', etiqueta: 'Informes', icono: ChartColumn, permiso: 'informes.ver' }] },
  {
    grupo: 'Administración',
    items: [
      { a: '/admin/usuarios', etiqueta: 'Usuarios y roles', icono: KeyRound, permiso: 'admin.usuarios' },
      { a: '/admin/empresa', etiqueta: 'Empresa y facturación', icono: Settings, permiso: 'admin.empresa' },
      { a: '/admin/catalogos', etiqueta: 'Catálogos', icono: Tags, permiso: 'admin.empresa' },
      { a: '/admin/auditoria', etiqueta: 'Auditoría', icono: ShieldCheck, permiso: 'admin.auditoria' },
      { a: '/admin/migracion', etiqueta: 'Migración', icono: Database, permiso: 'admin.auditoria' },
    ],
  },
];

/** El ítem activo es el de ruta más larga que contiene a la actual (así «/ventas/nueva» no marca «Ventas»). */
export function itemActivo(ruta: string, items: ItemMenu[]): string | null {
  let mejor: string | null = null;
  for (const it of items) {
    const coincide = it.a === '/' ? ruta === '/' : ruta === it.a || ruta.startsWith(`${it.a}/`);
    if (coincide && (!mejor || it.a.length > mejor.length)) mejor = it.a;
  }
  return mejor;
}
