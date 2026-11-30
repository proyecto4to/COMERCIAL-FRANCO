/**
 * RUC paraguayo: dígito verificador (módulo 11, algoritmo publicado por la DNIT/SET).
 * Se usa para AVISAR, no para bloquear: el sistema anterior tiene RUC cargados sin dígito o con formatos libres.
 */
export function digitoVerificador(base: string, baseMax = 11): number {
  // Las letras se reemplazan por su código ASCII, como en el algoritmo oficial.
  const numero = base.toUpperCase().split('').map((ch) => (/[0-9]/.test(ch) ? ch : String(ch.charCodeAt(0)))).join('');
  let k = 2, total = 0;
  for (let i = numero.length - 1; i >= 0; i--) {
    if (k > baseMax) k = 2;
    total += Number(numero[i]) * k;
    k++;
  }
  const resto = total % 11;
  return resto > 1 ? 11 - resto : 0;
}

export type EstadoRuc = 'valido' | 'dv_incorrecto' | 'sin_dv' | 'formato';

/** Clasifica un RUC escrito como «80012345-6», «1234567-8» o «1234567». */
export function revisarRuc(ruc: string | null | undefined): EstadoRuc {
  const s = (ruc ?? '').trim();
  const m = /^([0-9A-Za-z]{1,20})(?:-(\d))?$/.exec(s);
  if (!m) return 'formato';
  if (m[2] === undefined) return 'sin_dv';
  return digitoVerificador(m[1]) === Number(m[2]) ? 'valido' : 'dv_incorrecto';
}
