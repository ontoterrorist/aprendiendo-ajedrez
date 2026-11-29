// Los archivos pesados de los primos (Maia-3, ONNX Runtime y Stockfish) y cómo se guardan. Datos puros.
// Los bytes son los de vendor/ (tests/archivos.test.mjs los comprueba): sirven para la barra de progreso aunque el
// servidor comprima la respuesta y no diga cuánto mide.
//
// Nada de esto entra en el precache inicial de la app (precache.json): se baja al usarlo y se guarda en NOMBRE_CACHE,
// una caché aparte que el service worker no borra al actualizarse la app.

export const NOMBRE_CACHE = 'primos-maia-v1';

const vendor = (ruta) => new URL(`../../vendor/${ruta}`, import.meta.url).href;

/** Maia-3: el modelo y lo que hace falta para ejecutarlo. Unos 58 MB, una sola vez. */
export const ARCHIVOS_MAIA = [
  { id: 'modelo', url: vendor('maia3/maia3_simplified.onnx'), bytes: 45683801 },
  { id: 'ort-wasm', url: vendor('ort/ort-wasm-simd-threaded.wasm'), bytes: 11815498 },
  { id: 'ort-js', url: vendor('ort/ort.wasm.min.js'), bytes: 49926 },
  { id: 'ort-mjs', url: vendor('ort/ort-wasm-simd-threaded.mjs'), bytes: 20321 },
  { id: 'jugadas', url: vendor('maia3/all_moves_maia3.json'), bytes: 60074 },
];

/** Stockfish 19 (red pequeña): 1,7 MB. Hay dos compilaciones; el navegador usa la de relaxed-SIMD si la tiene. */
const COMPILACIONES = {
  normal: [{ nombre: 'sf_19_smallnet.js', bytes: 28643 }, { nombre: 'sf_19_smallnet.wasm', bytes: 516671 }],
  relaxed: [{ nombre: 'sf_19_smallnet_relaxed-simd.js', bytes: 28734 }, { nombre: 'sf_19_smallnet_relaxed-simd.wasm', bytes: 515709 }],
};
export const RED_STOCKFISH = { nombre: 'nn-61e7af4bb97d.nnue', bytes: 1166381 };

export function archivosStockfish(relaxed) {
  return [...COMPILACIONES[relaxed ? 'relaxed' : 'normal'], RED_STOCKFISH]
    .map(({ nombre, bytes }) => ({ id: nombre, url: vendor(`stockfish/${nombre}`), bytes }));
}

export const STOCKFISH = { carpeta: vendor('stockfish/'), red: RED_STOCKFISH.nombre };

export const URL_MODELO = ARCHIVOS_MAIA[0].url;
export const URL_JUGADAS = ARCHIVOS_MAIA[4].url;

export const sumaBytes = (archivos) => archivos.reduce((suma, a) => suma + a.bytes, 0);
export const TOTAL_MAIA_MB = Math.round(sumaBytes(ARCHIVOS_MAIA) / 1e6);
