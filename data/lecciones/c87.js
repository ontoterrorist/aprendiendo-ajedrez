// Partida clásica 87: Timman – Karpov, final del Torneo de Candidatos, 1990 (cabecera del PGN: "Candidates - Final", fecha 1990.03.08, 0-1 en 36 jugadas).
// Apertura Española (Ruy López). Karpov (negras) gana con un peón pasado en d y un alfil blanco perdido en el borde del tablero.
// Elección documentada: entre las 9 partidas del match que trae el índice (tools/buscar-partida.mjs Timman Karpov --anio=1990) elijo la primera (08-03-1990):
// dura 36 jugadas (las otras con victoria llegan a 56 y 75 jugadas) y se ve el plan de Karpov con claridad.
// Fuente: "1988 Candidates Matches.pgn" (carpeta "16) 1987-90 World Championship cycle", Mega Training Pack de Eric); el nombre del archivo dice 1988
// pero la cabecera de la partida dice 1990.03.08, "Candidates - Final": uso la fecha de la cabecera. DUDA: el archivo mezcla ciclos; no he podido verificar la fecha con otra fuente.
// Se muestra desde la jugada 13 (fen de partida, tras 12...h6): las 12 primeras jugadas son la apertura. El PGN termina en 36...Nxg3 (0-1).
// Comprobado con Stockfish (prof. 18): 32...c5 (+3,1), 34...d3 (+6,6) y 36...Nxg3 (+7,9, a favor de las negras) son las mejores; las posiciones de los ejercicios están volteadas.
// Lleva el color del ganador: las negras (lado 'b'). Los ejercicios tienen los colores invertidos (blancas siempre al mover).
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c87',
  numero: 87,
  titulo: 'Timman – Karpov',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Timman – Karpov',
      texto: 'Candidatos, 1990. Un alfil que se aleja demasiado y un peón que se cuela.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c87-linea',
      titulo: 'El alfil que se fue lejos',
      cabecera: 'Timman – Karpov · Final de Candidatos, 1990',
      fen: 'r2qrbk1/1bp2pp1/p1np1n1p/1p2p3/P2PP3/1BP2N1P/1P1N1PP1/R1BQR1K1 w - - 0 13',
      lado: 'b',
      final: 'abandono',
      intro: 'Anatoly Karpov jugó con negras contra Jan Timman en la final de Candidatos de 1990. Empezamos en la jugada 13, tras una Apertura Española. Karpov ganó en 36 jugadas. ¡Mira qué lejos se va un alfil blanco!',
      pasos: [
        {
          san: 'Bc2 exd4',
          di: 'El alfil se retira a c2 y mira hacia h7. Karpov cambia su peón de e5 por el de d4 y abre el centro.',
        },
        {
          san: 'cxd4 Nb4',
          di: 'El peón recupera en d4. Karpov salta con el caballo a b4, que ataca al alfil de c2.',
          hacer: [{ flecha: ['c6', 'b4'] }],
        },
        {
          san: 'Bb1 bxa4',
          di: 'El alfil se aparta a b1. Karpov se come el peón de a4 con su peón de b5.',
        },
        {
          san: 'Rxa4 a5',
          di: 'La torre recupera el peón. Karpov juega a5: así protege su caballo de b4 y no deja que lo molesten.',
        },
        {
          san: 'Ra3 Ra6',
          di: 'La torre blanca retrocede a a3. Karpov sube su torre a a6: desde ahí puede cruzar la sexta fila hacia el centro.',
        },
        {
          san: 'Nh4 Nxe4',
          di: 'Timman lleva el caballo a h4. Karpov aprovecha para tomar el peón de e4 con su caballo.',
        },
        {
          san: 'Nxe4 Bxe4',
          di: 'Cambio de caballos en e4: el caballo blanco toma, y el alfil negro recupera la pieza.',
        },
        {
          san: 'Bxe4 d5',
          di: 'El alfil blanco toma en e4. Karpov empuja d5 y ataca ese alfil. Fíjate: el caballo de h4 queda sin amigos y la dama negra lo mira.',
          hacer: [{ flecha: ['d5', 'e4'] }, { marcar: ['h4'], tipo: 'objetivo' }],
        },
        {
          san: 'Rae3 Rae6',
          di: 'Timman coloca una torre en e3 para defender su alfil. Karpov también dobla sus torres en la columna e.',
        },
        {
          san: 'Bg6 Qxh4',
          di: 'El alfil blanco se coloca en g6 y mira el peón de f7, pero Karpov toma el caballo de h4 con su dama. La partida sigue muy igualada, según el motor.',
          hacer: [{ flecha: ['d8', 'h4'] }],
        },
        {
          san: 'Rxe6 Rxe6',
          di: 'Se cambian torres en e6 y las columnas se van vaciando.',
        },
        {
          san: 'Rxe6 fxe6',
          di: 'Segundo cambio de torres. Karpov recupera con el peón de f7 y queda con un peón en e6.',
        },
        {
          san: 'Be3 Qf6',
          di: 'El alfil de c1 llega a e3 para ayudar al rey. Karpov lleva la dama a f6, desde donde mira el centro.',
        },
        {
          san: 'Qg4 Bd6',
          di: 'La dama blanca sale a g4. Karpov coloca su alfil en d6 para proteger el centro.',
        },
        {
          san: 'h4 Nc6',
          di: 'Timman avanza el peón de h para ganar espacio. Karpov saca el caballo a c6, que ayuda a defender y apunta a d4.',
        },
        {
          san: 'Be8 Ne7',
          di: 'El alfil de g6 se va a e8 buscando actividad. Karpov mueve el caballo a e7, que mira f5 y d5.',
          hacer: [{ flecha: ['e7', 'e8'] }],
        },
        {
          san: 'Bd7 Nf5',
          di: 'El alfil blanco sigue su viaje y llega a d7, muy lejos de su rey. Karpov coloca el caballo en f5, una casilla magnífica desde donde mira a d4 y h4.',
          hacer: [{ marcar: ['d7'], tipo: 'zona' }],
        },
        {
          san: 'h5 Kf7',
          di: 'Timman empuja h5 para ganar más espacio. Karpov acerca el rey al centro: en un final sin damas, el rey puede ser una pieza activa.',
        },
        {
          san: 'Bc8 Ke7',
          di: 'El alfil blanco llega al borde, a c8. Karpov lleva el rey a e7, cerca del alfil que ha quedado lejos de la acción.',
          hacer: [{ marcar: ['c8'], tipo: 'zona' }],
        },
        {
          san: 'b3 c5',
          di: 'Timman juega b3, y Karpov contesta c5: ataca el peón de d4 y abre líneas para sus piezas. Según el motor, las negras ya tienen una ventaja clara.',
          hacer: [{ flecha: ['c7', 'c5'] }],
        },
        {
          san: 'Qe2 cxd4',
          di: 'La dama blanca va a e2. Karpov toma el peón de d4 y gana espacio en el centro.',
        },
        {
          san: 'Bd2 d3',
          di: 'El alfil blanco se coloca en d2. Karpov empuja el peón a d3: ataca a la dama de e2 y queda a dos pasos de coronar.',
          hacer: [{ flecha: ['d4', 'd3'] }],
        },
        {
          san: 'Qd1 Qh4',
          di: 'La dama blanca retrocede a d1 para no ser capturada. Karpov saca su dama a h4 y apunta contra el rey y contra el peón de f2.',
          hacer: [{ flecha: ['f6', 'h4'] }],
        },
        {
          san: 'g3 Nxg3',
          di: 'Timman intenta frenar a la dama con g3. Karpov toma ese peón con el caballo y deja al rey blanco sin escudo. El motor ve una ventaja enorme para las negras. Aquí termina la partida.',
          hacer: [{ flecha: ['f5', 'g3'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c87-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '6k1/5pp1/1p2b3/3p2q1/P2P1N1p/3BPQ1P/2P1K1P1/2b5 w - - 0 32',
        objetivo: 'llega', pieza: 'c2', destino: 'c4', solucion: ['c2c4'],
        enunciado: 'Colores cambiados: ataca el centro rival con tu peón de c2.',
        explicacion: 'c4 (en la partida, c5) pone presión en el centro y abre líneas.',
        pistas: { 'no-cumple-objetivo': 'Tu peón de c2 puede avanzar dos pasos de una vez.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c87-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '6k1/3bqpp1/1p6/3P4/P2P1N1p/3BPQ1P/4K1P1/2b5 w - - 1 34',
        objetivo: 'llega', pieza: 'd5', destino: 'd6', solucion: ['d5d6'],
        enunciado: 'Colores cambiados: tu peón de d5 no tiene rivales delante. ¡Avanza y ataca la dama!',
        explicacion: 'd6 (en la partida, d3) ataca a la dama y es un peón pasado.',
        pistas: { 'no-cumple-objetivo': 'Tu peón de d5 da un paso adelante y ataca una pieza.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c87-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '3q2k1/3b1p2/1p1P2p1/7Q/P2P1N1p/3BP2P/4K1P1/2b5 w - - 0 36',
        objetivo: 'llega', pieza: 'f4', destino: 'g6', solucion: ['f4g6'],
        enunciado: 'Colores cambiados: tu caballo puede tomar un peón y dejar al rey rival sin escudo.',
        explicacion: 'Caballo toma en g6 (en la partida, Nxg3): el rey rival queda sin escudo.',
        pistas: { 'no-cumple-objetivo': 'Tu caballo de f4 puede saltar a g6 y tomar el peón.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Timman y Karpov!' },
  ],
};
