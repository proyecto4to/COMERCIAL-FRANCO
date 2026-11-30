/** Estado de la migración desde PuntoV: reconciliación por entidad y anomalías registradas (solo lectura). */
import { useConsulta } from '../../api/consultas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import { ResultadoGenerico } from '../../componentes/ResultadoGenerico.tsx';
import { Aviso, CabeceraPagina } from '../../ds/index.ts';

export default function Migracion() {
  const c = useConsulta<unknown>('migracion', { staleTime: 5 * 60_000 });
  return (
    <div className="pagina">
      <CabeceraPagina titulo="Estado de la migración" descripcion="Resultado de la conciliación entre el sistema anterior (PuntoV) y Franco Gestión." />
      <Aviso tono="info">
        Cada tabla del sistema anterior se verificó fila por fila. Las anomalías del dato heredado no se corrigieron en silencio: figuran con su tratamiento y quedan para decisión del negocio.
      </Aviso>
      {c.isError ? <ErrorCarga error={c.error} reintentar={() => void c.refetch()} /> : <ResultadoGenerico datos={c.data} cargando={c.isPending} titulo="Migración" nombreArchivo="migracion" totales={false} />}
    </div>
  );
}
