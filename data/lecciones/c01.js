// Partida clásica 1: Légal – Saint Brie, París 1750. El "mate de Légal": sacrificar la dama para dar mate con piezas menores.
// Las jugadas son las de la partida; las explicaciones son de Pipo (originales, CC BY 4.0).

export default {
  id: 'c01',
  numero: 1,
  titulo: 'Légal – Saint Brie',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Légal – Saint Brie',
      texto: 'París, 1750. Una dama regalada y un mate con piezas pequeñas.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c01-linea',
      titulo: 'El mate de Légal',
      cabecera: 'Légal – Saint Brie · París, 1750',
      lado: 'w',
      final: 'mate',
      intro: 'Dicen que Légal le ganó así a Saint Brie. Mira cómo una dama regalada acaba en mate. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Las dos partes abren con el peón del rey: quieren el centro. Así empiezan casi todas las partidas antiguas.',
        },
        {
          san: 'Nf3 d6',
          di: 'El caballo ataca el peón e5. Las negras lo defienden con d6: sólido, pero algo pasivo. Esta defensa se llama Philidor.',
        },
        {
          san: 'Bc4 Bg4',
          di: 'El alfil blanco apunta a f7, el punto débil. El alfil negro clava el caballo de f3 contra la dama. Parece que las negras mandan, ¿verdad?',
        },
        {
          san: 'Nc3 g6',
          di: 'Nc3 saca otra pieza y protege e4. Las negras juegan g6, un descuido: no vieron lo que viene. Fíjate en el caballo clavado en f3.',
        },
        {
          san: 'Nxe5',
          di: '¡La trampa! El caballo come e5 aunque esté clavado y deja la dama a tiro. Si la comen, hay mate; si no, las blancas ganan material.',
          hacer: [{ flecha: ['f3', 'e5'] }, { flecha: ['g4', 'd1'] }],
          variantes: [
            {
              nombre: '¿Y si 5…dxe5?',
              san: 'dxe5 Qxg4',
              di: 'Si las negras comen el caballo, Qxg4: las blancas ganan el alfil. Una pieza de ventaja y todo sale bien.',
            },
          ],
        },
        {
          san: 'Bxd1 Bxf7+',
          di: 'Las negras comen la dama, pero Bxf7+ es jaque. El caballo de e5 guarda f7 y d7: el rey no puede capturar.',
          hacer: [{ flecha: ['c4', 'f7'] }, { marcar: ['d7', 'f7'], tipo: 'zona' }],
        },
        {
          san: 'Ke7 Nd5#',
          di: 'El rey solo tiene e7. Nd5 es jaque mate: el alfil de f7 y los caballos cierran todas las casillas. ¡Con una dama menos, las blancas ganan!',
          hacer: [{ flecha: ['c3', 'd5'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c01-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 1 7',
        objetivo: 'mate1', solucion: ['c3d5'],
        enunciado: 'El rey negro está en e7. ¡Da el mate de Légal!',
        explicacion: 'Nd5 cierra todas las salidas. ¡Mate!',
        pistas: { 'no-cumple-objetivo': 'Un caballo puede dar el jaque mate.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces el mate de Légal!' },
  ],
};
