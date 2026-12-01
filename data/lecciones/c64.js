// Partida clásica 64: Robert J. Fischer – Bent Larsen, Torneo Interzonal, 1958 (cabecera del PGN: "Interzonal-04", 1958.08.16), 1-0 en 38 jugadas. Defensa Siciliana, variante del Dragón: las blancas enrocan largo y lanzan los peones h y g contra el rey negro.
// Elección documentada: el índice trae dos partidas Fischer – Larsen de 1958 con victoria blanca (ambas con Dragón). Se elige la de 75 medias jugadas (38 jugadas), con cabecera completa (Interzonal-04, fecha 1958.08.16), del archivo
// "Legends of e4\Wesley So Lecture.pgn". La otra (61 medias jugadas, 31 jugadas, 9.Bc4 Nxd4 ... 31.Qd6+) viene de "Starting Out - The Sicilian Dragon [Everyman 2006]" etiquetada "Portoroz Interzonal (Game 1)" y no se usa porque su etiqueta es dudosa.
// Como la cabecera de la partida elegida no dice la ciudad, la lección dice solo "Torneo Interzonal, 1958".
// La línea son las 26 primeras jugadas (hasta 26...Be8), sin 'final': la partida siguió hasta la 38. Lleva el color del ganador: las blancas (lado 'w').
// Valoraciones con Stockfish (prof. 16): 12.h4 es jugable (+0,30) aunque el motor prefiere Kb1 (+0,82); 15.g4 mejor (+0,76); 17.g5 mejor (+1,46); 24.gxh6 (al paso) mejor (+1,06);
// 25.h7+ es buena pero no la mejor (+0,53 frente a +1,22 de Qf2). Es una ventaja pequeña pero constante: no se afirma que la partida esté "ganada" en ese punto.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c64',
  numero: 64,
  titulo: 'Fischer – Larsen',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Fischer – Larsen',
      texto: '1958. Peones que avanzan contra el rey, una captura al paso y un peón en h7.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c64-linea',
      titulo: 'Los peones al ataque',
      cabecera: 'Fischer – Larsen · Torneo Interzonal, 1958',
      lado: 'w',
      intro: 'Torneo Interzonal, 1958: Fischer con blancas contra Bent Larsen. Vemos las primeras 26 jugadas (la partida duró 38). Fíjate en cómo las blancas enrocan por un lado y lanzan sus peones contra el rey rival.',
      pasos: [
        {
          san: 'e4 c5',
          di: 'Fischer abre con el peón de rey. Larsen responde con c5, la Siciliana: busca un juego distinto al de las blancas.',
        },
        {
          san: 'Nf3 d6',
          di: 'El caballo de las blancas sale hacia el centro. Con d6 las negras protegen el espacio de e5 y preparan sus piezas.',
        },
        {
          san: 'd4 cxd4',
          di: 'Las blancas abren el centro con d4. Las negras capturan.',
          hacer: [{ marcar: ['d4'], tipo: 'zona' }],
        },
        {
          san: 'Nxd4 Nf6',
          di: 'El caballo recaptura y queda en el centro. Las negras sacan el caballo a f6 y atacan el peón de e4.',
        },
        {
          san: 'Nc3 g6',
          di: 'Nc3 protege el peón de e4. Con g6 las negras preparan colocar su alfil en la diagonal larga.',
        },
        {
          san: 'Be3 Bg7',
          di: 'El alfil blanco sale a e3 y vigila el caballo de d4. El alfil negro llega a g7 y desde ahí mira el tablero.',
          hacer: [{ flecha: ['f8', 'g7'] }],
        },
        {
          san: 'f3 O-O',
          di: 'f3 protege el peón de e4 y prepara el enroque largo. Las negras enrocan corto: los dos reyes van a estar en lados distintos.',
          hacer: [{ marcar: ['g8', 'c1'], tipo: 'zona' }],
        },
        {
          san: 'Qd2 Nc6',
          di: 'La dama sale a d2 para ayudar al ataque con los peones. El caballo negro sale a c6 y presiona el caballo de d4.',
        },
        {
          san: 'Bc4 Bd7',
          di: 'El alfil blanco sale a c4. El alfil negro sale a d7 para ayudar a su rey y dar sitio a la torre.',
        },
        {
          san: 'O-O-O Ne5',
          di: 'Fischer enroca largo: el rey va a c1 y la torre a d1. Con los reyes en lados opuestos, cada uno puede atacar sin miedo. El caballo negro salta a e5 y apunta a c4.',
          hacer: [{ marcar: ['c1', 'd1'], tipo: 'sol' }],
        },
        {
          san: 'Bb3 Rc8',
          di: 'El alfil se retira a b3 para no ser atacado. La torre negra ocupa la columna c, apuntando al rey blanco de c1.',
          hacer: [{ marcar: ['c8', 'c1'], tipo: 'objetivo' }],
        },
        {
          san: 'h4 Nc4',
          di: 'Empieza el ataque: el peón de h avanza hacia el rey negro. El caballo negro salta a c4 y ataca a la dama de d2 y al alfil de e3.',
          hacer: [{ flecha: ['h2', 'h4'] }],
        },
        {
          san: 'Bxc4 Rxc4',
          di: 'Las blancas cambian el alfil por el caballo, que molestaba. La torre negra recaptura en c4.',
        },
        {
          san: 'h5 Nxh5',
          di: 'El peón de h sigue avanzando y ofrece abrir la columna h. Larsen acepta y se lleva el peón con su caballo.',
        },
        {
          san: 'g4 Nf6',
          di: '¡g4! Otro peón ataca al caballo de h5. El caballo vuelve a f6, pero las blancas ya abrieron la columna h contra el rey.',
          hacer: [{ marcar: ['g4'], tipo: 'sol' }, { flecha: ['g2', 'g4'] }],
        },
        {
          san: 'Kb1 Qc7',
          di: 'El rey blanco se aparta de la columna c. Las negras sacan la dama a c7 y refuerzan la columna c, detrás de su torre.',
        },
        {
          san: 'g5 Nh5',
          di: 'El peón de g ataca de nuevo al caballo. Esta vez el caballo se va a h5, al borde del tablero, donde no tiene mucha vida.',
          hacer: [{ marcar: ['h5'], tipo: 'zona' }, { flecha: ['g4', 'g5'] }],
        },
        {
          san: 'Nd5 Qd8',
          di: 'El caballo de c3 salta a d5 y ataca a la dama de c7. La dama negra se retira a d8.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'b3 Rc8',
          di: 'b3 ataca a la torre de c4, que vuelve a c8. Las blancas ya tienen espacio para sus piezas.',
        },
        {
          san: 'Ne2 e6',
          di: 'El caballo de d4 va a e2 para ir a f4. Larsen empuja e6 para atacar el caballo de d5.',
        },
        {
          san: 'Ndf4 Nxf4',
          di: 'El caballo de d5 va a f4 (por eso se escribe Ndf4: hay dos caballos que podrían). Las negras capturan.',
        },
        {
          san: 'Nxf4 Qc7',
          di: 'El caballo de e2 recaptura en f4 y ahora apunta a g6, h5 y e6. La dama negra vuelve a c7.',
        },
        {
          san: 'Qh2 h5',
          di: 'La dama se pone en h2 y mira el peón de h7 por la columna h. Larsen empuja h5 para escapar, pero pasa junto al peón blanco de g5.',
          hacer: [{ flecha: ['d2', 'h2'] }, { marcar: ['h7'], tipo: 'objetivo' }],
        },
        {
          san: 'gxh6 Be5',
          di: '¡Captura al paso! El peón de g5 captura el peón de h5 como si hubiera avanzado solo una casilla. Ahora ataca el alfil de g7, que se va a e5.',
          hacer: [{ marcar: ['h6'], tipo: 'sol' }],
        },
        {
          san: 'h7+ Kh8',
          di: 'El peón avanza a h7 con jaque. El rey no puede capturarlo porque la dama de h2 lo protege, y se va a h8.',
          hacer: [{ marcar: ['h7'], tipo: 'sol' }],
        },
        {
          san: 'Bd4 Be8',
          di: 'El alfil blanco se coloca en d4 para cambiar el alfil de e5. El alfil negro se retira a e8. El peón blanco se queda en h7, pegado al rey.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c64-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '3q1rk1/pp1bppbp/3p2p1/7n/2rNP3/2N1BP2/PPPQ2P1/2KR3R w - - 0 15',
        objetivo: 'llega', pieza: 'g2', destino: 'g4', solucion: ['g2g4'],
        enunciado: 'Eres Fischer. Empuja dos casillas el peón de g para atacar al caballo de h5.',
        explicacion: 'g4: el peón ataca al caballo y la columna h sigue abierta contra el rey.',
        pistas: { 'no-cumple-objetivo': 'Lleva el peón de g2 a g4.', 'pieza-no-corresponde': 'Usa el peón de la columna g.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c64-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '5rk1/ppqbppbp/3p1np1/8/2rNP1P1/2N1BP2/PPPQ4/1K1R3R w - - 3 17',
        objetivo: 'llega', pieza: 'g4', destino: 'g5', solucion: ['g4g5'],
        enunciado: 'Tu peón de g4 puede atacar al caballo de f6. ¡Hazlo avanzar!',
        explicacion: 'g5: el caballo tiene que irse a h5, un lugar sin mucha vida.',
        pistas: { 'no-cumple-objetivo': 'Lleva el peón de g4 a g5.', 'pieza-no-corresponde': 'Usa el peón de g4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c64-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '2r2rk1/ppqb1pb1/3pp1p1/6Pp/4PN2/1P2BP2/P1P4Q/1K1R3R w - h6 0 24',
        objetivo: 'llega', pieza: 'g5', destino: 'h6', solucion: ['g5h6'],
        enunciado: 'El peón negro acaba de pasar de h7 a h5. ¡Captúralo al paso con tu peón de g5!',
        explicacion: 'gxh6 al paso: el peón captura como si el rival solo hubiera avanzado una casilla.',
        pistas: { 'no-cumple-objetivo': 'Lleva el peón de g5 a h6.', 'pieza-no-corresponde': 'Usa el peón de g5.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Fischer y Larsen!' },
  ],
};
