/** Diagnóstico de solo lectura: ¿las vistas que fallan al traducir funcionan en el propio SQL Server de origen? */
import { abrirOrigen, sid } from './entorno.ts';

const o = await abrirOrigen();
const nombres = process.argv.slice(2);
for (const v of nombres) {
  try {
    const r = await o.consultar(`SELECT COUNT(*) AS n FROM dbo.${sid(v)}`);
    console.log(`${v}: OK en el origen (${r[0].n} filas)`);
  } catch (e) {
    console.log(`${v}: FALLA EN EL ORIGEN → ${(e as Error).message.replace(/\[Microsoft\]\[ODBC Driver 17 for SQL Server\]\[SQL Server\]/g, '')}`);
  }
}
await o.cerrar();
