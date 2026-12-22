// Partida clásica 78: Robert J. Fischer – Bent Larsen, Candidatos (semifinal), Denver 1971, 5.ª partida del match (18 de julio de 1971), 1-0. Siciliana con un ataque en el flanco de rey y un golpe táctico en el centro del tablero.
// Elección documentada: el match Fischer – Larsen tiene varias partidas en el índice (con Fischer de blancas: 6 de julio, la Siciliana de Kasparov "My Great Predecessors 4" con 9.f4, y la del 18 de julio). Se eligió la del 18 de julio (Lichess la lista como ronda 5, "Candidates sf1", Denver)
// porque tiene ideas claras: el peón de f que se lanza (11.f5), la torre que sube por la tercera fila y un golpe con el alfil (20.Bxd5) seguido de una combinación de torres.
// Fuentes: PGN de "Learn from Fischer" (Marin, 2020; 46 jugadas) con 13.Qd3; el PGN "1971 Candidates Matches" del índice trae 13.Qf3, pero la base de partidas de maestros de Lichess (id 2yjyfdNR, Denver 1971.07.18, ronda 5)
// confirma 13.Qd3 y el resto del arranque; se usó esa versión. Se muestran las primeras 25 jugadas (hasta 25...Bc7); la lección no cubre el final, que se omite sin 'final'.
// Lleva el color del ganador: las blancas (lado 'w').
// Valoraciones con Stockfish (prof. 16): 11.f5 casi igual que las dos primeras (+0,22 frente a +0,33); 20.Bxd5 mejor (+0,04 frente a -0,58); 21.Rxe6 mejor (+0,67 frente a -0,55); 23.Rxb7 mejor (+0,45 frente a -2,1).
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c78',
  numero: 78,
  titulo: 'Fischer – Larsen',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Fischer – Larsen',
      texto: 'Denver, 1971. Un peón que se lanza al ataque y una torre que cambia la partida.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c78-linea',
      titulo: 'Peón al ataque, torre al rescate',
      cabecera: 'Fischer – Larsen · Denver, 1971',
      lado: 'w',
      intro: 'Denver, 1971: Robert Fischer jugó con blancas contra Bent Larsen en las semifinales de Candidatos y ganó. Vemos las primeras 25 jugadas: una Siciliana donde las blancas lanzan un peón al ataque.',
      pasos: [
        {
          san: 'e4 c5',
          di: 'Fischer abre con el peón de e y Larsen contesta c5, la Defensa Siciliana: las negras pelean por el centro desde un lado.',
        },
        {
          san: 'Nf3 d6',
          di: 'El caballo sale a f3 y vigila el centro. Larsen apoya con d6 el avance de sus piezas.',
        },
        {
          san: 'd4 cxd4',
          di: 'Fischer abre el centro con d4 y Larsen captura. La Siciliana siempre cambia el peón de c por el de d.',
        },
        {
          san: 'Nxd4 Nf6',
          di: 'El caballo blanco recupera el peón y queda en el centro. Larsen saca el suyo a f6 y ataca el peón de e4.',
          hacer: [{ flecha: ['f6', 'e4'] }],
        },
        {
          san: 'Nc3 Nc6',
          di: 'El caballo de c3 protege el peón de e4. Larsen pone un caballo en c6 que mira al de d4.',
        },
        {
          san: 'Bc4 e6',
          di: 'El alfil blanco sale a c4 y apunta a la casilla f7. Larsen juega e6 y abre camino a su alfil.',
        },
        {
          san: 'Bb3 Be7',
          di: 'El alfil se aparta a b3, desde donde sigue vigilando la diagonal. Larsen saca su alfil a e7 para poder enrocar.',
        },
        {
          san: 'Be3 O-O',
          di: 'Be3 protege el caballo de d4 y prepara el ataque. Larsen enroca: el rey ya está a salvo detrás de sus peones.',
        },
        {
          san: 'O-O Bd7',
          di: 'Fischer también enroca. Las dos torres ya se miran desde lejos y el alfil de c8 sale a d7.',
        },
        {
          san: 'f4 Qc8',
          di: 'Fischer avanza el peón de f para ganar espacio y abrir la columna f. Larsen coloca la dama en c8, conectando sus torres.',
          hacer: [{ marcar: ['f4'], tipo: 'sol' }],
        },
        {
          san: 'f5 Nxd4',
          di: 'El peón avanza otra vez y ataca la casilla e6: quiere abrir líneas frente al rey rival. Larsen cambia caballos.',
          hacer: [{ flecha: ['f4', 'f5'] }],
        },
        {
          san: 'Bxd4 exf5',
          di: 'El alfil blanco recupera en d4 y mira hacia g7. Larsen captura el peón de f5.',
        },
        {
          san: 'Qd3 fxe4',
          di: 'La dama sale a d3, protege el peón de e4 y mira hacia f5. Larsen captura en e4 con su peón.',
        },
        {
          san: 'Nxe4 Nxe4',
          di: 'El caballo blanco recupera el peón en e4. Larsen cambia caballos.',
        },
        {
          san: 'Qxe4 Be6',
          di: 'La dama blanca recupera en e4 y queda en el centro. El alfil negro sale a e6 y tapa la columna e: así la dama no ataca al alfil de e7.',
        },
        {
          san: 'Rf3 Qc6',
          di: 'La torre sube a f3: desde allí puede ir a g3 o a h3, contra el rey. Larsen ofrece cambiar damas con Qc6.',
          hacer: [{ flecha: ['f1', 'f3'] }],
        },
        {
          san: 'Re1 Qxe4',
          di: 'La otra torre va a e1, junto a la dama. Larsen acepta el cambio de damas.',
        },
        {
          san: 'Rxe4 d5',
          di: 'Una torre blanca recupera en e4. Larsen empuja d5 para liberar su juego y echar la torre de e4.',
          hacer: [{ marcar: ['d5'], tipo: 'zona' }],
        },
        {
          san: 'Rg3 g6',
          di: 'La torre de f3 pasa a g3 y apunta a g7. Con el alfil de d4 en la misma diagonal, hay amenaza. Larsen juega g6 para defenderse.',
          hacer: [{ flecha: ['g3', 'g7'] }],
        },
        {
          san: 'Bxd5 Bd6',
          di: 'Fischer captura el peón de d5. Es la mejor jugada. Larsen responde con el alfil a d6, que ataca la torre de g3.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'Rxe6 Bxg3',
          di: 'La torre captura el alfil de e6, protegida por el alfil de d5. Larsen se lleva la torre de g3: las blancas dieron una torre por un alfil.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }],
        },
        {
          san: 'Re7 Bd6',
          di: 'La torre llega a e7, la séptima fila, atacando b7 y f7. Larsen la ataca con el alfil, que vuelve a d6.',
          hacer: [{ marcar: ['e7'], tipo: 'sol' }],
        },
        {
          san: 'Rxb7 Rac8',
          di: 'La torre captura el peón de b7. Las blancas dieron una torre por un alfil, pero tienen dos alfiles activos y un peón más. Larsen pone una torre en c8.',
          hacer: [{ marcar: ['b7'], tipo: 'sol' }],
        },
        {
          san: 'c4 a5',
          di: 'El peón de c4 protege al alfil de d5 y cierra la columna c a la torre negra. Larsen empuja a5 para ganar espacio.',
        },
        {
          san: 'Ra7 Bc7',
          di: 'La torre se va a a7 y ataca el peón de a5, otra vez en la séptima fila. Larsen pone el alfil en c7, una casilla segura.',
          hacer: [{ marcar: ['a7'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c78-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1q2rk1/pp1bbppp/2nppn2/8/3NPP2/1BN1B3/PPP3PP/R2Q1RK1 w - - 1 11',
        objetivo: 'llega', pieza: 'f4', destino: 'f5', solucion: ['f4f5'],
        enunciado: 'Eres Fischer. Lanza el peón de f un paso más, para abrir líneas contra el rey.',
        explicacion: 'f5: el peón ataca la casilla e6 y abre la columna f para las torres.',
        pistas: { 'no-cumple-objetivo': 'Avanza una casilla el peón de f4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c78-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r4rk1/pp2bp1p/4b1p1/3p4/3BR3/1B4R1/PPP3PP/6K1 w - - 0 20',
        objetivo: 'captura', destino: 'd5', solucion: ['b3d5'],
        enunciado: 'Tu alfil de b3 puede capturar el peón de d5. ¡Hazlo!',
        explicacion: 'Bxd5: gana un peón y si capturan, Rxe7 cambia las cosas. Es la mejor.',
        pistas: { 'no-cumple-objetivo': 'Captura el peón de d5 con el alfil de b3.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c78-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r4rk1/pp3p1p/3bb1p1/3B4/3BR3/6R1/PPP3PP/6K1 w - - 1 21',
        objetivo: 'llega', pieza: 'e4', destino: 'e6', solucion: ['e4e6'],
        enunciado: 'Tu torre de e4 puede capturar el alfil de e6. Aunque atacan tu otra torre, ¡hazlo!',
        explicacion: 'Rxe6: la torre se lleva el alfil y luego va a la séptima fila.',
        pistas: { 'no-cumple-objetivo': 'Lleva la torre de e4 a e6, capturando el alfil.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Fischer y Larsen!' },
  ],
};
