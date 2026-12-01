// Partida clásica 25: Steinitz – Anderssen, Londres 1866 (match), 1-0 en 53 jugadas. Gambito de rey: Steinitz juega sin enrocar y gana con piezas activas.
// Elección documentada: del match de 1866 (Steinitz ganó el match; las blancas fueron Steinitz en esta partida) me quedo con una partida de Steinitz con blancas
// y la lección muestra sus primeras 30 jugadas (la ventaja ya es clara). Dudas de cabecera (ver abajo).
// Fuente de las jugadas: Anderssen GameBase (PGN de Eric, carpeta Adolf Anderssen): "Steinitz, W. - Anderssen, Adolf | London m | 1866.??.?? | 1-0 | 105 plies"
// (última jugada 53.Qc3). Es la única copia de esta partida que encontré con las jugadas completas.
// DUDA: no pude confirmar con un segundo PGN el número de partida del match ni que sea la más famosa entre los dos. Hay otras Steinitz–Anderssen 1866 con
// la misma apertura (9.g3 Qe7 10.Nf2, 85 plies, y 10.Nc3 Be6 11.Bb3, 71 plies, ambas 1-0) y una 0-1 de 48 plies (immortal_games.pgn) cuyas copias
// discrepan en 11...Bd7/11...Bc8, por eso no la usé. Alternativa famosa con Steinitz de blancas: Steinitz – Anderssen, Viena 1873.
// La línea corta en 30...a6 y no declara final. Lleva el color del ganador: las blancas (lado 'w'). Ejercicios sin voltear.
// Comprobado con Stockfish (prof. 20): 21.Re1 (+2.7) y 23.Nb5 (+3.7) son las mejores; 30.Re6 es la única que mantiene la ventaja (+6.3; las demás, menos de +0.5);
// 17.e6 es buena pero 17.Re1 era mejor (+3.5).
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c25',
  numero: 25,
  titulo: 'Steinitz – Anderssen',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Steinitz – Anderssen',
      texto: 'Londres, 1866. Un rey que no enroca, un gambito y piezas que juegan todas juntas.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c25-linea',
      titulo: 'El gambito de rey de Steinitz',
      cabecera: 'Steinitz – Anderssen · Londres, 1866 (match)',
      lado: 'w',
      intro: 'En 1866, en Londres, Wilhelm Steinitz y Adolf Anderssen jugaron un match. En esta partida de gambito de rey, Steinitz llevó las blancas y ganó en 53 jugadas. Vemos las primeras 30.',
      pasos: [
        {
          san: 'e4 e5 f4 exf4',
          di: 'Steinitz abre con e4 y, tras e5, ofrece un peón con f4: el gambito de rey. Anderssen lo acepta y se lo come. Las blancas buscarán compensación con ataque y piezas activas.',
        },
        {
          san: 'Nf3 g5',
          di: 'El caballo sale a f3. Anderssen defiende su peón de f4 con g5 y se queda con un peón de más.',
        },
        {
          san: 'Bc4 g4',
          di: 'El alfil apunta a f7. Anderssen ataca el caballo de f3 con el peón de g4.',
        },
        {
          san: 'Ne5 Qh4+',
          di: 'El caballo salta a e5 y mira a f7 y a g4. Anderssen da jaque con la dama.',
          hacer: [{ flecha: ['e5', 'f7'] }, { flecha: ['e5', 'g4'] }],
        },
        {
          san: 'Kf1 Nh6',
          di: 'Steinitz no tapa el jaque con un peón: mueve el rey a f1 y ya no podrá enrocar. Anderssen protege el peón de g4 con el caballo.',
        },
        {
          san: 'd4 d6',
          di: 'd4 abre el camino del alfil de c1 y toma espacio en el centro. Anderssen ataca el caballo de e5 con el peón de d6.',
        },
        {
          san: 'Nd3 f3',
          di: 'El caballo retrocede a d3 y ataca el peón de f4. Anderssen empuja f3 para romper los peones que protegían al rey blanco.',
          hacer: [{ marcar: ['f3'], tipo: 'zona' }],
        },
        {
          san: 'g3 Qh3+',
          di: 'g3 ataca la dama con un peón. La dama negra da jaque desde h3.',
        },
        {
          san: 'Ke1 Qh5',
          di: 'El rey vuelve a e1. Anderssen retira la dama a h5, desde donde sigue vigilando al rey blanco.',
        },
        {
          san: 'Nc3 c6',
          di: 'Steinitz saca el otro caballo. Anderssen prepara d5 y se asegura el centro con c6.',
        },
        {
          san: 'Bd2 Qg6',
          di: 'El alfil de c1 sale a d2. La dama negra se coloca en g6 y ataca el caballo de d3.',
          hacer: [{ flecha: ['g6', 'd3'] }],
        },
        {
          san: 'Nf4 Qf6',
          di: 'El caballo se pone en f4 con ataque a la dama. Anderssen la lleva a f6.',
        },
        {
          san: 'Be3 Nd7',
          di: 'El alfil blanco se coloca en e3. Anderssen saca el caballo de b8 a d7.',
        },
        {
          san: 'Kf2 Ng8',
          di: 'Steinitz no enroca: pone su rey en f2, en medio de sus piezas. Anderssen retira el caballo a g8.',
        },
        {
          san: 'e5 Qe7',
          di: 'e5 ataca a la dama de f6 y al peón de d6. Anderssen pone la dama en e7.',
          hacer: [{ flecha: ['e5', 'f6'] }, { flecha: ['e5', 'd6'] }],
          variantes: [
            {
              nombre: 'Mejor era Re1',
              san: 'Re1 Nb6 exd6 Qxd6 d5',
              di: 'Stockfish prefería traer la torre a e1 y mantener todas las piezas apuntando al centro. Pero Steinitz elige una jugada más directa.',
            },
          ],
        },
        {
          san: 'e6 fxe6',
          di: 'e6 ofrece un peón para abrir líneas hacia el rey negro, que sigue en el centro. Anderssen lo toma con el peón de f7.',
          hacer: [{ marcar: ['e8'], tipo: 'zona' }],
        },
        {
          san: 'Nxe6 Ndf6',
          di: 'El caballo se come el peón de e6 y el rey negro queda aún más expuesto. Anderssen saca el caballo de d7 a f6.',
        },
        {
          san: 'Bf4 Bxe6',
          di: 'El alfil blanco sale a f4 y mira a d6. Anderssen toma el caballo con su alfil.',
        },
        {
          san: 'Bxe6 Kd8',
          di: 'El alfil blanco recupera en e6 y queda muy fuerte ahí. Anderssen no puede enrocar y mueve el rey a d8.',
        },
        {
          san: 'Re1 Qg7',
          di: '¡Re1! es la mejor jugada: la torre sube a la columna e, detrás del alfil de e6, y todas las piezas blancas trabajan juntas. Anderssen coloca la dama en g7.',
          hacer: [{ flecha: ['h1', 'e1'] }],
        },
        {
          san: 'd5 c5',
          di: 'd5 protege el alfil de e6 con un peón, así nadie lo echa fácilmente. Anderssen responde con c5.',
          hacer: [{ marcar: ['e6'], tipo: 'luz' }],
        },
        {
          san: 'Nb5 Ne8',
          di: '¡Nb5! La mejor jugada: el caballo ataca el peón de d6 y los de a7 y c7. Anderssen defiende d6 con el caballo de e8.',
          hacer: [{ flecha: ['b5', 'd6'] }, { flecha: ['b5', 'a7'] }],
        },
        {
          san: 'Qd2 Ngf6',
          di: 'La dama blanca sale a d2 y prepara Qa5+. Anderssen devuelve el caballo a f6.',
        },
        {
          san: 'Qa5+ b6',
          di: 'Qa5+ da jaque. Anderssen contesta con el peón de b6, que ataca a la dama.',
        },
        {
          san: 'Qa4 Qb7',
          di: 'La dama se va a a4, detrás del caballo de b5. Anderssen pone la suya en b7.',
        },
        {
          san: 'Bg5 Be7',
          di: 'El alfil sube a g5 y ataca el caballo de f6. Anderssen lo defiende con el alfil de e7.',
        },
        {
          san: 'Bf7 Qd7',
          di: 'El alfil blanco salta a f7 y ataca el caballo de e8. Anderssen pone la dama en d7.',
        },
        {
          san: 'Bxe8 Rxe8',
          di: 'El alfil se cambia por el caballo de e8 y la torre negra recupera.',
        },
        {
          san: 'Re6 a6',
          di: '¡Re6! es la única jugada que mantiene la gran ventaja, según Stockfish: la torre está protegida por el peón de d5 y ataca el caballo de f6 y el peón de d6. Steinitz ganó la partida en 53 jugadas.',
          hacer: [{ flecha: ['e6', 'f6'] }, { flecha: ['e6', 'd6'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c25-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2k1bnr/pp2q2p/2ppBn2/8/3P1Bp1/2N2pP1/PPP2K1P/R2Q3R w - - 1 21',
        objetivo: 'llega', pieza: 'h1', destino: 'e1', solucion: ['h1e1'],
        enunciado: 'El rey negro no ha podido enrocar. Pon una torre en la columna e, detrás de tu alfil.',
        explicacion: 'Re1 pone la torre a jugar y apoya al alfil de e6. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'La torre de h1 va por la primera fila hasta e1.', 'pieza-no-corresponde': 'Usa la torre de h1.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c25-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2k1bnr/pp4qp/3pBn2/2pP4/5Bp1/2N2pP1/PPP2K1P/R2QR3 w - - 0 23',
        objetivo: 'llega', pieza: 'c3', destino: 'b5', solucion: ['c3b5'],
        enunciado: 'Tu caballo de c3 puede saltar a una casilla desde donde ataca el peón de d6 y los peones de a7 y c7.',
        explicacion: 'Nb5! mira a d6, a7 y c7 y obliga a las negras a defenderse. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'El caballo de c3 salta a b5.', 'pieza-no-corresponde': 'Usa el caballo de c3.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c25-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2kr3/p2qb2p/1p1p1n2/1NpP2B1/Q5p1/5pP1/PPP2K1P/R3R3 w - - 0 30',
        objetivo: 'llega', pieza: 'e1', destino: 'e6', solucion: ['e1e6'],
        enunciado: 'Tu torre de e1 puede subir a e6, protegida por tu peón de d5. ¡Es la única jugada fuerte!',
        explicacion: 'Re6 ataca el caballo de f6 y el peón de d6, y mantiene la gran ventaja.',
        pistas: { 'no-cumple-objetivo': 'La torre de e1 sube por la columna e hasta e6.', 'pieza-no-corresponde': 'Usa la torre de e1.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Steinitz y Anderssen!' },
  ],
};
