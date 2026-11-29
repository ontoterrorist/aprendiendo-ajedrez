// Pipina (1200): chica nerd. Lentes redondos finos, mechones con broche, bufanda menta y lapiz tras la oreja.
const lado = (s) => s.padEnd(38, '.'); // fila asimetrica: solo se escribe el borde izquierdo
export const PRIMO = {
  paleta: { r: '#35c9b5', R: '#14806f', b: '#ff8aa0', m: '#6b3f2a', M: '#3e2214', Q: '#3a2a7a' },
  capas: [
    // lentes: aros finos (cols 11..17, y 10..18) y puente en el eje; el centro queda transparente
    { y: 10, filas: [
      '............QQQQQ..',
      '...........Q.....Q.',
      '...........Q.....Q.',
      '...........Q.....Q.',
      '...........Q.....QQ',
      '...........Q.....Q.',
      '...........Q.....Q.',
      '...........Q.....Q.',
      '............QQQQQ..',
    ] },
    // mechones laterales con broche
    { y: 8, filas: [
      '....mooM...........',
      '....mooM...........',
      '....mmmM...........',
      '....mmmM...........',
      '....mmmM...........',
      '....mmmM...........',
      '....mmmM...........',
      '....mmmM...........',
      '....mmmM...........',
      '...mmmMM...........',
      '...mmMM............',
      '....MM.............',
    ] },
    // lapiz tras la oreja izquierda (solo un lado)
    { y: 1, simetrica: false, filas: [
      lado('..Z'), lado('..tt'), lado('...oO'), lado('....oO'), lado('.....oO'), lado('......oq'), lado('.......qq'),
    ] },
  ],
};
