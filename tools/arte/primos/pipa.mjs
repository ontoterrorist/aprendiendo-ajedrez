// Pipa (1000): chica artista. Boina morada con rabito, bufanda turquesa con manchas de pintura y pincel tras la oreja.
// Boina simetrica: media fila pegada al eje con padStart. Pincel y manchas asimetricos: fila(x, texto) a 38 columnas.
const eje = (texto) => texto.padStart(19, '.');
const fila = (x, texto) => '.'.repeat(x) + texto + '.'.repeat(38 - x - texto.length);

export const PRIMO = {
  paleta: {
    w: '#f0c28a', W: '#cf9a62', m: '#6b3d1f', M: '#3f2210', b: '#ff9a8a',
    r: '#35c9b5', R: '#14806f', c: '#fff6d6', P: '#7a4bc4', Q: '#44267f', l: '#b090e8',
  },
  capas: [
    { y: 3, filas: [
      eje('QQ'),
      eje('PPPPPP'),
      eje('PPPlPPPP'),
      eje('PPPPPPPPP'),
      eje('PPPPPPPPPP'),
      eje('QQQQQQQQQQ'),
    ] },
    // pincel tras la oreja derecha: cerdas rosas, virola gris y mango naranja
    { y: 5, simetrica: false, filas: [
      fila(30, 'qq'),
      fila(30, 'qq'),
      fila(30, 'qq'),
      fila(30, 'aa'),
      fila(30, 'oO'),
      fila(30, 'oO'),
      fila(30, 'oO'),
      fila(30, 'oO'),
    ] },
    // manchas de pintura sobre la bufanda: rosa, amarilla y morada
    { y: 29, simetrica: false, filas: [
      fila(9, 'qq'),
      fila(9, 'qq'),
      fila(13, '.oo'),
      fila(13, '.oo'),
      fila(22, 'PP'),
      fila(22, 'PP'),
    ] },
  ],
};
