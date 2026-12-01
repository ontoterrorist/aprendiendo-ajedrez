// Partida clásica 57: Alexander Alekhine – Max Euwe, match por el título mundial, 1937 (encabezado del PGN: "16th World Championship", Leiden, ronda 8, 1937.10.21), 1-0 en 26 jugadas.
// Elección documentada: el match de 1937 tiene 25 partidas; no hay una fuente en la carpeta que diga cuál es "la más célebre", así que elijo con criterio didáctico (decisión de autor, a revisar si Eric prefiere otra):
// (1) es una partida completa de solo 26 jugadas (la mayoría de las victorias de Alekhine en ese match pasan de 40), ideal para repasarla entera;
// (2) tiene una idea que un niño recuerda: el rey negro no logra enrocar y las piezas negras quedan lejos de él, hasta que Ba6 y Rc7 lo aprovechan;
// (3) el PGN de la carpeta trae la cabecera completa (evento, lugar, ronda, fecha) y coincide con el id de ECO E34 (Nimzo-India con 4.Qc2).
// Descarté la partida de la ronda 1 (1937.10.07, 41 jugadas) y las de más de 40 jugadas por largas.
// Fuente de las jugadas: "1937 World Championship.pgn" (Mega Training Pack, "World Championships Matches 1896 to 2012"), buscada con tools/buscar-partida.mjs (51 plies; la última jugada es 26.Rxa7).
// Las jugadas son las del PGN; las valoraciones ("error", "gana") se comprobaron con Stockfish (tools/evaluar.mjs). Las explicaciones son de Capi (originales, CC BY 4.0).
// Lleva el color del ganador: las blancas (lado 'w'), así que los ejercicios no necesitan voltear el tablero.

export default {
  id: 'c57',
  numero: 57,
  titulo: 'Alekhine – Euwe',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Alekhine – Euwe',
      texto: '1937, match por el título mundial. Un rey que nunca puede enrocar y un alfil que entra por sorpresa.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c57-linea',
      titulo: 'El rey atrapado en el centro',
      cabecera: 'Alekhine – Euwe · Match por el título mundial, 1937 (ronda 8)',
      lado: 'w',
      final: 'abandono',
      intro: 'Match por el título mundial de 1937. Alekhine lleva las blancas y gana en 26 jugadas. Fíjate en dos cosas: el rey negro nunca logra enrocar y varias piezas negras quedan lejos de él. ¡Alekhine lo aprovecha!',
      pasos: [
        {
          san: 'd4 Nf6',
          di: 'Alekhine abre con el peón de dama y Euwe saca el caballo a f6. Los dos cuidan el centro con calma. El comienzo es tranquilo, pero la partida se pondrá interesante.',
        },
        {
          san: 'c4 e6',
          di: 'El peón de c4 gana espacio en el centro. Euwe contesta con e6: abre el camino de su alfil de f8 y prepara una jugada muy conocida.',
        },
        {
          san: 'Nc3 Bb4',
          di: 'El caballo sale a c3 y el alfil negro lo clava contra el rey. Es la marca de la Defensa Nimzo-India: las negras presionan el centro con una pieza, sin poner peones allí.',
          hacer: [{ flecha: ['b4', 'c3'] }],
        },
        {
          san: 'Qc2 d5',
          di: 'La dama protege a c3: si el alfil lo captura, las blancas recuperan con la dama y no estropean sus peones. Euwe planta un peón en el centro con d5.',
        },
        {
          san: 'cxd5 Qxd5',
          di: 'Se cambian peones y Euwe saca pronto su dama a d5. Una dama tan temprano en el centro luce fuerte, pero se vuelve un blanco fácil de atacar.',
        },
        {
          san: 'e3 c5',
          di: 'e3 abre la diagonal del alfil de f1. Euwe ataca el centro blanco con c5: quiere deshacerse del peón de d4.',
        },
        {
          san: 'a3 Bxc3+',
          di: 'a3 le pregunta al alfil qué piensa hacer. Euwe lo cambia por el caballo, con jaque.',
        },
        {
          san: 'bxc3 Nbd7',
          di: 'El peón recupera. Las blancas quedan con dos peones en la columna c, pero tienen un centro fuerte y los dos alfiles. Euwe saca su otro caballo a d7.',
        },
        {
          san: 'f3 cxd4',
          di: 'f3 cuida la casilla e4: así el peón podrá avanzar al centro y echar a la dama. Euwe captura en d4 y abre el juego.',
        },
        {
          san: 'cxd4 Nb6',
          di: 'El peón recupera y las blancas vuelven a tener un peón fuerte en d4. El caballo negro va a b6 y mira las casillas c4 y d5.',
        },
        {
          san: 'Ne2 Bd7',
          di: 'El caballo blanco se prepara para saltar a f4, desde donde atacará a la dama. Euwe saca su alfil a d7 y sigue desarrollando sus piezas.',
        },
        {
          san: 'Nf4 Qd6',
          di: '¡Nf4 ataca la dama y la hace retirarse! Cada vez que atacas una pieza y ella debe huir, ganas un tiempo para traer más piezas al juego.',
          hacer: [{ flecha: ['f4', 'd5'] }],
        },
        {
          san: 'Bd2 Rc8',
          di: 'El alfil sale a d2 y desde ahí podrá ir a b4. Euwe pone su torre en la columna c, frente a la dama blanca: la columna está abierta y la torre la ataca.',
        },
        {
          san: 'Qb2 Nfd5',
          di: 'La dama se quita de la columna c y mira desde lejos el caballo de b6. El caballo negro salta al centro, a d5, y ataca el caballo blanco de f4.',
        },
        {
          san: 'Nxd5 exd5',
          di: 'Se cambian los caballos. Las negras tienen ahora un peón en d5, pero su rey sigue en e8 sin haber enrocado. Eso será importante.',
        },
        {
          san: 'Bb4 Qe6',
          di: 'Bb4 ataca la dama de d6. Al retirarse la dama, el alfil queda mirando f8: Euwe ya no puede enrocar corto. ¡Su rey se queda atrapado en el centro!',
          hacer: [{ flecha: ['b4', 'f8'] }, { marcar: ['f8'], tipo: 'x' }],
        },
        {
          san: 'Kf2 Na4',
          di: 'El rey blanco se pone a salvo en f2. El caballo negro ataca la dama de b2... pero mira dónde quedó: en el borde del tablero, lejos de su rey.',
        },
        {
          san: 'Qd2',
          di: 'La dama se aparta del caballo y apoya al alfil de b4. Las piezas blancas están muy bien colocadas; las negras, con el rey sin casa y un caballo en el borde, sufren.',
          variantes: [
            {
              nombre: 'Mejor era ...f5',
              san: 'f5 Bd3',
              di: 'Con ...f5 las negras habrían podido sacar el rey a f7 y aguantar. Las blancas seguirían mejor, pero con una ventaja pequeña. Fue la mejor defensa.',
            },
          ],
        },
        {
          san: 'b6 Ba6',
          di: 'Euwe juega b6, pero ese peón era el que vigilaba la casilla a6. ¡Ba6! El alfil entra por esa casilla y ataca la torre de c8. Ya las blancas están ganando.',
          hacer: [{ flecha: ['f1', 'a6'] }, { marcar: ['c8'], tipo: 'objetivo' }],
        },
        {
          san: 'Rb8 e4',
          di: 'La torre huye a b8. Ahora e4 abre el centro: el peón ataca al de d5 y las líneas se abren justo donde está el rey negro, que sigue en e8.',
        },
        {
          san: 'b5 Qf4',
          di: 'Euwe avanza el peón de b. Qf4 ataca la torre de b8 por la diagonal: otra vez las piezas negras tienen que correr de un lado a otro.',
          hacer: [{ flecha: ['f4', 'b8'] }],
        },
        {
          san: 'Rb6 exd5',
          di: 'La torre se pone a salvo en b6. Las blancas capturan en d5 y el peón ataca la dama negra de e6. Se abre la columna e contra el rey.',
        },
        {
          san: 'Qxd5 Rhe1+',
          di: 'La dama negra captura el peón, pero deja libre la columna e. ¡Rhe1+! Jaque con la torre, sin nada en medio: el rey negro sigue sin casa.',
        },
        {
          san: 'Be6 Rac1',
          di: 'El alfil se mete en e6 para tapar el jaque. Las blancas traen la otra torre a la columna c: ahora todas sus piezas participan en el ataque.',
        },
        {
          san: 'f6 Rc7',
          di: 'Rc7: la torre entra en la séptima fila, la de los peones negros, y se acerca al rey. Es una casilla muy incómoda para el rival, y la dama la protege desde f4.',
          hacer: [{ flecha: ['c1', 'c7'] }],
        },
        {
          san: 'Kd8 Rxa7',
          di: 'El rey negro intenta huir a d8, pero Rxa7 se lleva otro peón y las blancas siguen con todas las piezas activas. Las negras ya no tienen defensa: ¡victoria de Alekhine!',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c57-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r3k2r/pp1b1ppp/1n2pn2/3q4/3P4/P3PP2/2Q1N1PP/R1B1KB1R w KQkq - 3 12',
        objetivo: 'llega', pieza: 'e2', destino: 'f4', solucion: ['e2f4'],
        enunciado: 'Tu caballo de e2 puede saltar a una casilla desde donde ataca la dama negra. ¡Búscala!',
        explicacion: 'Nf4 ataca la dama de d5 y la obliga a retirarse: ¡ganas un tiempo!',
        pistas: { 'no-cumple-objetivo': 'Lleva el caballo a f4: desde ahí mira la dama de d5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c57-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '2r1k2r/p2b1ppp/1p2q3/3p4/nB1P4/P3PP2/3Q1KPP/R4B1R w k - 0 19',
        objetivo: 'llega', pieza: 'f1', destino: 'a6', solucion: ['f1a6'],
        enunciado: 'Las negras acaban de jugar b6. Mira la diagonal de tu alfil de f1: puedes atacar una torre.',
        explicacion: 'Ba6! entra por la casilla que el peón b7 ya no vigila y ataca la torre de c8.',
        pistas: { 'no-cumple-objetivo': 'El alfil de f1 recorre la diagonal hasta a6, y desde allí ataca la torre de c8.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c57-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '4k2r/p5pp/Br2bp2/1p1q4/nB1P1Q2/P4P2/5KPP/2R1R3 w k - 0 25',
        objetivo: 'llega', pieza: 'c1', destino: 'c7', solucion: ['c1c7'],
        enunciado: 'Lleva una torre a la séptima fila, donde están los peones negros. ¡Desde ahí molesta muchísimo!',
        explicacion: 'Rc7: la torre invade la séptima fila, ataca peones y deja al rey sin descanso.',
        pistas: { 'no-cumple-objetivo': 'La torre de c1 sube por la columna c hasta c7.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Alekhine y Euwe!' },
  ],
};
