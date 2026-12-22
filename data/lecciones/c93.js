// Partida clásica 93 (SUSTITUTA): Judit Polgar – Veselin Topalov, Dortmund 1996 (cabecera del PGN: "Dortmund", 1996.??.??, sin ronda), 1-0 en 36 jugadas. Siciliana cerrada con f4.
// Por qué sustituta: el encargo era Polgar – Kasparov (Moscú 2002), pero el índice solo trae fragmentos de finales de esa partida (22 y 32 plies, sin la apertura)
// y otra partida de 2002.09.30 de 42 plies que es un final de torres (0-1) sin las primeras jugadas. Sin el PGN completo no se puede escribir la lección sin inventar jugadas.
// Elegí esta de Polgar con las blancas porque el PGN la trae completa, con cabecera (Polgar, Judit - Topalov, Veselin; Dortmund; 1-0; 71 plies). No afirmo que sea "famosa".
// Fuente de las jugadas: PGN de Eric (Mega Training Pack, Annotated Games - Mix Pack, "polgar.pgn"). Se enseñan las primeras 30 jugadas; el PGN termina en 36.Nxh7.
// Comprobaciones con Stockfish (prof. 18-20): 21.Nc6 es la preferida (0.00; las otras, -0.36 o peor); 24.Rd7 es la preferida (+0.43; las otras, alrededor de 0.00);
// 26...Be4 es un error (no aparece entre las 4 mejores; con 26...Rd8 las blancas solo tienen +0.57 y tras 26...Be4 pasan a +1.5); 27.Nc8 es la preferida (+1.53 contra +1.41).
// Lleva el color de la ganadora: las blancas (lado 'w'). Los pasos 1 a 25 son (blanca, negra); desde 26 se agrupan (negra, blanca) para que la variante salga justo tras la blanca clave.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c93',
  numero: 93,
  titulo: 'Polgar – Topalov',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Polgar – Topalov',
      texto: 'Dortmund, 1996. Una torre en la séptima fila y un caballo que baila entre las piezas.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c93-linea',
      titulo: 'La torre en la séptima',
      cabecera: 'Polgar – Topalov · Dortmund, 1996',
      lado: 'w',
      intro: 'Judit Polgar llevó las blancas contra Veselin Topalov en Dortmund, 1996, y ganó en 36 jugadas. Vemos las primeras 30. Fíjate en cómo su torre y su caballo se meten en el campo negro.',
      pasos: [
        {
          san: 'e4 c5',
          di: 'Judit abre con el peón de rey y Topalov responde con c5: la Defensa Siciliana. Las negras pelean por el centro desde un lado.',
        },
        {
          san: 'Nc3 Nc6',
          di: 'El caballo sale a c3 y las negras sacan el suyo a c6. Las dos partes llevan sus piezas al centro.',
        },
        {
          san: 'f4 g6',
          di: 'Judit empuja el peón de f: tiene ideas de ataque contra el rey negro. Topalov prepara el alfil con g6.',
        },
        {
          san: 'Nf3 Bg7',
          di: 'El caballo blanco sale a f3 y el alfil negro va a g7, desde donde mira toda la diagonal grande.',
        },
        {
          san: 'Bb5 Nd4',
          di: 'El alfil ataca al caballo de c6. Topalov lo mueve a d4, donde ataca al alfil de b5 y al caballo de f3.',
        },
        {
          san: 'Bd3 d6',
          di: 'El alfil blanco retrocede a d3. Topalov juega d6: refuerza su centro y abre el camino de su alfil de c8.',
        },
        {
          san: 'Nxd4 cxd4',
          di: 'Judit cambia caballos y el peón negro recaptura. El peón de d4 ataca al caballo de c3.',
        },
        {
          san: 'Ne2 Nf6',
          di: 'El caballo se retira a e2 y ataca el peón de d4. Topalov saca el caballo a f6 y ataca el peón de e4.',
        },
        {
          san: 'O-O O-O',
          di: 'Los dos enrocan: los reyes ya están a salvo y las torres se acercan al centro.',
        },
        {
          san: 'Qe1 Nd7',
          di: 'Judit lleva la dama a e1: cuida el peón de e4 y se prepara para ir a f2. El caballo negro va a d7 para preparar d5.',
        },
        {
          san: 'Bc4 d5',
          di: 'El alfil blanco apunta al lado del rey negro. Topalov responde con d5 y ataca al alfil y al peón de e4.',
        },
        {
          san: 'exd5 Nb6',
          di: 'Judit captura el peón de d5. El caballo negro se va a b6, y ataca al alfil de c4 y al peón de d5.',
        },
        {
          san: 'd3 Nxc4',
          di: 'El peón de d3 protege al alfil de c4 y abre camino al de c1. Topalov cambia su caballo por el alfil.',
        },
        {
          san: 'dxc4 b5',
          di: 'El peón recaptura en c4. Topalov juega b5 y ataca al peón de c4.',
        },
        {
          san: 'Qf2 bxc4',
          di: 'La dama blanca se va a f2 y ataca el peón de d4. Topalov captura el peón de c4.',
        },
        {
          san: 'Nxd4 Qxd5',
          di: 'El caballo blanco captura el peón de d4. La dama negra toma el peón de d5 y se coloca en el centro.',
        },
        {
          san: 'Be3 a5',
          di: 'El alfil de c1 sale a e3 y protege al caballo de d4. Topalov empuja el peón de a para ganar espacio.',
        },
        {
          san: 'c3 Rd8',
          di: 'Judit pone un peón en c3 que protege al caballo de d4. Topalov coloca la torre en la columna d, frente al caballo de d4.',
        },
        {
          san: 'Qc2 e6',
          di: 'La dama blanca va a c2 y apunta al peón de c4. Topalov protege su dama con e6.',
        },
        {
          san: 'Rad1 Qh5',
          di: 'La torre blanca pone presión sobre la columna d. La dama negra se va a h5, lejos de esa columna.',
        },
        {
          san: 'Nc6 Rxd1',
          di: '¡El caballo salta a c6! Ataca la torre de d8 y el peón de a5. Topalov cambia su torre por la de d1.',
          hacer: [{ flecha: ['d4', 'c6'] }, { marcar: ['d8'], tipo: 'objetivo' }],
        },
        {
          san: 'Rxd1 Bb7',
          di: 'Judit recaptura con la otra torre y ahora domina la columna d. El alfil negro va a b7 y ataca al caballo de c6.',
        },
        {
          san: 'Ne7+ Kh8',
          di: 'El caballo se salva con jaque desde e7. El rey se va a h8.',
          hacer: [{ marcar: ['e7'], tipo: 'sol' }],
        },
        {
          san: 'Rd7 Qb5',
          di: '¡La torre llega a la séptima fila! Ataca al alfil de b7 y molesta a los peones negros. Stockfish prefiere esta jugada. La dama negra se va a b5.',
          hacer: [{ flecha: ['d1', 'd7'] }, { marcar: ['b7'], tipo: 'objetivo' }],
        },
        {
          san: 'Qd2 Bd5',
          di: 'La dama blanca va a d2 y apoya a su torre de d7. El alfil negro se centraliza en d5.',
        },
        {
          san: 'Rc7',
          di: 'La torre pasa a c7: sigue en la séptima fila y ataca el peón de c4.',
          hacer: [{ flecha: ['d7', 'c7'] }],
          variantes: [
            {
              nombre: 'Era mejor Rd8',
              san: 'Rd8 Bd4',
              di: 'Con Rd8 las negras ponen su torre en la primera fila y el programa ve la ventaja blanca muy pequeña, de solo medio peón.',
            },
          ],
        },
        {
          san: 'Be4 Nc8',
          di: 'El alfil negro va a e4, un error: Judit juega Nc8, y el caballo ya apunta a d6, desde donde atacará a la dama y al alfil. Stockfish prefiere Nc8.',
          hacer: [{ flecha: ['e7', 'c8'] }, { marcar: ['d6'], tipo: 'zona' }],
        },
        {
          san: 'Qd5 Nd6',
          di: 'Topalov centraliza su dama en d5. El caballo salta a d6 y ataca al alfil de e4 y al peón de f7.',
          hacer: [{ flecha: ['c8', 'd6'] }],
        },
        {
          san: 'Kg8 Nxc4',
          di: 'Las negras ponen su rey en g8. El caballo blanco captura el peón de c4 y ataca el peón de a5.',
        },
        {
          san: 'Rb8 Qxd5',
          di: 'Topalov sube la torre a b8 y Judit cambia las damas. Las blancas quedan con las piezas más activas y siguen presionando. El PGN termina en la jugada 36.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c93-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1br2k1/5pbp/4p1p1/p6q/2pN1P2/2P1B3/PPQ3PP/3R1RK1 w - - 2 21',
        objetivo: 'llega', destino: 'c6', pieza: 'd4', solucion: ['d4c6'],
        enunciado: 'Tu caballo de d4 puede saltar para atacar una torre. ¡Hazlo!',
        explicacion: 'Nc6! ataca la torre de d8. Stockfish prefiere esta jugada a las demás.',
        pistas: { 'no-cumple-objetivo': 'Mueve el caballo de d4 a c6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c93-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r6k/1b2Npbp/4p1p1/p6q/2p2P2/2P1B3/PPQ3PP/3R2K1 w - - 3 24',
        objetivo: 'llega', destino: 'd7', pieza: 'd1', solucion: ['d1d7'],
        enunciado: 'Tu torre puede entrar a la séptima fila, donde los peones negros están sin defensa.',
        explicacion: 'Rd7! una torre en la séptima fila molesta mucho. Stockfish la prefiere.',
        pistas: { 'no-cumple-objetivo': 'La torre de d1 sube por la columna d hasta la séptima fila.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c93-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r6k/2R1Npbp/4p1p1/pq6/2p1bP2/2P1B3/PP1Q2PP/6K1 w - - 9 27',
        objetivo: 'llega', destino: 'c8', pieza: 'e7', solucion: ['e7c8'],
        enunciado: 'Tu caballo de e7 puede ir a c8 para saltar luego a d6. ¡Hazlo!',
        explicacion: 'Nc8 prepara Nd6, que ataca a la vez la dama y el alfil. Stockfish la prefiere.',
        pistas: { 'no-cumple-objetivo': 'Mueve el caballo de e7 a c8.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Polgar y Topalov!' },
  ],
};
