// Superaventura 33: La iniciativa (quien amenaza primero obliga al rival a responder; hay que mantener el ritmo con jugadas con amenaza).
// Partida elegida: Spassky – Bronstein, Campeonato de la URSS, Leningrado 1960 (1-0, 23 jugadas, Gambito de Rey). Spassky da una torre
// y casi todas sus jugadas amenazan algo: el rival siempre responde y nunca puede atacar. Se ven las jugadas 12 a 23 (el PGN termina en 23.Qe4+).
// Fuentes de las jugadas (45 plies): PGN de la carpeta de Eric ("The Expert King's Gambit", partida "URS-ch 1960"); las mismas jugadas
// finales (Nxf7 ... Qe4+) aparecen en "Sukhin - 1000 Most Famous Chess Combinations" con el encabezado "Ch URSS, Leningrad, 1960".
// Comprobado con Stockfish (prof. 16): Qd3, Nxf7 (única jugada que no pierde), Rxf1, Nxe5+ y Qe4+ son la primera opción;
// c5 es la primera opción por muy poco; Nd6 no es la primera opción del motor, por eso solo se explica en la línea (nunca como ejercicio)
// y no se dice que sea "la mejor". Se dice "amenaza Qxh7+" (jaque), no mate.
// Las blancas son las de Spassky y el ganador: lado 'w'. Los ejercicios son posiciones reales con las blancas al mover (no hubo que voltear).
// Las explicaciones de Capi son originales (CC BY 4.0).

// Posición tras 11...fxe3, con 12.c5 por jugar (inicio de la línea).
const INICIO = 'r1bq1rk1/pppn1pp1/3b3p/8/2PPN3/3BpN2/PP4PP/R2Q1RK1 w - - 0 12';
// Posición tras 14...e2, con 15.Nd6 por jugar (la dama y el alfil blancos apuntan a h7, tapados por el caballo de e4).
const BATERIA = 'r1bqr1k1/pppnbpp1/7p/2P5/3PN3/3Q1N2/PPB1p1PP/R4RK1 w - - 0 15';

export default {
  id: 's33',
  numero: 33,
  titulo: 'La iniciativa',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'La iniciativa',
      texto: 'Quien amenaza primero manda: el rival solo puede responder.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: BATERIA,
      modo: 'suelta',
      pasos: [
        { di: 'Tienes la iniciativa cuando tus jugadas amenazan y el rival solo puede responder.', hacer: [{ limpiar: true }] },
        { di: 'Mira la dama y el alfil blancos: apuntan a h7. Solo el caballo de e4 tapa el camino.', hacer: [{ marcar: 'linea:c2-h7', tipo: 'pista' }, { marcar: ['e4'], tipo: 'sol' }, { marcar: ['h7'], tipo: 'objetivo' }] },
        { di: 'Si el caballo salta a d6, amenaza Qxh7+ y ataca la torre de e8 y el alfil de c8.', hacer: [{ limpiar: true }, { mover: ['e4', 'd6'] }, { flecha: ['d6', 'e8'] }, { flecha: ['d6', 'c8'] }, { flecha: ['d3', 'h7'] }] },
        { di: 'El rival tiene que parar esa amenaza. No tiene tiempo para sus planes.', hacer: [{ limpiar: true }, { marcar: ['h7'], tipo: 'objetivo' }] },
        { di: 'Y la siguiente jugada también amenaza. Así mantienes el ritmo: el rival siempre responde.', hacer: [{ limpiar: true }] },
        { di: 'Ojo: si una jugada no amenaza nada, el rival respira y la iniciativa cambia de lado.', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's33-e1', tipo: 'mueve', modo: 'ajedrez', fen: INICIO,
        objetivo: 'llega', pieza: 'c4', destino: 'c5', solucion: ['c4c5'],
        enunciado: 'Amenaza con un peón: ataca el alfil de d6.',
        explicacion: 'c5 ataca el alfil y obliga a las negras a moverlo. ¡Tú mandas!',
        pistas: {
          'pieza-no-corresponde': 'Usa el peón de c4.',
          'no-cumple-objetivo': 'El peón de c4 da un paso y ataca el alfil de d6.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's33-e2', tipo: 'toca', modo: 'ajedrez', fen: BATERIA,
        objetivo: 'toca', acepta: { lista: ['h7'] }, solucion: ['h7'],
        enunciado: 'Toca el peón negro al que apuntan la dama y el alfil.',
        explicacion: 'La dama de d3 y el alfil de c2 miran h7. El caballo de e4 los tapa.',
        pistas: { 'toca-otra': 'Sigue la diagonal de la dama y el alfil hasta el final.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's33-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqr1k1/pppnbpp1/7p/2P5/3PN3/4pN2/PPB3PP/R2Q1RK1 w - - 3 14',
        objetivo: 'llega', pieza: 'd1', destino: 'd3', solucion: ['d1d3'],
        enunciado: 'Pon tu dama detrás del caballo, en la misma diagonal que tu alfil.',
        explicacion: 'Qd3 alinea dama y alfil hacia h7. Cuando el caballo salte, habrá amenaza.',
        pistas: {
          'pieza-no-corresponde': 'Mueve la dama, que está en d1.',
          'no-cumple-objetivo': 'La dama sube a d3, delante de tu alfil de c2.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'No sueltes la iniciativa',
      ejercicios: [
        {
          id: 's33-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bqrnk1/ppp1bpp1/3N3p/2P5/3P4/3Q1N2/PPB1p1PP/R4RK1 w - - 2 16',
          objetivo: 'llega', pieza: 'd6', destino: 'f7', solucion: ['d6f7'],
          enunciado: 'Come un peón con el caballo y ataca la dama negra a la vez.',
          explicacion: 'Nxf7 come un peón y ataca la dama de d8. Las negras no pueden respirar.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el caballo de d6.',
            'no-cumple-objetivo': 'El caballo salta a f7, donde hay un peón negro.',
          },
        },
        {
          id: 's33-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bqrnk1/ppp1bNp1/7p/2P5/3P4/3Q1N2/PPB3PP/R4qK1 w - - 0 17',
          objetivo: 'llega', pieza: 'a1', destino: 'f1', solucion: ['a1f1'],
          enunciado: 'Recupera la dama negra con la torre. Tu caballo sigue atacando.',
          explicacion: 'Rxf1 recupera material y el caballo de f7 sigue atacando la dama de d8.',
          pistas: {
            'pieza-no-corresponde': 'Usa la torre de a1.',
            'no-cumple-objetivo': 'La torre de a1 come en f1, por la primera fila.',
          },
        },
        {
          id: 's33-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r3rnk1/ppp1qNp1/7p/2P1b3/3P1Q2/1B6/PP4PP/5RK1 w - - 0 22',
          objetivo: 'llega', pieza: 'f7', destino: 'e5', solucion: ['f7e5'],
          enunciado: 'Come el alfil de e5 con el caballo. ¡Tu alfil de b3 da jaque!',
          explicacion: 'Al moverse el caballo, el alfil de b3 queda libre y da jaque. Es un jaque descubierto.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el caballo de f7.',
            'no-cumple-objetivo': 'El caballo come en e5 y destapa a tu alfil.',
          },
        },
      ],
    },
    {
      tipo: 'linea',
      id: 's33-linea',
      titulo: 'Spassky no deja respirar',
      cabecera: 'Spassky – Bronstein · Campeonato de la URSS, Leningrado, 1960',
      fen: INICIO,
      lado: 'w',
      final: 'abandono',
      intro: 'Boris Spassky (blancas) jugó contra David Bronstein en el campeonato de la URSS, Leningrado, 1960, y ganó. Spassky entrega una torre, pero casi todas sus jugadas amenazan algo. Vemos de la jugada 12 a la 23: ¡cuenta las amenazas!',
      pasos: [
        {
          san: 'c5 Be7',
          di: 'El peón de c ataca el alfil de d6 y lo obliga a retirarse a e7. Primera amenaza: las blancas mandan.',
          hacer: [{ flecha: ['c4', 'c5'] }],
        },
        {
          san: 'Bc2 Re8',
          di: 'El alfil se va a c2 y deja libre la casilla d3 para la dama. Las negras llevan la torre a e8.',
          hacer: [{ flecha: ['d3', 'c2'] }],
        },
        {
          san: 'Qd3 e2',
          di: 'La dama y el alfil quedan en línea, apuntando a h7. Las negras empujan el peón a e2, que ataca la torre de f1.',
          hacer: [{ marcar: 'linea:c2-h7', tipo: 'pista' }, { marcar: ['e2'], tipo: 'x' }],
        },
        {
          san: 'Nd6 Nf8',
          di: 'El caballo salta con amenaza doble: ataca la torre de e8 y el alfil de c8, y destapa a la dama, que amenaza Qxh7+. Las negras defienden h7 con el caballo.',
          hacer: [{ flecha: ['e4', 'd6'] }, { flecha: ['d3', 'h7'] }],
        },
        {
          san: 'Nxf7 exf1=Q+',
          di: 'El caballo come el peón de f7 y ataca la dama de d8. Las negras comen la torre de f1 con el peón, que se convierte en dama con jaque.',
          hacer: [{ flecha: ['d6', 'f7'] }, { marcar: ['d8'], tipo: 'x' }],
        },
        {
          san: 'Rxf1 Bf5',
          di: 'La otra torre recaptura la dama nueva, y el caballo sigue atacando la dama de d8. Las negras ofrecen el alfil en f5: ataca a la dama blanca.',
          hacer: [{ flecha: ['a1', 'f1'] }],
        },
        {
          san: 'Qxf5 Qd7',
          di: 'La dama blanca se come el alfil. La dama negra escapa a d7 y ofrece un cambio de damas.',
        },
        {
          san: 'Qf4 Bf6',
          di: 'Las blancas no cambian damas: la retiran a f4, desde donde mira h6 y c7. Las negras ponen el alfil en f6.',
          hacer: [{ marcar: ['h6', 'c7'], tipo: 'zona' }],
        },
        {
          san: 'N3e5 Qe7',
          di: 'El otro caballo salta a e5 y ataca la dama de d7. La dama negra va a e7 y ataca el caballo de f7.',
          hacer: [{ flecha: ['f3', 'e5'] }, { flecha: ['e5', 'd7'] }],
        },
        {
          san: 'Bb3 Bxe5',
          di: 'El alfil pasa a b3 y mira a f7: si el caballo de f7 se mueve, el alfil dará jaque. Las negras comen el caballo de e5.',
          hacer: [{ marcar: 'linea:b3-g8', tipo: 'pista' }],
        },
        {
          san: 'Nxe5+ Kh7',
          di: 'El caballo de f7 recaptura en e5 y deja libre al alfil de b3: ¡jaque descubierto! El rey negro se va a h7.',
          hacer: [{ flecha: ['f7', 'e5'] }, { marcar: ['g8'], tipo: 'x' }],
        },
        {
          san: 'Qe4+',
          di: 'La dama da jaque por la diagonal e4-h7. En el PGN la partida termina aquí con victoria de Spassky: en casi toda la línea, las negras solo pudieron responder.',
          hacer: [{ flecha: ['f4', 'e4'] }, { marcar: 'linea:e4-h7', tipo: 'pista' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes qué es la iniciativa: amenaza primero y mantén el ritmo!' },
  ],
};
