// Partida clásica 56: Botvinnik – Capablanca, Moscú 1936, ronda 7, 0-1 (PGN: Site "Moscow RUS", Date "1936.04.??", Round 7, ECO A30, 98 semijugadas, sin nombre de evento).
// Capablanca (negras) aguanta la presión de Botvinnik y gana tras el error 40.Be7. No repite c13 (Botvinnik – Capablanca, AVRO 1938, ganada por Botvinnik).
// DUDA / DIFERENCIA con el encargo: el pedido decía "Nottingham, 1936", pero en los PGN de Eric NO hay ninguna Botvinnik–Capablanca de Nottingham;
// la única de 1936 trae Site "Moscow RUS" y ronda 7 (la fecha ".04" parece imprecisa), así que la cabecera de la lección dice Moscú 1936. Si se quiere
// estrictamente Nottingham, hay que conseguir otro PGN. Propuesta de sustituta de Nottingham 1936 en los PGN: Capablanca – Alekhine, Nottingham 1936, ronda 2, 1-0 (a92.pgn, 74 semijugadas, cortada).
// Fuente de las jugadas: PGN de Eric, "Mega Training Pack/Openings - Learning/All Chess Openings a00 to a99 - Study Database/a30.pgn".
// Se muestran las primeras 43 jugadas (la fuente llega a 49...Kb5, 0-1); sin `final`.
// Comprobado con Stockfish (prof. 18): 25...b5 es la mejor negra (+2,5 para las blancas, pero lo siguiente es peor); 40.Be7 es el error (la mejor era 40.h5, +0,1; tras Be7 las negras están a -3,0);
// 40...Rf5 es la mejor (-4,3); 43...Qxf3+ es la mejor (-4,6 para las negras). Hasta la jugada 39 las blancas están mejor (entre +1 y +2,7).
// Lleva el color del ganador: negras (lado 'b'). Los ejercicios tienen los colores invertidos (blancas siempre al mover).
// Los textos de Capi son originales (CC BY 4.0).

export default {
  id: 'c56',
  numero: 56,
  titulo: 'Botvinnik – Capablanca',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Botvinnik – Capablanca',
      texto: 'Moscú, 1936. Capablanca aguanta la presión y castiga un error.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c56-linea',
      titulo: 'El castigo en la jugada 40',
      cabecera: 'Botvinnik – Capablanca · Moscú, 1936 (ronda 7)',
      lado: 'b',
      intro: 'En Moscú 1936, Capablanca jugó con negras contra Botvinnik y ganó. Botvinnik presionó mucho, pero cometió un error en la jugada 40. Vemos las primeras 43 jugadas; la fuente llega hasta la 49.',
      pasos: [
        {
          san: 'Nf3 Nf6 c4 e6',
          di: 'Botvinnik abre con el caballo y luego juega c4: es una apertura con el peón de c4, llamada Inglesa. Capablanca contesta con caballo y e6.',
        },
        {
          san: 'g3 b6 Bg2 Bb7',
          di: 'Los dos ponen un alfil en la diagonal larga: Botvinnik en g2 y Capablanca en b7. Se miran de lejos, de una esquina a otra.',
          hacer: [{ marcar: ['linea:g2-a8', 'linea:b7-h1'], tipo: 'luz' }],
        },
        {
          san: 'O-O c5 b3 Nc6',
          di: 'Botvinnik enroca. Capablanca ataca el centro con c5. Las blancas juegan b3 para poner su alfil en b2.',
        },
        {
          san: 'Bb2 Be7 Nc3 O-O',
          di: 'Los dos alfiles blancos quedan en diagonales largas, y las negras enrocan. Todo está muy parejo.',
        },
        {
          san: 'd4 Nxd4',
          di: 'd4 abre el centro. Capablanca se come el peón con el caballo.',
        },
        {
          san: 'Nxd4 Bxg2 Kxg2 cxd4',
          di: 'Se cambian caballos y alfiles de la diagonal. Al final, el peón negro de c5 toma el caballo de d4.',
        },
        {
          san: 'Qxd4 Qc7 e4 Rad8',
          di: 'La dama blanca toma en d4 y queda en el centro. Capablanca lleva su dama a c7 y la torre a d8, mientras Botvinnik ocupa el centro con e4.',
        },
        {
          san: 'Rad1 Qb7 f3 Ne8',
          di: 'Las torres blancas buscan la columna d. Botvinnik protege e4 con f3. Capablanca manda su caballo a e8, para preparar f5.',
        },
        {
          san: 'Rd2 f5 Rfd1 Bg5',
          di: 'Las dos torres blancas quedan en la columna d. Capablanca juega f5 para disputar el centro y mueve su alfil a g5.',
        },
        {
          san: 'Rd3 Bf6 e5 Be7',
          di: 'e5 ataca al alfil de f6 y gana espacio para las blancas. El alfil negro retrocede a e7.',
          hacer: [{ flecha: ['e4', 'e5'] }],
        },
        {
          san: 'Qf2 Rf7 Qd2 Bb4',
          di: 'Las blancas reorganizan su dama. Capablanca defiende su séptima fila con la torre y pone su alfil en b4, que clava el caballo de c3 contra la dama.',
          hacer: [{ flecha: ['b4', 'c3'] }],
        },
        {
          san: 'a3 Bf8 Ne2 Nc7',
          di: 'a3 pregunta al alfil, que retrocede a f8. Capablanca lleva su caballo a c7, desde donde cuida varias casillas importantes.',
        },
        {
          san: 'Nf4 g6 h4 b5',
          di: 'El caballo blanco se acerca al rey negro y Botvinnik empuja el peón de h. Capablanca contraataca por el otro flanco con b5. Stockfish dice que b5 es su mejor jugada.',
          hacer: [{ flecha: ['b6', 'b5'] }],
        },
        {
          san: 'cxb5 Qxb5 Rc1 Qb7',
          di: 'Se cambian peones en b5. La torre blanca ocupa la columna c y la dama negra vuelve a b7.',
        },
        {
          san: 'Rxc7 Qxc7',
          di: 'La torre blanca toma el caballo de c7 y la dama negra recupera la torre: cambio de una torre por un caballo.',
        },
        {
          san: 'Nxe6 dxe6',
          di: 'El caballo blanco toma el peón de e6 y el peón de d7 lo captura.',
        },
        {
          san: 'Rxd8 f4',
          di: 'La torre toma en d8: la columna d está abierta. Capablanca contraataca con f4. Después de tantos cambios, Stockfish aún ve mejor a las blancas (casi dos peones), pero la partida es complicada.',
          hacer: [{ flecha: ['f5', 'f4'] }],
        },
        {
          san: 'g4 Qe7 Kh3 Qb7',
          di: 'g4 esquiva el ataque del peón de f4. Botvinnik lleva su rey a h3: es un sitio expuesto, y más adelante se notará.',
          hacer: [{ marcar: ['h3'], tipo: 'pista' }],
        },
        {
          san: 'Qd3 Kg7 b4 a5',
          di: 'Las blancas empujan b4 y Capablanca contesta con a5: los peones del flanco de dama chocan. El rey negro se pone a salvo en g7.',
        },
        {
          san: 'b5 a4 g5 Bc5',
          di: 'Los peones se cruzan en b5 y a4. g5 gana espacio en el flanco de rey y Capablanca activa su alfil en c5.',
        },
        {
          san: 'Rd6 Bxd6 exd6+ Kf8',
          di: 'La torre blanca va a d6 y Capablanca la toma con el alfil. El peón recupera con jaque (el alfil de b2 queda libre) y el rey negro se va a f8.',
        },
        {
          san: 'Bf6 Ke8',
          di: 'El alfil blanco entra en f6. Capablanca lleva su rey a e8, cerca de sus piezas.',
          variantes: [
            {
              nombre: 'Mejor era h5',
              san: 'h5 gxh5 Qc3',
              di: 'Con h5, Stockfish ve la partida casi igual (0,1). Lo que jugó Botvinnik, Be7, fue el error que decidió la partida.',
            },
          ],
        },
        {
          san: 'Be7 Rf5',
          di: '¡Be7? fue un error: el alfil queda lejos de la ayuda. Capablanca contesta con Rf5, la mejor jugada, y las negras pasan a ganar.',
          hacer: [{ marcar: ['e7'], tipo: 'x' }, { flecha: ['f7', 'f5'] }],
        },
        {
          san: 'Qc3 Kd7',
          di: 'Botvinnik busca ataque con la dama en c3. El rey negro sube a d7, junto al alfil blanco.',
        },
        {
          san: 'b6 Qc6',
          di: 'El peón blanco de b sigue adelante. Capablanca coloca su dama en c6, mirando al peón de f3 por la diagonal.',
          hacer: [{ flecha: ['c6', 'f3'] }],
        },
        {
          san: 'Qg7 Qxf3+',
          di: 'Qg7 ataca el peón de h7. Pero Capablanca toma f3 con jaque: su dama empieza a perseguir al rey blanco. Stockfish ve más de cuatro peones de ventaja para las negras. Cortamos aquí.',
          hacer: [{ marcar: ['f3'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c56-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '3r4/1b1q2k1/pp1r1pp1/2p2n1p/4pP2/1P2P1P1/PQNP1R1P/3R1BK1 w - - 0 25',
        objetivo: 'llega', pieza: 'b3', destino: 'b4', solucion: ['b3b4'],
        enunciado: 'Colores cambiados: contraataca por el otro flanco. ¡Avanza tu peón de b3 a b4!',
        explicacion: 'b4: según Stockfish, es la mejor. Contraatacas donde el rival es más débil.',
        pistas: { 'no-cumple-objetivo': 'El peón de b3 da un paso adelante, a b4.', 'pieza-no-corresponde': 'Mueve el peón de b3.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c56-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '8/8/p2q1p1k/P4P1p/1p4p1/3pP1P1/1Q2bR1P/4K3 w - - 4 40',
        objetivo: 'llega', pieza: 'f2', destino: 'f4', solucion: ['f2f4'],
        enunciado: 'Colores cambiados: el rival cometió un error. ¡Castígalo! Lleva tu torre de f2 a f4.',
        explicacion: 'Rf4 es la mejor: tu torre se vuelve activa y ya ganas por mucho.',
        pistas: { 'no-cumple-objetivo': 'La torre de f2 sube por su columna hasta f4.', 'pieza-no-corresponde': 'Mueve la torre de f2.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c56-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '8/8/p4p1k/P4P1p/5Rp1/1pQpP1P1/3Kb1qP/8 w - - 2 43',
        objetivo: 'llega', pieza: 'c3', destino: 'f6', solucion: ['c3f6'],
        enunciado: 'Colores cambiados: tu dama puede capturar un peón con jaque al rey. ¡Llévala de c3 a f6!',
        explicacion: 'Qxf6+ da jaque y empieza a perseguir al rey. Stockfish: ventaja enorme.',
        pistas: { 'no-cumple-objetivo': 'La dama de c3 va por la diagonal hasta f6.', 'pieza-no-corresponde': 'Mueve la dama de c3.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Botvinnik y Capablanca de 1936!' },
  ],
};
