// Superaventura 18: Pasado y protegido.
// Idea: un peón pasado que otro peón defiende es muy fuerte: si una pieza lo come, el peón amigo recupera; las piezas propias quedan libres.
// Línea: Nezhmetdinov – Spassky, Campeonato de la URSS, Tbilisi, 1959 (Spassky lleva las negras y gana). Fragmento: jugadas 28 a 40.
// Fuente de las jugadas: "Alekhine Alert [Everyman 2010] - Taylor Timothy.pgn" (Everyman e-books, Timothy Taylor). Comprobadas con evaluar.mjs:
// las jugadas de Spassky en el fragmento son las preferidas del motor en cada posición elegida.
// Los ejercicios 3 a 6 salen de posiciones reales de esa partida con los COLORES CAMBIADOS (el niño juega blancas); los dos primeros
// usan un tablero de enseñanza. Las explicaciones de Capi son originales (CC BY 4.0).

const PROTEGIDO = '6k1/pp3p1p/8/3P4/4P3/8/PP4PP/4K3 w - - 0 1';

export default {
  id: 's18',
  numero: 18,
  titulo: 'Pasado y protegido',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Pasado y protegido',
      texto: 'Un peón pasado con un amigo que lo cuida es casi imposible de parar.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: PROTEGIDO,
      modo: 'suelta',
      pasos: [
        { di: 'Mira el peón de d5. Es pasado: ningún peón negro puede pararlo.', hacer: [{ marcar: 'd5', tipo: 'sol' }, { flecha: ['d5', 'd8'] }] },
        { di: 'Y el peón de e4 lo vigila: lo protege desde atrás.', hacer: [{ limpiar: true }, { marcar: 'd5', tipo: 'sol' }, { flecha: ['e4', 'd5'] }, { marcar: 'e4', tipo: 'pista' }] },
        { di: 'Si una pieza negra se come el peón de d5, tu peón de e4 se la come a ella.', hacer: [{ limpiar: true }, { marcar: 'd5', tipo: 'objetivo' }, { flecha: ['e4', 'd5'] }] },
        { di: 'Ese cambio sale caro: dan una pieza por un peón. Por eso no se atreven.', hacer: [{ marcar: ['d5', 'e4'], tipo: 'sol' }] },
        { di: 'Así tus piezas quedan libres: el peón se cuida solo con su amigo. ¡Pasado y protegido!', hacer: [{ limpiar: true }, { marcar: ['d5', 'e4'], tipo: 'pista' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's18-e1', tipo: 'toca', modo: 'ajedrez',
        fen: '6k1/pp3p1p/8/3P4/4P3/2P5/PP4PP/4K3 w - - 0 1',
        objetivo: 'toca', acepta: { lista: ['d5', 'e4', 'c3', 'b2'] }, solucion: ['d5'],
        enunciado: 'Toca el peón blanco que es pasado y además está protegido.',
        explicacion: 'El de d5: nadie lo para con peones y el peón de e4 lo protege.',
        pistas: { 'toca-otra': 'Busca un peón sin peones negros delante, y con un peón blanco que lo proteja.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's18-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '6k1/pp3p1p/8/3P4/8/4P3/PP4PP/4K3 w - - 0 1',
        objetivo: 'llega', pieza: 'e3', destino: 'e4', solucion: ['e3e4'],
        enunciado: 'Tu peón de d5 es pasado. ¡Protégelo con otro peón!',
        explicacion: 'El peón de e4 protege al de d5. Ahora el pasado tiene un amigo.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el peón de e3. Tiene que quedar detrás del de d5, en diagonal.',
          'no-cumple-objetivo': 'Sube un paso el peón de e3. Así protegerá al de d5.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's18-e3', tipo: 'toca', modo: 'ajedrez',
        fen: '3r1k2/1p5p/1p1P3n/p2RP1p1/P1B2r2/4K2P/1P6/2R5 w - - 0 34',
        objetivo: 'toca', acepta: { lista: ['d6', 'e5', 'b2', 'h3'] }, solucion: ['e5'],
        enunciado: 'Colores cambiados. Tu peón de d6 es pasado. Toca el peón que lo protege.',
        explicacion: 'El peón de e5 protege al de d6. Es la pareja que decide la partida.',
        pistas: { 'toca-otra': 'El protector está al lado del pasado, una fila más abajo.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'La partida de Spassky',
      ejercicios: [
        {
          id: 's18-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r5k1/1p4pp/1p3r2/p2Pn3/P1B1P3/4K3/1P5P/2RR4 w - - 3 28',
          objetivo: 'llega', pieza: 'd5', destino: 'd6', solucion: ['d5d6'],
          enunciado: 'Colores cambiados. Crea tu peón pasado avanzando el de d5 con jaque.',
          explicacion: 'd6: el alfil da jaque al descubierto y nace un peón pasado.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el peón de d5. Al moverlo, tu alfil queda libre.',
            'no-cumple-objetivo': 'El peón sube una casilla, recto.',
          },
        },
        {
          id: 's18-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: '3r1k2/1p4pp/1p1P1r1n/p2R4/P1BKP3/7P/1P6/2R5 w - - 1 32',
          objetivo: 'llega', pieza: 'e4', destino: 'e5', solucion: ['e4e5'],
          enunciado: 'Colores cambiados. Tu peón de d6 es pasado. Protégelo con el peón de e4.',
          explicacion: 'e5: ahora el peón de d6 está protegido por un peón y ataca a la torre.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el peón de e4, el que está al lado del pasado.',
            'no-cumple-objetivo': 'El peón sube un paso. Tiene que quedar detrás del pasado, en diagonal.',
          },
        },
        {
          id: 's18-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: '3r4/1p3k1p/1p1P4/p3Prp1/P2R4/4K2P/1P6/2R5 w - - 0 37',
          objetivo: 'llega', pieza: 'c1', destino: 'c7', solucion: ['c1c7'],
          enunciado: 'Colores cambiados. Con tu peón pasado seguro, entra con la torre por la columna c.',
          explicacion: 'Rc7+: jaque desde la fila 7. Tus peones pasados hacen el resto.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la torre de c1: sube recto por su columna.',
            'no-cumple-objetivo': 'Sube la torre hasta la fila 7, dando jaque al rey.',
          },
        },
      ],
    },
    // Fragmento de Nezhmetdinov – Spassky (Tbilisi, 1959). Posición inicial: tras 28.Rf3, mueven negras (jugada 28). El niño practica con negras.
    {
      tipo: 'linea',
      id: 's18-linea',
      titulo: 'Spassky y su peón pasado y protegido',
      cabecera: 'Nezhmetdinov – Spassky · Campeonato de la URSS, Tbilisi, 1959',
      fen: '2rr4/1p5p/4k3/p1b1p3/P2pN3/1P3R2/1P4PP/R5K1 b - - 3 28',
      lado: 'b',
      final: 'abandono',
      intro: 'Una partida real de Boris Spassky (negras) contra Rashid Nezhmetdinov, en el campeonato de la URSS de 1959. Tú llevas las negras. Fíjate cómo nace un peón pasado, cómo otro peón lo protege y cómo decide la partida.',
      pasos: [
        {
          san: 'd3+ Kf1',
          di: 'El peón negro avanza a d3 y el alfil de c5 da jaque al descubierto. Ya no hay peones blancos en las columnas c, d y e: ¡nace un peón pasado!',
          hacer: [{ flecha: ['d4', 'd3'] }, { marcar: 'd3', tipo: 'sol' }],
        },
        {
          san: 'Rd4 Ng5+',
          di: 'La torre negra se va a d4 y ataca al caballo blanco. El caballo escapa saltando a g5 con jaque.',
          hacer: [{ flecha: ['d8', 'd4'] }],
        },
        {
          san: 'Kd5 Rd1',
          di: 'El rey negro sube a d5, cerca de su peón pasado. Las blancas ponen una torre en d1, la casilla donde el peón quiere coronar.',
          hacer: [{ flecha: ['e6', 'd5'] }, { flecha: ['a1', 'd1'] }],
        },
        {
          san: 'h6 Nh3',
          di: 'El peón de h6 ataca al caballo, y el caballo retrocede a h3.',
          hacer: [{ flecha: ['h6', 'g5'] }],
        },
        {
          san: 'e4 Rf5+',
          di: 'El peón de e5 avanza a e4. Ahora protege al peón de d3: ¡pasado y protegido! Las blancas dan jaque con la torre.',
          hacer: [{ flecha: ['e4', 'd3'] }, { marcar: ['d3', 'e4'], tipo: 'sol' }],
        },
        {
          san: 'Ke6 g4',
          di: 'El rey negro va a e6 y ataca la torre. El peón blanco de g4 la protege.',
          hacer: [{ flecha: ['d5', 'e6'] }],
        },
        {
          san: 'Bd6 Kf2',
          di: 'El alfil negro se pone en d6. El rey blanco se acerca al peón.',
          hacer: [{ flecha: ['c5', 'd6'] }],
        },
        {
          san: 'Rd5 Nf4+',
          di: 'La torre negra ataca a la torre blanca de f5. El caballo blanco da jaque desde f4.',
          hacer: [{ flecha: ['d4', 'd5'] }, { flecha: ['d5', 'f5'] }],
        },
        {
          san: 'Bxf4 Rxf4',
          di: 'El alfil negro come al caballo y la torre blanca recupera en f4. Los peones d3 y e4 siguen firmes.',
          hacer: [{ marcar: ['d3', 'e4'], tipo: 'sol' }],
        },
        {
          san: 'Rc2+ Kg3',
          di: 'La torre negra entra por la columna c hasta la fila 2, que para las negras es como la séptima fila, y da jaque.',
          hacer: [{ flecha: ['c8', 'c2'] }],
        },
        {
          san: 'Ke5 h4',
          di: 'El rey negro ataca la torre de f4. Las blancas avanzan su peón de h.',
          hacer: [{ flecha: ['e6', 'e5'] }],
        },
        {
          san: 'Rg2+ Kxg2',
          di: 'Las negras ofrecen su torre con jaque. El rey blanco la toma, pero abandona la torre de f4.',
          hacer: [{ flecha: ['c2', 'g2'] }],
        },
        {
          san: 'Kxf4',
          di: 'El rey negro come la torre de f4. A las negras les quedan una torre y los peones pasados d3 y e4, bien protegidos. La partida termina con victoria de Spassky.',
          hacer: [{ flecha: ['e5', 'f4'] }, { marcar: ['d3', 'e4'], tipo: 'pista' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes lo fuerte que es un peón pasado y protegido!' },
  ],
};
