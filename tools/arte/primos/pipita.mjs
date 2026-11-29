// Pipita (1600): chica aventurera. Sombrero de explorador de ala ancha, bufanda mostaza/oliva, cantimplora con cuerda.
const ala = [ // mitad izquierda del sombrero (copa + cinta + ala ancha)
  '.........tttttttttt',
  '........ttttttttttt',
  '........ttttttttttt',
  '........ttttttttttt',
  '........XXXXXXXXXXX',
  '.....TTtttttttttttt',
  '..TTttttttttttttttt',
  '.TtttttttttttttTTTT',
  '..TTTTTTTTTTTTTTTTT',
];
const pluma = ['.'.repeat(31) + 'C', '.'.repeat(30) + 'CD', '.'.repeat(29) + 'CD', '.'.repeat(29) + 'D'].map((f) => f.padEnd(38, '.'));
const relleno = (f) => f.padEnd(38, '.');
const cantimplora = [ // asimetrica: cuelga a la izquierda de la pantalla, con su cuerda en diagonal
  '........x.',
  '.......x..',
  '......x...',
  '.....x....',
  '....xTT...',
  '.uuuuuuuU.',
  '.ujuuuuuU.',
  '.ujuuuuuU.',
  '.ujuuuuuU.',
  '.uuuuuuUU.',
  '.uuuuUUUU.',
  '..UUUUUU..',
].map(relleno);

export const PRIMO = {
  paleta: {
    r: '#e0a820', R: '#8a6a0a', c: '#6b7a2a', t: '#e3ad72', T: '#a8702f', X: '#5a6b22',
    u: '#4a9ad0', U: '#1f5f8f', j: '#b9e4f8',
  },
  capas: [
    { y: 1, filas: ala },
    { y: 0, simetrica: false, filas: pluma },
    { y: 29, simetrica: false, filas: cantimplora },
  ],
};
