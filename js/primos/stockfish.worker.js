import { tieneRelaxedSimd } from './capacidades.js';

// Worker de Stockfish 19 (red pequeña de 1,2 MB, de Lichess): solo pasa líneas UCI de un lado a otro.
// Worker de tipo módulo: el motor de Lichess se carga con import().
// Adaptado (GPL-3.0) de https://github.com/CSSLab/maia-platform-frontend, commit 3a0a1d6, src/lib/engine/stockfish.ts.
//
// Mensajes que recibe:  { tipo: 'iniciar', carpeta, red } · { tipo: 'uci', linea }
// Mensajes que envía:   { tipo: 'estado', estado: 'listo' } · { tipo: 'linea', texto } · { tipo: 'aviso', mensaje } · { tipo: 'error', mensaje }

// Memoria que Stockfish usa de verdad: 80 MB. El máximo de una memoria compartida se reserva al crearla y iOS limita
// cuánto puede reservar una pestaña, así que se pide lo justo y, si no cabe, se baja el máximo hasta el mínimo.
const PAGINAS_INICIALES = 1280; // 80 MB de 64 KiB
const PAGINAS_MAXIMAS = 2048;

function reservarMemoria() {
  let maximo = PAGINAS_MAXIMAS;
  for (;;) {
    try {
      return new WebAssembly.Memory({ shared: true, initial: PAGINAS_INICIALES, maximum: maximo });
    } catch (error) {
      if (maximo <= PAGINAS_INICIALES || !(error instanceof RangeError)) throw error;
      maximo = Math.max(PAGINAS_INICIALES, Math.ceil(maximo * 0.75));
    }
  }
}

let motor = null;

async function iniciar({ carpeta, red }) {
  const compilacion = tieneRelaxedSimd() ? 'sf_19_smallnet_relaxed-simd' : 'sf_19_smallnet';
  const { default: crear } = await import(`${carpeta}${compilacion}.js`);
  motor = await crear({
    wasmMemory: reservarMemoria(),
    locateFile: (nombre) => `${carpeta}${nombre}`,
    // Lo que el motor escribe por su salida de errores: avisos (por ejemplo, que recompiló el wasm sin streaming), no fallos.
    onError: (mensaje) => postMessage({ tipo: 'aviso', mensaje: String(mensaje) }),
  });
  const respuesta = await fetch(`${carpeta}${red}`);
  if (!respuesta.ok) throw new Error(`${red}: HTTP ${respuesta.status}`);
  const buffer = await respuesta.arrayBuffer();
  // La vista del motor sobre su memoria puede haber quedado vieja si la memoria creció al arrancar: se renueva antes de copiar la red.
  if (motor.wasmMemory && motor.HEAPU8 && motor.HEAPU8.buffer.byteLength !== motor.wasmMemory.buffer.byteLength) {
    motor.HEAPU8 = new Uint8Array(motor.wasmMemory.buffer);
  }
  motor.setNnueBuffer(new Uint8Array(buffer), 0);
  motor.listen = (texto) => postMessage({ tipo: 'linea', texto: String(texto) });
  postMessage({ tipo: 'estado', estado: 'listo' });
}

self.onmessage = async ({ data }) => {
  try {
    if (data.tipo === 'iniciar') await iniciar(data);
    else if (data.tipo === 'uci' && motor) motor.uci(data.linea);
  } catch (error) {
    postMessage({ tipo: 'error', mensaje: error?.message || 'Error desconocido en el worker de Stockfish' });
  }
};
