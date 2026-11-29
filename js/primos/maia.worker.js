// Worker de Maia-3: ejecuta el modelo ONNX fuera del hilo principal, así el tablero nunca se congela.
// Worker clásico (no módulo) porque ONNX Runtime se carga con importScripts.
// Adaptado (GPL-3.0) de https://github.com/CSSLab/maia-platform-frontend, commit 3a0a1d6, public/maia-worker.js.
//
// Mensajes que recibe:  { tipo: 'iniciar', modeloUrl } · { tipo: 'inferir', id, tokens, eloSelf, eloOppo }
// Mensajes que envía:   { tipo: 'estado', estado: 'listo' | 'sin-modelo' } · { tipo: 'resultado', id, logitsJugada, logitsValor }
//                       { tipo: 'error', mensaje, id? }

// ONNX Runtime pide una memoria WebAssembly compartida que puede crecer hasta 4 GB, y el máximo de una memoria
// compartida se reserva al crearla. iOS limita lo que una pestaña puede reservar y, tras recargar, Maia fallaba con
// "RangeError: Out of memory". Maia usa unos 200 MB, así que se limita a 256 MB (4096 páginas de 64 KiB).
const MAX_PAGINAS = 4096;
const MemoriaNativa = WebAssembly.Memory;
WebAssembly.Memory = function Memory(descriptor) {
  return new MemoriaNativa(
    descriptor && descriptor.shared && descriptor.maximum > MAX_PAGINAS ? { ...descriptor, maximum: MAX_PAGINAS } : descriptor,
  );
};
WebAssembly.Memory.prototype = MemoriaNativa.prototype;

importScripts(new URL('../../vendor/ort/ort.wasm.min.js', self.location.href).href);
ort.env.wasm.wasmPaths = new URL('../../vendor/ort/', self.location.href).href;
// Un solo hilo: no hace falta aislamiento entre orígenes para este modelo y evita crear más workers dentro del worker.
ort.env.wasm.numThreads = 1;
ort.env.logLevel = 'error'; // ORT avisa de su CPU al arrancar y no hay nada que hacer con ese aviso

let sesion = null;

async function iniciar(modeloUrl) {
  // El modelo lo guarda la pantalla de descarga en la caché del navegador (Cache API). Nunca se baja aquí.
  const respuesta = await caches.match(modeloUrl);
  if (!respuesta) return postMessage({ tipo: 'estado', estado: 'sin-modelo' });
  // 'basic' y no el 'all' por defecto: los autores midieron que 'basic' da exactamente las salidas del modelo sin
  // optimizar, mientras 'all' mueve las probabilidades hasta 0,64 puntos y arranca más lento.
  sesion = await ort.InferenceSession.create(await respuesta.arrayBuffer(), { graphOptimizationLevel: 'basic', logSeverityLevel: 3 }); // 3 = solo errores: ORT avisa de su CPU y nada más
  return postMessage({ tipo: 'estado', estado: 'listo' });
}

async function inferir({ id, tokens, eloSelf, eloOppo }) {
  if (!sesion) return postMessage({ tipo: 'error', mensaje: 'El modelo no está cargado', id });
  const salida = await sesion.run({
    tokens: new ort.Tensor('float32', new Float32Array(tokens), [1, 64, 12]),
    elo_self: new ort.Tensor('float32', Float32Array.of(eloSelf), [1]),
    elo_oppo: new ort.Tensor('float32', Float32Array.of(eloOppo), [1]),
  });
  const logitsJugada = new Float32Array(salida.logits_move.data);
  const logitsValor = new Float32Array(salida.logits_value.data);
  return postMessage({ tipo: 'resultado', id, logitsJugada: logitsJugada.buffer, logitsValor: logitsValor.buffer }, [logitsJugada.buffer, logitsValor.buffer]);
}

self.onmessage = async ({ data }) => {
  try {
    if (data.tipo === 'iniciar') await iniciar(data.modeloUrl);
    else if (data.tipo === 'inferir') await inferir(data);
  } catch (error) {
    postMessage({ tipo: 'error', mensaje: error?.message || 'Error desconocido en el worker de Maia', id: data.id });
  }
};
