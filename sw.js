// Service worker: guarda la app entera la primera vez y luego funciona sin conexión.
// Todo con rutas relativas al lugar donde vive el worker, así sirve en usuario.github.io/repo/ igual que en la raíz.
// La lista de archivos y la versión están en precache.json (la genera tools/precache.mjs).
const PREFIJO = 'aprendiendo-ajedrez-';
const base = (ruta) => new URL(ruta, self.registration.scope).href;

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
    if (guardado) return guardado;
    try {
      return await fetch(request);
    } catch (error) {
      // Sin red y sin esa ruta guardada: la página principal siempre está, y la app resuelve la ruta por sí misma.
      if (request.mode === 'navigate') return (await caches.match(base('index.html'))) ?? Response.error();
      throw error;
    }
  })());
});
