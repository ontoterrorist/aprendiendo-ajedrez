// Partida clásica 63: Robert J. Fischer – Samuel Reshevsky, Campeonato de EE. UU., Nueva York 1958 (cabecera del PGN: "US Championship, New York", 1958.??.??), 1-0 en 42 jugadas. Defensa Siciliana (Dragón) con una trampa en la jugada 10.
// Elección documentada: de las partidas Fischer – Reshevsky del índice (1958 y match de 1961, 75 plies) se elige la de 1958 por su trampa clara: Bxf7+ y Ne6 ganan la dama por alfil y caballo.
// Fuente de las jugadas: archivo "The Greatest Ever Chess Tricks and Traps [Everyman 2008] - Lane Gary.pgn" (carpeta de Eric, Chess Everyman e-books), cabecera "Fischer, RJ. - Reshevsky, S.", US Championship, New York, 1958, 1-0, 83 plies.
// El archivo "Sukhin - 1000 Most Famous Chess Combinations.pgn" trae el fragmento 9.e5 Ne8 10.Bxf7+ Kxf7 11.Ne6 dxe6 12.Qxd8 Nc6 13.Qd2 Bxe5 14.O-O (mismas jugadas).
// La línea son las 26 primeras jugadas (hasta 26...Rf7), sin 'final': la partida siguió hasta la 42. Lleva el color del ganador: las blancas (lado 'w').
// Valoraciones con Stockfish: 10.Bxf7+ mejor con prof. 22 (+6,62; a prof. 16 el motor no la ve y da casi 0,0, el truco es profundo); 11.Ne6 mejor (+6,58, prof. 16); 12.Qxd8 mejor (+6,47);
// tras 10.Bxf7+ Rxf7 11.Ne6 también hay +6,20 para las blancas; 26.Qxe7+ mejor (+7,35); en la jugada 19 las blancas tienen +6,5.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c63',
  numero: 63,
  titulo: 'Fischer – Reshevsky',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Fischer – Reshevsky',
      texto: 'Nueva York, 1958. Un alfil que se sacrifica, un caballo que da el golpe y una dama que cae.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c63-linea',
      titulo: 'La trampa de la jugada 10',
      cabecera: 'Fischer – Reshevsky · Campeonato de EE. UU., Nueva York 1958',
      lado: 'w',
      intro: 'Campeonato de EE. UU., Nueva York, 1958: Fischer con blancas contra Reshevsky. Vemos las primeras 26 jugadas (la partida duró 42). Fíjate en la trampa que Fischer prepara en la jugada 10.',
      pasos: [
        {
          san: 'e4 c5',
          di: 'Fischer abre con el peón de rey. Reshevsky responde con c5, una defensa que pelea el centro desde el lado de la dama.',
        },
        {
          san: 'Nf3 Nc6',
          di: 'Los dos sacan un caballo hacia el centro. Los dos miran la casilla d4: ahí se va a decidir quién manda en el centro.',
        },
        {
          san: 'd4 cxd4',
          di: 'Fischer abre el centro con d4. Las negras capturan el peón.',
          hacer: [{ marcar: ['d4'], tipo: 'zona' }],
        },
        {
          san: 'Nxd4 g6',
          di: 'El caballo recaptura y queda en el centro. Con g6 las negras preparan colocar su alfil en la diagonal larga.',
        },
        {
          san: 'Nc3 Bg7',
          di: 'Fischer saca otro caballo. El alfil negro se va a g7 y mira hacia todo el tablero desde la esquina.',
          hacer: [{ flecha: ['f8', 'g7'] }],
        },
        {
          san: 'Be3 Nf6',
          di: 'El alfil de e3 apoya al caballo de d4. Las negras sacan su caballo a f6 y atacan el peón de e4.',
        },
        {
          san: 'Bc4 O-O',
          di: 'El alfil blanco sale a c4: apunta directo al peón de f7. Reshevsky pone su rey a salvo con el enroque corto.',
          hacer: [{ marcar: ['f7'], tipo: 'objetivo' }],
        },
        {
          san: 'Bb3 Na5',
          di: 'El alfil retrocede a b3 y sigue vigilando f7. El caballo negro va a a5 para pelear con ese alfil. ¡Ojo con lo que viene!',
        },
        {
          san: 'e5 Ne8',
          di: 'El peón blanco avanza a e5 y ataca al caballo de f6. El caballo se retira a e8, pero ahora estorba a la torre de f8.',
          hacer: [{ flecha: ['e4', 'e5'] }],
        },
        {
          san: 'Bxf7+ Kxf7',
          di: '¡Fischer entrega el alfil! Bxf7+ da jaque. El rey negro lo captura, aunque con Rxf7 pasaría lo mismo. Así el rey queda en f7, en medio de la trampa.',
          hacer: [{ marcar: ['f7'], tipo: 'x' }],
        },
        {
          san: 'Ne6 dxe6',
          di: '¡El golpe! El caballo salta a e6 y ataca a la dama y al alfil. Si el peón de d7 lo captura, se abre la columna d y la dama blanca puede ir a d8.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }, { flecha: ['d4', 'e6'] }],
        },
        {
          san: 'Qxd8 Nc6',
          di: '¡Qxd8! Las blancas dieron alfil y caballo (6 puntos) y ganaron la dama y un peón (10). Ahora el caballo negro ataca a la dama.',
          hacer: [{ marcar: ['d8'], tipo: 'objetivo' }],
        },
        {
          san: 'Qd2 Bxe5',
          di: 'La dama se retira a d2. El alfil negro captura el peón de e5 y recupera algo de material.',
        },
        {
          san: 'O-O Nd6',
          di: 'Fischer enroca y pone su rey a salvo. El caballo negro sale de e8 a d6 y se une al juego.',
        },
        {
          san: 'Bf4 Nc4',
          di: 'El alfil blanco ataca al alfil de e5. El caballo negro da un salto a c4 y ataca a la dama blanca de d2.',
          hacer: [{ marcar: ['c4'], tipo: 'zona' }],
        },
        {
          san: 'Qe2 Bxf4',
          di: 'La dama se pone a salvo en e2 y ataca el caballo de c4. Reshevsky captura primero el alfil de f4.',
        },
        {
          san: 'Qxc4 Kg7',
          di: 'La dama blanca captura el caballo de c4. Las blancas tienen una dama poderosa y buen juego. El rey negro va a g7.',
        },
        {
          san: 'Ne4 Bc7',
          di: 'El caballo blanco salta al centro. El alfil negro vuelve a c7 para ponerse a salvo.',
        },
        {
          san: 'Nc5 Rf6',
          di: 'El caballo ataca a e6 y a b7. La torre negra baja a f6 para proteger la casilla e6. Las blancas siguen mejor.',
          hacer: [{ flecha: ['e4', 'c5'] }],
        },
        {
          san: 'c3 e5',
          di: 'Fischer da más firmeza a su centro con c3. Reshevsky empuja el peón a e5 para dar espacio a sus piezas.',
        },
        {
          san: 'Rad1 Nd8',
          di: 'La torre de a1 pasa a la columna d. El caballo negro va a d8, para defender a e6 y a f7.',
        },
        {
          san: 'Nd7 Rc6',
          di: 'El caballo blanco salta a d7: ataca a la torre de f6 y al peón de e5. La torre negra se aparta a c6.',
          hacer: [{ marcar: ['d7'], tipo: 'sol' }],
        },
        {
          san: 'Qh4 Re6',
          di: 'La dama ataca el peón de e7 desde h4. La torre negra va a e6 para protegerlo.',
          hacer: [{ flecha: ['c4', 'h4'] }, { marcar: ['e7'], tipo: 'objetivo' }],
        },
        {
          san: 'Nc5 Rf6',
          di: 'El caballo vuelve a c5 y ataca a la torre de e6. La torre negra se va a f6.',
        },
        {
          san: 'Ne4 Rf4',
          di: 'El caballo blanco ataca otra vez a la torre. La torre negra da un contraataque a la dama de h4.',
          hacer: [{ marcar: ['h4'], tipo: 'zona' }],
        },
        {
          san: 'Qxe7+ Rf7',
          di: '¡Qxe7+! La dama escapa del ataque y captura un peón con jaque. La torre negra se pone en f7 para parar el jaque. Las blancas están mucho mejor.',
          hacer: [{ marcar: ['e7'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c63-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqnrk1/pp1pppbp/6p1/n3P3/3N4/1BN1B3/PPP2PPP/R2QK2R w KQ - 1 10',
        objetivo: 'llega', pieza: 'b3', destino: 'f7', solucion: ['b3f7'],
        enunciado: 'Eres Fischer. Tu alfil de b3 puede capturar el peón de f7 con jaque. ¡Es una trampa!',
        explicacion: 'Bxf7+: entrega el alfil, pero prepara el golpe del caballo.',
        pistas: { 'no-cumple-objetivo': 'Lleva el alfil de b3 a f7.', 'pieza-no-corresponde': 'Usa el alfil de b3.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c63-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqnr2/pp1ppkbp/6p1/n3P3/3N4/2N1B3/PPP2PPP/R2QK2R w KQ - 0 11',
        objetivo: 'llega', pieza: 'd4', destino: 'e6', solucion: ['d4e6'],
        enunciado: 'El rey negro está en f7. Salta con el caballo de d4 y ataca a la dama.',
        explicacion: 'Ne6: si el peón captura, la dama blanca llega a d8 y gana la dama negra.',
        pistas: { 'no-cumple-objetivo': 'Lleva el caballo de d4 a e6.', 'pieza-no-corresponde': 'Usa el caballo de d4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c63-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bn4/ppb1p1kp/6p1/4p3/4Nr1Q/2P5/PP3PPP/3R1RK1 w - - 10 26',
        objetivo: 'llega', pieza: 'h4', destino: 'e7', solucion: ['h4e7'],
        enunciado: 'Tu dama de h4 está atacada por la torre. ¡Captura el peón de e7 con jaque!',
        explicacion: 'Qxe7+: la dama escapa, gana un peón y da jaque al rey.',
        pistas: { 'no-cumple-objetivo': 'Lleva la dama de h4 a e7.', 'pieza-no-corresponde': 'Usa la dama.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Fischer y Reshevsky!' },
  ],
};
