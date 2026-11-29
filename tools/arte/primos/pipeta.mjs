// Pipeta (1800): chica piloto. Madera tostada, gorro de aviador con orejeras, gafas sobre la frente, bufanda blanca larga.
export const PRIMO = {
  paleta: { w: '#d9a05f', W: '#b07a3e', d: '#7a4a20', m: '#5a3a1e', M: '#3a2210', r: '#f7f7fb', R: '#98a4c0', c: '#a9c0e8',
    x: '#a8602a', t: '#c98445', T: '#6b3510', A: '#8a94ad', S: '#2b2530', L: '#9fd8ff', j: '#ffffff' },
  capas: [
    // gorro (cupula, costura central), gafas sobre la frente (sin tapar los ojos) y orejeras con borrego
    { y: 2, filas: [
      '..........xxxxxxxxx',
      '........xxxttxxxxxx',
      '.......xxttxxxxxxxT',
      '......xxtxxxxxxxxxT',
      '......xxxxxxxxxxxxT',
      '.....TTTTTTTTTTTTTT',
      '......SSSSSAAAAAAAA',
      '......SSSSSALLjLAAA',
      '....xxxxx..AAAAA...',
      '...xxxxxxx.........',
      '...xtxxxxx.........',
      '...xxxxxxx.........',
      '...xxxxxxx.........',
      '...yffffff.........',
      '....ffyfff.........',
      '.....fffff.........',
    ] },
    // bufanda larga ondeando al viento (solo a la derecha)
    { y: 29, simetrica: false, filas: [
      '...................' + '...........rrrrrr..',
      '...................' + '..........rrrrrrrR.',
      '...................' + '.........rrcrrrcrrR',
      '...................' + '..........RRrrrRR..',
      '...................' + '............RRRR...',
    ] },
  ],
};
