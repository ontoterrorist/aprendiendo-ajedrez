// Pipon (1100): chico musculoso. Cinta roja de atleta con nudo, cejas marcadas, bigotito y bufanda naranja gruesa.
// fila(x, texto) rellena a 38 columnas (asimetrico); eje(texto) pega media fila al eje central (simetrico).
const eje = (texto) => texto.padStart(19, '.');
const fila = (x, texto) => '.'.repeat(x) + texto + '.'.repeat(38 - x - texto.length);

export const PRIMO = {
  paleta: {
    w: '#e8b070', W: '#c48848', m: '#4a2a12', M: '#2a1608',
    r: '#ff7a00', R: '#b34700', c: '#ffe0a0', Q: '#c01830', q: '#ff4a5a', S: '#6e0c1c',
  },
  capas: [
    // cinta de atleta alrededor de la frente (sobre el mechon, bajo los ojos)
    { y: 8, filas: [
      eje('qqqqqqqqqq'),
      eje('QQQQQQQQQQ'),
    ] },
    // nudo y colas de la cinta a la derecha
    { y: 8, simetrica: false, filas: [
      fila(30, 'qqqq'),
      fila(30, 'QSQQQ'),
      fila(31, 'QQQQ'),
      fila(32, 'QQQ'),
      fila(33, 'QQ'),
      fila(33, 'Q'),
    ] },
    // bigote con hueco en el centro y puntas rizadas hacia abajo
    { y: 19, filas: [
      eje('...MMMM.'),
      eje('M.....'),
    ] },
  ],
};
