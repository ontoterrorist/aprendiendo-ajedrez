// Superaventura 3: Rey a salvo.
// Idea: enroca pronto, no rompas el escudo de peones delante del rey y no dejes el rey en el centro mientras se abren líneas.
// Línea final: Jones – So, New in Chess Preliminaries (Chess24.com), 2021. Las jugadas salen del PGN del curso
// "The Method of Quick Development" (E. Atalik, Chessable 2021; capítulo 3, "Playing Against the Uncastled King"),
// fragmento de la jugada 4 a la 18. El fichero no trae fecha completa ni resultado, así que no se afirma el resultado.
// Lleva el color del que enseña la idea: las blancas (atacan al rey sin enrocar).
// Comprobado con Stockfish: hasta 11.Bg5 la partida está igualada; 11...Bc5 es el error (12.Nh4 da más de +3.9) y 12.Nh4, 13.c4,
// 8.Nc3 y 16.f4 son las mejores o casi (16.Nf3 vale 0,3 más). No se afirma que 9...Be6 sea un error.
// Las explicaciones de Capi son originales (CC BY 4.0).

const ITALIANA = 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4';

export default {
  id: 's03',
  numero: 3,
  titulo: 'Rey a salvo',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Rey a salvo',
      texto: 'Tu rey es lo más valioso. ¡No lo dejes en medio de la batalla!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Mi rey está en e1, en el centro. Allí hay peligro.', hacer: [{ marcar: ['e1'], tipo: 'x' }] },
        { di: 'Enroco: el rey salta dos casillas y la torre pasa a su lado.', hacer: [{ limpiar: true }, { mover: ['e1', 'g1'] }] },
        { di: 'Ahora mi rey está en la esquina, detrás de tres peones.', hacer: [{ marcar: ['g1'], tipo: 'sol' }, { marcar: ['f2', 'g2', 'h2'], tipo: 'luz' }] },
        { di: 'Esos peones son su escudo. Si los muevo sin motivo, hay huecos.', hacer: [{ limpiar: true }, { mover: ['g2', 'g4'] }, { marcar: ['g2', 'h3'], tipo: 'x' }] },
        { di: 'Por eso: enroca pronto y deja el escudo quieto.', hacer: [{ reiniciar: true }, { mover: ['e1', 'g1'] }, { marcar: ['f2', 'g2', 'h2'], tipo: 'luz' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's03-e1', tipo: 'toca', modo: 'ajedrez',
        fen: 'r3kb1r/ppp2ppp/2n1b3/q7/3pN3/5N2/PPP2PPP/R1BQR1K1 w kq - 1 10',
        objetivo: 'toca', acepta: { lista: ['e8'] }, solucion: ['e8'],
        enunciado: 'Toca el rey que todavía está en el centro.',
        explicacion: 'El rey negro sigue en e8. El blanco ya enrocó y está a salvo.',
        pistas: { 'toca-otra': 'Busca un rey que no esté en la esquina, sin peones delante.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's03-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq - 0 1',
        objetivo: 'llega', pieza: 'e1', destino: 'g1', solucion: ['e1g1'],
        enunciado: 'Pon tu rey a salvo: ¡enroca! Mueve el rey dos casillas.',
        explicacion: 'Con el enroque, el rey se esconde y la torre sale al juego.',
        pistas: { 'pieza-no-corresponde': 'Para enrocar se mueve el rey. La torre lo acompaña sola.', 'no-cumple-objetivo': 'El rey salta dos casillas hacia la torre de la derecha.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's03-e3', tipo: 'toca', modo: 'ajedrez',
        fen: 'r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 1',
        objetivo: 'toca', acepta: { lista: ['f2', 'g2', 'h2'] }, solucion: ['g2'],
        enunciado: 'Toca uno de los tres peones que protegen a tu rey.',
        explicacion: 'Los peones de f2, g2 y h2 son el escudo. Mejor no moverlos sin motivo.',
        pistas: { 'toca-otra': 'Son los tres peones que están justo delante de tu rey.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Ataca al rey en el centro',
      ejercicios: [
        {
          id: 's03-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1b1kb1r/ppp2ppp/2n5/3q4/3pn3/5N2/PPP2PPP/RNBQR1K1 w kq - 0 8',
          objetivo: 'llega', pieza: 'b1', destino: 'c3', solucion: ['b1c3'],
          enunciado: 'El caballo negro de e4 está clavado a su rey. Ataca la dama con tu caballo.',
          explicacion: 'Nc3 ataca la dama y el caballo de e4 no puede capturar: está clavado.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de b1. Salta en L.', 'no-cumple-objetivo': 'Busca la casilla c3, desde donde el caballo ataca la dama.' },
        },
        {
          id: 's03-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r3k2r/ppp2ppp/2n1b3/2b2qB1/3pN3/5N2/PPP2PPP/R2QR1K1 w kq - 5 12',
          objetivo: 'llega', pieza: 'f3', destino: 'h4', solucion: ['f3h4'],
          enunciado: 'Ataca la dama negra con tu caballo de f3.',
          explicacion: 'Nh4 ataca la dama. El alfil de c5 solo lo defiende ella.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de f3. Salta en L.', 'no-cumple-objetivo': 'Busca la casilla h4, desde donde el caballo ve la dama.' },
        },
        {
          id: 's03-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r3k2r/ppp2ppp/2n1b3/2bq2B1/3pN2N/8/PPP2PPP/R2QR1K1 w kq - 7 13',
          objetivo: 'llega', pieza: 'c2', destino: 'c4', solucion: ['c2c4'],
          enunciado: 'Persigue otra vez a la dama negra con un peón.',
          explicacion: 'c4 ataca la dama. Las negras no encuentran casilla tranquila.',
          pistas: { 'pieza-no-corresponde': 'Usa un peón. Está en la segunda fila.', 'no-cumple-objetivo': 'El peón de c2 avanza dos pasos y ataca la dama.' },
        },
        {
          id: 's03-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r3k2r/ppp2ppp/2n1b3/2b1q1B1/2PpN2N/8/PP3PPP/R2QR1K1 w kq - 5 16',
          objetivo: 'llega', pieza: 'f2', destino: 'f4', solucion: ['f2f4'],
          enunciado: 'La dama negra está en e5. ¡Atácala con un peón!',
          explicacion: 'f4 ataca la dama y las negras casi no tienen casillas para ella.',
          pistas: { 'pieza-no-corresponde': 'Usa un peón. Está en la segunda fila.', 'no-cumple-objetivo': 'El peón de f2 avanza dos pasos hasta f4.' },
        },
      ],
    },
    // Línea real: Jones – So, 2021 (jugadas 4 a 18). Fuente: PGN del curso de Atalik (ver cabecera del archivo).
    {
      tipo: 'linea',
      id: 's03-linea',
      titulo: 'El rey que no enroca',
      cabecera: 'Jones – So · New in Chess Preliminaries (Chess24.com), 2021',
      fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
      lado: 'w',
      intro: 'Una partida real de 2021: Gawain Jones con blancas contra Wesley So, que tiene las negras. El rey negro se queda en e8 sin enrocar, y las blancas lo aprovechan. Vemos 15 jugadas desde la cuarta.',
      pasos: [
        {
          san: 'd4 exd4',
          di: 'Las blancas atacan el peón de e5 con d4. Las negras lo comen. La dama blanca ya mira por la columna d.',
          hacer: [{ flecha: ['d4', 'e5'] }],
        },
        {
          san: 'O-O Nxe4',
          di: 'Las blancas enrocan: rey a salvo y torre lista. Las negras comen el peón de e4. Ojo: su rey sigue en e8.',
          hacer: [{ marcar: ['g1'], tipo: 'sol' }, { marcar: ['e8'], tipo: 'x' }],
        },
        {
          san: 'Re1 d5',
          di: 'La torre entra por la columna e y clava el caballo de e4 contra el rey. Las negras defienden con d5, que ataca el alfil.',
          hacer: [{ marcar: 'linea:e1-e8', tipo: 'pista' }],
        },
        {
          san: 'Bxd5 Qxd5',
          di: 'El alfil come el peón de d5 y la dama negra come el alfil. Las blancas dieron un alfil, pero tienen un plan.',
          hacer: [{ marcar: ['d5'], tipo: 'zona' }],
        },
        {
          san: 'Nc3 Qa5',
          di: 'El caballo ataca la dama. El caballo negro no puede comerlo porque está clavado. La dama se va a a5.',
          hacer: [{ flecha: ['c3', 'd5'] }, { marcar: ['e4'], tipo: 'x' }],
        },
        {
          san: 'Nxe4 Be6',
          di: 'Las blancas ganan el caballo clavado. Las negras tapan la columna e con el alfil, porque su rey sigue en e8.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }, { marcar: 'linea:e1-e8', tipo: 'pista' }],
        },
        {
          san: 'Bd2 Qf5',
          di: 'El alfil sale con tiempo y ataca la dama de a5. La dama negra se va a f5.',
          hacer: [{ flecha: ['d2', 'a5'] }],
        },
        {
          san: 'Bg5 Bc5',
          di: 'El alfil blanco va a g5. Las negras sacan el alfil a c5: lo ataca el caballo de e4 y solo lo defiende la dama.',
          hacer: [{ flecha: ['e4', 'c5'] }, { marcar: ['c5'], tipo: 'x' }],
        },
        {
          san: 'Nh4 Qd5',
          di: 'El caballo ataca la dama. Ella se va a d5 y sigue defendiendo el alfil. Las blancas ya están mucho mejor.',
          hacer: [{ flecha: ['h4', 'f5'] }],
        },
        {
          san: 'c4 Qe5',
          di: 'El peón de c4 ataca la dama otra vez. Ella se va a e5 sin casilla tranquila.',
          hacer: [{ flecha: ['c4', 'd5'] }],
        },
        {
          san: 'Nf3 Qf5',
          di: 'El caballo vuelve a f3 y ataca la dama de e5. La dama negra vuelve a f5.',
          hacer: [{ flecha: ['f3', 'e5'] }],
        },
        {
          san: 'Nh4 Qe5',
          di: 'Otra vez el caballo ataca la dama desde h4. Las negras no encuentran dónde ponerla.',
          hacer: [{ flecha: ['h4', 'f5'] }],
        },
        {
          san: 'f4 d3+',
          di: 'f4 ataca la dama. Las negras juegan d3+: es jaque, porque el alfil de c5 mira al rey blanco.',
          hacer: [{ flecha: ['f4', 'e5'] }, { marcar: 'linea:c5-g1', tipo: 'pista' }],
        },
        {
          san: 'Kh1 Qd4',
          di: 'El rey blanco sale del jaque a h1. La dama negra se va a d4.',
          hacer: [{ marcar: ['h1'], tipo: 'sol' }],
        },
        {
          san: 'Nf3 Qxc4',
          di: 'El caballo ataca la dama otra vez, y ella come el peón de c4. Las blancas tienen mucha ventaja y el rey negro sigue en e8.',
          hacer: [{ flecha: ['f3', 'd4'] }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes poner tu rey a salvo y atacar al rival que no enroca!' },
  ],
};
