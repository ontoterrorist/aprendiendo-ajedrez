// Qué puede hacer este navegador. Lo usan la pantalla (en el hilo principal) y el worker de Stockfish.

// Sonda de wasm-feature-detect (i8x16.relaxed_swizzle): la compilación relaxed-SIMD busca un 30 % más de posiciones por segundo.
export const tieneRelaxedSimd = () => typeof WebAssembly !== 'undefined' && WebAssembly.validate(new Uint8Array([
  0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 15, 1, 13, 0, 65, 1, 253, 15, 65, 2, 253, 15, 253, 128, 2, 11,
]));

/** Stockfish usa un hilo con memoria compartida: el navegador solo lo permite en páginas "aisladas" (COOP/COEP). */
export const estaAislada = () => typeof crossOriginIsolated !== 'undefined' && crossOriginIsolated === true;
