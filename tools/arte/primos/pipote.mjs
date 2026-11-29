// Pipote (1700): chico jardinero. Sombrero de paja de ala ancha con cinta, brote verde en la melena, bufanda verde, madera con musgo.
const sombrero = [ // mitad izquierda: copa de paja, cinta verde y ala ancha
  '..........yyyyyyyyy',
  '.........oooooooooo',
  '........ooyoooooooo',
  '........GGGGGGGGGGG',
  '........GGgGGGGGGgG',
  '.....OOooooooooooooo'.slice(0, 19),
  '..OOooyooooooooyooo',
  '.OoooooooooooooOOOO',
  '..OOOOOOOOOOOOOOOOO',
];
const brote = ['..............gg...', '...............gG.G']; // hojitas del brote que asoma de la copa
const relleno = (f) => f.padEnd(38, '.');
const musgo = [ // manchas de musgo en la madera del cuello (solo un lado) y un brote que asoma del ala
  '.......gG.gg.......................',
  '........GgG........................',
].map(relleno);

export const PRIMO = {
  paleta: {
    r: '#4fa83a', R: '#2a6b1c', c: '#c9e86a', w: '#d9b878', W: '#b8925a', d: '#7a5a30',
    o: '#f0cf6a', O: '#b8902a', y: '#fff0a8', G: '#3e8a2a',
  },
  capas: [
    { y: 0, filas: brote },
    { y: 2, filas: sombrero },
    { y: 36, simetrica: false, filas: musgo },
  ],
};
