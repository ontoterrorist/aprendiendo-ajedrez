// Partida clásica 49: José Raúl Capablanca – Alexander Alekhine, Buenos Aires 1927 (match por el título mundial), 1-0 en 36 jugadas.
// Cabecera del PGN: "Capablanca, J. - Alekhine, A.", "7th matchgame, Buenos Aires", 1927.??.?? (la fecha del PGN no está completa).
// Elección documentada: no hay en la colección una partida corta y célebre de este match con Capablanca de blancas y victoria; esta es una de sus victorias de blancas,
// de 36 jugadas, con una idea simple: el rey blanco sigue en el centro, pero Capablanca deja que la dama negra tome un peón, saca una torre a la séptima fila y gana.
// Fuentes de las jugadas (la misma partida): PGN "Capablanca - Move by Move" (Lakdawala, Everyman 2012), que sigue el orden 3.Nc3 Nf6 4.Nf3 Nbd7, y el PGN
// "Paul Morphy and the Golden Age of Chess" (Napier), con 3.Nf3 Nd7 4.Nc3 Ngf6 (misma posición después de 4 jugadas). Se usa el orden de Lakdawala.
// Ambas terminan en 36.Ra7 con 1-0; se declara abandono (las blancas ganan dos peones; Stockfish da +5.3).
// Comprobado con Stockfish (prof. 18): 19.Bd3 es la mejor (+1.6; la siguiente da +0.8), 20.Bxh7+ la mejor (+1.6; la siguiente +0.1), 30.Qxg7 la mejor (+6.1).
// Lleva el color del ganador: las blancas (lado 'w'). Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c49',
  numero: 49,
  titulo: 'Capablanca – Alekhine',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Capablanca – Alekhine',
      texto: 'Buenos Aires, 1927. Un match por el título mundial y una victoria de Capablanca con un peón regalado.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c49-linea',
      titulo: 'Un peón regalado y una torre en la séptima',
      cabecera: 'Capablanca – Alekhine · Buenos Aires, 1927',
      lado: 'w',
      final: 'abandono',
      intro: 'En el match por el título mundial de Buenos Aires, en 1927, Capablanca ganó con blancas a Alekhine en 36 jugadas. Mira cómo deja que le tomen un peón y, a cambio, mete una torre en la fila de los peones negros.',
      pasos: [
        {
          san: 'd4 d5 c4 e6',
          di: 'Capablanca abre con el peón de dama y ataca el peón de d5 con c4. Las negras defienden con e6, una defensa muy sólida.',
        },
        {
          san: 'Nc3 Nf6 Nf3 Nbd7',
          di: 'Cada bando saca sus caballos. Las blancas juegan Nc3 y Nf3, y las negras f6 y d7. Todavía nadie ha hecho nada extraño: cada uno está sacando sus piezas.',
        },
        {
          san: 'Bg5 c6 e3 Qa5',
          di: 'El alfil blanco clava al caballo de f6. El peón de c6 sostiene a d5 y la dama negra sale a a5 para atacar al caballo de c3.',
        },
        {
          san: 'Nd2 Bb4 Qc2 O-O',
          di: 'El caballo de f3 va a d2 para proteger a c3 y el alfil negro sale a b4. La dama blanca va a c2, y las negras enrocan para poner a su rey a salvo.',
        },
        {
          san: 'Bh4 c5 Nb3 Qa4',
          di: 'El alfil de g5 se retira a h4 y las negras empujan c5 para abrir el centro. El caballo blanco ataca a la dama con Nb3 y ella se va a a4.',
        },
        {
          san: 'Bxf6 Nxf6 dxc5 Ne4',
          di: 'Las blancas cambian el alfil por el caballo de f6 y capturan en c5. El caballo negro salta a e4 y ataca al caballo de c3 y al peón de c5.',
        },
        {
          san: 'cxd5 Bxc3+ bxc3 Nxc5',
          di: 'Las blancas capturan en d5. El alfil negro toma el caballo de c3 con jaque y las blancas recapturan. Después el caballo negro toma en c5 y ataca al caballo de b3.',
        },
        {
          san: 'Rd1 exd5 Rxd5 Nxb3',
          di: 'Las negras recapturan en d5 con el peón, la torre blanca lo captura a su vez, y luego se cambian los caballos en b3. Mira que el rey blanco sigue en e1: todavía no enroca.',
        },
        {
          san: 'axb3 Qc6 Rd4 Re8',
          di: 'La dama negra se pone en c6, mira al peón de g2 y ataca a la torre blanca. La torre sube a d4 y las negras ponen la suya en e8, frente al rey blanco.',
        },
        {
          san: 'Bd3 Qxg2 Bxh7+ Kf8',
          di: 'Capablanca deja que la dama se coma el peón de g2: a cambio, su alfil captura en h7 con jaque. El rey negro tiene que irse a f8.',
          hacer: [{ flecha: ['d3', 'h7'] }, { marcar: ['g2'], tipo: 'x' }],
        },
        {
          san: 'Be4 Qh3 Qd2 Be6',
          di: 'El alfil ataca a la dama desde e4 y ella se va a h3. La dama blanca baja a d2 y las negras por fin sacan el alfil de c8 a e6.',
        },
        {
          san: 'c4 a5 Rg1 Qxh2',
          di: 'El peón de c4 queda protegido por b3. Las negras juegan a5. La torre blanca va a g1, y la dama negra se come el peón de h2 y ataca a esa torre.',
        },
        {
          san: 'Rh1 Qc7',
          di: 'La torre vuelve a h1 y ataca a la dama, que se retira a c7. Las negras tienen dos peones de más, pero las piezas blancas están más activas.',
        },
        {
          san: 'Qb2 Qc5',
          di: 'La dama blanca se va a b2, a la diagonal larga que apunta al peón de g7. La dama negra sale a c5 y ataca a la torre de d4 y al peón de c4.',
        },
        {
          san: 'Bd5 Ra6 Re4 Rd6',
          di: 'El alfil blanco se instala en d5 y la torre de d4 sale a e4. Las negras llevan una torre a a6 y luego a d6 para proteger a su alfil de e6.',
        },
        {
          san: 'Rh7 Ke7',
          di: 'La torre blanca se mete en h7, en la fila de los peones negros. El rey negro sube a e7, pero queda muy expuesto, y Capablanca lo aprovecha.',
          hacer: [{ flecha: ['h1', 'h7'] }, { marcar: ['f7', 'g7'], tipo: 'objetivo' }],
        },
        {
          san: 'Qxg7 Kd8 Bxe6 fxe6',
          di: 'La dama se lleva el peón de g7. Las blancas cambian el alfil por el alfil negro y las negras recapturan con el peón de f.',
          hacer: [{ flecha: ['b2', 'g7'] }],
        },
        {
          san: 'Qxb7 Qb4+ Qxb4 axb4',
          di: 'La dama blanca captura el peón de b7. Las negras dan jaque con la dama y se cambian damas. Capablanca ya tiene ventaja y juega tranquilo.',
        },
        {
          san: 'c5 Rc6 Rxb4 Rxc5 Ra7',
          di: 'El peón de c avanza y las negras mueven su torre. Después la torre blanca captura en b4 y la negra toma en c5. Con Ra7 las dos torres blancas quedan activas. Las negras se rinden.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c49-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: 'r1b1r1k1/pp3ppp/2q5/8/3R4/1PP1P3/2Q2PPP/4KB1R w K - 3 19',
        objetivo: 'llega',
        pieza: 'f1',
        destino: 'd3',
        solucion: ['f1d3'],
        enunciado: 'Eres Capablanca. Saca tu alfil a una diagonal que apunte al rey, aunque tu peón de g2 quede en riesgo.',
        explicacion: 'Bd3: el alfil mira a h7. Si la dama toma en g2, tu alfil captura en h7 con jaque.',
        pistas: { 'no-cumple-objetivo': 'Lleva el alfil de f1 a d3, donde apunta al peón de h7.', 'pieza-no-corresponde': 'Usa el alfil que está en f1.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c49-e2',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: 'r1b1r1k1/pp3ppp/8/8/3R4/1PPBP3/2Q2PqP/4K2R w K - 0 20',
        objetivo: 'llega',
        pieza: 'd3',
        destino: 'h7',
        solucion: ['d3h7'],
        enunciado: 'Eres Capablanca. La dama negra se comió el peón de g2. Tu alfil puede responder con jaque.',
        explicacion: 'Bxh7+: el alfil captura un peón con jaque y el rey negro tiene que ir a f8.',
        pistas: { 'no-cumple-objetivo': 'Captura en h7 con el alfil de d3.', 'pieza-no-corresponde': 'Usa el alfil de d3.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c49-e3',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '4r3/1p2kppR/3rb3/p1qB4/2P1R3/1P2P3/1Q3P2/4K3 w - - 10 30',
        objetivo: 'llega',
        pieza: 'b2',
        destino: 'g7',
        solucion: ['b2g7'],
        enunciado: 'Eres Capablanca. Tu dama mira por la diagonal larga y el peón de g7 está desprotegido. ¿Lo capturas?',
        explicacion: 'Qxg7: la dama gana un peón y se mete junto al rey negro.',
        pistas: { 'no-cumple-objetivo': 'Lleva la dama de b2 hasta g7 por la diagonal.', 'pieza-no-corresponde': 'Usa la dama de b2.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Capablanca y Alekhine!' },
  ],
};
