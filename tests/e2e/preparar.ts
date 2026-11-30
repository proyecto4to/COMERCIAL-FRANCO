/** Reinicia la base aislada de pruebas con datos ficticios antes de las pruebas E2E. */
import { entornoPruebas, prepararBase } from '../../apps/api/test/preparar.ts';

export default async function preparar(): Promise<void> {
  await prepararBase(entornoPruebas());
}
