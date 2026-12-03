// Reglas de contenido de las aperturas por niveles y de las trampas (ver data/lecciones/GUIA.md).
// Son las mismas que se les pide a quien escribe un lote: aquí se comprueban para que ningún lote nuevo las rompa.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { UNIDADES } from '../data/unidades.js';

const ZONAS_DE_APERTURAS = ['aperturas', 'intermedias', 'avanzadas', 'trampas'];
const MAX_LINEAS_ARCHIVO = 600;
// a01-a04 son las aperturas originales (anteriores a las reglas de verificación con PGN y Stockfish).
const ORIGINALES = ['a01', 'a02', 'a03', 'a04'];
// Para probar una lección aún no activada (disponible:false):  set LECCIONES=a13,a14&& node --test tests\aperturas-niveles.test.mjs
const PEDIDAS = (process.env.LECCIONES ?? '').split(',').filter(Boolean);

const lecciones = UNIDADES.filter((u) => (u.disponible || PEDIDAS.includes(u.id)) && ZONAS_DE_APERTURAS.includes(u.zona) && !ORIGINALES.includes(u.id));
const rutaDe = (id) => new URL(`../data/lecciones/${id}.js`, import.meta.url);
const cargar = async (u) => ({ u, texto: await readFile(rutaDe(u.id), 'utf8'), leccion: (await import(rutaDe(u.id))).default });
const todas = await Promise.all(lecciones.map(cargar));

/** El comentario inicial del archivo (las líneas `//` antes del primer código). */
const cabeceraDe = (texto) => texto.split(/\r?\n/).filter((l, i, a) => a.slice(0, i + 1).every((x) => x.startsWith('//') || x.trim() === '')).join('\n');

test('aperturas: hay lecciones nuevas que revisar en cada zona', () => {
  for (const zona of ZONAS_DE_APERTURAS) assert.ok(todas.some(({ u }) => u.zona === zona), zona);
});

for (const { u, texto, leccion } of todas) {
  test(`${u.id} ${u.titulo}: archivo sano (id, tamaño, sin emojis ni escapes \\u)`, () => {
    assert.equal(leccion.id, u.id);
    assert.ok(texto.split(/\r?\n/).length <= MAX_LINEAS_ARCHIVO, `más de ${MAX_LINEAS_ARCHIVO} líneas`);
    assert.doesNotMatch(texto, /\p{Extended_Pictographic}/u, 'tiene un emoji');
    assert.doesNotMatch(texto, /\\u[0-9a-fA-F]{4}/, 'tiene un escape \\uXXXX: escribe el carácter con su tilde');
  });

  test(`${u.id}: la cabecera declara de dónde salen las jugadas (PGN o Stockfish)`, () => {
    assert.match(cabeceraDe(texto), /PGN|Stockfish/i);
  });

  test(`${u.id}: abre con portada, cierra con premio y tiene al menos una línea y un ejercicio`, () => {
    const tipos = leccion.diapositivas.map((d) => d.tipo);
    assert.equal(tipos[0], 'portada');
    assert.equal(tipos.at(-1), 'premio');
    assert.ok(tipos.includes('linea'), 'sin línea');
    assert.ok(tipos.some((t) => t === 'tuTurno' || t === 'desafio'), 'sin ejercicios');
  });

  test(`${u.id}: cada línea dice qué bando es el del niño`, () => {
    for (const d of leccion.diapositivas.filter((x) => x.tipo === 'linea')) assert.match(d.lado, /^[wb]$/, d.id);
  });

  if (u.zona === 'trampas') {
    test(`${u.id}: cada trampa enseña también la defensa (¿Y si no cae?) y hay un desafío final`, () => {
      for (const d of leccion.diapositivas.filter((x) => x.tipo === 'linea')) {
        const conDefensa = d.pasos.some((p) => Array.isArray(p.variantes) && p.variantes.length > 0);
        assert.ok(conDefensa, `${d.id}: sin variante con la defensa`);
      }
      assert.ok(leccion.diapositivas.some((d) => d.tipo === 'desafio'), 'sin desafío');
    });
  }
}
