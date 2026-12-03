// Service worker: guarda la app entera la primera vez y luego funciona sin conexión.
// Todo con rutas relativas al lugar donde vive el worker, así sirve en usuario.github.io/repo/ igual que en la raíz.
// La lista de archivos y la versión están en precache.json (la genera tools/precache.mjs).
// Este número lo escribe tools/precache.mjs. Existe para que sw.js cambie de bytes en cada versión: el navegador solo
// actualiza el worker si el archivo cambió, y sin esto se quedaría para siempre con el worker (y la caché) viejos.
const VERSION_DEL_SITIO = '3e218ee92f50'; // @version
const PREFIJO = 'aprendiendo-ajedrez-';
const base = (ruta) => new URL(ruta, self.registration.scope).href;

// Stockfish (la pantalla "Primos") usa un hilo propio que comparte memoria con la página, y el navegador solo lo permite
// si la página está "aislada" (cabeceras COOP/COEP). GitHub Pages no las manda, así que las pone este worker
// (técnica de coi-serviceworker). Es seguro porque la app no carga nada de otros sitios al ejecutarse.
function conAislamiento(respuesta) {
  if (!respuesta || respuesta.status === 0 || respuesta.type === 'opaque' || respuesta.type === 'opaqueredirect') return respuesta;
  const cabeceras = new Headers(respuesta.headers);
  cabeceras.set('Cross-Origin-Opener-Policy', 'same-origin');
  cabeceras.set('Cross-Origin-Embedder-Policy', 'require-corp');
  return new Response(respuesta.body, { status: respuesta.status, statusText: respuesta.statusText, headers: cabeceras });
}

async function leerLista() {
  const r = await fetch(base('precache.json'), { cache: 'reload' }); // sin pasar por el caché del navegador
  if (!r.ok) throw new Error(`precache.json: ${r.status}`);
  return r.json();
}

self.addEventListener('install', (evento) => {
  evento.waitUntil((async () => {
    const { version, archivos } = await leerLista();
    const cache = await caches.open(PREFIJO + version);
    await cache.addAll(['./', ...archivos].map((a) => new Request(base(a), { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (evento) => {
  evento.waitUntil((async () => {
    const { version } = await leerLista().catch(() => ({ version: null }));
    for (const nombre of await caches.keys()) {
      if (nombre.startsWith(PREFIJO) && nombre !== PREFIJO + version) await caches.delete(nombre); // versiones viejas
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (evento) => {
  const { request } = evento;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return; // nada externo pasa por aquí
  evento.respondWith((async () => {
    const guardado = await caches.match(request, { ignoreSearch: true });
    if (guardado) return conAislamiento(guardado);
    try {
      return conAislamiento(await fetch(request));
    } catch (error) {
      // Sin red y sin esa ruta guardada: la página principal siempre está, y la app resuelve la ruta por sí misma.
      if (request.mode === 'navigate') return conAislamiento((await caches.match(base('index.html'))) ?? Response.error());
      throw error;
    }
  })());
});
