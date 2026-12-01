// Registro del service worker (modo sin conexión). Si algo falla, la app sigue funcionando igual, solo que necesita internet.
const ES_LOCAL = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
const ESPERA_MAXIMA = 4000; // ms: aunque la página no se quede quieta, el registro no espera más que esto

let registro = null; // la promesa del registro: se crea una sola vez, la pida quien la pida

/**
 * Si una versión nueva de la app toma el control de una página que ya tenía otra, la página abierta sigue mostrando la vieja:
 * se recarga una vez para estrenar la nueva. En la primera visita (sin worker previo) no recarga nada.
 */
function recargarAlActualizar() {
  if (!navigator.serviceWorker.controller) return;
  let recargada = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (recargada) return;
    recargada = true;
    location.reload();
  });
}

async function registrar() {
  if (!('serviceWorker' in navigator)) return null;
  // Mientras se desarrolla, un caché que sirve archivos viejos solo estorba: en local se activa con ?sw
  if (ES_LOCAL && !new URLSearchParams(location.search).has('sw')) return null;
  recargarAlActualizar();
  try {
    return await navigator.serviceWorker.register('sw.js', { scope: './' }); // relativo: sirve en /repo/ igual que en la raíz
  } catch {
    return null; // por ejemplo, un navegador que lo bloquea en modo privado
  }
}

/** Registra ya (una sola vez). Lo usa quien necesita el service worker de inmediato, como Primos, que lo pide para aislar la página. */
export const registrarYa = () => (registro ??= registrar());

/**
 * Registra cuando la página ya se pintó y el navegador está libre. Al instalarse, el service worker descarga unos 300 archivos:
 * si arrancara a la vez que la portada, se pelearían por la red en la primera visita (la más lenta).
 */
export function registrarServiceWorker() {
  const cuandoLibre = () => ('requestIdleCallback' in window ? requestIdleCallback(registrarYa, { timeout: ESPERA_MAXIMA }) : setTimeout(registrarYa, 1500));
  if (document.readyState === 'complete') cuandoLibre();
  else addEventListener('load', cuandoLibre, { once: true });
}
