// Superaventura 40: La gran estrategia.
// Idea: una partida entera mezcla varias ideas del curso: un buen centro, piezas bien desarrolladas, una casilla débil del rival,
// ganar peones con jugadas sencillas y cambiar las damas cuando ya vas por delante.
// Ejemplo real: Capablanca – Burn, San Sebastián, 1911, jugadas 1 a 29 (Capablanca, blancas, ganó en la jugada 46).
// Fuente de las jugadas: PGN de Eric, "Chess Fundamentals [Everyman 2007]" (Capablanca), 91 plies, resultado 1-0; el comentario del PGN dice
// "Black Resigns" tras 46.g6. La línea se corta en la jugada 29 (partida de 46) y no declara 'final'.
// Stockfish (prof. 18): son la mejor jugada 9.Bc2, 11.dxe4 (+0.3 contra -2.0 de 11.Ng5), 12.Bg5, 13.Ne3, 15.Nd5 (+1.7), 16.exd5, 19.Bxf6, 20.Qe4, 21.Qxh7+,
// 22.Nh4, 23.Qxh6, 24.Nf5, 27.Be2 y 29.Bc4. La ventaja crece de +0.7 (jugada 14) a +1.7 (15.Nd5) y +3.5 (jugada 30). Tras 26.Bxh5 las blancas
// tienen 6 peones contra 4 con las piezas iguales (cuento hecho a mano con el FEN de fen.mjs).
// Ejercicios: posiciones reales de la partida con las blancas (Capablanca) al mover; no hace falta voltear.
// Las explicaciones de Capi son originales (CC BY 4.0).

const POS_15 = 'r3r1k1/2p1qppp/p1n1bn2/1pb1p1B1/4P3/2P1NN2/PPB1QPPP/R4RK1 w - - 7 15';

export default {
  id: 's40',
  numero: 40,
  titulo: 'La gran estrategia',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'La gran estrategia',
      texto: 'Una partida entera, con todas las ideas juntas. ¡Capablanca en acción!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: POS_15,
      modo: 'suelta',
      pasos: [
        { di: 'Una partida entera usa muchas ideas a la vez. Mira esta posición, a mitad de camino.', hacer: [] },
        { di: 'Idea 1, el centro: el peón blanco de e4 manda en el centro.', hacer: [{ marcar: ['e4'], tipo: 'sol' }] },
        { di: 'Idea 2, piezas activas: el alfil de g5 clava al caballo de f6, y los caballos miran al centro.', hacer: [{ limpiar: true }, { marcar: ['g5', 'e3', 'f3'], tipo: 'luz' }, { flecha: ['g5', 'f6'] }] },
        { di: 'Idea 3, una casilla débil: d5. Ningún peón negro la vigila y mi caballo puede llegar.', hacer: [{ limpiar: true }, { marcar: ['d5'], tipo: 'zona' }, { flecha: ['e3', 'd5'] }] },
        { di: 'Y si ganas peones, cambia las damas: así el rival tiene menos jugadas peligrosas.', hacer: [{ limpiar: true }, { marcar: ['e2', 'e7'], tipo: 'x' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's40-e1', tipo: 'toca', modo: 'ajedrez', fen: 'r2q1rk1/2p2ppp/p1n1bn2/1pb1p1B1/4P3/2P2N2/PPB1QPPP/R3KN1R w KQ - 3 13',
        objetivo: 'toca', acepta: { lista: ['f6', 'c6'] }, solucion: ['f6'],
        enunciado: 'Toca el caballo negro que está clavado por tu alfil de g5.',
        explicacion: 'Si el caballo de f6 se mueve, tu alfil de g5 mira directo a la dama negra.',
        pistas: { 'toca-otra': 'Sigue la diagonal del alfil de g5. ¿Qué hay en ella antes de la dama?' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's40-e2', tipo: 'mueve', modo: 'ajedrez', fen: 'r1bq1rk1/2p1bppp/p1n2n2/1p2p3/4p3/2PP1N2/PPB1QPPP/R1B1KN1R w KQ - 0 11',
        objetivo: 'llega', pieza: 'd3', destino: 'e4', solucion: ['d3e4'],
        enunciado: 'Recupera el peón y arma tu centro: come en e4 con el peón de d3.',
        explicacion: 'Con el peón en e4 tienes un centro firme y tus piezas lo apoyan.',
        pistas: {
          'pieza-no-corresponde': 'Usa el peón de d3: come en diagonal.',
          'no-cumple-objetivo': 'El peón de d3 puede comer un peón negro en e4.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's40-e3', tipo: 'mueve', modo: 'ajedrez', fen: 'r1bq1rk1/2p2ppp/p1n2n2/1pb1p3/4P3/2P2N2/PPB1QPPP/R1B1KN1R w KQ - 1 12',
        objetivo: 'llega', pieza: 'c1', destino: 'g5', solucion: ['c1g5'],
        enunciado: 'Desarrolla tu alfil de c1 y clava el caballo de f6.',
        explicacion: 'Alfil en g5: sale a jugar y clava al caballo contra la dama negra.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el alfil que aún no ha salido, el de c1.',
          'no-cumple-objetivo': 'El alfil va por la diagonal hasta la casilla g5.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Las ideas de Capablanca',
      ejercicios: [
        {
          id: 's40-e4', tipo: 'mueve', modo: 'ajedrez', fen: POS_15,
          objetivo: 'llega', pieza: 'e3', destino: 'd5', solucion: ['e3d5'],
          enunciado: 'La casilla d5 es débil. Pon tu caballo de e3 allí.',
          explicacion: 'El caballo en d5 es muy fuerte: ningún peón negro puede echarlo.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el caballo de e3, el que mira hacia d5.',
            'no-cumple-objetivo': 'El caballo salta a la casilla débil: d5.',
          },
        },
        {
          id: 's40-e5', tipo: 'mueve', modo: 'ajedrez', fen: 'r3r1k1/2p1qppp/p1n2n2/1pbbp1B1/4P3/2P2N2/PPB1QPPP/R4RK1 w - - 0 16',
          objetivo: 'llega', pieza: 'e4', destino: 'd5', solucion: ['e4d5'],
          enunciado: 'El alfil negro comió tu caballo. ¡Recaptura con el peón!',
          explicacion: 'El peón de d5 gana espacio y ataca al caballo de c6.',
          pistas: {
            'pieza-no-corresponde': 'Recaptura con el peón de e4.',
            'no-cumple-objetivo': 'El peón de e4 come en diagonal, en d5.',
          },
        },
        {
          id: 's40-e6', tipo: 'mueve', modo: 'ajedrez', fen: 'rn2rk2/2p2ppQ/p2b3q/3Pp3/P6N/8/1PB2PPP/R4RK1 w - - 3 23',
          objetivo: 'captura', destino: 'h6', solucion: ['h7h6'],
          enunciado: 'Vas ganando un peón. ¡Cambia las damas!',
          explicacion: 'Con ventaja, cambiar damas es lo seguro: el rival pierde jugadas peligrosas.',
          pistas: { 'no-cumple-objetivo': 'Tu dama de h7 puede comer la dama negra de h6.' },
        },
        {
          id: 's40-e7', tipo: 'mueve', modo: 'ajedrez', fen: 'rn2rk2/2p2p2/p2b3p/3Pp3/P6N/8/1PB2PPP/R4RK1 w - - 0 24',
          objetivo: 'llega', pieza: 'h4', destino: 'f5', solucion: ['h4f5'],
          enunciado: 'Lleva tu caballo a una casilla fuerte: f5.',
          explicacion: 'Desde f5 el caballo ataca el peón de h6 y el alfil de d6.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el caballo de h4.',
            'no-cumple-objetivo': 'El caballo salta a f5.',
          },
        },
        {
          id: 's40-e8', tipo: 'mueve', modo: 'ajedrez', fen: 'r3rk2/2p2p2/p2b1n2/3PpN1B/P7/8/1P3PPP/R4RK1 w - - 1 27',
          objetivo: 'llega', pieza: 'h5', destino: 'e2', solucion: ['h5e2'],
          enunciado: 'El caballo negro ataca tu alfil de h5. ¡Ponlo a salvo en e2!',
          explicacion: 'Be2 salva el alfil y mantiene tu ventaja de peones.',
          pistas: {
            'pieza-no-corresponde': 'Salva el alfil de h5.',
            'no-cumple-objetivo': 'El alfil retrocede por la diagonal hasta e2.',
          },
        },
      ],
    },
    // Fragmento real: Capablanca – Burn, San Sebastián, 1911. Jugadas 1 a 29.
    {
      tipo: 'linea',
      id: 's40-linea',
      titulo: 'Un plan, paso a paso',
      cabecera: 'Capablanca – Burn · San Sebastián, 1911',
      lado: 'w',
      intro: 'Una partida real de San Sebastián 1911. Tú llevas las blancas (Capablanca). Vemos las primeras 29 jugadas; la partida siguió hasta la 46 y las negras se rindieron. Fíjate cómo se juntan el centro, las piezas y las casillas débiles.',
      pasos: [
        {
          san: 'e4 e5 Nf3 Nc6 Bb5 a6',
          di: 'Apertura clásica: peones al centro, caballos afuera y el alfil blanco apuntando al caballo de c6.',
          hacer: [{ marcar: ['e4', 'e5'], tipo: 'zona' }],
        },
        {
          san: 'Ba4 Nf6 d3 d6',
          di: 'Capablanca juega con calma: d3 apoya el peón de e4 y construye el centro sin prisas.',
          hacer: [{ marcar: ['d3', 'e4'], tipo: 'sol' }],
        },
        {
          san: 'c3 Be7 Nbd2 O-O',
          di: 'Otro peón al centro, c3, y el caballo sale a d2. Las negras sacan su alfil y enrocan: su rey queda a salvo.',
        },
        {
          san: 'Nf1 b5 Bc2 d5',
          di: 'El caballo va a f1 para llegar luego a e3. Las negras empujan b5 y d5 para ganar espacio.',
          hacer: [{ flecha: ['d2', 'f1'] }],
        },
        {
          san: 'Qe2 dxe4 dxe4 Bc5',
          di: 'Las negras cambian en e4 y Capablanca recoge con el peón de d: se queda con un peón firme en el centro.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }],
        },
        {
          san: 'Bg5 Be6',
          di: 'El alfil de c1 sale a g5 y clava el caballo de f6 contra la dama. Más piezas en juego: ¡desarrollo!',
          hacer: [{ flecha: ['g5', 'f6'] }],
        },
        {
          san: 'Ne3 Re8',
          di: 'El caballo llega a e3, donde mira a d5 y f5, dos casillas importantes.',
          hacer: [{ marcar: ['d5', 'f5'], tipo: 'zona' }],
        },
        {
          san: 'O-O Qe7',
          di: 'Capablanca enroca: todas sus piezas ya están listas. La casilla d5 queda libre y ningún peón negro la vigila.',
          hacer: [{ marcar: ['d5'], tipo: 'zona' }],
        },
        {
          san: 'Nd5 Bxd5 exd5 Nb8',
          di: 'El caballo salta a la casilla débil. Las negras lo cambian por su alfil y el peón recapturador de d5 ataca al caballo de c6, que retrocede.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'a4 b4 cxb4 Bxb4',
          di: 'a4 ataca el peón de b5. Las negras lo empujan, se cambian peones y el alfil negro se coloca en b4.',
          hacer: [{ flecha: ['a2', 'a4'] }],
        },
        {
          san: 'Bxf6 Qxf6 Qe4 Bd6',
          di: 'El alfil quita el caballo de f6. La dama sale a e4 y, junto con el alfil de c2, apunta al peón de h7.',
          hacer: [{ marcar: ['h7'], tipo: 'objetivo' }],
        },
        {
          san: 'Qxh7+ Kf8 Nh4 Qh6',
          di: 'La dama gana el peón de h7 con jaque. El rey negro va a f8 y las negras ofrecen cambiar las damas poniendo la suya en h6.',
          hacer: [{ marcar: ['h7'], tipo: 'x' }],
        },
        {
          san: 'Qxh6 gxh6 Nf5 h5',
          di: 'Capablanca va ganando y cambia las damas. El caballo llega a f5, una casilla fuerte, y ataca el peón de h6 y el alfil de d6.',
          hacer: [{ marcar: ['f5'], tipo: 'sol' }],
        },
        {
          san: 'Bd1 Nd7 Bxh5 Nf6',
          di: 'El alfil recoge el peón de h5. Ahora las blancas tienen dos peones más y las piezas iguales. El caballo negro ataca el alfil.',
          hacer: [{ marcar: ['h5'], tipo: 'x' }],
        },
        {
          san: 'Be2 Nxd5 Rfd1 Nf4',
          di: 'El alfil se pone a salvo. Las negras recuperan el peón de d5. La torre blanca ataca esa zona y el caballo negro salta a f4.',
        },
        {
          san: 'Bc4 Red8',
          di: 'El alfil va a c4 y se queda firme. Las blancas tienen un peón de ventaja y todas sus piezas bien colocadas. Hasta aquí vemos la partida.',
          hacer: [{ marcar: ['c4'], tipo: 'sol' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes juntar muchas ideas en una partida!' },
  ],
};
