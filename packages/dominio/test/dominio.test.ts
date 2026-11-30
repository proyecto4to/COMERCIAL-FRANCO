import { describe, expect, it } from 'vitest';
import {
  aMilesimas, avisosStockNegativo, baseImponible, describirNumeroHistorico, diasEntre, diferenciaCierre, digitoVerificador, estadoInicial, fechaLocal,
  formatearGs, formatearNumero, generarPlan, importeLinea, imputarPago, interesesCuota, liquidarIva, movimientosDe, puedeAnular, redondear, resumirTurno,
  revisarRuc, sumarMeses, totalConteo, totalesVenta, validarTimbrado, validarVenta,
} from '../src/index.ts';

describe('dinero', () => {
  it('redondea mitad hacia afuera del cero', () => {
    expect(redondear(2.5)).toBe(3);
    expect(redondear(-2.5)).toBe(-3);
    expect(redondear(2.4999)).toBe(2);
  });
  it('calcula el importe de línea sin errores de coma flotante', () => {
    expect(importeLinea(0.333, 12345)).toBe(4111); // 4110,885 → 4111
    expect(importeLinea(1.5, 12345)).toBe(18518);  // 18517,5 → 18518
    expect(importeLinea(3, 15000)).toBe(45000);
    expect(importeLinea(0.001, 499)).toBe(0);
    expect(importeLinea(0.001, 500)).toBe(1);
  });
  it('rechaza cantidades con más de 3 decimales y precios con decimales', () => {
    expect(() => aMilesimas(0.0001)).toThrow(RangeError);
    expect(() => importeLinea(1, 10.5)).toThrow(RangeError);
  });
  it('formatea guaraníes con separador de miles', () => {
    expect(formatearGs(1234567)).toBe('Gs 1.234.567');
  });
});

describe('IVA incluido (regla verificada del sistema anterior)', () => {
  it('liquida 10 %, 5 % y exentas', () => {
    const l = liquidarIva([{ importe: 110000, tasa: 10 }, { importe: 21000, tasa: 5 }, { importe: 5000, tasa: 0 }]);
    expect(l).toMatchObject({ total: 136000, gravado10: 110000, gravado5: 21000, exento: 5000, iva10: 10000, iva5: 1000, ivaTotal: 11000, base10: 100000, base5: 20000 });
  });
  it('redondea el IVA a guaraníes enteros', () => {
    expect(liquidarIva([{ importe: 15000, tasa: 10 }]).iva10).toBe(1364); // 1363,63…
  });
  it('base imponible por línea igual que V_FacturaClienteIVA105', () => {
    expect(baseImponible(110, 10)).toBeCloseTo(100, 10);
    expect(baseImponible(105, 5)).toBeCloseTo(100, 10);
    expect(baseImponible(100, 0)).toBe(100);
  });
  it('rechaza tasas no vigentes', () => {
    expect(() => liquidarIva([{ importe: 100, tasa: 7 as never }])).toThrow(RangeError);
  });
});

describe('fechas de negocio', () => {
  it('suma meses respetando el fin de mes', () => {
    expect(sumarMeses('2026-01-31', 1)).toBe('2026-02-28');
    expect(sumarMeses('2028-01-31', 1)).toBe('2028-02-29');
    expect(sumarMeses('2026-11-15', 2)).toBe('2027-01-15');
  });
  it('cuenta días calendario', () => {
    expect(diasEntre('2026-02-27', '2026-03-01')).toBe(2);
    expect(diasEntre('2026-03-01', '2026-02-27')).toBe(-2);
  });
  it('usa la zona horaria de Asunción (UTC−3 permanente desde 2024)', () => {
    expect(fechaLocal(new Date('2026-11-30T02:30:00Z'))).toBe('2026-11-29');
    expect(fechaLocal(new Date('2026-11-30T03:30:00Z'))).toBe('2026-11-30');
  });
});

describe('cuotas e intereses', () => {
  it('reparte el total y deja el redondeo en la última cuota', () => {
    const plan = generarPlan({ total: 1_000_000, cantidad: 3, primerVencimiento: '2026-12-31' });
    expect(plan.map((c) => c.monto)).toEqual([333333, 333333, 333334]);
    expect(plan.map((c) => c.vencimiento)).toEqual(['2026-12-31', '2027-01-31', '2027-02-28']);
    expect(plan.reduce((a, c) => a + c.monto, 0)).toBe(1_000_000);
  });
  it('admite intervalos en días', () => {
    expect(generarPlan({ total: 900, cantidad: 3, primerVencimiento: '2026-12-01', intervalo: { dias: 30 } }).map((c) => c.vencimiento))
      .toEqual(['2026-12-01', '2026-12-31', '2027-01-30']);
  });
  it('calcula moratorio 3 % y punitorio 0,2 % diario sobre el monto de la cuota', () => {
    expect(interesesCuota({ monto: 100_000, vencimiento: '2026-11-01' }, '2026-11-11')).toEqual({ diasAtraso: 10, moratorio: 3000, punitorio: 2000, total: 5000 });
  });
  it('no cobra intereses a cuotas al día o pagadas', () => {
    expect(interesesCuota({ monto: 100_000, vencimiento: '2026-11-30' }, '2026-11-29').total).toBe(0);
    expect(interesesCuota({ monto: 100_000, vencimiento: '2026-01-01', pagada: true }, '2026-11-29').total).toBe(0);
  });
  it('imputa pagos a la cuota más antigua primero', () => {
    const r = imputarPago([{ id: 2, saldo: 500, vencimiento: '2026-12-01' }, { id: 1, saldo: 300, vencimiento: '2026-11-01' }], 600);
    expect(r).toEqual({ imputaciones: [{ id: 1, importe: 300, saldoRestante: 0 }, { id: 2, importe: 300, saldoRestante: 200 }], sobrante: 0 });
    expect(imputarPago([{ id: 1, saldo: 100, vencimiento: '2026-11-01' }], 150).sobrante).toBe(50);
  });
});

describe('caja', () => {
  it('suma el conteo por denominaciones', () => {
    expect(totalConteo({ 100000: 2, 5000: 3, 500: 1 })).toBe(215500);
    expect(() => totalConteo({ 3000: 1 } as never)).toThrow(RangeError);
  });
  it('resume el turno con ambos criterios y calcula la diferencia', () => {
    const r = resumirTurno({ apertura: 500_000, ventasContado: 1_200_000, cobrosEfectivo: 300_000, egresos: 100_000, pagosProveedorEfectivo: 50_000 });
    expect(r.esperadoSistemaAnterior).toBe(1_100_000);
    expect(r.esperadoEnCaja).toBe(1_850_000);
    expect(diferenciaCierre(r.esperadoEnCaja, 1_840_000)).toBe(-10_000);
  });
});

describe('ventas', () => {
  const linea = { productoId: 1, cantidad: 2, precioUnitario: 15000, tasa: 10 as const };
  it('valida líneas, precio mínimo y límite de ítems', () => {
    expect(validarVenta([linea])).toEqual([]);
    expect(validarVenta([]).map((p) => p.codigo)).toEqual(['sin_lineas']);
    expect(validarVenta([{ ...linea, precioMinimo: 20000 }]).map((p) => p.codigo)).toEqual(['precio_minimo']);
    expect(validarVenta([{ ...linea, precioMinimo: 20000 }], { puedeAutorizarPrecio: true })).toEqual([]);
    expect(validarVenta(Array(21).fill(linea)).map((p) => p.codigo)).toEqual(['demasiadas_lineas']);
    expect(validarVenta([{ ...linea, cantidad: 0 }]).map((p) => p.codigo)).toEqual(['cantidad']);
    expect(validarVenta([{ ...linea, precioUnitario: 0 }]).map((p) => p.codigo)).toEqual(['precio_cero']);
    expect(validarVenta([{ ...linea, precioUnitario: 0 }], { puedeAutorizarPrecio: true })).toEqual([]);
  });
  it('totaliza con IVA', () => {
    const t = totalesVenta([linea, { productoId: 2, cantidad: 1, precioUnitario: 21000, tasa: 5 }]);
    expect(t.total).toBe(51000);
    expect(t.iva.iva10).toBe(2727);
    expect(t.iva.iva5).toBe(1000);
  });
  it('define estados y anulación', () => {
    expect(estadoInicial('contado')).toBe('cobrada');
    expect(estadoInicial('credito')).toBe('pendiente');
    expect(puedeAnular({ estado: 'pendiente', condicion: 'credito' }, 1).ok).toBe(false);
    expect(puedeAnular({ estado: 'anulada', condicion: 'contado' }, 0).ok).toBe(false);
    expect(puedeAnular({ estado: 'cobrada', condicion: 'contado' }, 0).ok).toBe(true);
  });
  it('formatea el número fiscal y describe las series históricas', () => {
    expect(formatearNumero('001', '002', 123)).toBe('001-002-0000123');
    expect(() => formatearNumero('1', '002', 1)).toThrow(RangeError);
    expect(describirNumeroHistorico(-33526)).toBe('-33526 (serie negativa)');
    expect(describirNumeroHistorico(10018504)).toBe('10018504 (serie 10.000.000+)');
  });
  it('valida vigencia y rango del timbrado', () => {
    const t = { numero: '12345678', vigenteDesde: '2026-01-01', vigenteHasta: '2026-12-31', numeroDesde: 1, numeroHasta: 5000 };
    expect(validarTimbrado(t, '2026-11-29', 10)).toBeNull();
    expect(validarTimbrado(t, '2027-01-01', 10)).toMatch(/no está vigente/);
    expect(validarTimbrado(t, '2026-11-29', 5001)).toMatch(/fuera del rango/);
    expect(validarTimbrado(null, '2026-11-29', 1)).toMatch(/No hay timbrado/);
  });
});

describe('RUC', () => {
  it('calcula el dígito verificador (módulo 11)', () => {
    // Cálculo manual: 7·2 + 6·3 + 5·4 + 4·5 + 3·6 + 2·7 + 1·8 = 112; 112 mod 11 = 2 → DV = 11 − 2 = 9
    expect(digitoVerificador('1234567')).toBe(9);
    // Casos borde: 5·2 = 10 → resto 10 → DV 1; 6·2 = 12 → resto 1 → DV 0 (resto 0 o 1 da DV 0)
    expect(digitoVerificador('6')).toBe(0);
    expect(digitoVerificador('5')).toBe(1);
    expect(revisarRuc('1234567-9')).toBe('valido');
    expect(revisarRuc('1234567-8')).toBe('dv_incorrecto');
    expect(revisarRuc('1234567')).toBe('sin_dv');
    expect(revisarRuc('12 34')).toBe('formato');
  });
});

describe('stock', () => {
  it('genera movimientos con signo y agrupa productos repetidos', () => {
    expect(movimientosDe('venta', [{ productoId: 1, cantidad: 2 }, { productoId: 1, cantidad: 1.5 }])).toEqual([{ productoId: 1, tipo: 'venta', cantidad: -3.5 }]);
    expect(movimientosDe('compra', [{ productoId: 2, cantidad: 10 }])[0].cantidad).toBe(10);
    // Siempre en orden de producto, para que dos transacciones no se bloqueen mutuamente.
    expect(movimientosDe('ajuste_positivo', [{ productoId: 9, cantidad: 1 }, { productoId: 3, cantidad: 1 }, { productoId: 5, cantidad: 1 }]).map((m) => m.productoId)).toEqual([3, 5, 9]);
    expect(() => movimientosDe('venta', [{ productoId: 1, cantidad: -1 }])).toThrow(RangeError);
  });
  it('avisa cuando una venta deja stock negativo', () => {
    expect(avisosStockNegativo(new Map([[1, 2], [2, 10]]), movimientosDe('venta', [{ productoId: 1, cantidad: 3 }, { productoId: 2, cantidad: 1 }]))).toEqual([1]);
  });
});
