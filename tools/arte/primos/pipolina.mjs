// Pipolina (2000): campeona teatral. Corona dorada con gemas, pluma, bucles dramaticos y bufanda de terciopelo morado con borde dorado.
export const PRIMO = {
  paleta: { w: '#f6d9b0', W: '#d8b184', d: '#a8774a', m: '#7a2f9a', M: '#4a1a66', b: '#ff7fa8', p: '#ffa8c8',
    r: '#8a4fd0', R: '#ffd24d', c: '#5a2f9a', P: '#e0409a', Q: '#8f1f66' },
  capas: [
    // corona dorada con gemas
    { y: 2, filas: [
      '.........y..y..y..y',
      '.........o..o..o..o',
      '.........oooooooooo',
      '.........ooPoooPooo',
      '.........OOOOOOOOOO',
    ] },
    // bucles dramaticos a los lados de la cara
    { y: 8, filas: [
      '.....mmmm..........',
      '....mmmmmm.........',
      '...mmmmmmM.........',
      '...mmmmM...........',
      '...mmmM............',
      '....mmMM...........',
      '.....mmMM..........',
      '.....mmmM..........',
      '....mmmMM..........',
      '...mmmMM...........',
      '...mmMMM...........',
      '....mmM............',
    ] },
    // pluma (solo a la derecha)
    { y: 0, simetrica: false, filas: [
      '...................' + '..............lll..',
      '...................' + '...........lllPPll.',
      '...................' + '.........lllPPllll.',
      '...................' + '........lllPPllll..',
      '...................' + '.......llPPlll.....',
      '...................' + '......lPPll........',
      '...................' + '.....OPl...........',
      '...................' + '....O..............',
    ] },
  ],
};
