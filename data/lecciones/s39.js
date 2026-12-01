// Superaventura 39: Convierte tu ventaja.
// Idea: con una ventaja pequeña no hay que atacar a lo loco: cambia piezas (sobre todo las damas), aprovecha las debilidades del rival,
// juega con tus peones donde eres más fuerte y no le dejes crear contrajuego.
// Ejemplo real: Winter – Capablanca, Torneo de la Victoria de Hastings, 1919, jugadas 14 a 29 (victoria negra; Capablanca llevaba las negras).
// Fuente de las jugadas: PGN de Eric, "Chess Fundamentals [Everyman 2007]" (Capablanca), 58 plies, resultado 0-1. En su comentario, tras 29...Rxd4
// el libro anota "White Resigns", por eso la línea declara 'abandono'. La fen de partida es la posición tras 13...Bxf3 (calculada con fen.mjs).
// Stockfish (prof. 18-20), siempre desde el punto de vista de Capablanca: tras 14.Qxf3 la mejor es 14...Qxf3 (+0.5 contra -0.1); la ventaja
// es pequeña (+0.5 a +1.0) tras el cambio de damas y crece hasta +4.8; 20...hxg5 es la única buena (si recaptura con el peón de f, -3.1);
// 23...c4, 25...Rxb5, 28...Rb4 y 29...Rxd4 son la mejor jugada en cada posición.
// Ejercicios: posiciones reales de esa partida con los colores cambiados (Capablanca llevaba las negras).
// Las explicaciones de Capi son originales (CC BY 4.0).

const DESPUES_15 = 'r4rk1/ppp2p2/3b3p/2p1p1p1/4P3/3P1PBP/PPP2P2/R4RK1 b - - 0 15';

export default {
  id: 's39',
  numero: 39,
  titulo: 'Convierte tu ventaja',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Convierte tu ventaja',
      texto: 'Una ventaja pequeña también gana. ¡Hay que saber cómo!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: DESPUES_15,
      modo: 'suelta',
      pasos: [
        { di: 'Mira esta posición. Las negras tienen una ventaja pequeña. ¡Pequeña! No hay que ganar de golpe.', hacer: [{ marcar: ['f2', 'f3'], tipo: 'zona' }] },
        { di: 'Idea 1: cambiar piezas. Las damas ya se cambiaron y hay menos peligro.', hacer: [{ limpiar: true }, { marcar: ['d1', 'd8'], tipo: 'x' }] },
        { di: 'Idea 2: aprovechar las debilidades. Las blancas tienen peones doblados en f2 y f3.', hacer: [{ limpiar: true }, { marcar: ['f2', 'f3'], tipo: 'objetivo' }] },
        { di: 'Idea 3: jugar donde soy más fuerte, por el lado de la dama, lejos del alfil blanco de g3.', hacer: [{ limpiar: true }, { marcar: ['g3'], tipo: 'x' }, { marcar: ['a7', 'b7', 'c7'], tipo: 'sol' }] },
        { di: 'Idea 4: vigilar el contrajuego. El rival no debe tener jugadas peligrosas.', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's39-e1', tipo: 'toca', modo: 'ajedrez', fen: 'r4rk1/ppp2p2/3p1pbp/4p3/2P1P1P1/3B3P/PPP2P2/R4RK1 w - - 0 1',
        objetivo: 'toca', acepta: { lista: ['f6', 'f7'] }, solucion: ['f6', 'f7'],
        enunciado: 'Colores cambiados: toca un peón doblado del rival.',
        explicacion: 'Los peones negros de f6 y f7 están en la misma columna: son doblados.',
        pistas: { 'toca-otra': 'Busca dos peones negros uno detrás del otro, en la misma columna.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's39-e2', tipo: 'mueve', modo: 'ajedrez', fen: 'r4rk1/ppp2pp1/3p1qbp/4p3/2P1P1P1/3B1Q1P/PPP2P2/R4RK1 w - - 0 1',
        objetivo: 'captura', destino: 'f6', solucion: ['f3f6'],
        enunciado: 'Colores cambiados: con ventaja, cambia damas. ¡Come la dama rival!',
        explicacion: 'Con menos piezas hay menos peligro. Y si recaptura el rival, quedan peones doblados.',
        pistas: { 'no-cumple-objetivo': 'Tu dama de f3 puede comer la dama rival de f6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's39-e3', tipo: 'mueve', modo: 'ajedrez', fen: 'r6r/1pp2pk1/3p1pb1/p3p3/P1P1P1p1/3BKP1P/1PP5/RR6 w - - 0 1',
        objetivo: 'llega', pieza: 'h3', destino: 'g4', solucion: ['h3g4'],
        enunciado: 'Colores cambiados: el peón negro de g4 acaba de comer. Recaptura con el peón de h.',
        explicacion: 'Come con el peón de h. Si lo hicieras con el de f, la torre rival comería en h3 con jaque.',
        pistas: {
          'pieza-no-corresponde': 'Recaptura con un peón. Hay dos que pueden; elige el de la columna h.',
          'no-cumple-objetivo': 'El peón de h3 come en diagonal hacia arriba, en g4.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Convierte paso a paso',
      ejercicios: [
        {
          id: 's39-e4', tipo: 'mueve', modo: 'ajedrez', fen: 'r7/r1p2pk1/1p1p1pb1/p3p3/PPP1P1P1/2PBKP2/8/RR6 w - - 0 1',
          objetivo: 'llega', pieza: 'c4', destino: 'c5', solucion: ['c4c5'],
          enunciado: 'Colores cambiados: juega por el lado de la dama. Empuja el peón de c.',
          explicacion: 'c5 ataca el peón de b6 y abre líneas para tus torres.',
          pistas: {
            'pieza-no-corresponde': 'Mueve un peón del lado de la dama.',
            'no-cumple-objetivo': 'El peón de c4 da un paso adelante.',
          },
        },
        {
          id: 's39-e5', tipo: 'mueve', modo: 'ajedrez', fen: 'r7/r4pk1/1p1p1pb1/4p3/Pp2P1P1/2PBKP2/8/RR6 w - - 0 1',
          objetivo: 'llega', pieza: 'b1', destino: 'b4', solucion: ['b1b4'],
          enunciado: 'Colores cambiados: hay un peón negro en b4. Gana ese peón con tu torre.',
          explicacion: 'Con la torre ganas el peón y sigues con la iniciativa.',
          pistas: {
            'pieza-no-corresponde': 'Usa la torre de b1.',
            'no-cumple-objetivo': 'La torre sube por la columna b y se come el peón de b4.',
          },
        },
        {
          id: 's39-e6', tipo: 'mueve', modo: 'ajedrez', fen: 'r7/5pk1/5pb1/2rpp3/PR2P1P1/2PBKP2/8/R7 w - - 0 1',
          objetivo: 'llega', pieza: 'b4', destino: 'b5', solucion: ['b4b5'],
          enunciado: 'Colores cambiados: ataca la torre rival con tu torre, subiendo a la fila 5.',
          explicacion: 'La torre en b5 ataca la torre rival de c5. Tu ventaja ya es grande.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la torre de b4.',
            'no-cumple-objetivo': 'La torre sube un paso, a la fila 5.',
          },
        },
        {
          id: 's39-e7', tipo: 'mueve', modo: 'ajedrez', fen: 'r7/5pk1/5pb1/1R1pp3/P3P1P1/2rBKP2/8/R7 w - - 0 1',
          objetivo: 'llega', pieza: 'b5', destino: 'd5', solucion: ['b5d5'],
          enunciado: 'Colores cambiados: ¡come el peón negro de d5 con tu torre!',
          explicacion: 'La torre gana un peón más. Con tanta ventaja, el rival ya no tiene defensa.',
          pistas: {
            'pieza-no-corresponde': 'Usa la torre de b5.',
            'no-cumple-objetivo': 'La torre va por la fila 5 hasta un peón negro.',
          },
        },
      ],
    },
    // Fragmento real: Winter – Capablanca, Hastings (Torneo de la Victoria), 1919. Jugadas 14 a 29.
    {
      tipo: 'linea',
      id: 's39-linea',
      titulo: 'Paso a paso hacia la victoria',
      cabecera: 'Winter – Capablanca · Hastings (Torneo de la Victoria), 1919',
      fen: 'r4rk1/ppp2p2/3b1q1p/2p1p1p1/4P3/3P1bBP/PPP2PP1/R2Q1RK1 w - - 0 14',
      lado: 'b',
      final: 'abandono',
      intro: 'Una partida real de Hastings 1919. Tú llevas las negras (Capablanca) y tienes una ventaja pequeña. Vemos las jugadas 14 a 29: cambias damas, aprovechas los peones doblados y juegas por el lado de la dama.',
      pasos: [
        {
          san: 'Qxf3 Qxf3',
          di: 'Las blancas comen el alfil con la dama. Capablanca cambia damas: con menos piezas, el rival tiene menos peligro.',
          hacer: [{ marcar: ['f3'], tipo: 'objetivo' }],
        },
        {
          san: 'gxf3 f6',
          di: 'Las blancas recapturan con el peón de g y quedan con peones doblados en f2 y f3. Las negras juegan f6.',
          hacer: [{ marcar: ['f2', 'f3'], tipo: 'zona' }],
        },
        {
          san: 'Kg2 a5',
          di: 'El rey blanco se acerca al centro. Las negras empiezan su plan por el lado de la dama con el peón de a.',
          hacer: [{ flecha: ['a7', 'a5'] }],
        },
        {
          san: 'a4 Kf7',
          di: 'Las blancas frenan el peón con a4. Sin damas, el rey ya puede salir al centro: el negro sube a f7.',
          hacer: [{ flecha: ['g8', 'f7'] }],
        },
        {
          san: 'Rh1 Ke6',
          di: 'La torre blanca va a h1. El rey negro llega a e6, cerca de sus peones del centro.',
        },
        {
          san: 'h4 Rfb8',
          di: 'Las blancas atacan el peón de g5. Las negras no se asustan y ponen las torres en la columna b, pensando en el lado de la dama.',
          hacer: [{ marcar: ['b8'], tipo: 'sol' }],
        },
        {
          san: 'hxg5 hxg5',
          di: 'Se cambian peones. Las blancas abren la columna h, pero no consiguen ataque: el rey negro está tranquilo.',
        },
        {
          san: 'b3 c6',
          di: 'Las negras preparan el avance de sus peones del lado de la dama.',
        },
        {
          san: 'Ra2 b5',
          di: 'El peón de b5 sale a luchar. El alfil blanco de g3 queda lejos de esta zona.',
          hacer: [{ flecha: ['b6', 'b5'] }, { marcar: ['g3'], tipo: 'x' }],
        },
        {
          san: 'Rha1 c4',
          di: 'Los peones negros siguen avanzando: ahora c4 ataca el peón de b3.',
          hacer: [{ flecha: ['c5', 'c4'] }],
        },
        {
          san: 'axb5 cxb3',
          di: 'Las blancas toman en b5. Las negras comen en b3 y abren la columna c.',
          hacer: [{ marcar: ['b3'], tipo: 'objetivo' }],
        },
        {
          san: 'cxb3 Rxb5',
          di: 'Las blancas recapturan y la torre negra recupera el peón de b5. Ahora esa torre mira el peón de b3.',
        },
        {
          san: 'Ra4 Rxb3',
          di: 'La torre negra se come el peón de b3: ahora las negras tienen un peón más.',
          hacer: [{ marcar: ['b3'], tipo: 'x' }],
        },
        {
          san: 'd4 Rb5',
          di: 'Las blancas empujan d4. La torre negra vuelve a b5.',
        },
        {
          san: 'Rc4 Rb4',
          di: 'La torre blanca va a c4. La torre negra va a b4 y la ataca.',
          hacer: [{ flecha: ['b5', 'b4'] }],
        },
        {
          san: 'Rxc6 Rxd4',
          di: 'Las blancas comen el peón de c6, pero la torre negra se come el peón de d4. En su libro, Capablanca anota que las blancas se rindieron aquí.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes convertir una ventaja pequeña!' },
  ],
};
