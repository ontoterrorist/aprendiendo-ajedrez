// Atajos para nombrar grupos de casillas en los datos de las lecciones:
//   'e4' · ['a1','b2'] · 'claras' · 'oscuras' · 'todas' · 'fila:4' · 'columna:e' · 'linea:a1-h8'
// "linea" incluye los dos extremos y exige que sea recta (fila, columna o diagonal).
import { TODAS, COLUMNAS, colDe, filaDe, casilla, esCasilla, esOscura } from './casillas.js';

function linea(desde, hasta) {
  if (!esCasilla(desde) || !esCasilla(hasta)) throw new Error(`Línea con casillas raras: ${desde}-${hasta}`);
  const dc = colDe(hasta) - colDe(desde);
  const df = filaDe(hasta) - filaDe(desde);
  if (dc !== 0 && df !== 0 && Math.abs(dc) !== Math.abs(df)) throw new Error(`${desde}-${hasta} no es una línea recta`);
  const pasos = Math.max(Math.abs(dc), Math.abs(df));
  const out = [];
  for (let i = 0; i <= pasos; i++) out.push(casilla(colDe(desde) + Math.sign(dc) * i, filaDe(desde) + Math.sign(df) * i));
  return out;
}

export function expandir(spec) {
  if (Array.isArray(spec)) return spec.flatMap(expandir);
  if (typeof spec !== 'string') throw new Error('Selector inválido: ' + JSON.stringify(spec));
  if (esCasilla(spec)) return [spec];
  if (spec === 'todas') return [...TODAS];
  if (spec === 'claras') return TODAS.filter((s) => !esOscura(s));
  if (spec === 'oscuras') return TODAS.filter(esOscura);
  const [clase, valor] = spec.split(':');
  if (clase === 'fila' && /^[1-8]$/.test(valor)) return [...COLUMNAS].map((c) => c + valor);
  if (clase === 'columna' && /^[a-h]$/.test(valor)) return [1, 2, 3, 4, 5, 6, 7, 8].map((f) => valor + f);
  if (clase === 'linea') return linea(...valor.split('-'));
  throw new Error('Selector desconocido: ' + spec);
}
