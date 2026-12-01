// Partida clásica 83: Korchnoi – Spassky, final de Candidatos, 1977 (encabezado del PGN: "Candidate match final", fecha 1977.10.??, 1-0, 35 jugadas). Apertura Inglesa.
// El encabezado de esta copia no trae lugar ni número de partida; otras copias de la pareja en la colección dicen "Belgrade 1977" (por eso en la cabecera se pone solo "final de Candidatos, 1977").
// Elección: de la pareja en 1977 hay varias partidas; esta es una victoria limpia de Korchnoi con blancas, de 35 jugadas, con ideas claras: captura al paso, caballo atacando, la dama que se cambia y un peón ganado con jaque.
// Otras partidas de la pareja en 1977 en la colección: una derrota de Korchnoi con blancas (Defensa Holandesa, 33 jugadas) y una de 48 jugadas con Gambito de Dama; se dejó la de 35 por corta y clara.
// Se muestran las jugadas 8 a 35 (la línea parte de 1.c4 c5 2.Nf3 Nf6 3.Nc3 Nc6 4.d4 cxd4 5.Nxd4 e6 6.g3 Qb6 7.Nb3 Ne5). El PGN termina en 35.Rd6 (1-0): no se declara 'abandono' porque la fuente no dice cómo acabó.
// Fuente: PGN de la carpeta de Eric (Mega Training Pack, Openings - Learning, a33.pgn); jugadas normalizadas con buscar-partida.mjs.
// Comprobado con Stockfish (prof. 16): 13.e5 es la mejor (+0.53); 30.Bxd5+ es la mejor (+5.04; la siguiente, +0.90); 34.Rxb6 es la mejor (+5.70).
// Lleva el color del ganador: las blancas (lado 'w'). Todos los ejercicios son de las blancas (sin voltear).
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c83',
  numero: 83,
  titulo: 'Korchnoi – Spassky',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Korchnoi – Spassky',
      texto: 'Candidatos, 1977. Un peón al paso, un cambio de damas y un jaque que gana material.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c83-linea',
      titulo: 'El jaque en d5',
      cabecera: 'Korchnoi – Spassky · final de Candidatos, 1977',
      fen: 'r1b1kb1r/pp1p1ppp/1q2pn2/4n3/2P5/1NN3P1/PP2PP1P/R1BQKB1R w KQkq - 3 8',
      lado: 'w',
      intro: 'Viktor Korchnoi jugó con blancas contra Boris Spassky en la final de Candidatos de 1977. Empezamos en la jugada 8 de una Apertura Inglesa y vemos hasta la jugada 35. Mira cómo Korchnoi gana material en el final.',
      pasos: [
        {
          san: 'e4 Bb4',
          di: 'El peón avanza a e4 y toma el centro. El alfil negro clava al caballo de c3: está en línea con el rey blanco.',
        },
        {
          san: 'Qe2 O-O',
          di: 'La dama sale a e2 y defiende al peón de e4. Las negras enrocan para poner al rey a salvo.',
        },
        {
          san: 'f4 Nc6',
          di: '¡Un peón contra un caballo! f4 ataca al caballo de e5, que se va a c6. Stockfish ve f4 como la mejor jugada.',
          hacer: [{ flecha: ['f2', 'f4'] }],
        },
        {
          san: 'Be3 Qc7',
          di: 'El alfil de c1 sale a e3 y ataca a la dama negra de b6. La dama se mueve a c7, fuera de la diagonal.',
        },
        {
          san: 'Bg2 d5',
          di: 'El alfil blanco va a g2, a la diagonal larga. Las negras empujan el peón de d5 para pelear por el centro.',
          variantes: [
            {
              nombre: 'Otra idea: cxd5',
              san: 'cxd5 exd5',
              di: 'Capturar en d5 también es buena idea. Stockfish ve las dos con ventaja pequeña para las blancas, algo mayor con e5.',
            },
          ],
        },
        {
          san: 'e5 Ne4',
          di: 'El peón de e5 ataca al caballo de f6 y gana espacio. El caballo salta a e4, apoyado por el peón de d5.',
          hacer: [{ flecha: ['e4', 'e5'] }],
        },
        {
          san: 'O-O Bxc3',
          di: 'Las blancas enrocan. Las negras cambian su alfil por el caballo de c3 para estropear la estructura de peones blancos.',
        },
        {
          san: 'cxd5 exd5',
          di: 'Se cambian peones en d5. El peón negro de e6 recaptura y queda en el centro, con el caballo de e4 muy apoyado.',
        },
        {
          san: 'bxc3 b6',
          di: 'El peón de b2 recaptura en c3. Las blancas tienen piezas muy activas. Las negras mueven b6 para sacar luego al alfil de c8.',
        },
        {
          san: 'Rac1 f5',
          di: 'La torre blanca se pone en la columna c. Las negras empujan f5 de dos pasos para defender al caballo de e4. Pero el peón blanco de e5 puede capturarlo al paso.',
        },
        {
          san: 'exf6 Nxf6',
          di: '¡Captura al paso! El peón de e5 captura el peón de f5 como si se hubiera quedado en f6. El caballo negro recaptura en f6.',
          hacer: [{ flecha: ['e5', 'f6'] }],
        },
        {
          san: 'Nd4 Re8',
          di: 'El caballo de b3 salta a d4, una casilla central muy buena, y ataca al caballo de c6. La torre negra se pone en e8 frente a la dama.',
        },
        {
          san: 'Qd3 Na5',
          di: 'La dama blanca se va a d3 y apunta al peón de d5. El caballo negro va a a5 para saltar a c4.',
        },
        {
          san: 'Nb5 Qc6',
          di: 'El caballo de d4 salta a b5 y ataca la dama de c7. La dama va a c6 y también ataca al caballo, protegido por la dama blanca.',
        },
        {
          san: 'Bd4 Ne4',
          di: 'El alfil de e3 se pone en d4 y presiona el caballo de f6. El caballo negro salta a e4, otra vez protegido por el peón de d5.',
        },
        {
          san: 'Be5 Ba6',
          di: 'El alfil blanco se pone en e5, muy firme. El alfil negro sale a a6 y ataca al caballo de b5, que está defendido por la dama.',
        },
        {
          san: 'a4 Nc4',
          di: 'El peón de a4 protege al caballo de b5. El caballo negro de a5 va a c4 y ataca al alfil de e5.',
        },
        {
          san: 'Qd4 Nxe5',
          di: 'La dama blanca va al centro, a d4, y protege al alfil de e5. El caballo negro captura el alfil.',
        },
        {
          san: 'fxe5 Bxb5',
          di: 'El peón de f4 recaptura en e5. El alfil negro captura el caballo blanco de b5.',
        },
        {
          san: 'axb5 Qxb5',
          di: 'El peón de a4 recaptura. La dama negra toma el peón de b5 y ataca a la dama blanca.',
        },
        {
          san: 'c4 Qc5',
          di: 'El peón avanza a c4 y ataca a la dama negra. La dama negra se mueve a c5 para cambiar las damas.',
        },
        {
          san: 'Qxc5 Nxc5',
          di: 'Se cambian las damas. Fíjate en el peón negro de d5: ya no tiene la ayuda de su dama.',
          variantes: [
            {
              nombre: 'Tentadora: e6',
              san: 'e6 Nxe6',
              di: 'Empujar el peón a e6 parece fuerte, pero el caballo lo captura. Stockfish ve que las blancas ganan mucho menos que en la partida.',
            },
          ],
        },
        {
          san: 'Bxd5+ Ne6',
          di: '¡El alfil captura el peón de d5 con jaque! Ahora ataca a la torre de a8 y el caballo se pone en e6 para tapar el jaque.',
          hacer: [{ marcar: ['d5'], tipo: 'x' }, { flecha: ['g2', 'd5'] }],
        },
        {
          san: 'Ra1 a5',
          di: 'La torre de c1 va a a1. Las negras mueven el peón de a a a5 y dejan la torre de a8 al ataque.',
        },
        {
          san: 'Bxa8 Rxa8',
          di: 'El alfil captura la torre de a8. La torre negra de e8 recaptura. Las blancas ganaron una torre por un alfil, y también un peón de d5.',
        },
        {
          san: 'Rab1 a4',
          di: 'La torre vuelve a b1 para atacar al peón de b6. El peón negro de a4 avanza.',
        },
        {
          san: 'Rxb6 Nd4',
          di: 'La torre captura el peón de b6. El caballo negro salta a d4, desde donde amenaza dar jaque en e2. Stockfish ve a Rxb6 como la mejor jugada.',
          hacer: [{ marcar: ['b6'], tipo: 'x' }],
        },
        {
          san: 'Rd6',
          di: 'La torre ataca al caballo de d4, y el peón de e5 ya mira hacia e6. Las blancas tienen una gran ventaja. La fuente termina aquí.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c83-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1b2rk1/ppq2ppp/2n1pn2/3p4/1bP1PP2/1NN1B1P1/PP2Q1BP/R3K2R w KQ - 0 13',
        objetivo: 'llega', pieza: 'e4', destino: 'e5', solucion: ['e4e5'],
        enunciado: 'Tu peón de e4 puede atacar al caballo negro de f6. ¡Empújalo!',
        explicacion: 'e5 echa al caballo y gana espacio. Stockfish la ve como la mejor.',
        pistas: { 'no-cumple-objetivo': 'El peón de e4 da un paso adelante, a e5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c83-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r3r1k1/p5pp/1p6/2npP3/2P5/6P1/6BP/2R2RK1 w - - 0 30',
        objetivo: 'llega', pieza: 'g2', destino: 'd5', solucion: ['g2d5'],
        enunciado: 'Tu alfil de g2 puede ganar un peón con jaque. ¡Llévalo a d5!',
        explicacion: 'Bxd5+ gana un peón con jaque y ataca la torre de a8. Es la mejor.',
        pistas: { 'no-cumple-objetivo': 'El alfil de g2 va en diagonal hasta d5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c83-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r5k1/6pp/1p2n3/4P3/p1P5/6P1/7P/1R3RK1 w - - 0 34',
        objetivo: 'captura', destino: 'b6', solucion: ['b1b6'],
        enunciado: 'El peón negro de b6 está solo. ¡Captúralo con la torre!',
        explicacion: 'Rxb6 gana un peón y activa la torre. Stockfish la ve como la mejor.',
        pistas: { 'no-cumple-objetivo': 'Tu torre de b1 sube por la columna b.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Korchnoi y Spassky!' },
  ],
};
