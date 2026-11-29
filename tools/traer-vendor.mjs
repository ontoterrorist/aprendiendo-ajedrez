// Descarga los archivos de terceros (Maia-3, ONNX Runtime, Stockfish) fijados a un commit exacto.
// Uso: node tools/traer-vendor.mjs [--referencia]   (con --referencia baja también las fuentes de Maia a %TEMP%)
import { mkdirSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';

const COMMIT = '3a0a1d6e16defaed8121ae0afdfc51a6269396bb';
const BASE = `https://raw.githubusercontent.com/CSSLab/maia-platform-frontend/${COMMIT}/`;

// origen (en el frontend de Maia) -> destino (en este repo)
const BINARIOS = {
  'public/maia3/maia3_simplified.onnx': 'vendor/maia3/maia3_simplified.onnx',
  'src/lib/engine/data/all_moves_maia3.json': 'vendor/maia3/all_moves_maia3.json',
  'src/lib/engine/data/all_moves_maia3_reversed.json': 'vendor/maia3/all_moves_maia3_reversed.json',
  'public/ort/ort.wasm.min.js': 'vendor/ort/ort.wasm.min.js',
  'public/ort/ort-wasm-simd-threaded.mjs': 'vendor/ort/ort-wasm-simd-threaded.mjs',
  'public/ort/ort-wasm-simd-threaded.wasm': 'vendor/ort/ort-wasm-simd-threaded.wasm',
  'public/stockfish/sf_19_smallnet.js': 'vendor/stockfish/sf_19_smallnet.js',
  'public/stockfish/sf_19_smallnet.wasm': 'vendor/stockfish/sf_19_smallnet.wasm',
  'public/stockfish/sf_19_smallnet_relaxed-simd.js': 'vendor/stockfish/sf_19_smallnet_relaxed-simd.js',
  'public/stockfish/sf_19_smallnet_relaxed-simd.wasm': 'vendor/stockfish/sf_19_smallnet_relaxed-simd.wasm',
  'public/stockfish/nn-61e7af4bb97d.nnue': 'vendor/stockfish/nn-61e7af4bb97d.nnue',
};

const REFERENCIA = [
  'public/maia-worker.js',
  'src/lib/engine/maia.ts', 'src/lib/engine/tensor.ts', 'src/lib/engine/storage.ts',
  'src/lib/engine/stockfish.ts', 'src/lib/engine/relaxedSimd.ts', 'src/lib/engine/engineFiles.ts',
  'src/lib/engine/maia.test.ts', 'src/lib/engine/tensor.test.ts', 'LICENSE',
];

async function bajar(origen, destino) {
  if (existsSync(destino) && statSync(destino).size > 0) return console.log('ya está', destino);
  const respuesta = await fetch(BASE + origen);
  if (!respuesta.ok) throw new Error(`${origen}: HTTP ${respuesta.status}`);
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, Buffer.from(await respuesta.arrayBuffer()));
  console.log('bajado ', destino, (statSync(destino).size / 1e6).toFixed(2), 'MB');
}

for (const [origen, destino] of Object.entries(BINARIOS)) await bajar(origen, destino);
if (process.argv.includes('--referencia')) {
  for (const origen of REFERENCIA) await bajar(origen, join(tmpdir(), 'maia-ref', origen.split('/').pop()));
}
