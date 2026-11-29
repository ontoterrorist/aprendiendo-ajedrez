// Pepo (900): chico dormilon. Madera tono medio, bufanda azul grisaceo y gorro de dormir con la cola y el pompon colgando a la derecha.
// Las filas son asimetricas (38 columnas): fila(x, texto) rellena con '.' a ambos lados.
const fila = (x, texto) => '.'.repeat(x) + texto + '.'.repeat(38 - x - texto.length);
const n = (letra, veces) => letra.repeat(veces);

export const PRIMO = {
  paleta: {
    w: '#d9a265', W: '#b9824a', d: '#8a5a2b', m: '#9a6a3a', M: '#5e3a1a',
    r: '#5b6b8c', R: '#2b354f', c: '#cfd6e6', B: '#3a4fb0', L: '#9fb4f5', a: '#dfe6f5', A: '#8f9cc0',
  },
  capas: [
    { y: 2, simetrica: false, filas: [
      fila(17, 'BBBB'),
      fila(15, 'BBBLBBBBB'),
      fila(14, 'BBBBLBBBBBBBB'),
      fila(13, 'BBBBBLBBBBBBBBBB'),
      fila(12, 'BBBLBBBBBBBBBBBBBBBB'),
      fila(11, 'BBBBBBLBBBBBBBBBBBBBBB'),
      fila(8, n('a', 22) + 'BBBB'),
      fila(8, n('a', 22) + 'BBBBB'),
      fila(8, n('A', 22) + '.BBBB'),
      fila(31, 'BBBB'),
      fila(31, 'BBBB'),
      fila(31, 'BBB'),
      fila(30, 'fffff'),
      fila(29, 'fffffff'),
      fila(29, 'fffffff'),
      fila(29, 'fffffff'),
      fila(30, 'fffff'),
    ] },
  ],
};
