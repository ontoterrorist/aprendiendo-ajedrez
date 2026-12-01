// Partida clásica 51: Aron Nimzowitsch – José Raúl Capablanca, Nueva York 1927 (PGN: "Nimzowitsch, Aaron - Capablanca, Jose Raul", evento "New York", 1927.??.??), 0-1 en 41 jugadas.
// SUSTITUCIÓN: se pidió Capablanca – Nimzowitsch (Berlín, 1928). En la colección solo hay dos partidas de Berlín 1928 ("Berlin Tageblatt") y son tablas cortas
// (31 y 33 jugadas por separado, 1/2-1/2), sin nada que enseñar. Se usa en su lugar esta partida de Nueva York 1927, ganada por Capablanca con negras.
// Idea para niños: las dos torres negras invaden la segunda fila (la de los peones blancos) y se comen los peones f2 y h2.
// Fuente de las jugadas: PGN "Aaron Nimzowitsch - GameBase.pgn" (Nimzowitsch, Aaron - Capablanca, Jose Raul | New York | 1927, 0-1, 82 plies). Solo aparece en este archivo;
// el otro Nimzowitsch – Capablanca de Nueva York 1927 que hay en la colección (46 jugadas, Caro-Kann con avance) es otra partida. Las jugadas son legales (las valida el programa).
// La línea llega hasta 33...Qxg4 (las negras tienen gran ventaja, Stockfish prof. 18: -5.7 para las blancas) y se corta ahí; el PGN sigue hasta la jugada 41 (41.Re8+ Kh7), sin final claro. Se omite `final`.
// Comprobado con Stockfish (prof. 18): 26...e5 (-1.3), 27...Rdd2 (-1.5, la otra es +0.1) y 30...Rxh2 (-6.2) son lo mejor en su posición. 25...Rc2 no es la mejor (la posición es casi igual).
// Ejercicios volteados (mueven negras en la partida). Lleva el color del ganador: las negras (lado 'b'). Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c51',
  numero: 51,
  titulo: 'Nimzowitsch – Capablanca',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Nimzowitsch – Capablanca',
      texto: 'Nueva York, 1927. Dos torres que invaden la segunda fila y se comen los peones.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c51-linea',
      titulo: 'Dos torres en la segunda fila',
      cabecera: 'Nimzowitsch – Capablanca · Nueva York, 1927',
      lado: 'b',
      intro: 'En Nueva York, en 1927, José Raúl Capablanca ganó con negras a Aron Nimzowitsch en 41 jugadas. Aquí vemos hasta la jugada 33. Fíjate en las torres negras: llegan a la fila de los peones blancos y se los van comiendo.',
      pasos: [
        {
          san: 'c4 Nf6 Nf3 e6',
          di: 'Nimzowitsch empieza con el peón de c4 y saca un caballo. Capablanca saca el suyo a f6 y planta el peón en e6. Nadie tiene prisa: cada uno prepara sus piezas.',
        },
        {
          san: 'd4 d5 e3 Be7',
          di: 'Las blancas ponen el peón en d4 y las negras contestan con d5: los dos pelean por el centro. Los dos preparan alfiles: e3 abre el del blanco y Be7, el del negro.',
        },
        {
          san: 'Nbd2 O-O Bd3 c5',
          di: 'Las blancas sacan el otro caballo, y las negras enrocan para poner al rey a salvo. El alfil blanco va a d3. Las negras atacan el centro con c5.',
        },
        {
          san: 'dxc5 Na6 O-O Nxc5',
          di: 'Las blancas capturan en c5. El caballo negro va a a6 y desde allí recupera el peón. Ahora ese caballo ataca al alfil de d3. Las blancas ya enrocaron.',
        },
        {
          san: 'Be2 b6 cxd5 Nxd5',
          di: 'El alfil blanco se retira a e2. Las negras juegan b6 para sacar su alfil a b7. Las blancas capturan en d5 y las negras recapturan con el caballo.',
        },
        {
          san: 'Nb3 Bb7 Nxc5 Bxc5',
          di: 'El caballo de b3 ataca al caballo de c5, y se cambian los caballos. Las negras sacan el alfil a b7: ahora el de c5 mira hacia el rey blanco.',
        },
        {
          san: 'Qa4 Qf6 Ba6 Bxa6',
          di: 'La dama blanca va a a4 y las negras ponen la suya en f6. El alfil blanco se ofrece en a6 para un cambio de alfiles, y las negras aceptan.',
        },
        {
          san: 'Qxa6 Nb4 Qe2 Rfd8',
          di: 'La dama blanca recaptura en a6, pero el caballo negro salta a b4 y la ataca. Por eso la dama se va a e2. Capablanca pone una torre en la columna d.',
        },
        {
          san: 'a3 Nd3 Ne1 Nxe1',
          di: 'El peón de a3 echa al caballo de b4, que salta a d3: un puesto muy incómodo para las blancas. El caballo blanco intenta cambiarlo y se cambian los caballos.',
        },
        {
          san: 'Rxe1 Rac8 Rb1 Qe5',
          di: 'La torre blanca recaptura en e1. Capablanca pone su otra torre en la columna c y centraliza la dama en e5. Las blancas defienden el peón de b2 con Rb1.',
        },
        {
          san: 'g3 Qd5 b4 Bf8',
          di: 'El peón de g3 protege al rey y las negras centralizan la dama en d5. Con b4, el peón blanco ataca al alfil de c5, que se retira a f8.',
        },
        {
          san: 'Bb2 Qa2 Ra1 Qb3',
          di: 'El alfil blanco sale a b2. La dama negra se mete en a2 y ataca al alfil. La torre la echa con Ra1 y la dama baja a b3, muy cerca de las piezas blancas.',
        },
        {
          san: 'Bd4 Rc2 Qa6 e5',
          di: 'El alfil se pone en d4 y Capablanca juega una torre a c2, la segunda fila, y ataca a la dama de e2. La dama blanca se va a a6 y las negras atacan al alfil con e5.',
          hacer: [{ flecha: ['c8', 'c2'] }, { marcar: ['c2'], tipo: 'zona' }],
        },
        {
          san: 'Bxe5 Rdd2 Qb7 Rxf2',
          di: 'El alfil captura el peón. Entonces la otra torre negra salta a d2: ¡dos torres en la segunda fila! La dama blanca ataca el peón de a7, pero la torre negra se come el peón de f2.',
          hacer: [{ flecha: ['d8', 'd2'] }, { marcar: ['c2', 'd2'], tipo: 'sol' }],
        },
        {
          san: 'g4 Qe6 Bg3 Rxh2',
          di: 'Las blancas empujan el peón de g4. La dama negra va a e6 y apunta a él. El alfil blanco se pone en g3, pero la torre de f2 se come el peón de h2.',
        },
        {
          san: 'Qf3 Rhg2+ Qxg2 Rxg2+',
          di: 'La dama blanca baja a f3. La torre negra da jaque en g2 y la dama blanca la captura. Entonces la otra torre negra captura la dama, también con jaque.',
        },
        {
          san: 'Kxg2 Qxg4',
          di: 'El rey blanco captura la torre. Las negras tienen una dama y un alfil; las blancas, dos torres y un alfil. Pero las negras tienen más peones y su dama se come otro. La partida siguió hasta la jugada 41 y ganó Capablanca.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c51-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: 'r3r1k1/2R2p1p/pQ2p1p1/1p1b4/8/qP2P3/P4PPP/3R1BK1 w - - 8 26',
        objetivo: 'llega',
        pieza: 'e3',
        destino: 'e4',
        solucion: ['e3e4'],
        enunciado: 'Colores cambiados: juegas con blancas. Tu peón de e3 puede atacar al alfil de d5.',
        explicacion: 'e5 en la partida: el peón ataca al alfil. Si lo captura, entra la otra torre en la segunda fila.',
        pistas: { 'no-cumple-objetivo': 'Avanza el peón de e3 a e4: ataca al alfil.', 'pieza-no-corresponde': 'Usa el peón que está en e3.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c51-e2',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: 'r3r1k1/2R2p1p/pQ2p1p1/1p6/4b3/qP6/P4PPP/3R1BK1 w - - 0 27',
        objetivo: 'llega',
        pieza: 'd1',
        destino: 'd7',
        solucion: ['d1d7'],
        enunciado: 'Colores cambiados: juegas con blancas. Lleva la torre de d1 a la fila 7, junto a la otra.',
        explicacion: 'Rdd2 en la partida: dos torres en la segunda fila atacan a los peones del rey rival.',
        pistas: { 'no-cumple-objetivo': 'Lleva la torre de d1 a d7: así dos torres están en la misma fila.', 'pieza-no-corresponde': 'Usa la torre que está en d1.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c51-e3',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: 'r3r1k1/2R2R1p/p3p1b1/1p4p1/8/1P2Q3/Pq3PPP/5BK1 w - - 2 30',
        objetivo: 'llega',
        pieza: 'f7',
        destino: 'h7',
        solucion: ['f7h7'],
        enunciado: 'Colores cambiados: juegas con blancas. Tu torre de f7 puede comerse un peón de la fila 7.',
        explicacion: 'Rxh2 en la partida: la torre gana el peón de h2 y las negras siguen atacando.',
        pistas: { 'no-cumple-objetivo': 'Captura el peón de h7 con la torre de f7.', 'pieza-no-corresponde': 'Usa la torre que está en f7.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Nimzowitsch y Capablanca!' },
  ],
};
