// Partida clásica 91: Topalov – Shirov, Linares 1998 (cabecera del PGN: "Linares", 1998.??.??, sin ronda), 0-1 en 53 jugadas. Defensa Grünfeld con 7.Bb5+.
// Elección documentada: entre las partidas Topalov–Shirov de 1998 en Linares el índice solo trae esta (la otra, de 13 plies, es un fragmento de final).
// Se enseñan las primeras 30 jugadas (hasta 30...Rd5): ahí se ve el golpe ...Nb4! que iguala una posición mala, y Shirov ganó luego el final de alfiles (53...Kb3 y abandono).
// Fuente de las jugadas: PGN de Eric (Everyman, Neil McDonald, "Break the Rules! - A Modern Look at Chess Strategy", 106 plies).
// Comprobaciones con Stockfish (prof. 18): en 24.e5 la jugada es la preferida del motor; tras 25...Nd5 las blancas tenían unos +4 y 26.Qf2 era lo mejor;
// después de 26.Bd2 Nb4! la posición queda igualada (0.00); 27.Qxa4 era lo mejor; 28...Bxe5 es casi lo mejor (0.07 contra 0.08, igualdad).
// Lleva el color del ganador: las negras (lado 'b'). Los ejercicios con jugada negra tienen los colores invertidos (blancas siempre al mover).
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c91',
  numero: 91,
  titulo: 'Topalov – Shirov',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Topalov – Shirov',
      texto: 'Linares, 1998. Un caballo que salta a b4 y le da vuelta a la partida.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c91-linea',
      titulo: 'El salto del caballo a b4',
      cabecera: 'Topalov – Shirov · Linares, 1998',
      lado: 'b',
      intro: 'Veselin Topalov llevó las blancas contra Alexei Shirov en Linares, 1998. Vemos las primeras 30 jugadas; después Shirov ganó en 53. Fíjate en cómo las negras buscan un golpe con el caballo.',
      pasos: [
        {
          san: 'd4 Nf6',
          di: 'Topalov abre con el peón de dama y Shirov saca el caballo a f6. Cada bando quiere sacar sus piezas rápido y pelear por el centro.',
        },
        {
          san: 'c4 g6',
          di: 'Las blancas ocupan más espacio con c4. Shirov prepara el alfil de g7 con g6: ese alfil apuntará al centro desde la esquina.',
        },
        {
          san: 'Nc3 d5',
          di: 'El caballo sale a c3 y las negras responden con d5: atacan de inmediato el peón de c4 y el centro blanco.',
        },
        {
          san: 'cxd5 Nxd5',
          di: 'Se cambian peones y el caballo negro toma el centro en d5. Las blancas ahora pueden atacarlo con e4.',
        },
        {
          san: 'e4 Nxc3',
          di: 'e4 echa al caballo de d5. Shirov lo cambia por el caballo de c3 antes de retirarse.',
        },
        {
          san: 'bxc3 Bg7',
          di: 'El peón recupera en c3: las blancas tienen ahora un gran centro de peones. Shirov coloca el alfil en g7, apuntando al peón de c3 y a la casilla d4.',
        },
        {
          san: 'Bb5+ c6',
          di: 'Jaque del alfil de b5. Shirov lo tapa con el peón de c6, que además vigila d5 y b5.',
        },
        {
          san: 'Ba4 O-O',
          di: 'El alfil se retira a a4 sin cambiarse. Shirov pone su rey a salvo con el enroque corto.',
        },
        {
          san: 'Ne2 Nd7',
          di: 'El caballo blanco sale a e2 para no estorbar al peón de f. El caballo negro va a d7, desde donde piensa en b6 y en apoyar un peón de e.',
        },
        {
          san: 'O-O e5',
          di: 'Topalov enroca. Shirov ataca el centro blanco con e5: quiere romper la cadena de peones de d4.',
        },
        {
          san: 'f3 Qe7',
          di: 'f3 protege el peón de e4. La dama negra va a e7 para apoyar la presión sobre el centro.',
        },
        {
          san: 'Be3 Rd8',
          di: 'El alfil sale a e3 y defiende d4. Shirov pone la torre en la columna d: así apunta al centro.',
        },
        {
          san: 'Qc2 Nb6',
          di: 'La dama blanca va a c2. El caballo negro regresa a b6, desde donde puede ir a c4, una casilla cómoda.',
        },
        {
          san: 'Bb3 Be6',
          di: 'El alfil de b3 vigila la diagonal hacia el rey negro. El alfil de e6 la tapa, y los dos alfiles se miran de frente.',
        },
        {
          san: 'Rad1 Nc4',
          di: 'La torre se pone en la columna d. El caballo negro se instala en c4: desde ahí molesta, aunque el alfil de b3 lo ataca.',
        },
        {
          san: 'Bc1 b5',
          di: 'Topalov retira el alfil a c1 y evita un cambio. Shirov empuja el peón de b: gana espacio y prepara más ataques por el lado de la dama.',
        },
        {
          san: 'f4 exd4',
          di: 'f4 prepara e5. Shirov no espera: cambia el peón de e5 por el de d4 para abrir líneas.',
        },
        {
          san: 'Nxd4 Bg4',
          di: 'El caballo blanco recupera y queda en d4, en medio del tablero. El alfil negro va a g4 y ataca a la torre de d1.',
        },
        {
          san: 'Rde1 Qc5',
          di: 'La torre sale del ataque. La dama negra va a c5, ahora presiona al caballo de d4 y al peón de c3.',
        },
        {
          san: 'Kh1 a5',
          di: 'Topalov pone el rey en h1, lejos de los jaques. Shirov hace avanzar el peón de a: quiere abrir la columna a.',
        },
        {
          san: 'h3 Bd7',
          di: 'h3 echa al alfil. Shirov lo retira a d7 y mantiene la cadena de peones de su lado del tablero.',
        },
        {
          san: 'a4 bxa4',
          di: 'Topalov juega a4 para abrir su flanco. Shirov captura el peón: las negras ya tienen un peón de más, aunque el alfil blanco se acerca a su ataque.',
          hacer: [{ marcar: ['a4'], tipo: 'zona' }],
        },
        {
          san: 'Ba2 Be8',
          di: 'El alfil blanco se coloca en a2 y apunta a c4 y f7. Shirov retira su alfil a e8 para proteger el peón de f7 y sigue con su caballo de c4.',
          hacer: [{ flecha: ['a2', 'c4'] }],
        },
        {
          san: 'e5 Nb6',
          di: 'e5 gana espacio y tapa con un peón la diagonal del alfil de g7. El caballo negro, atacado por el alfil de a2, retrocede a b6.',
          hacer: [{ marcar: ['e5'], tipo: 'zona' }],
        },
        {
          san: 'f5 Nd5',
          di: 'f5 amenaza el peón de g6. El caballo negro va al centro, a d5, y desde ahí prepara un salto a b4.',
          variantes: [
            {
              nombre: 'Mejor era Qf2',
              san: 'Qf2 Qxc3',
              di: 'Con Qf2 la dama sale de c2, donde un caballo podía atacarla. Para Stockfish las blancas seguían mucho mejor en esa posición.',
            },
          ],
        },
        {
          san: 'Bd2 Nb4',
          di: '¡El golpe de Shirov! El caballo salta a b4 y ataca a la vez la dama de c2 y el alfil de a2. Después de Bd2 las blancas pierden su ventaja: el programa ve la partida igual.',
          hacer: [{ flecha: ['d5', 'b4'] }, { marcar: ['c2', 'a2'], tipo: 'objetivo' }],
        },
        {
          san: 'Qxa4 Nxa2',
          di: 'La dama blanca se salva y captura un peón. El caballo negro captura el alfil de a2, la pieza que más molestaba.',
        },
        {
          san: 'Qxa2 Bxe5',
          di: 'La dama recupera la pieza. El alfil de g7 toma el peón de e5: las negras quedan con un peón más y con el alfil muy activo, aunque el programa ve la partida pareja.',
          hacer: [{ flecha: ['g7', 'e5'] }],
        },
        {
          san: 'fxg6 hxg6',
          di: 'Se abren las líneas del lado del rey negro. El peón de h7 recaptura en g6 y protege a su rey.',
        },
        {
          san: 'Bg5 Rd5',
          di: 'El alfil blanco ataca la torre de d8 desde g5. Shirov la lleva a d5, donde protege a su alfil de e5. Shirov ganó en 53 jugadas.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c91-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2rb1k1/5pbp/2p3p1/p1q5/p1nNPP2/2P4P/B1Q3P1/2B1RR1K w - - 2 24',
        objetivo: 'llega', destino: 'e5', pieza: 'e4', solucion: ['e4e5'],
        enunciado: 'El alfil de g7 ataca al caballo de d4. ¡Ayuda al caballo y gana espacio con un peón!',
        explicacion: 'e5 tapa la diagonal del alfil negro y gana espacio. Stockfish la elige.',
        pistas: { 'no-cumple-objetivo': 'El peón de e4 avanza un paso hacia e5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c91-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '4rr1k/b1qb2p1/2p4p/P2n4/P1QNpp2/2P3P1/5PBP/R2RB1K1 w - - 2 26',
        objetivo: 'llega', destino: 'b5', pieza: 'd4', solucion: ['d4b5'],
        enunciado: 'Colores cambiados: dos de tus piezas pueden ser atacadas por un caballo. ¡Salta a b5!',
        explicacion: 'Nb5 ataca a la dama y al alfil a la vez. Stockfish ve así la partida igualada.',
        pistas: { 'no-cumple-objetivo': 'Mueve el caballo de d4 a la casilla b5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c91-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '4rr1k/q2b2p1/2p4p/3n4/P1Q1pp2/2P3P1/5PBP/R2RB1K1 w - - 0 28',
        objetivo: 'llega', destino: 'e4', pieza: 'g2', solucion: ['g2e4'],
        enunciado: 'Colores cambiados: tu alfil de g2 puede recuperar un peón. ¡Captúralo!',
        explicacion: 'Bxe4 captura un peón y deja al alfil muy activo: la partida sigue pareja.',
        pistas: { 'no-cumple-objetivo': 'El alfil de g2 captura el peón de e4.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Topalov y Shirov!' },
  ],
};
