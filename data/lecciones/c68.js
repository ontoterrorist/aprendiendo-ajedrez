// Partida clásica 68: Robert J. Fischer – Reuben Fine, Nueva York 1963 (PGN: Event "6: New York", fecha 1963.??.??), 1-0 en 17 jugadas. Gambito Evans (1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4).
// Elección documentada: partida corta y completa de Fischer con un ataque directo al rey. Del PGN solo constan la fecha y la ciudad (sin nombre de torneo claro), por eso la cabecera dice solo "Nueva York, 1963".
// Fuente de las jugadas: "John Emms - First Steps 1 e4 e5" (Everyman 2018), PGN con 17 jugadas y resultado 1-0 (acaba en 17.Qg3, o sea, las negras se rindieron). La misma secuencia hasta 17.Qg3 aparece en otros archivos de la colección
// ("Final Test - Robert James Fischer vs Reuben Fine (1963)", "700 Opening Traps" de Bill Wall y "20. Lead in development"), que además muestran 17...Qxg3 18.Bf6# (usado como variante).
// Lleva el color del ganador: las blancas (lado 'w'). La línea es la partida completa (17 pasos).
// Valoraciones con Stockfish (prof. 16): 13.Bb2 mejor (+3,73); 14.h4 no es la primera opción (14.Qa3 da +6,36) y por eso no se usa en ejercicios; 15.Bxg7 mejor (+7,96); 17.Qg3 mejor (+13,3).
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c68',
  numero: 68,
  titulo: 'Fischer – Fine',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Fischer – Fine',
      texto: 'Nueva York, 1963. Un gambito, un rey en el centro y un ataque que no se detiene.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c68-linea',
      titulo: 'El gambito Evans',
      cabecera: 'Fischer – Fine · Nueva York, 1963',
      lado: 'w',
      final: 'abandono',
      intro: 'Nueva York, 1963: Robert Fischer jugó con blancas contra Reuben Fine y ganó en 17 jugadas. Empieza con un gambito: regalar un peón para sacar las piezas rápido. Mira cómo el rey negro se queda en el centro.',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Fischer abre con el peón de rey, y Fine responde igual. Las dos damas y los dos alfiles ya tienen caminos abiertos.',
          hacer: [{ marcar: ['e4', 'e5'], tipo: 'zona' }],
        },
        {
          san: 'Nf3 Nc6',
          di: 'Las blancas sacan el caballo y atacan el peón de e5. Fine lo defiende con su caballo de c6.',
        },
        {
          san: 'Bc4 Bc5',
          di: 'Los dos alfiles salen a sus casillas más activas: c4 y c5. Los dos apuntan hacia el punto débil del rival, f7 y f2.',
        },
        {
          san: 'b4 Bxb4',
          di: '¡Fischer regala un peón con b4! Es el gambito Evans: si el alfil toma, las blancas ganan tiempo para ocupar el centro. Fine lo acepta.',
          hacer: [{ flecha: ['b2', 'b4'] }],
        },
        {
          san: 'c3 Ba5',
          di: 'El peón de c3 ataca al alfil y prepara d4. Fine retira el alfil a a5, lejos del centro.',
        },
        {
          san: 'd4 exd4',
          di: 'Las blancas ponen un peón en d4 y piden cambio. Fine toma el peón de d4.',
        },
        {
          san: 'O-O dxc3',
          di: 'Fischer enroca y deja que las negras tomen otro peón. Las blancas tienen tres peones menos, pero muchas piezas listas.',
        },
        {
          san: 'Qb3 Qe7',
          di: 'La dama blanca sale a b3 y, junto al alfil de c4, apunta a f7. Fine defiende con su dama en e7.',
          hacer: [{ marcar: ['f7'], tipo: 'objetivo' }],
        },
        {
          san: 'Nxc3 Nf6',
          di: 'El caballo recupera el peón de c3 y las blancas ya tienen casi todas las piezas jugando. Fine saca su caballo a f6.',
        },
        {
          san: 'Nd5 Nxd5',
          di: 'El caballo salta a d5 y ataca la dama de e7. Fine toma el caballo con su caballo de f6.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'exd5 Ne5',
          di: 'El peón recupera en d5, y ahora las blancas ocupan más espacio. El caballo de c6 salta a e5 y ataca al alfil de c4 y al caballo de f3.',
        },
        {
          san: 'Nxe5 Qxe5',
          di: 'Fischer captura el caballo y Fine recupera con la dama, que queda en el centro. Pero su rey sigue en e8, sin enrocar.',
        },
        {
          san: 'Bb2 Qg5',
          di: '¡Bb2! El alfil ataca a la dama y mira hacia g7. La dama negra se va a g5, y las blancas siguen desarrollándose con ataque.',
          hacer: [{ marcar: ['g7'], tipo: 'zona' }],
        },
        {
          san: 'h4 Qxh4',
          di: 'El peón de h ataca la dama. Fine la salva, y de paso toma el peón de h4. Pero la dama queda lejos de su rey.',
        },
        {
          san: 'Bxg7 Rg8',
          di: 'El alfil toma el peón de g7 y ataca la torre de h8. La torre se mueve a g8, y el alfil queda muy fuerte, cerca del rey.',
          hacer: [{ marcar: ['g7'], tipo: 'x' }],
        },
        {
          san: 'Rfe1+ Kd8',
          di: 'La torre da jaque en la columna e abierta. El rey negro se va a d8: ya no puede enrocar y sigue en medio del ataque.',
          hacer: [{ flecha: ['f1', 'e1'] }],
        },
        {
          san: 'Qg3',
          di: '¡Qg3! La dama blanca ofrece cambio de damas. Si Fine la toma, el alfil da mate en f6. Las negras no tienen buena defensa y se rindieron.',
          hacer: [{ marcar: ['g3'], tipo: 'sol' }],
          variantes: [
            {
              nombre: 'Si cambian damas',
              san: 'Qxg3 Bf6#',
              di: 'Si las negras toman la dama, el alfil da mate en f6. El rey queda sin casillas libres.',
            },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c68-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1b1k2r/pppp1ppp/8/b2Pq3/2B5/1Q6/P4PPP/R1B2RK1 w kq - 0 13',
        objetivo: 'llega', pieza: 'c1', destino: 'b2', solucion: ['c1b2'],
        enunciado: 'Eres Fischer. Saca tu alfil de c1 a b2: ataca a la dama negra y mira hacia el rey.',
        explicacion: 'Bb2: el alfil ataca a la dama y apunta a g7. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'Lleva el alfil de c1 a b2.', 'pieza-no-corresponde': 'Usa el alfil de casillas oscuras.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c68-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1b1k2r/pppp1ppp/8/b2P4/2B4q/1Q6/PB3PP1/R4RK1 w kq - 0 15',
        objetivo: 'captura', destino: 'g7', solucion: ['b2g7'],
        enunciado: 'Tu alfil de b2 mira al peón de g7 y a la torre de h8. ¡Captura el peón!',
        explicacion: 'Bxg7: gana un peón y ataca la torre. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'Captura el peón de g7 con tu alfil de b2.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c68-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bk2r1/pppp1pBp/8/b2P4/2B4q/1Q6/P4PP1/R3R1K1 w - - 3 17',
        objetivo: 'llega', pieza: 'b3', destino: 'g3', solucion: ['b3g3'],
        enunciado: 'Ofrece cambio de damas: lleva tu dama de b3 a g3. Si la toman, hay mate.',
        explicacion: 'Qg3: si las negras toman la dama, Bf6# es mate. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'Lleva la dama de b3 a g3, por la fila 3.', 'pieza-no-corresponde': 'Usa la dama.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Fischer y Fine!' },
  ],
};
