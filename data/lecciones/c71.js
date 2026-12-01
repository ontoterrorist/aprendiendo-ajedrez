// Partida clásica 71: Miguel Najdorf – Bobby Fischer, Santa Mónica 1966, 1-0 en 31 jugadas. Una apertura de peón de dama donde los caballos blancos saltan al centro y ganan la partida.
// Elección documentada: de los Najdorf – Fischer de 1966 (Santa Mónica y Olimpiada de La Habana) se elige esta, con victoria de Najdorf; las jugadas clave se comprobaron con el motor, y es fácil de seguir: ruptura e5, dos caballos al centro y golpe final.
// Fuente de las jugadas: archivo a72.pgn de "All Chess Openings a00 to a99 - Study Database" (Najdorf, Miguel – Fischer, R, 1-0, 61 medias jugadas, evento "Match", fecha 1966.06). Las mismas jugadas, con la cabecera "Santa Monica 1966",
// salen del libro "Mastering Chess Strategy" (Hellsten, Everyman) y de "Model Games" (Mar del Plata/Santa Monica). La sede exacta tiene pequeñas diferencias entre fuentes; se usa Santa Mónica 1966.
// La línea empieza en la jugada 13 (tras 12...a6), con fen, y llega a la 31.Nxd6, última jugada del PGN (1-0). Lleva el color del ganador: las blancas (lado 'w').
// Valoraciones con Stockfish (prof. 16): 17.Nd1, 21.e5, 23.Nxe5, 25.Nc6, 30.Qf5 y 31.Nxd6 son la primera opción del motor; 23.Nxe5 da +2,7 frente a +1,1 de 23.h3; tras 31.Nxd6 las blancas están en +7.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c71',
  numero: 71,
  titulo: 'Najdorf – Fischer',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Najdorf – Fischer',
      texto: 'Santa Mónica, 1966. Dos caballos saltan al centro y no hay quien los pare.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c71-linea',
      titulo: 'Los caballos de Najdorf',
      cabecera: 'Najdorf – Fischer · Santa Mónica, 1966',
      fen: 'rnbq1rk1/5pb1/p2p1n1p/1ppP2p1/4P3/2N3B1/PP1NBPPP/R2QK2R w KQ - 0 13',
      lado: 'w',
      final: 'abandono',
      intro: 'Santa Mónica, 1966: Miguel Najdorf, con blancas, ganó a Bobby Fischer en 31 jugadas. Empezamos en la jugada 13. Fíjate en cómo las blancas abren el centro con e5 y cómo sus caballos van saltando hacia las casillas fuertes.',
      pasos: [
        {
          san: 'O-O Re8',
          di: 'Najdorf pone su rey a salvo con el enroque. Fischer coloca la torre en e8 para apretar el peón de e4.',
          hacer: [{ flecha: ['e8', 'e4'] }],
        },
        {
          san: 'Qc2 Qe7',
          di: 'La dama blanca defiende el peón de e4. Las negras ponen su dama en e7, junto a la torre, para seguir presionando la columna e.',
        },
        {
          san: 'Rae1 Nbd7',
          di: 'Najdorf lleva una torre a e1, también para cuidar el peón de e4. Fischer saca su caballo de b8 hacia d7, camino de e5.',
        },
        {
          san: 'a4 b4',
          di: 'El peón de a4 ataca al peón de b5. Las negras lo empujan a b4, y ahora el caballo de c3 está atacado.',
          hacer: [{ marcar: ['c3'], tipo: 'x' }],
        },
        {
          san: 'Nd1 Ne5',
          di: 'El caballo se retira a d1 y pronto saltará a una casilla mejor. Mientras, el caballo negro se instala en e5, muy cómodo en el centro.',
          hacer: [{ marcar: ['e5'], tipo: 'zona' }],
        },
        {
          san: 'Ne3 Ng6',
          di: 'El caballo blanco sale a e3, desde donde vigila casillas como c4. Las negras llevan su caballo a g6, con la idea de ir a f4.',
        },
        {
          san: 'Nec4 Nf4',
          di: 'El caballo salta a c4 y apunta al peón de d6. Fischer responde con Nf4, que ataca al alfil de e2.',
          hacer: [{ flecha: ['c4', 'd6'] }, { marcar: ['e2'], tipo: 'x' }],
        },
        {
          san: 'Bxf4 gxf4',
          di: 'Najdorf cambia su alfil por el caballo molesto. Al recapturar, las negras dejan un peón adelantado en f4 y su rey queda con menos peones cerca.',
        },
        {
          san: 'e5 dxe5',
          di: '¡La ruptura! El peón de e4 avanza para abrir líneas: la columna e queda libre para las torres y la diagonal para el alfil.',
          hacer: [{ flecha: ['e4', 'e5'] }],
        },
        {
          san: 'Bf3 Qf8',
          di: 'El alfil sale a f3: defiende el peón de d5 y deja libre la columna e para las torres. La dama negra se retira a f8.',
          hacer: [{ flecha: ['e2', 'f3'] }],
        },
        {
          san: 'Nxe5 Bb7',
          di: 'El caballo de c4 captura el peón de e5 y recupera el peón perdido. Queda enorme en el centro. Las negras ponen el alfil en b7.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }],
          variantes: [
            {
              nombre: 'Una opción más tranquila',
              san: 'h3 Nh7',
              di: 'h3 también era posible, pero deja respirar a las negras. Stockfish prefiere Nxe5 (+2,7 contra +1,1).',
            },
          ],
        },
        {
          san: 'Ndc4 Rad8',
          di: 'El otro caballo llega desde d2: ahora dos caballos blancos rodean el centro. Fischer pone una torre en d8, frente al peón de d5.',
          hacer: [{ marcar: ['e5', 'c4'], tipo: 'sol' }],
        },
        {
          san: 'Nc6 Rxe1',
          di: 'Nc6 ataca a la torre de d8, y el caballo está protegido por el peón de d5. Las negras cambian torres en e1.',
          hacer: [{ marcar: ['c6'], tipo: 'sol' }, { flecha: ['c6', 'd8'] }],
        },
        {
          san: 'Rxe1 Re8',
          di: 'La torre de f1 recaptura en e1. La torre negra sale de d8 y se pone en e8, frente a mi torre.',
        },
        {
          san: 'Rd1 Rc8',
          di: 'La torre blanca vuelve a d1 para apoyar el peón de d5. Las negras atacan al caballo de c6 con la torre en c8.',
        },
        {
          san: 'h3 Ne8',
          di: 'Una jugada tranquila: h3 da una casilla de escape al rey. El caballo negro va a e8 para cuidar casillas como d6.',
        },
        {
          san: 'N6a5 Rb8',
          di: 'El caballo de c6 se muda a a5 y ataca al alfil de b7. Las negras lo defienden con la torre en b8.',
          hacer: [{ flecha: ['a5', 'b7'] }],
        },
        {
          san: 'Qf5 Nd6',
          di: 'La dama blanca llega a f5, muy activa y cerca del rey negro. Fischer ataca a la dama con su caballo, pero hay una sorpresa.',
          hacer: [{ marcar: ['f5'], tipo: 'sol' }, { marcar: ['d6'], tipo: 'objetivo' }],
        },
        {
          san: 'Nxd6',
          di: '¡El caballo de c4 captura en d6! Si la dama negra recaptura, Nxb7 ataca a la dama y las blancas siguen mucho mejor. Así terminó la partida: 1-0.',
          hacer: [{ marcar: ['d6'], tipo: 'sol' }],
          variantes: [
            {
              nombre: 'Si las negras toman con la dama',
              san: 'Qxd6 Nxb7',
              di: 'El caballo de a5 captura el alfil y ataca a la dama. Stockfish ve a las blancas con una ventaja enorme (+7).',
            },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c71-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1b1r1k1/4qpb1/p2p1n1p/2pP4/PpN1Pp2/8/1PQNBPPP/4RRK1 w - - 0 21',
        objetivo: 'llega', pieza: 'e4', destino: 'e5', solucion: ['e4e5'],
        enunciado: 'Eres Najdorf. Abre el centro con una ruptura: avanza el peón de e4 a e5.',
        explicacion: 'e5: abre la columna e para las torres y la diagonal para el alfil.',
        pistas: { 'pieza-no-corresponde': 'Mueve el peón de e4.', 'no-cumple-objetivo': 'Lleva el peón de e4 a e5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c71-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1b1rqk1/5pb1/p4n1p/2pPp3/PpN2p2/5B2/1PQN1PPP/4RRK1 w - - 2 23',
        objetivo: 'llega', pieza: 'c4', destino: 'e5', solucion: ['c4e5'],
        enunciado: 'Captura el peón de e5 con tu caballo de c4.',
        explicacion: 'Nxe5: recuperas el peón y el caballo queda fuerte en el centro.',
        pistas: { 'pieza-no-corresponde': 'Usa el caballo de c4.', 'no-cumple-objetivo': 'El caballo de c4 puede capturar en e5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c71-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '1r3qk1/1b3pb1/p2n3p/N1pP1Q2/PpN2p2/5B1P/1P3PP1/3R2K1 w - - 5 31',
        objetivo: 'captura', destino: 'd6', solucion: ['c4d6'],
        enunciado: 'El caballo negro ataca tu dama. ¡Captúralo en d6!',
        explicacion: 'Nxd6: ganas el caballo, y si recapturan, Nxb7 sigue la ofensiva.',
        pistas: { 'no-cumple-objetivo': 'Tu caballo de c4 puede capturar en d6.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Najdorf y Fischer!' },
  ],
};
