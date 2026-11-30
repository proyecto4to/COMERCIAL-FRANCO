/**
 * Exportación CSV para planillas en español: separador «;», decimales con coma, UTF-8 con BOM y fin de línea CRLF
 * (así Excel la abre con acentos y columnas correctas).
 */
import { esFechaTexto, formatearFecha, formatearFechaHora, tituloDeClave } from './formato.ts';

export interface ColumnaCsv { clave: string; titulo?: string }

function celda(valor: unknown): string {
  if (valor === null || valor === undefined) return '';
  let s: string;
  if (typeof valor === 'number') s = String(valor).replace('.', ',');
  else if (typeof valor === 'boolean') s = valor ? 'Sí' : 'No';
  else if (typeof valor === 'string') s = esFechaTexto(valor) ? (valor.length > 10 ? formatearFechaHora(valor) : formatearFecha(valor)) : valor;
  else s = JSON.stringify(valor);
  return /[";\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function aCsv(filas: Record<string, unknown>[], columnas?: ColumnaCsv[]): string {
  const cols: ColumnaCsv[] = columnas ?? [...new Set(filas.flatMap((f) => Object.keys(f)))].map((clave) => ({ clave }));
  const lineas = [cols.map((c) => celda(c.titulo ?? tituloDeClave(c.clave))).join(';')];
  for (const f of filas) lineas.push(cols.map((c) => celda(f[c.clave])).join(';'));
  return `﻿${lineas.join('\r\n')}\r\n`;
}

export function descargarCsv(nombreArchivo: string, filas: Record<string, unknown>[], columnas?: ColumnaCsv[]): void {
  const blob = new Blob([aCsv(filas, columnas)], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = nombreArchivo.endsWith('.csv') ? nombreArchivo : `${nombreArchivo}.csv`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
