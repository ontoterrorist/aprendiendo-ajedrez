// Partida clásica 59: Mikhail Botvinnik – Paul Keres, Campeonato del Mundo de 1948 (torneo de La Haya y Moscú), ronda 10, 1948.03.25 (encabezado del PGN: "World Championship 18th", Site "The Hague/Moscow", Round "10"), 1-0 en 24 jugadas con mate.
// Elección documentada: en el torneo de 1948 hay varias partidas Botvinnik – Keres en la carpeta (rondas 10 y 20, y otra versión de 63 plies de una partida distinta con 1.c4 e6 2.Nc3 d5, sin cabecera de ronda).
// Me quedo con la de la ronda 10 porque (1) es la única que aparece también como ejercicio de ataque al rey en varios archivos de la carpeta (las posiciones tras 19...Qb8 y 20.Rg5 se repiten), lo que indica que es la más citada;
// (2) tiene solo 24 jugadas y termina en mate, ideal para verla entera; (3) enseña una idea clara: piezas que se juntan para atacar al rey (torre a g5, sacrificio en g7, caballo a h5 y dama a h6).
// La famosa en el sentido de "la más citada" es un criterio mío (no hay una fuente en la carpeta que lo diga con esas palabras): lo aviso en el informe.
// Fuentes de las jugadas: "Chapter 14. Dynamic Middlegame Plans (part VI).pgn" (curso de Toufighi; es la copia con cabecera completa, 47 plies, termina en 24.Qh6#), contrastada con otra copia de la carpeta
// (World Championship, The Hague/Moscow, 45 plies, mismas 23 primeras jugadas). Los comentarios de ese archivo NO se copiaron: las explicaciones son de Capi (originales, CC BY 4.0).
// Valoraciones con Stockfish (tools/evaluar.mjs): 18...Qf4 es un error (18...Qd8 era mejor); después de Rg5 las blancas ya ganan.
// Lleva el color del ganador: las blancas (lado 'w'), así que los ejercicios no necesitan voltear el tablero.

export default {
  id: 'c59',
  numero: 59,
  titulo: 'Botvinnik – Keres',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Botvinnik – Keres',
      texto: '1948, torneo por el título mundial. Una torre que salta a g5, un sacrificio y un mate de dama.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c59-linea',
      titulo: 'Todas las piezas contra el rey',
      cabecera: 'Botvinnik – Keres · Torneo mundial, La Haya y Moscú, 1948 (ronda 10)',
      lado: 'w',
      final: 'mate',
      intro: 'En el torneo mundial de 1948, Mikhail Botvinnik jugó con blancas contra Paul Keres y ganó en 24 jugadas, con mate. Fíjate cómo las piezas blancas se juntan, una a una, para atacar al rey negro.',
      pasos: [
        {
          san: 'd4 Nf6',
          di: 'Botvinnik abre con el peón de dama y Keres saca el caballo a f6. Los dos cuidan el centro y mantienen todas sus opciones abiertas.',
        },
        {
          san: 'c4 e6',
          di: 'El peón de c4 gana espacio. Keres juega e6: abre el camino de su alfil de f8 y prepara una defensa muy conocida.',
        },
        {
          san: 'Nc3 Bb4',
          di: 'El caballo sale a c3 y el alfil negro lo clava contra el rey. Es la marca de la Defensa Nimzo-India: las negras presionan el centro sin poner peones allí.',
          hacer: [{ flecha: ['b4', 'c3'] }],
        },
        {
          san: 'e3 O-O',
          di: 'El peón de e3 abre la diagonal del alfil de f1 y apoya el centro. Keres enroca y pone su rey a salvo.',
        },
        {
          san: 'a3 Bxc3+',
          di: 'a3 le pregunta al alfil qué quiere hacer. Keres lo cambia por el caballo, con jaque.',
        },
        {
          san: 'bxc3 Re8',
          di: 'El peón recupera: las blancas tienen dos peones en la columna c, pero también los dos alfiles. Keres pone la torre en e8 para apoyar el avance de su peón a e5.',
        },
        {
          san: 'Ne2 e5',
          di: 'El caballo blanco va a e2 y Keres avanza su peón a e5: ahora lucha por el centro con un peón. Cada bando intenta mandar en esas casillas.',
        },
        {
          san: 'Ng3 d6',
          di: 'Ng3 es un caballo para recordar: desde esta casilla podrá saltar a h5 contra el rey negro. Keres refuerza su peón de e5 con d6.',
          hacer: [{ marcar: ['h5'], tipo: 'objetivo' }],
        },
        {
          san: 'Be2 Nbd7',
          di: 'El alfil blanco sale a e2 para poder enrocar. Keres desarrolla su otro caballo a d7, que apoya el peón de e5.',
        },
        {
          san: 'O-O c5',
          di: 'Botvinnik enroca y su rey queda a salvo. Keres ataca el centro blanco con c5, quiere abrir líneas para sus piezas.',
        },
        {
          san: 'f3 cxd4',
          di: 'f3 sostiene el peón de e4 para que el centro blanco pueda avanzar. Keres captura en d4.',
        },
        {
          san: 'cxd4 Nb6',
          di: 'El peón recupera en d4 y las blancas vuelven a tener un centro fuerte. El caballo negro va a b6 y mira las casillas c4 y d5.',
        },
        {
          san: 'Bb2 exd4',
          di: 'El alfil se coloca en b2: apunta a la gran diagonal contra el rey negro. Keres captura el peón de d4.',
        },
        {
          san: 'e4 Be6',
          di: 'El peón de e4 se instala en el centro y deja a las blancas con mucho espacio. Keres desarrolla su alfil a e6.',
        },
        {
          san: 'Rc1 Re7',
          di: 'La torre de a1 pasa a la columna c, que es la que está más abierta. Keres lleva la torre a e7 para proteger su séptima fila.',
        },
        {
          san: 'Qxd4 Qc7',
          di: 'La dama blanca recupera el peón de d4 y se coloca en el centro, desde donde ve todo el tablero. Keres pone su dama frente a la torre de c1.',
        },
        {
          san: 'c5 dxc5',
          di: 'El peón de c5 abre la columna c y da paso a la torre. Keres lo captura.',
          hacer: [{ flecha: ['c4', 'c5'] }],
        },
        {
          san: 'Rxc5',
          di: 'La torre blanca recupera el peón y entra en el centro del tablero. Ahora está lista para un salto muy peligroso. Las negras tienen que decidir con cuidado.',
          variantes: [
            {
              nombre: 'Mejor era retirar la dama',
              san: 'Qd8 Qb4',
              di: 'Con Qd8 la dama se retira y las negras todavía pueden defenderse. Las blancas siguen mejor, pero la lucha sigue. Qf4, en cambio, fue un error.',
            },
          ],
        },
        {
          san: 'Qf4 Bc1',
          di: 'La dama negra sale a f4 y ataca el caballo de g3. Bc1 ataca la dama y la obliga a moverse otra vez: las blancas ganan tiempo.',
        },
        {
          san: 'Qb8 Rg5',
          di: '¡Rg5! La torre salta hacia el rey y ataca el peón de g7. Los atacantes de las blancas son muchos, y los defensores de las negras, pocos.',
          hacer: [{ flecha: ['c5', 'g5'] }, { marcar: ['g7'], tipo: 'objetivo' }],
        },
        {
          san: 'Nbd7 Rxg7+',
          di: '¡Sacrificio! La torre captura el peón de g7 con jaque. ¡Parece que regala una torre! Pero es parte del plan: mira lo que pasa después.',
          hacer: [{ flecha: ['g5', 'g7'] }],
        },
        {
          san: 'Kxg7 Nh5+',
          di: 'El rey captura la torre, y ahora el caballo de g3 salta a h5 con jaque: ¡era el caballo para recordar! Ataca al rey y al caballo de f6 al mismo tiempo.',
          hacer: [{ flecha: ['g3', 'h5'] }],
          variantes: [
            {
              nombre: 'Si Kh8 también pierden',
              san: 'Kh8 Bb2',
              di: 'Con Kh8 el rey tampoco se salva: Bb2 pone el alfil en la gran diagonal contra el rey, y las blancas siguen ganando.',
            },
          ],
        },
        {
          san: 'Kg6 Qe3',
          di: 'El rey se adelanta a g6, pero eso es peligroso. La dama blanca baja a e3 y amenaza dar mate en h6. ¿Podrán defenderse las negras?',
        },
        {
          san: 'Qe5 Qh6#',
          di: 'Qe5 no sirve: ¡Qh6 es mate! La dama, apoyada por el alfil de c1, da jaque, y el rey no tiene casillas para huir: f5 la vigila el peón de e4. ¡Victoria de Botvinnik!',
          hacer: [{ flecha: ['e3', 'h6'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c59-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rq4k1/pp2rppp/1n2bn2/2R5/3QP3/P4PN1/4B1PP/2B2RK1 w - - 3 20',
        objetivo: 'llega', pieza: 'c5', destino: 'g5', solucion: ['c5g5'],
        enunciado: 'Salta con tu torre hacia el rey negro: apunta al peón de g7 y prepara el golpe.',
        explicacion: 'Rg5! apunta a g7, y el caballo de g3 espera para saltar a h5.',
        pistas: { 'no-cumple-objetivo': 'La torre de c5 se mueve por la quinta fila hasta g5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c59-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rq6/pp1nrpkp/4bn2/8/3QP3/P4PN1/4B1PP/2B2RK1 w - - 0 22',
        objetivo: 'llega', pieza: 'g3', destino: 'h5', solucion: ['g3h5'],
        enunciado: 'Tras el sacrificio, el rey negro está en g7. Salta con tu caballo dando jaque.',
        explicacion: 'Nh5+ da jaque y ataca al caballo de f6: el ataque no se detiene.',
        pistas: { 'no-cumple-objetivo': 'El caballo de g3 salta a h5, y desde allí ataca al rey en g7.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c59-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r7/pp1nrp1p/4bnk1/4q2N/4P3/P3QP2/4B1PP/2B2RK1 w - - 4 24',
        objetivo: 'mate1', solucion: ['e3h6'],
        enunciado: 'El rey negro está en g6 y sus casillas están vigiladas. Da mate con tu dama en una jugada.',
        explicacion: 'Qh6#: el rey no tiene casillas y nadie puede capturar la dama.',
        pistas: { 'no-cumple-objetivo': 'La dama de e3 puede ir a h6 y dar mate al rey de g6.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Botvinnik y Keres!' },
  ],
};
