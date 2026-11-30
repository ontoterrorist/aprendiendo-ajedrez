// Decisión del dueño del proyecto: la app NO usa voz sintetizada. Capi solo escribe.
// Esta prueba evita que un motor de voz vuelva a colarse sin que nadie lo decida.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const RAIZ = new URL('../js/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');

function archivosJs(carpeta) {
  return readdirSync(carpeta).flatMap((nombre) => {
    const ruta = join(carpeta, nombre);
    if (statSync(ruta).isDirectory()) return nombre === 'vendor' ? [] : archivosJs(ruta);
    return ruta.endsWith('.js') ? [ruta] : [];
  });
}

test('ningún archivo de la app usa speechSynthesis ni SpeechSynthesisUtterance', () => {
  const culpables = archivosJs(decodeURIComponent(RAIZ))
    .filter((f) => /speechSynthesis|SpeechSynthesisUtterance/.test(readFileSync(f, 'utf8')));
  assert.deepEqual(culpables, []);
});
