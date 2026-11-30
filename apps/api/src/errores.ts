/** Errores de la API con el formato del contrato: { error: { codigo, mensaje, detalles? } }. */
import type { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import { ZodError } from 'zod';

export class ErrorApi extends Error {
  estado: number;
  codigo: string;
  detalles?: unknown;
  constructor(estado: number, codigo: string, mensaje: string, detalles?: unknown) {
    super(mensaje);
    this.estado = estado;
    this.codigo = codigo;
    this.detalles = detalles;
  }
}

export const noEncontrado = (que: string) => new ErrorApi(404, 'no_encontrado', `${que} no existe`);

export function manejarError(err: FastifyError | ErrorApi | ZodError | Error, req: FastifyRequest, reply: FastifyReply) {
  const enviar = (estado: number, codigo: string, mensaje: string, detalles?: unknown) =>
    reply.status(estado).send({ error: { codigo, mensaje, ...(detalles === undefined ? {} : { detalles }) } });
  if (err instanceof ErrorApi) return enviar(err.estado, err.codigo, err.message, err.detalles);
  if (err instanceof ZodError) {
    return enviar(400, 'validacion', 'Hay datos inválidos', err.issues.map((i) => ({ campo: i.path.join('.'), mensaje: i.message })));
  }
  const e = err as FastifyError & { code?: string };
  if (e.statusCode === 429) return enviar(429, 'demasiadas_solicitudes', 'Demasiados intentos seguidos: espere un minuto y vuelva a probar');
  // Reglas del dominio (p. ej. cuotas sobre un total 0) → 422 con su mensaje, no «error interno» (revisión, hallazgo 12).
  if (err instanceof RangeError) return enviar(422, 'regla', err.message);
  switch (e.code) {
    case '23505': return enviar(409, 'duplicado', 'Ya existe un registro con esos datos');
    case '23503': return enviar(409, 'referencia', 'La operación hace referencia a datos inexistentes o en uso');
    case '23514': return enviar(422, 'restriccion', 'Los datos no cumplen una regla del sistema');
    case '40P01': case '40001': return enviar(409, 'conflicto', 'Otra operación modificó los mismos datos al mismo tiempo: vuelva a intentarlo');
    case '22003': return enviar(422, 'fuera_de_rango', 'Un valor está fuera del rango admitido');
    case '22P02': return enviar(400, 'solicitud_invalida', 'Un dato no tiene el formato esperado');
    case '57014': return enviar(503, 'tiempo_agotado', 'La consulta tardó demasiado: acote el rango de fechas');
  }
  if (e.statusCode && e.statusCode >= 400 && e.statusCode < 500) return enviar(e.statusCode, 'solicitud_invalida', 'La solicitud no es válida');
  req.log.error({ err }, 'error no controlado');
  return enviar(500, 'interno', 'Error interno del servidor');
}
