// Los 15 accesorios de Pipo en pixel art, con pxl. Para regenerar los PNG de assets/accesorios/:  node tools/pipo-arte.mjs
// Misma rejilla que Pipo (pipo.px.js): se dibuja en 38x46 y el contorno de 1 px lo pone pxl, así que cada PNG
// mide 40x48 y se monta encima de Pipo en el viewBox 200x240 (a 5x) sin ningún ajuste.
// Mapa de Pipo en coordenadas de dibujo: cabeza x 9..29, y 7..26 · ojos y 11..16 · bufanda y 28..33 · peana y 38..45 · eje x = 19.
// Cada accesorio tiene hasta tres capas: detras (antes del cuerpo), delante y cabeza (sigue los giros de la cabeza).
// Los nombres con _ son piezas de trabajo; los que se exportan se llaman acc_<id>_<capa>.
pal({
  k: '#33200f',
  o: '#ffc83d', O: '#b86f00', y: '#fff3b8',                 // oro
  r: '#d7263d', R: '#8f1426', q: '#ff8c9b',                 // rojo
  b: '#4a7bd8', B: '#2a4aa0', L: '#8fb0f5',                 // azul (L = brillo)
  g: '#6fa84a', G: '#3e6b26', v: '#4d8434',                 // verde
  e: '#2fb386', E: '#1d8a64',                               // esmeralda
  p: '#7a4bc4', P: '#44267f', l: '#a07be0',                 // morado
  s: '#4a3b85', S: '#1f1840', t: '#5d4ca0',                 // violeta oscuro
  a: '#b9c4d6', A: '#56627e', z: '#8996b0',                 // acero
  n: '#e8833a', N: '#a14a14', m: '#f09a52',                 // naranja
  c: '#c4622d', C: '#7a3412',                               // cuero
  w: '#e3ad72', W: '#8a5a2b', d: '#f2d09a',                 // madera y hoja de espada
  x: '#a8602a', X: '#6b3510',                               // café
  u: '#35c9b5', U: '#14806f', j: '#a6f3e6',                 // turquesa
  f: '#ffffff', h: '#e8573a', i: '#ff7a3d',                 // blanco, rojo de las gafas, llama
});

/** Dibuja un patrón de texto (una letra por pixel; '.' = nada) con la esquina arriba a la izquierda en (x, y). */
const patron = (x, y, filas) => (c) =>
  filas.forEach((fila, j) => [...fila].forEach((color, i) => { if (color !== '.') c.px(x + i, y + j, color); }));

/** Patrón con contorno propio, para piezas con huecos (el contorno de pxl taparía los huecos).
 *  Letras = color relleno · ' ' = hueco (deja ver a Pipo) · '.' = fuera. Lo pintado junto a un hueco o al borde queda en `contorno`. */
const patronConContorno = (x, y, filas, contorno) => {
  const tipo = (i, j) => { const k = filas[j]?.[i]; return k === undefined || k === '.' ? 'fuera' : k === ' ' ? 'hueco' : 'relleno'; };
  const vecinos = (i, j, diagonales) =>
    [[1, 0], [-1, 0], [0, 1], [0, -1], ...(diagonales ? [[1, 1], [1, -1], [-1, 1], [-1, -1]] : [])].map(([di, dj]) => tipo(i + di, j + dj));
  return (c) => filas.forEach((fila, j) => [...fila].forEach((k, i) => {
    const t = tipo(i, j);
    const borde = t === 'relleno' ? vecinos(i, j, false).includes('hueco') : t === 'fuera' && vecinos(i, j, true).includes('relleno');
    if (borde) c.px(x + i, y + j, contorno);
    else if (t === 'relleno') c.px(x + i, y + j, k);
  }));
};

/** Una capa de un accesorio: sprite de 38x46 con contorno de color `contorno`, que lo deja en 40x48.
 *  Con contorno null (lo dibuja el propio arte) se centra a mano en 40x48 para que encaje igual. */
function capa(id, parte, contorno, ...ops) {
  const nombre = `acc_${id}_${parte}`;
  if (contorno) return sprite(nombre, { w: 38, h: 46, outline: contorno }, ...ops);
  sprite(`_${nombre}`, { w: 38, h: 46 }, ...ops);
  return sprite(nombre, { w: 40, h: 48 }, stamp(`_${nombre}`, 1, 1));
}

/** Capa simétrica: se dibuja la mitad izquierda (columnas 0..18, el eje toca la 18) y pxl la refleja; `extra` es lo asimétrico. */
function simetrica(id, parte, contorno, mitad, ...extra) {
  sprite(`_${id}_${parte}`, { w: 38, h: 46, mx: true }, ...mitad);
  capa(id, parte, contorno, stamp(`_${id}_${parte}`, 0, 0), ...extra);
}

// ---------- cabeza (cejas libres: nada pasa de y = 9; los ojos empiezan en y = 11) ----------
simetrica('gorra', 'cabeza', 'G', [
  clip((x, y) => y <= 8, ellipse(18, 8, 10, 7, 'g')),
  vline(18, 2, 6, 'v'), line(14, 2, 13, 8, 'v'),
  rect(8, 8, 11, 1, 'o'), rect(6, 9, 13, 2, 'x'), hline(6, 10, 13, 'X'),
  rect(18, 0, 1, 2, 'o'),
]);

simetrica('sombrero', 'cabeza', 'S', [
  rect(10, 0, 9, 7, 's'), hline(10, 0, 9, 't'),
  ellipse(18, 8, 12, 1.5, 't'),
  rect(10, 5, 9, 2, 'r'), rect(18, 5, 1, 2, 'o'),
]);

simetrica('corona', 'cabeza', 'O', [
  rect(8, 6, 11, 3, 'o'), rect(8, 2, 2, 4, 'o'), rect(12, 3, 2, 3, 'o'), rect(16, 0, 3, 6, 'o'),
  hline(8, 8, 11, 'O'),
  px(8, 1, 'r'), px(12, 2, 'b'), px(18, 0, 'r'), px(10, 7, 'e'), px(14, 7, 'r'), px(18, 7, 'b'),
]);

// Casco de caballero: cúpula de acero, borde remachado, cresta central y protector de nariz (cae entre los ojos, que quedan libres).
simetrica('casco', 'cabeza', 'A', [
  // sube un pixel (la cúpula acaba en y = 7) para dejar libre la ceja levantada de "pensando", que está en y = 9
  patron(8, 1, [
    '.....aaaaaz',
    '...aafaaaaz',
    '..aaaaaaaaz',
    '.aaaaaaaaaz',
    'aaaaaaaaaaz',
    'zzzzzzzzzzz',
    'zozzzozzzzz',
    '..........z',
    '..........z',
    '..........z',
    '..........z',
    '..........z',
    '..........z',
    '..........z',
    '..........z',
    '..........z',
    '..........z',
    '..........z',
    '..........z',
  ]),
],
// penacho rojo que cae hacia atrás, con brillo
poly([20, 0, 26, 0, 31, 2, 33, 8, 29, 5, 24, 4, 20, 4], 'r'), line(22, 1, 29, 2, 'q', 1), line(24, 3, 30, 5, 'R', 1));

// Los ojos de Pipo están en x 13..15 y 22..24: las gafas los rodean sin taparlos. Sin contorno: un aro finito de 1 px.
simetrica('gafas', 'cabeza', null, [
  ellipse(14.5, 14.5, 4.6, 4.8, 'h', true), ellipse(14.5, 14.5, 5.4, 5.6, 'h', true), hline(8, 13, 2, 'h'), px(10, 10, 'f'), px(11, 9, 'f'),
]);

// Antifaz de héroe tipo dominó, azul: una banda sobre las cejas con una puntita que sube en la sien, agujeros de ojo en forma
// de almendra inclinada (más altos por fuera, más bajos hacia la nariz), alas que se afinan hacia abajo y un puente estrecho.
// Los agujeros dejan los ojos de Pipo (x 13..15, y 11..16) enteros y con un píxel de aire. Tapa las cejas, como todo antifaz.
simetrica('antifaz', 'cabeza', null, [
  patronConContorno(3, 7, [
    '.....bb.........',
    '.....bLLLLbbbbbb',
    '.....bbbbbbbbbbb',
    '.....bbbb   bbbb',
    '.....bbb     bbb',
    '......bb      bb',
    '.......bb     bb',
    '.......bb      b',
    '........bb     b',
    '........bb    bb',
    '.........bbbbbbb',
    '..........bbbbbb',
  ], 'B'),
]);

// ---------- detrás del cuerpo ----------
simetrica('capa', 'detras', 'P', [
  poly([13, 25, 4, 32, 0, 40, 0, 46, 8, 46, 13, 45, 19, 46, 19, 25], 'p'),
  line(9, 30, 5, 44, 'P', 1), line(3, 38, 2, 44, 'l', 1), hline(1, 45, 6, 'l'),
  px(5, 39, 'o'), px(2, 42, 'o'), px(8, 36, 'o'),
]);

simetrica('mochila', 'detras', 'X', [
  rect(7, 23, 12, 19, 'n'), rect(7, 23, 12, 5, 'x'), hline(7, 27, 12, 'X'),
  rect(3, 31, 5, 11, 'm'), hline(3, 35, 5, 'N'), px(18, 29, 'o'),
]);

simetrica('trono', 'detras', 'O', [
  rect(5, 2, 14, 44, 'o'), rect(16, 0, 3, 2, 'o'), px(18, 0, 'r'),
  rect(7, 5, 12, 36, 'r'), hline(7, 5, 12, 'R'), px(5, 3, 'b'),
  rect(1, 29, 4, 17, 'o'), rect(1, 29, 4, 3, 'r'),
  rect(1, 43, 18, 3, 'o'), hline(2, 44, 16, 'y'),
]);

// ---------- delante ----------
simetrica('mochila', 'delante', 'X', [
  vline(12, 26, 12, 'x'), vline(13, 26, 12, 'x'),
]);

capa('escudo', 'delante', 'B',
  poly([1, 29, 11, 29, 11, 37, 6, 43, 1, 37], 'o'),
  poly([2, 30, 10, 30, 10, 37, 6, 41, 2, 37], 'b'),
  rect(5, 32, 2, 6, 'f'), hline(4, 34, 4, 'f'));

simetrica('botas', 'delante', 'C', [
  rect(7, 40, 8, 5, 'c'), rect(7, 39, 8, 1, 'o'), hline(7, 44, 8, 'C'),
  hline(3, 38, 4, 'f'), hline(2, 40, 5, 'f'), hline(4, 42, 3, 'f'),
]);

// Antorcha: el mango es fijo; la copa con la llama va en dos cuadros (llama1 y llama2) que el CSS alterna (css/avatar.css).
// Cada cuadro lleva su propia copa para que el contorno de pxl no parta la unión con la llama.
capa('antorcha', 'delante', 'k', rect(34, 29, 2, 16, 'w'));
const copa = rect(32, 26, 6, 3, 'z');
capa('antorcha', 'llama1', 'k', copa,
  poly([32, 26, 31, 20, 34, 15, 34, 19, 36, 13, 38, 20, 38, 26], 'i'),
  poly([33, 26, 33, 22, 35, 19, 37, 22, 37, 26], 'o'));
capa('antorcha', 'llama2', 'k', copa,
  poly([32, 26, 32, 21, 33, 14, 35, 18, 37, 16, 38, 21, 38, 26], 'i'),
  poly([33, 26, 33, 23, 34, 20, 36, 21, 37, 23, 37, 26], 'o'));

capa('espada', 'delante', 'W',
  rect(34, 15, 3, 21, 'd'), px(35, 14, 'd'), vline(35, 16, 19, 'y'),
  rect(31, 36, 7, 2, 'r'), rect(34, 38, 3, 5, 'x'), rect(34, 43, 3, 2, 'o'));

capa('banderin', 'delante', 'W',
  rect(32, 7, 2, 38, 'w'), rect(32, 5, 2, 2, 'o'),
  poly([34, 7, 38, 12, 34, 19], 'e'), px(35, 11, 'f'), px(35, 12, 'f'), px(36, 12, 'f'));

capa('varita', 'delante', 'S',
  rect(33, 21, 2, 24, 'l'),
  patron(32, 15, ['..o..', '.ooo.', 'ooyoo', '.ooo.', '.o.o.']));
