// Pepa (1400): chica capitana. Gorra de capitana con visera y escudo dorado, bufanda azul marino con borde dorado y trenza corta al costado.
const lado = (s) => s.padEnd(38, '.'); // fila asimetrica: solo se escribe el borde izquierdo
export const PRIMO = {
  paleta: { r: '#24408a', R: '#e0a21a', c: '#f4d35e', m: '#8a4b22', M: '#52280f', B: '#2a4aa0', L: '#6f8fd8', S: '#16275c' },
  capas: [
    // gorra: copa azul, escudo dorado en el eje, franja dorada y visera ancha sobre la frente (y 8..9)
    { y: 1, filas: [
      '...........BBBBBBBB',
      '.........BBBBBBBBBB',
      '........BBBBBBBoooo',
      '.......BBBBBBBBoOoo',
      '.......BBBBBBBBooOo',
      '......BBBBBBBBBBBoo',
      '.....oooooooooooooo',
      '....SSSSSSSSSSSSSSS',
      '...SSSSSSSSSSSSSSSS',
    ] },
    // trenza corta a la izquierda con liston dorado (solo un lado)
    { y: 10, simetrica: false, filas: [
      lado('......MM'), lado('.....mmM'), lado('....MmmM'), lado('....mmMM'), lado('.....MmmM'), lado('....mmMM'), lado('....MmmM'),
      lado('.....mMM'), lado('.....oo'), lado('.....oO'), lado('.....mM'),
    ] },
  ],
};
