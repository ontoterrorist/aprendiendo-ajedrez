// Partida clásica 79: Robert J. Fischer – Tigran Petrosian, final de Candidatos, Buenos Aires 1971, 9.ª partida del match (26 de octubre de 1971), 1-0. Peones dobles de las negras y una torre que invade la columna c.
// Elección documentada: la partida 7 de este match (19 de octubre) ya está en la lección s20; esta es la 9.ª, también ganada por Fischer con blancas (la base de maestros de Lichess, id 6AKkoErU, la lista como ronda 9, Buenos Aires, 1971.10.26, 1-0).
// Otras partidas del índice: 09.30 (Sicilian, 79 plies, el PGN del índice se corta en la jugada 40), la 7.ª (s20). Se descartaron por estar ya hechas o por traer el PGN cortado.
// Fuentes: "A Ferocious Opening Repertoire" (Lakdawala, Everyman 2011; cabecera "9th matchgame, Buenos Aires 1971", 46 jugadas) y Lichess (mismas jugadas hasta donde se comprobó, jugada 22). Se muestran las primeras 28 jugadas;
// la partida siguió después, así que no se declara 'final'. Lleva el color del ganador: las blancas (lado 'w').
// Valoraciones con Stockfish (prof. 16): 10.Bxc6+ mejor (+0,94); 25.Rc6 mejor (+0,53 frente a +0,31); 27.Rxd6 mejor (+1,10 frente a +0,43); 17.Na4 muy buena, pero la mejor era Bg3 (+1,28 frente a +1,42).
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c79',
  numero: 79,
  titulo: 'Fischer – Petrosian',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Fischer – Petrosian',
      texto: 'Buenos Aires, 1971. Peones dobles que se vuelven un problema y una torre que entra por la columna c.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c79-linea',
      titulo: 'Peones dobles y torre activa',
      cabecera: 'Fischer – Petrosian · Buenos Aires, 1971',
      lado: 'w',
      intro: 'Buenos Aires, 1971: Robert Fischer jugó con blancas contra Tigran Petrosian en la novena partida de la final de Candidatos (26 de octubre) y ganó. Vemos las primeras 28 jugadas: las negras quedan con peones dobles.',
      pasos: [
        {
          san: 'e4 e6',
          di: 'Fischer abre con el peón de e y Petrosian contesta e6, una respuesta sólida: prepara d5 para pelear por el centro.',
        },
        {
          san: 'd4 d5',
          di: 'Las blancas toman el centro con d4 y las negras empujan d5. Los dos bandos tienen peones en el centro.',
        },
        {
          san: 'Nc3 Nc6',
          di: 'El caballo de c3 protege e4. Petrosian saca un caballo a c6 y presiona el peón de d4.',
        },
        {
          san: 'Nf3 Nf6',
          di: 'Los dos bandos sacan sus caballos hacia el centro, para ayudar a sus peones.',
        },
        {
          san: 'exd5 exd5',
          di: 'Fischer cambia peones en d5. Los peones quedan simétricos, y la lucha se decide con las piezas.',
        },
        {
          san: 'Bb5 Bg4',
          di: 'Cada alfil clava un caballo: el de b5 clava al de c6 contra el rey, y el de g4 clava al de f3 contra la dama.',
          hacer: [{ flecha: ['b5', 'c6'] }, { flecha: ['g4', 'f3'] }],
        },
        {
          san: 'h3 Bxf3',
          di: 'h3 le pregunta al alfil de g4 qué quiere hacer. Petrosian cambia su alfil por el caballo de f3.',
        },
        {
          san: 'Qxf3 Be7',
          di: 'La dama blanca recupera en f3. El alfil negro va a e7 para protegerse y poder enrocar.',
        },
        {
          san: 'Bg5 a6',
          di: 'Bg5 presiona el caballo de f6. Petrosian ataca el alfil de b5 con el peón de a.',
          hacer: [{ flecha: ['g5', 'f6'] }],
        },
        {
          san: 'Bxc6+ bxc6',
          di: 'Fischer cambia su alfil por el caballo de c6 y da jaque. Petrosian captura con el peón de b: sus peones de c quedan dobles (c6 y c7). Es la mejor jugada.',
          hacer: [{ marcar: ['c6', 'c7'], tipo: 'zona' }],
        },
        {
          san: 'O-O O-O',
          di: 'Los dos enrocan para poner a salvo al rey y activar las torres.',
        },
        {
          san: 'Rfe1 h6',
          di: 'La torre blanca se pone en la columna e, donde no hay peones. Petrosian le pregunta al alfil de g5 con h6.',
        },
        {
          san: 'Bh4 Qd7',
          di: 'El alfil se retira a h4 y sigue presionando el caballo. La dama negra se va a d7 y mira el peón de h3.',
        },
        {
          san: 'Re2 a5',
          di: 'Fischer dobla las torres: una en e2 y otra irá a e1, para presionar la columna e. Petrosian avanza el peón de a.',
        },
        {
          san: 'Rae1 Bd8',
          di: 'Las dos torres ya están en la columna e. Petrosian pone el alfil en d8, detrás del caballo de f6.',
          hacer: [{ marcar: ['e2', 'e1'], tipo: 'sol' }],
        },
        {
          san: 'b3 Rb8',
          di: 'b3 prepara el avance c4. Petrosian pone la torre en b8, frente a ese peón.',
        },
        {
          san: 'Na4 Ne4',
          di: 'El caballo blanco se va a a4, camino de c5. El caballo negro salta a e4, una casilla muy central.',
          hacer: [{ marcar: ['c5'], tipo: 'zona' }],
        },
        {
          san: 'Bxd8 Rbxd8',
          di: 'Fischer cambia su alfil por el alfil de d8. Con menos piezas, las debilidades de las negras se notan más.',
        },
        {
          san: 'Qf4 Qd6',
          di: 'La dama blanca ataca el caballo de e4, que está protegido por el peón de d5. Petrosian ofrece cambiar damas.',
        },
        {
          san: 'Qxd6 cxd6',
          di: 'Cambio de damas. Petrosian recupera con el peón de c y ahora tiene un peón en d6 y otro en d5, uno detrás del otro: peones dobles.',
          hacer: [{ marcar: ['d6', 'd5'], tipo: 'zona' }],
        },
        {
          san: 'c4 Nf6',
          di: 'El peón de c4 ataca el de d5. El caballo negro retrocede a f6 y lo protege.',
        },
        {
          san: 'Rc1 Rb8',
          di: 'Una torre blanca sube a c1 para apuntar a la columna c, que se está abriendo. Petrosian pone una torre en b8.',
        },
        {
          san: 'cxd5 cxd5',
          di: 'Fischer cambia en d5 y deja la columna c abierta. Petrosian recupera con su peón de c.',
          hacer: [{ marcar: ['c1'], tipo: 'sol' }],
        },
        {
          san: 'f3 Nh5',
          di: 'f3 vigila la casilla e4, para que el caballo negro no vuelva a ella. El caballo se va a h5, camino de f4.',
        },
        {
          san: 'Rc6 Nf4',
          di: 'La torre entra a c6, atacando el peón de d6, que ya no tiene tantos amigos. Es la mejor jugada. El caballo de Petrosian salta a f4 y ataca el peón de h3 y la torre de e2.',
          hacer: [{ marcar: ['c6'], tipo: 'sol' }, { marcar: ['d6'], tipo: 'objetivo' }],
        },
        {
          san: 'Rd2 Rfe8',
          di: 'La torre de e2 se va a d2 y protege el peón de g2. Petrosian pone una torre en la columna e.',
        },
        {
          san: 'Rxd6 Re1+',
          di: '¡La torre captura el peón de d6! Es la mejor jugada: Fischer gana un peón. Petrosian responde con jaque en e1.',
          hacer: [{ marcar: ['d6'], tipo: 'sol' }],
        },
        {
          san: 'Kf2 Rh1',
          di: 'El rey blanco va a f2, y Petrosian pone su torre en h1, atacando el peón de h3. Fischer tiene un peón más, pero las negras tienen amenazas. Hasta aquí vemos esta partida.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c79-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2qk2r/1pp1bppp/p1n2n2/1B1p2B1/3P4/2N2Q1P/PPP2PP1/R3K2R w KQkq - 0 10',
        objetivo: 'captura', destino: 'c6', solucion: ['b5c6'],
        enunciado: 'Eres Fischer. Tu alfil de b5 puede capturar el caballo de c6 y dar jaque. ¡Hazlo!',
        explicacion: 'Bxc6+: deja a las negras con peones dobles en la columna c.',
        pistas: { 'no-cumple-objetivo': 'Captura el caballo de c6 con el alfil de b5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c79-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '1r3rk1/5pp1/3p3p/p2p3n/N2P4/1P3P1P/P3R1P1/2R3K1 w - - 1 25',
        objetivo: 'llega', pieza: 'c1', destino: 'c6', solucion: ['c1c6'],
        enunciado: 'La columna c está abierta. Lleva tu torre de c1 a c6 para atacar el peón de d6.',
        explicacion: 'Rc6: la torre entra por la columna abierta y ataca el peón de d6.',
        pistas: { 'no-cumple-objetivo': 'Sube la torre de c1 por la columna c, hasta c6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c79-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '1r2r1k1/5pp1/2Rp3p/p2p4/N2P1n2/1P3P1P/P2R2P1/6K1 w - - 5 27',
        objetivo: 'captura', destino: 'd6', solucion: ['c6d6'],
        enunciado: 'Tu torre de c6 puede capturar el peón de d6. ¡Gana un peón!',
        explicacion: 'Rxd6: gana un peón. Aunque dan jaque con Re1+, el rey está a salvo.',
        pistas: { 'no-cumple-objetivo': 'Captura con la torre de c6 el peón de d6.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Fischer y Petrosian!' },
  ],
};
