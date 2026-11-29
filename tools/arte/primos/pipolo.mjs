// Pipolo (1500): chico bromista. Gorro de bufon de dos puntas caidas (roja y amarilla) con cascabeles, bufanda chillona, pecas.
const MITAD = [ // mitad izquierda; la derecha es el espejo con N<->o y D<->O (cada punta de un color)
  '...........NNNNNN..',
  '.........NNNNNNNNN.',
  '.......DNNNNNNNNNNN',
  '.....DNNNNNNNNNNNNN',
  '...DNNNNNNNNNNNNNNN',
  '..DNNNNNNNNNNNNNNNN',
  '.DNNNNNNNNNNNNNNNNN',
  '.DNNNNNNNNNNNNNNNNN',
  '.DNNNNNNNNNNNNNNNNN',
  '.DNNLLLLLLLLLLLLLLL',
  '.DNNBBBBBBBBBBBBBBB',
  '.DNN...............',
  '.DN................',
  '.DN................',
  '..N................',
  '.yyT...............',
  '.yTT...............',
  '..TT...............',
];
const CAMBIO = { N: 'o', o: 'N', D: 'O', O: 'D' };
const espejo = (f) => [...f].reverse().map((c) => CAMBIO[c] ?? c).join('');

export const PRIMO = {
  paleta: {
    r: '#2fd0c0', R: '#14806f', c: '#ffe14d',
    N: '#e8283c', D: '#9c1226', o: '#ffd23d', O: '#c18a00', y: '#fff3b8', T: '#c18a00', B: '#2a4aa0', L: '#8fb0f5',
  },
  capas: [
    { y: 0, simetrica: false, filas: MITAD.map((f) => f + espejo(f)) },
    { y: 19, simetrica: false, filas: [ // pecas en una sola mejilla (la izquierda de la pantalla)
      '.........X.X.X........................',
      '..........X.X.........................',
    ] },
  ],
};
