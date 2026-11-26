// Registro del service worker (modo sin conexión). Si algo falla, la app sigue funcionando igual, solo que necesita internet.
const ES_LOCAL = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);

export async function registrarServiceWorker() {
  if (!('serviceWorker' in navigator)) return null;
  // Mientras se desarrolla, un caché que sirve archivos viejos solo estorba: en local se activa con ?sw
  if (ES_LOCAL && !new URLSearchParams(location.search).has('sw')) return null;
  try {
    return await navigator.serviceWorker.register('sw.js', { scope: './' }); // relativo: sirve en /repo/ igual que en la raíz
  } catch {
    return null; // por ejemplo, un navegador que lo bloquea en modo privado
  }
}
