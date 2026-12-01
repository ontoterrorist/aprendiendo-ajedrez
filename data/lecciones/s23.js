// Superaventura 23: Alfiles de otro color.
// Idea: si cada bando tiene un alfil de distinto color de casilla, en el MEDIO JUEGO el atacante es muy peligroso (el alfil rival no puede defender
// las casillas de su color) y en los FINALES es muy difícil ganar (las tablas son fáciles, incluso con un peón de más).
// Ejemplo real: Averbakh – Tal, Riga, 1958 (negras ganan, 35 jugadas en el PGN). Fuente de las jugadas: PGN de Eric,
// "The Masters - Mikhail Tal Tactical Genius (Everyman 2004) - Raetsky & Chetverik.pgn" (cabecera: "Solution 44 - Averbakh-Tal", Riga, 1958, 0-1).
// Otra copia de la misma partida (Lakdawala, "Tal - Move by Move") trae "USSR Championship, Riga"; una tercera dice "Interzonal Tournament": por eso
// la cabecera de la línea dice solo "Riga, 1958". Se muestra el fragmento de las jugadas 21 a 33 (posición tras 21.Rad1, juegan negras).
// Comprobado con Stockfish (prof. 15): 21...Bd4, 30...Bxf2 y 31...Rd2 son las mejores jugadas negras; la ventaja negra es de unos 2 a 5 peones.
// Fortaleza de tablas (explicación 2): 8/5k2/3b4/8/8/2P5/2K1B3/8 w, Stockfish (prof. 24) = 0.00 con un peón de más.
// Los ejercicios 1 y 2 usan posiciones sencillas inventadas; los del desafío son posiciones reales con los colores cambiados (el niño siempre juega con blancas).
// Las explicaciones de Capi son originales (CC BY 4.0).

const ATAQUE = '5rk1/5ppp/4b2Q/8/3B4/8/8/6K1 w - - 0 1';
const FINAL = '8/5k2/3b4/8/8/2P5/2K1B3/8 w - - 0 1';

export default {
  id: 's23',
  numero: 23,
  titulo: 'Alfiles de otro color',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Alfiles de otro color',
      texto: 'Un alfil claro contra uno oscuro: en el ataque es peligroso, ¡y en los finales cuesta ganar!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: ATAQUE,
      modo: 'suelta',
      pasos: [
        { di: 'Mi alfil pisa casillas oscuras (d4). El alfil negro pisa casillas claras (e6).', hacer: [{ marcar: ['d4'], tipo: 'luna' }, { marcar: ['e6'], tipo: 'sol' }] },
        { di: 'Mira la gran diagonal: mi alfil apunta a g7, junto al rey.', hacer: [{ marcar: 'linea:d4-g7', tipo: 'pista' }, { marcar: ['g7'], tipo: 'objetivo' }] },
        { di: 'Su alfil es de otro color: no puede defender g7 ni cambiarse por el mío.', hacer: [{ limpiar: true }, { marcar: ['g7'], tipo: 'x' }, { flecha: ['h6', 'g7'] }] },
        { di: 'Mi dama come en g7, mi alfil la protege y el rey no tiene escapatoria.', hacer: [{ mover: ['h6', 'g7'] }] },
        { di: 'Eso es jaque mate. En el ataque, los alfiles de otro color son muy peligrosos.', hacer: [{ marcar: ['g7', 'g8'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's23-e1', tipo: 'toca', modo: 'ajedrez',
        fen: '7k/5ppp/5b2/8/2B5/8/5PPP/6K1 w - - 0 1',
        objetivo: 'toca', acepta: { lista: ['f7', 'g7', 'h7'] }, solucion: ['f7'],
        enunciado: 'Tu alfil es claro y el rival, oscuro. Toca el peón que tu alfil ataca y nadie defiende.',
        explicacion: 'f7 es una casilla clara. El alfil oscuro rival no puede defenderla.',
        pistas: { 'toca-otra': 'Sigue la diagonal de tu alfil de c4. ¿A qué peón llega?' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's23-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '5rk1/5ppp/4b3/6Q1/3B4/8/8/6K1 w - - 0 1',
        objetivo: 'mate1', solucion: ['g5g7'],
        enunciado: 'Tu alfil oscuro protege g7 y el alfil rival no puede ayudar. ¡Mate en 1!',
        explicacion: 'Qxg7 es mate: el alfil de d4 protege a la dama y el rey no escapa.',
        pistas: { 'no-cumple-objetivo': 'Come el peón que está delante del rey. Tu alfil lo protege.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: FINAL,
      modo: 'suelta',
      pasos: [
        { di: 'Ahora un final. Tengo un peón de más (c3). Mi alfil es claro y el suyo, oscuro.', hacer: [{ marcar: ['c3'], tipo: 'v1' }, { marcar: ['e2'], tipo: 'sol' }, { marcar: ['d6'], tipo: 'luna' }] },
        { di: 'Mi peón debe pasar por c4, c5, c6 y c7. Su alfil vigila las oscuras: c5 y c7.', hacer: [{ limpiar: true }, { marcar: ['c4', 'c6'], tipo: 'sol' }, { marcar: ['c5', 'c7'], tipo: 'x' }] },
        { di: 'Mi alfil claro no puede ayudar al peón en esas casillas oscuras.', hacer: [{ flecha: ['d6', 'c5'] }, { flecha: ['d6', 'c7'] }] },
        { di: 'Los alfiles nunca se cruzan, no se pueden cambiar. Por eso suele ser tablas.', hacer: [{ limpiar: true }, { marcar: ['e2', 'd6'], tipo: 'zona' }] },
        { di: 'Con muchos peones de más sí se puede ganar. Aquí el motor ve la posición igualada.', hacer: [{ limpiar: true }, { marcar: ['c3'], tipo: 'v1' }] },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'El ataque de Tal',
      ejercicios: [
        {
          id: 's23-e3', tipo: 'mueve', modo: 'ajedrez',
          fen: '3r1rk1/ppq2ppp/5b2/8/2P5/3Q2P1/PP2RPBP/4R1K1 w - - 5 21',
          objetivo: 'llega', pieza: 'g2', destino: 'd5', solucion: ['g2d5'],
          enunciado: 'Colores cambiados: tu alfil claro es de otro color que el rival. ¡Ponlo en d5!',
          explicacion: 'Desde d5 el alfil claro apunta a f7 y el alfil rival no puede defender allí.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el alfil de g2, en diagonal.',
            'no-cumple-objetivo': 'Lleva el alfil al centro, a d5.',
          },
        },
        {
          id: 's23-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: '3q1r1k/5p1p/1p4p1/p2B2bP/2P5/1P3QP1/P4P2/3R2K1 w - - 4 30',
          objetivo: 'llega', pieza: 'd5', destino: 'f7', solucion: ['d5f7'],
          enunciado: 'Colores cambiados: ¡come el peón de f7! Su alfil oscuro no lo protege.',
          explicacion: 'Bxf7: es una casilla clara y el alfil rival, de otro color, no la defiende.',
          pistas: {
            'pieza-no-corresponde': 'Usa tu alfil de d5.',
            'no-cumple-objetivo': 'Come el peón de f7 por la diagonal.',
          },
        },
        {
          id: 's23-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: '5r1k/4qB1p/1p4p1/p5bP/2P5/1P3QP1/P4P2/3R2K1 w - - 1 31',
          objetivo: 'llega', pieza: 'd1', destino: 'd7', solucion: ['d1d7'],
          enunciado: 'Colores cambiados: entra con la torre a la séptima fila. Ataca la dama.',
          explicacion: 'Rd7 ataca la dama de e7. Con el alfil de otro color, el rival no se defiende.',
          pistas: {
            'pieza-no-corresponde': 'Usa la torre de d1.',
            'no-cumple-objetivo': 'La columna d está libre. Sube hasta la fila de la dama rival.',
          },
        },
      ],
    },
    // Línea: Averbakh – Tal, Riga 1958. Jugadas 21 a 33. FEN = posición tras 21.Rad1 (juegan negras).
    {
      tipo: 'linea',
      id: 's23-linea',
      titulo: 'Tal ataca con su alfil',
      cabecera: 'Averbakh – Tal · Riga, 1958',
      fen: '4r1k1/pp2rpbp/3q2p1/2p5/8/5B2/PPQ2PPP/3R1RK1 b - - 5 21',
      lado: 'b',
      intro: 'Una partida de 1958 en Riga: Tal jugó con negras contra Averbakh y ganó. Tiene un peón de más y un alfil oscuro contra el alfil claro blanco. Vemos las jugadas 21 a 33. ¡Atención a las casillas oscuras!',
      pasos: [
        {
          san: 'Bd4 a4',
          di: 'Tal pone su alfil oscuro en d4, una casilla central, y apunta al peón de f2. El alfil blanco es claro y no puede echarlo. Las blancas empujan a4.',
          hacer: [{ flecha: ['d4', 'f2'] }],
        },
        {
          san: 'b6 b3',
          di: 'El peón negro sube a b6 y protege el peón de c5. Las blancas responden con b3.',
        },
        {
          san: 'Re5 Rd2',
          di: 'La torre negra va a e5. La torre blanca se coloca en d2.',
        },
        {
          san: 'h5 Re2',
          di: 'Tal empieza a mover sus peones del lado del rey para atacar. La torre blanca va a e2.',
        },
        {
          san: 'Rxe2 Bxe2',
          di: 'Se cambia un par de torres y el alfil blanco recaptura.',
        },
        {
          san: 'h4 Kh1',
          di: 'El peón negro avanza a h4, cerca del rey blanco. El rey blanco se mueve a h1.',
          hacer: [{ marcar: ['h4'], tipo: 'sol' }],
        },
        {
          san: 'Qf4 g3',
          di: 'La dama negra va a f4. Las blancas juegan g3 para atacarla.',
        },
        {
          san: 'Qf6 Qd1',
          di: 'La dama vuelve a f6 y sigue vigilando la casilla f2. La dama blanca se pone en d1.',
        },
        {
          san: 'Rd8 Bg4',
          di: 'La torre negra va a d8, de cara a la dama blanca. El alfil blanco sale a g4.',
        },
        {
          san: 'Bxf2 Qe2',
          di: 'Tal come el peón de f2. Es una casilla oscura, y el alfil claro de las blancas no puede protegerla. La dama blanca va a e2.',
          hacer: [{ marcar: ['f2'], tipo: 'objetivo' }],
        },
        {
          san: 'Rd2 Qe8+',
          di: 'La torre negra entra en d2 y ataca la dama blanca. La dama escapa dando jaque en e8.',
          hacer: [{ flecha: ['d2', 'e2'] }],
        },
        {
          san: 'Kg7 gxh4',
          di: 'El rey negro se pone a salvo en g7. Las blancas comen el peón de h4.',
        },
        {
          san: 'Qd4',
          di: 'La dama negra se centraliza en d4. Según el motor de análisis, las negras tienen una gran ventaja. Tal ganó esta partida; aquí la cortamos.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes cómo juegan los alfiles de otro color: peligrosos al atacar y difíciles de ganar en finales!' },
  ],
};
