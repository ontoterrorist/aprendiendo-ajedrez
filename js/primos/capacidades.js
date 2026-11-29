// Qué puede hacer este navegador. Lo usan la pantalla (en el hilo principal) y el worker de Stockfish.

// Sonda de wasm-feature-detect (i8x16.relaxed_swizzle): la compilación relaxed-SIMD busca un 30 % más de posiciones por segundo.
export const tieneRelaxedSimd = () => typeof WebAssembly !== 'undefined' && WebAssembly.validate(new Uint8Array([
  0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 15, 1, 13, 0, 65, 1, 253, 15, 65, 2, 253, 15, 253, 128, 2, 11,
]));

/** Stockfish usa un hilo con memoria compartida: el navegador solo lo permite en páginas "aisladas" (COOP/COEP). */
export const estaAislada = () => typeof crossOriginIsolated !== 'undefined' && crossOriginIsolated === true;

/**
 * Primera visita: el service worker aún se está instalando y no controla la página. Espera a que la tome (hasta `ms`).
 * Devuelve true si la controla; false si no hay service worker registrado o no llega a tiempo (la página sigue sin aislar).
 */
export async function esperarControlDelServiceWorker(ms = 8000) {
  const sw = typeof navigator !== 'undefined' ? navigator.serviceWorker : null;
  if (!sw) return false;
  if (sw.controller) return true;
  if (!(await sw.getRegistration())) return false; // nadie lo registró (desarrollo en local, modo privado): esperar no sirve de nada
  return new Promise((resolver) => {
    const fin = (valor) => { clearTimeout(reloj); sw.removeEventListener('controllerchange', alCambiar); resolver(valor); };
    const alCambiar = () => fin(!!sw.controller);
    const reloj = setTimeout(() => fin(!!sw.controller), ms);
    sw.addEventListener('controllerchange', alCambiar);
  });
}
