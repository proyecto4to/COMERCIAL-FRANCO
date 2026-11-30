/**
 * Normalización de valores para comparar origen y destino con la MISMA regla en ambos lados,
 * y manejo de secretos (claves de usuario) sin guardar texto plano.
 */
import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

export const NULO = '\u0000NULL';

/** Valor canónico: null → marca; número → String(n) (round-trip exacto de doubles); Buffer → hex; texto → igual. */
export function canonico(v: unknown): string {
  if (v === null || v === undefined) return NULO;
  if (typeof v === 'number') return Number.isInteger(v) ? String(v) : String(v);
  if (typeof v === 'boolean') return v ? '1' : '0';
  if (Buffer.isBuffer(v)) return v.toString('hex');
  if (v instanceof Date) throw new Error('Las fechas deben llegar como texto normalizado (evita desfasajes de zona horaria)');
  return String(v);
}

export function hashFila(valores: unknown[]): string {
  return createHash('sha256').update(JSON.stringify(valores.map(canonico))).digest('hex');
}

export function hashTabla(hashesFilas: string[]): string {
  const h = createHash('sha256');
  for (const x of hashesFilas) h.update(x);
  return h.digest('hex');
}

// --- Secretos: scrypt (memoria intensiva, resistente a fuerza bruta en GPU), parámetros explícitos y versionados.
const N = 2 ** 15, R = 8, P = 1, LARGO = 32;

export function hashClave(clave: string): string {
  const sal = randomBytes(16);
  const h = scryptSync(clave.normalize('NFC'), sal, LARGO, { N, r: R, p: P, maxmem: 128 * N * R * 2 });
  return `scrypt$${N}$${R}$${P}$${sal.toString('base64')}$${h.toString('base64')}`;
}

export function verificarClave(clave: string, guardado: string): boolean {
  const [alg, n, r, p, salB64, hB64] = guardado.split('$');
  if (alg !== 'scrypt') return false;
  const esperado = Buffer.from(hB64, 'base64');
  const h = scryptSync(clave.normalize('NFC'), Buffer.from(salB64, 'base64'), esperado.length,
    { N: Number(n), r: Number(r), p: Number(p), maxmem: 128 * Number(n) * Number(r) * 2 });
  return timingSafeEqual(h, esperado);
}
