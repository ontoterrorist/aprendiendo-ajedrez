// Superaventura 32: Sacrificio posicional (dar material a cambio de algo que dura: casillas, columnas, peones débiles).
// Partida elegida: Polugaevsky – Petrosian, Campeonato de la URSS, Moscú 1983 (0-1, 24 jugadas). Petrosian (negras) da la calidad
// con 19...Rxe3 20.fxe3 (torre por alfil) y consigue un peón débil en e3, la columna e y casillas fuertes para su caballo.
// Se ven las jugadas 14 a 24, hasta que las blancas se equivocan con Rb6 y el caballo hace una horquilla (el PGN termina ahí).
// Fuentes de las jugadas: PGN de la carpeta de Eric, dos libros de Everyman con las mismas 48 plies
// ("Chess Secrets - The Giants of Strategy", McDonald 2007, y "Petrosian - Move by Move", Engqvist 2014).
// Comprobado con Stockfish (prof. 16): Nd7, Rxe3 y Bh6 son la primera opción de las negras; antes de Rb6 la posición era casi igual
// (-0,14) y después de Rb6 Na4 las negras ganan (-6,4): por eso se dice que Rb6 es un error y que la compensación es suficiente (no más).
// Las negras llevan el color que enseña la idea (lado 'b'). Los ejercicios tienen los colores cambiados (el niño siempre juega con blancas):
// una jugada negra d7c5 de la partida pasa a ser d2c4, etc. (espejo vertical y colores invertidos; las columnas no cambian).
// Las explicaciones de Capi son originales (CC BY 4.0).

// Posición real antes de 19...Rxe3 (colores originales, para la explicación).
const ANTES_DE_DAR = 'r3r1k1/1pqn1pbp/p2p2p1/3P4/1RP5/4B3/P3BPPP/3Q1RK1 b - - 2 19';
// Posición real tras 13...Nf5, con 14.b4 por jugar (inicio de la línea).
const INICIO = 'r2q1rk1/1p3pbp/p2p2p1/2pPnn2/2P5/8/PPN1BPPP/1RBQ1RK1 w - - 5 14';

export default {
  id: 's32',
  numero: 32,
  titulo: 'Sacrificio posicional',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Sacrificio posicional',
      texto: 'Dar material hoy para ganar algo que dura mucho: casillas, columnas y un rey inseguro.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: ANTES_DE_DAR,
      modo: 'suelta',
      pasos: [
        { di: 'Mira la torre negra de e8 y el alfil blanco de e3. La torre vale 5 y el alfil, 3.', hacer: [{ marcar: ['e8'], tipo: 'v5' }, { marcar: ['e3'], tipo: 'v3' }] },
        { di: 'Si la torre se come al alfil, las negras pierden 2 puntos. Eso es dar la calidad.', hacer: [{ limpiar: true }, { mover: ['e8', 'e3'] }] },
        { di: 'Las blancas recapturan con el peón de f. Ahora el peón de e3 no tiene peón f que lo cuide.', hacer: [{ mover: ['f2', 'e3'] }, { marcar: ['e3'], tipo: 'x' }] },
        { di: 'Pero las negras ganan cosas que duran: un peón débil y la columna e para sus torres.', hacer: [{ limpiar: true }, { marcar: ['e3'], tipo: 'objetivo' }, { marcar: 'linea:e8-e4', tipo: 'pista' }] },
        { di: 'El caballo de d7 saltará a c5. Ahí ningún peón blanco lo ataca.', hacer: [{ limpiar: true }, { flecha: ['d7', 'c5'] }, { marcar: ['c5'], tipo: 'sol' }] },
        { di: 'Eso es un sacrificio posicional: das material a cambio de algo que dura, no de un golpe rápido.', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's32-e1', tipo: 'toca', modo: 'ajedrez',
        fen: '3q1rk1/p3b1pp/4p3/1rp5/3p4/P2P2P1/1PQN1PBP/R5K1 w - - 0 20',
        objetivo: 'toca', acepta: { lista: ['e6'] }, solucion: ['e6'],
        enunciado: 'Colores cambiados: toca el peón rival de la columna e. Quedó débil.',
        explicacion: 'El peón de e6 se quedó sin el peón f que lo cuidaba. Ahora es un blanco.',
        pistas: { 'toca-otra': 'Busca entre los peones negros el que está en la columna e.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's32-e2', tipo: 'toca', modo: 'ajedrez',
        fen: '3q1rk1/p3bppp/4b3/1rp5/3p4/P2P2P1/1PQN1PBP/R3R1K1 w - - 2 19',
        objetivo: 'toca', acepta: { lista: ['e1'] }, solucion: ['e1'],
        enunciado: 'Colores cambiados: toca tu torre que va a dar la calidad.',
        explicacion: 'La torre de e1 vale 5 y el alfil de e6 vale 3. Das 2 puntos por algo que dura.',
        pistas: { 'toca-otra': 'Es la torre que mira al alfil rival por la columna e.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's32-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '3q1rk1/p3bppp/8/1rpb4/3pN3/P2P2P1/1PQ2PBP/R3R1K1 w - - 0 18',
        objetivo: 'llega', pieza: 'e4', destino: 'd2', solucion: ['e4d2'],
        enunciado: 'Colores cambiados: retira el caballo de e4 y destapa a tu alfil.',
        explicacion: 'Nd2 destapa al alfil de g2: ahora ataca al alfil rival de d5.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el caballo de e4.',
          'no-cumple-objetivo': 'El caballo salta a d2 y deja pasar a tu alfil.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Da la calidad',
      ejercicios: [
        {
          id: 's32-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: '3q1rk1/p3bppp/4b3/1rp5/3p4/P2P2P1/1PQN1PBP/R3R1K1 w - - 2 19',
          objetivo: 'llega', pieza: 'e1', destino: 'e6', solucion: ['e1e6'],
          enunciado: 'Colores cambiados: ¡da la calidad! Cambia tu torre por el alfil de e6.',
          explicacion: 'Rxe6 pierde 2 puntos, pero deja un peón débil y casillas fuertes para ti.',
          pistas: {
            'pieza-no-corresponde': 'Usa la torre de la columna e.',
            'no-cumple-objetivo': 'La torre de e1 sube por la columna e y come el alfil.',
          },
        },
        {
          id: 's32-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: '6k1/p1q1b1pp/4pr2/1rp5/2Np4/P2P2P1/1PQ2PBP/4R1K1 w - - 4 22',
          objetivo: 'llega', pieza: 'g2', destino: 'h3', solucion: ['g2h3'],
          enunciado: 'Colores cambiados: ataca el peón débil de e6 con tu alfil.',
          explicacion: 'Bh3 ataca el peón de e6, que ya no tiene el peón f que lo guarde.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el alfil de g2.',
            'no-cumple-objetivo': 'Tu alfil va por la diagonal hasta h3 y mira a e6.',
          },
        },
        {
          id: 's32-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: '3q1rk1/p3b1pp/4p3/1rp5/3p4/P2P2P1/1PQN1PBP/R5K1 w - - 0 20',
          objetivo: 'llega', pieza: 'd2', destino: 'c4', solucion: ['d2c4'],
          enunciado: 'Colores cambiados: lleva tu caballo a una casilla fuerte, sin peones rivales que lo ataquen.',
          explicacion: 'En c4 ningún peón rival ataca a tu caballo. Es una casilla fuerte.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el caballo de d2.',
            'no-cumple-objetivo': 'El caballo salta a c4, delante de los peones rivales.',
          },
        },
        {
          id: 's32-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: '6k1/p3b1pp/2q1pr2/2p5/2Np4/Pr1P2PB/1P2QP1P/4R1K1 w - - 8 24',
          objetivo: 'llega', pieza: 'c4', destino: 'a5', solucion: ['c4a5'],
          enunciado: 'Colores cambiados: tu caballo puede atacar dos piezas a la vez. ¡Búscalo!',
          explicacion: 'Na5 ataca la dama y la torre a la vez: es un ataque doble.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el caballo de c4.',
            'no-cumple-objetivo': 'Salta a a5: desde ahí mira la dama y una torre.',
          },
        },
      ],
    },
    {
      tipo: 'linea',
      id: 's32-linea',
      titulo: 'La torre de Petrosian',
      cabecera: 'Polugaevsky – Petrosian · Campeonato de la URSS, Moscú, 1983',
      fen: INICIO,
      lado: 'b',
      final: 'abandono',
      intro: 'Tigran Petrosian llevó las negras contra Polugaevsky en el campeonato de la URSS, Moscú, 1983. Dio una torre por un alfil y consiguió un peón débil, una columna y casillas fuertes. Vemos de la jugada 14 a la 24.',
      pasos: [
        {
          san: 'b4 cxb4',
          di: 'Las blancas empujan el peón de b para abrir la columna b. Las negras lo capturan con el peón de c.',
          hacer: [{ flecha: ['b2', 'b4'] }],
        },
        {
          san: 'Rxb4 Qc7',
          di: 'La torre blanca recaptura en b4. La dama negra va a c7 y se prepara para jugar en la columna c.',
        },
        {
          san: 'Bb2 Rfe8',
          di: 'El alfil blanco sale a b2 y mira al caballo de e5. Petrosian pone una torre en la columna e, detrás de su caballo.',
          hacer: [{ flecha: ['b2', 'e5'] }],
        },
        {
          san: 'Nd4 Nxd4',
          di: 'El caballo blanco se centraliza en d4 y las negras lo cambian por el caballo de f5.',
        },
        {
          san: 'Bxd4 Nd7',
          di: 'El alfil recaptura en d4. El caballo negro de e5 se va a d7 y destapa al alfil de g7, que ahora mira al alfil blanco.',
          hacer: [{ flecha: ['g7', 'd4'] }],
        },
        {
          san: 'Be3 Rxe3',
          di: 'El alfil blanco se aparta a e3 y Petrosian da la torre: Rxe3. Entrega 5 puntos por un alfil de 3. ¡Da la calidad!',
          hacer: [{ marcar: ['e3'], tipo: 'v3' }],
        },
        {
          san: 'fxe3 Nc5',
          di: 'El peón de f recaptura y el peón de e3 queda sin su vecino f: es débil. El caballo negro salta a c5, donde ahora ningún peón blanco lo ataca.',
          hacer: [{ marcar: ['e3'], tipo: 'x' }, { flecha: ['d7', 'c5'] }],
        },
        {
          san: 'Qc2 Re8',
          di: 'La dama blanca llega a c2. La torre de a8 pasa a e8 y apunta al peón débil de e3.',
          hacer: [{ flecha: ['e8', 'e3'] }],
        },
        {
          san: 'Rf3 Bh6',
          di: 'La torre blanca defiende e3 desde f3. El alfil negro se pone en h6 y ataca ese mismo peón: ahora lo atacan la torre y el alfil.',
          hacer: [{ flecha: ['h6', 'e3'] }],
        },
        {
          san: 'Qc3 Qe7',
          di: 'La dama blanca va a c3 y también cuida e3 por la tercera fila. La dama negra se pone en e7, delante de la torre, y suma presión en la columna e.',
          hacer: [{ marcar: 'linea:e7-e3', tipo: 'pista' }],
        },
        {
          san: 'Rb6 Na4',
          di: 'Rb6 es un error de las blancas: ahora el caballo negro salta a a4 y ataca la dama y la torre a la vez. Petrosian ganó material y la partida.',
          hacer: [{ flecha: ['c5', 'a4'] }, { marcar: ['c3', 'b6'], tipo: 'x' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes qué es un sacrificio posicional: dar material por algo que dura!' },
  ],
};
