// Contraste AA (4.5:1) de los pares de colores con texto. Lee las variables reales de css/base.css.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const css = await readFile(new URL('../css/base.css', import.meta.url), 'utf8');
const color = (nombre) => {
  const m = css.match(new RegExp(`--${nombre}:\\s*(#[0-9a-f]{6})`, 'i'));
  assert.ok(m, `falta la variable --${nombre}`);
  return m[1];
};

const luz = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contraste = (a, b) => {
  const [claro, oscuro] = [luz(a), luz(b)].sort((x, y) => y - x);
  return (claro + 0.05) / (oscuro + 0.05);
};

// [texto, fondo]: todos los pares donde la app pone letras sobre un color de la paleta
// Tema pradera: texto claro (tinta) sobre verdes hondos, y texto oscuro (sobre-color) sobre colores vivos.
// El naranja (acento) es el color de acción: va de relleno de botón con letra oscura, y como letra solo sobre paneles (papel), no sobre
// el verde de fondo (ahí los títulos son blancos); sobre el fondo se le exige el 3:1 de los gráficos, más abajo.
const PARES = [
  ['tinta', 'fondo'], ['tinta', 'papel'], ['tinta', 'papel-2'], ['tinta', 'hueco'], ['tinta', 'cielo'],
  ['tinta-suave', 'papel'], ['tinta-suave', 'fondo'], ['tinta-suave', 'hueco'],
  ['sobre-color', 'acento'], ['sobre-color', 'verde'], ['sobre-color', 'oro'], ['sobre-color', 'tinta'],
  ['tinta', 'verde-osc'], ['tinta', 'rojo'], ['tinta', 'azul-osc'],
  ['acento', 'papel'], ['verde', 'papel'], ['oro', 'papel'],
];
// Bordes, sombras y estrellas no son texto: para gráficos WCAG pide 3:1
const GRAFICOS = [['oro', 'papel'], ['oro', 'fondo'], ['acento', 'fondo'], ['verde', 'fondo'], ['borde', 'fondo'], ['borde', 'papel'], ['vacio', 'fondo'], ['vacio', 'papel']];

const comprobar = (tipo, minimo, [a, b]) => test(`contraste ${tipo}: ${a} sobre ${b}`, () => {
  const c = contraste(color(a), color(b));
  assert.ok(c >= minimo, `${a} sobre ${b} da ${c.toFixed(2)}:1 y se pide ${minimo}:1`);
});
PARES.forEach((par) => comprobar('texto AA', 4.5, par));
GRAFICOS.forEach((par) => comprobar('grafico', 3, par));

// Las piezas del tablero (colores en css/tablero.css): el relleno se ve sobre la casilla oscura y el contorno sobre la clara (grafico, 3:1)
const tablero = await readFile(new URL('../css/tablero.css', import.meta.url), 'utf8');
const pieza = (bando) => {
  const m = tablero.match(new RegExp(`\\.pz\\.${bando}\\s*\\{\\s*--pf:\\s*(#[0-9a-f]{6});\\s*--ps:\\s*(#[0-9a-f]{6})`, 'i'));
  assert.ok(m, `faltan los colores de la pieza ${bando} en tablero.css`);
  return { relleno: m[1], contorno: m[2] };
};
for (const bando of ['blanca', 'negra']) {
  const { relleno, contorno } = pieza(bando);
  test(`contraste grafico: relleno de la pieza ${bando} sobre la casilla oscura`, () => {
    const c = contraste(relleno, color('casilla-oscura'));
    assert.ok(c >= 3, `da ${c.toFixed(2)}:1 y se pide 3:1`);
  });
  test(`contraste grafico: contorno de la pieza ${bando} sobre la casilla clara`, () => {
    const c = contraste(contorno, color('casilla-clara'));
    assert.ok(c >= 3, `da ${c.toFixed(2)}:1 y se pide 3:1`);
  });
}
