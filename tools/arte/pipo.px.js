// Pipo en pixel art (40x48 px: se muestra a 5x dentro del viewBox 200x240 de pipo-svg.js).
// Se dibuja con pxl (skill pxl-pixel-art). Para regenerar los PNG de assets/pipo/:  node tools/pipo-arte.mjs
// Una mitad simétrica (mx) + caras sueltas; el contorno oscuro lo pone pxl solo.
pal({
  k: '#33200f',                       // contorno
  w: '#f4c98c', W: '#d9a265', d: '#9a6430', // madera clara, media, oscura
  m: '#c07a35', M: '#7a4a1c',               // melena y trazos oscuros
  h: '#fff0d6', H: '#e8c99a',               // hocico
  p: '#ff9aa0', b: '#ff8aa0',               // interior de oreja, mejillas
  r: '#ee3b50', R: '#a3182c', c: '#fff6d6', // bufanda
  F: '#a3182c',                             // interior de la boca (letra aparte: los primos repintan la bufanda)
  e: '#ffffff', i: '#2b2250', n: '#7a4a1c', // ojos y narices
});

const dentro = (cx, cy, rx, ry) => (x, y) => ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1;

// Mitad izquierda (19 columnas, la 18 toca el eje). Todo lo simétrico va aquí.
sprite('_mitad', { w: 38, h: 46, mx: true },
  // peana redonda
  ellipse(18, 42, 12, 3.5, 'd'), ellipse(18, 41, 12, 3.5, 'W'), ellipse(18, 40, 10, 2.2, 'w'),
  // cuerpo de madera con vetas
  rect(11, 24, 8, 15, 'w'), vline(11, 24, 15, 'W'), vline(14, 27, 9, 'W'), vline(17, 28, 8, 'W'),
  // orejas
  poly([9, 1, 17, 7, 17, 10, 10, 10, 8, 5], 'W'), poly([10, 2, 16, 7, 16, 10, 11, 10, 9, 5], 'w'),
  poly([11, 4, 15, 7, 15, 9, 11, 9], 'p'),
  // cabeza: aro de madera media y centro claro
  ellipse(18, 16, 10.5, 9.5, 'W'), ellipse(18, 15, 9.5, 8.5, 'w'),
  // melena: mechón de la frente
  poly([13, 8, 14, 4, 18, 1, 18, 10, 16, 8], 'm'), vline(16, 5, 3, 'M'),
  // hocico y mejillas
  ellipse(18, 21, 6.5, 3.8, 'H'), ellipse(18, 20.5, 6.5, 3.3, 'h'),
  px(16, 20, 'n'), rect(8, 18, 3, 2, 'b'),
  // bufanda: banda con rayas crema
  ellipse(18, 31, 10, 3.5, 'R'), ellipse(18, 30, 10, 3, 'r'),
  clip(dentro(18, 30, 10, 3), vline(9, 27, 7, 'c'), vline(13, 27, 7, 'c'), vline(17, 27, 7, 'c')),
);

// Caras. Cada una es simétrica; `pensando` añade un detalle asimétrico al armar el sprite.
const ojosQuietos = (c) => { c.rect(13, 12, 3, 5, 'i'); c.px(14, 12, 'e'); c.px(14, 13, 'e'); };
sprite('_cara_reposo', { w: 38, h: 46, mx: true }, ojosQuietos,
  px(15, 23, 'M'), px(16, 24, 'M'), hline(17, 24, 2, 'M'));
sprite('_cara_contento', { w: 38, h: 46, mx: true },
  hline(13, 14, 3, 'i'), px(12, 15, 'i'), px(16, 15, 'i'),
  rect(15, 23, 4, 3, 'F'), hline(16, 25, 3, 'p'), px(14, 22, 'M'));
sprite('_cara_sorprendido', { w: 38, h: 46, mx: true },
  rect(13, 11, 4, 6, 'e'), rect(14, 13, 2, 3, 'i'), px(14, 13, 'e'),
  rect(17, 23, 2, 3, 'F'), hline(16, 22, 3, 'M'));

const pieza = (nombre, ...extra) =>
  sprite(nombre, { w: 38, h: 46, outline: 'k' },
    stamp('_mitad', 0, 0), stamp('_cara_' + nombre.replace('pipo_', ''), 0, 0),
    // cola de la bufanda (solo del lado derecho): crema en dos franjas
    rect(24, 32, 5, 8, 'r'), hline(24, 34, 5, 'c'), hline(24, 37, 5, 'c'), hline(24, 39, 5, 'R'), vline(28, 32, 8, 'R'),
    ...extra);

pieza('pipo_reposo');
pieza('pipo_contento');
pieza('pipo_sorprendido');
// pensando: ojos de reposo, una ceja arriba (duda) y sonrisa pícara
sprite('pipo_pensando', { base: 'pipo_reposo' },
  // coordenadas finales: el contorno movió todo 1 px
  hline(14, 12, 3, 'M'), hline(23, 10, 3, 'M'), px(26, 11, 'M'),
  rect(16, 24, 8, 2, 'h'), hline(18, 25, 4, 'M'), px(22, 24, 'M'));

sheet('pipo', ['pipo_reposo', 'pipo_contento', 'pipo_sorprendido', 'pipo_pensando'], { pad: 1 });
