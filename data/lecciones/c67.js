// Partida clásica 67: Robert J. Fischer – Pal Benko, Campeonato de EE. UU., Nueva York 1963 (PGN: "USA Championship, New York", fecha 1963.??.??), 1-0 en 21 jugadas. Una defensa en que las negras dejan el centro a las blancas (con fianchetto de alfil en g7).
// Elección documentada: de las varias partidas Fischer – Benko del índice (1959, 1963, 1965...) se eligió la de 1963: es corta, completa y tiene una idea clara para niños: un ataque contra el rey con la dama y una torre que entra en f6.
// Fuente de las jugadas: "Fischer - Move by Move" (Everyman 2015, Cyrus Lakdawala), PGN con las 21 jugadas (acaba en 21.Ne2 con resultado 1-0, o sea, las negras se rindieron). Las mismas jugadas aparecen en otros archivos de la colección
// (fragmentos tácticos "ABC Tactics: Challenging - 138 Fischer vs Benko (1963)", "Robert the Eleventh" y otros, con 19.Rf6 Kg8 20.e5 h6 21.Ne2).
// Lleva el color del ganador: las blancas (lado 'w'). La línea es la partida completa (21 pasos).
// Valoraciones con Stockfish (prof. 16): 11.f5 muy fuerte (+0,87, empatada casi con 11.g3 +0,81); 19.Rf6 mejor (+6,44; si las negras toman con 19...Bxf6 hay mate en 4 con 20.e5); 20.e5 mejor (+6,68).
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c67',
  numero: 67,
  titulo: 'Fischer – Benko',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Fischer – Benko',
      texto: 'Nueva York, 1963. Una torre entra en f6 y el rey negro queda sin salida.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c67-linea',
      titulo: 'Un ataque rapidísimo',
      cabecera: 'Fischer – Benko · Nueva York, 1963',
      lado: 'w',
      final: 'abandono',
      intro: 'Nueva York, 1963: Robert Fischer jugó con blancas contra Pal Benko en el Campeonato de Estados Unidos. Las negras dejaron el centro a las blancas. Fíjate cómo Fischer abre columnas y ataca al rey en solo 21 jugadas.',
      pasos: [
        {
          san: 'e4 g6',
          di: 'Fischer abre con el peón de rey y ocupa el centro. Benko prepara el alfil para jugarlo en g7 y vigilar el centro desde lejos.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }],
        },
        {
          san: 'd4 Bg7',
          di: 'Las blancas ponen dos peones en el centro. El alfil negro sale a g7 y mira por la diagonal grande hacia las blancas.',
        },
        {
          san: 'Nc3 d6',
          di: 'El caballo sale hacia el centro. Benko pone un peón en d6: cuida e5 y deja libre el alfil de c8.',
        },
        {
          san: 'f4 Nf6',
          di: 'Fischer avanza también el peón de f: tiene tres peones en el centro y se prepara para atacar. El caballo negro sale a f6 y presiona e4.',
          hacer: [{ marcar: ['f4'], tipo: 'zona' }],
        },
        {
          san: 'Nf3 O-O',
          di: 'El caballo del rey sale a f3. Benko enroca: su rey se pone a salvo, pero detrás de su peón de g6.',
        },
        {
          san: 'Bd3 Bg4',
          di: 'El alfil blanco sale a d3, mirando hacia el rey rival. El alfil negro clava el caballo de f3 contra la dama.',
        },
        {
          san: 'h3 Bxf3',
          di: 'El peón de h3 le pregunta al alfil adónde va. Benko toma el caballo de f3 con su alfil.',
        },
        {
          san: 'Qxf3 Nc6',
          di: 'La dama recupera en f3 y se instala cerca del centro. El caballo negro sale a c6, presionando el peón de d4.',
        },
        {
          san: 'Be3 e5',
          di: 'El alfil de c1 sale a e3 y cuida d4. Benko empuja su peón a e5 para romper el centro blanco.',
        },
        {
          san: 'dxe5 dxe5',
          di: 'Fischer toma en e5 y el peón negro toma de vuelta. Se abre la columna d, y los dos bandos se miran de frente.',
        },
        {
          san: 'f5 gxf5',
          di: '¡El peón avanza a f5! Quiere abrir la columna f y debilitar el escudo de peones del rey negro. Benko lo captura.',
          hacer: [{ flecha: ['f4', 'f5'] }],
        },
        {
          san: 'Qxf5 Nd4',
          di: 'La dama toma en f5 y ahora mira hacia el rey negro. El caballo de Benko salta a d4 y ataca a la dama.',
          hacer: [{ marcar: ['f5'], tipo: 'sol' }],
        },
        {
          san: 'Qf2 Ne8',
          di: 'La dama se retira a f2 y sigue vigilando la columna f. El caballo negro vuelve a e8 para proteger al rey.',
        },
        {
          san: 'O-O Nd6',
          di: 'Fischer enroca: así su torre queda en la columna f. El caballo negro se instala en d6, protegiendo f7.',
        },
        {
          san: 'Qg3 Kh8',
          di: 'La dama sube a g3 y apunta a g7. Benko quita el rey de la diagonal con Kh8.',
        },
        {
          san: 'Qg4 c6',
          di: 'La dama pasa a g4, siempre cerca del rey enemigo. Benko juega c6 para dar espacio a su dama.',
        },
        {
          san: 'Qh5 Qe8',
          di: 'La dama blanca llega a h5 y ataca al rey negro. Benko pone su dama en e8 para defender.',
          hacer: [{ marcar: ['h5'], tipo: 'sol' }],
        },
        {
          san: 'Bxd4 exd4',
          di: 'Fischer cambia su alfil por el caballo de d4, el defensor negro más activo. Benko recupera con el peón, y las blancas quedan con las piezas listas para atacar.',
        },
        {
          san: 'Rf6',
          di: '¡La torre se mete en f6! Si las negras la toman con el alfil, e5 y las blancas dan mate en pocas jugadas (miremos la variante).',
          hacer: [{ marcar: ['f6'], tipo: 'sol' }],
          variantes: [
            {
              nombre: 'Si toman la torre',
              san: 'Bxf6 e5 Ne4 Bxe4 h6 Qxh6+ Kg8 Qh7#',
              di: 'Si las negras capturan la torre con el alfil, e5 cambia todo. Después de Bxe4 y h6, la dama da mate en h7.',
            },
          ],
        },
        {
          san: 'Kg8 e5',
          di: 'El rey negro vuelve a g8. El peón de e5 protege la torre de f6 y ataca al caballo de d6. Hay muchas amenazas a la vez.',
          hacer: [{ flecha: ['e4', 'e5'] }],
        },
        {
          san: 'h6 Ne2',
          di: 'Benko juega h6 para darle aire a su rey. Fischer lleva el caballo a e2, y la amenaza de Qxh6 es muy fuerte. Las negras se rindieron.',
          variantes: [
            {
              nombre: 'Y si toman ahora la torre',
              san: 'Bxf6 Qxh6 Bg7 Qh7#',
              di: 'Si las negras toman la torre, la dama captura en h6 y, tras Bg7, da mate en h7 con el apoyo del alfil de d3.',
            },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c67-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2q1rk1/ppp2pbp/2n2np1/4p3/4PP2/2NBBQ1P/PPP3P1/R3K2R w KQ - 0 11',
        objetivo: 'llega', pieza: 'f4', destino: 'f5', solucion: ['f4f5'],
        enunciado: 'Eres Fischer. Quieres abrir la columna f contra el rey. ¡Avanza el peón de f4!',
        explicacion: 'f5: el peón quiere abrir la columna f. Es una jugada muy fuerte.',
        pistas: { 'no-cumple-objetivo': 'Mueve el peón de f4 una casilla hacia adelante.', 'pieza-no-corresponde': 'Usa el peón de la columna f.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c67-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r3qr1k/pp3pbp/2pn4/7Q/3pP3/2NB3P/PPP3P1/R4RK1 w - - 0 19',
        objetivo: 'llega', pieza: 'f1', destino: 'f6', solucion: ['f1f6'],
        enunciado: 'Tu dama ya ataca al rey. ¡Lleva la torre de f1 a f6!',
        explicacion: 'Rf6: la torre entra con una amenaza enorme. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'Sube la torre de f1 por la columna f hasta f6.', 'pieza-no-corresponde': 'Usa la torre de la columna f.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c67-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r3qrk1/pp3pbp/2pn1R2/7Q/3pP3/2NB3P/PPP3P1/R5K1 w - - 2 20',
        objetivo: 'llega', pieza: 'e4', destino: 'e5', solucion: ['e4e5'],
        enunciado: 'Protege tu torre de f6 y ataca al caballo de d6 con un solo movimiento.',
        explicacion: 'e5: el peón protege la torre y ataca al caballo. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'Avanza el peón de e4 una casilla.', 'pieza-no-corresponde': 'Usa el peón de la columna e.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Fischer y Benko!' },
  ],
};
