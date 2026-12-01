// Superaventura 22: La pareja de alfiles.
// Idea: dos alfiles (uno por casillas claras y otro por oscuras) se complementan; brillan en posiciones abiertas, con muchas diagonales libres.
// Ejemplo real: Najer – Ivanov, Moscú, 2004 (blancas ganan, 27 jugadas). Fuente de las jugadas: PGN de Eric,
// "Play the Queen's Gambit - [Everyman 2006] - Ward Chris.pgn" (cabecera: Najer, E. – Ivanov, Se; Moscow; 2004; 1-0).
// Se muestra el fragmento de las jugadas 14 a 27 (posición tras 13...Bxc3, cuando las negras cambian su alfil por un caballo y las blancas se
// quedan con los dos alfiles). El PGN termina en 27.Qh7+: no se afirma cómo acabó, solo que Stockfish (prof. 15) ve mate en 3.
// Stockfish: 14.Bxc3, 15.Bc2, 25.Bc3 y 26.Bxe5 son las mejores jugadas (tras 25.Bc3, g7 tiene 3 atacantes: Qh6, Rg3, Bc3; y 2 defensores: Qe7, Kg8); la ventaja blanca pasa de +0,5 a +1,7 tras el cambio y crece hasta +10.
// Los ejercicios 1 y 2 usan una posición sencilla inventada solo para mostrar la idea; los del desafío son posiciones reales (blancas, sin voltear).
// Las explicaciones de Capi son originales (CC BY 4.0).

const PAREJA = '6k1/8/4n3/8/2B5/4B3/8/6K1 w - - 0 1';

export default {
  id: 's22',
  numero: 22,
  titulo: 'La pareja de alfiles',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'La pareja de alfiles',
      texto: 'Dos alfiles juntos ven casillas claras y oscuras. ¡Un equipo muy fuerte!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: PAREJA,
      modo: 'suelta',
      pasos: [
        { di: 'Esta es mi pareja de alfiles: uno pisa casillas claras (c4) y otro oscuras (e3).', hacer: [{ marcar: ['c4'], tipo: 'sol' }, { marcar: ['e3'], tipo: 'luna' }] },
        { di: 'El alfil claro ataca al caballo negro de e6.', hacer: [{ limpiar: true }, { flecha: ['c4', 'e6'] }, { marcar: ['e6'], tipo: 'objetivo' }] },
        { di: 'Si el caballo huye a c5, ¡el alfil oscuro lo está esperando!', hacer: [{ limpiar: true }, { mover: ['e6', 'c5'] }, { flecha: ['e3', 'c5'] }] },
        { di: 'Juntos cubren los dos colores, y no hay casilla donde esconderse.', hacer: [{ limpiar: true }, { marcar: ['c4', 'e3'], tipo: 'zona' }] },
        { di: 'Con las diagonales libres, la pareja brilla. No la cambies sin motivo.', hacer: [{ reiniciar: true }, { marcar: 'linea:c4-g8', tipo: 'pista' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's22-e1', tipo: 'toca', modo: 'ajedrez', fen: PAREJA,
        objetivo: 'toca', acepta: { lista: ['c4', 'e3', 'e6'] }, solucion: ['c4'],
        enunciado: 'Toca el alfil que pisa casillas claras.',
        explicacion: 'El alfil de c4 está sobre una casilla clara y siempre se queda en ellas.',
        pistas: { 'toca-otra': 'Mira el color de la casilla donde está cada alfil. Busca el que está en una clara.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's22-e2', tipo: 'mueve', modo: 'ajedrez', fen: PAREJA,
        objetivo: 'captura', destino: 'e6', solucion: ['c4e6'],
        enunciado: 'El caballo negro está en una casilla clara. ¡Cómelo con tu alfil claro!',
        explicacion: 'Bxe6 gana el caballo y da jaque. El otro alfil vigila las casillas oscuras.',
        pistas: { 'no-cumple-objetivo': 'Tu alfil de c4 ve el caballo por la diagonal.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Los alfiles de Najer',
      ejercicios: [
        {
          id: 's22-e3', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1b2rk1/1p1nqppp/p1p1p3/4P3/2P2P2/2bBP3/P2B2PP/R2Q1RK1 w - - 0 14',
          objetivo: 'llega', pieza: 'd2', destino: 'c3', solucion: ['d2c3'],
          enunciado: 'Las negras cambiaron su alfil por un caballo. Recaptura con el alfil.',
          explicacion: 'Bxc3: sigues con los dos alfiles. Es la mejor jugada.',
          pistas: {
            'pieza-no-corresponde': 'Recaptura con un alfil, así no pierdes la pareja.',
            'no-cumple-objetivo': 'El alfil de d2 puede comer en c3 por la diagonal.',
          },
        },
        {
          id: 's22-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1b2rk1/1p2qppp/p1p1p3/2n1P3/2P2P2/2BBP3/P5PP/R2Q1RK1 w - - 1 15',
          objetivo: 'llega', pieza: 'd3', destino: 'c2', solucion: ['d3c2'],
          enunciado: 'El caballo ataca tu alfil de d3. ¡No lo cambies! Retíralo a c2.',
          explicacion: 'Bc2 evita el cambio y el alfil sigue en la diagonal hacia h7.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el alfil que está atacado, el de d3.',
            'no-cumple-objetivo': 'Retrocede en diagonal a c2, junto a tu peón.',
          },
        },
        {
          id: 's22-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bR1rk1/4q1p1/2p1p2Q/p7/2p2P2/3nP1R1/P1BB2PP/6K1 w - - 1 25',
          objetivo: 'llega', pieza: 'd2', destino: 'c3', solucion: ['d2c3'],
          enunciado: 'Tu dama y tu torre miran a g7. Suma el alfil por la gran diagonal.',
          explicacion: 'Con Bc3, g7 tiene tres atacantes y solo dos defensores.',
          pistas: {
            'pieza-no-corresponde': 'Usa el alfil de d2, el de casillas oscuras.',
            'no-cumple-objetivo': 'Busca la casilla desde donde ese alfil mira hacia g7.',
          },
        },
        {
          id: 's22-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bR1rk1/4q1p1/2p4Q/p3n3/2p2P2/4P1R1/P1B3PP/6K1 w - - 0 27',
          objetivo: 'llega', pieza: 'h6', destino: 'h7', solucion: ['h6h7'],
          enunciado: 'La dama puede dar jaque en h7. ¿Quién la protege allí?',
          explicacion: 'El alfil de c2 mira a h7: el rey no puede comer la dama.',
          pistas: {
            'pieza-no-corresponde': 'Usa la dama, la de h6.',
            'no-cumple-objetivo': 'Un paso hacia arriba, junto al rey, y da jaque.',
          },
        },
      ],
    },
    // Línea: Najer – Ivanov, Moscú 2004. Jugadas 14 a 27. FEN = posición tras 13...Bxc3 (blancas juegan).
    {
      tipo: 'linea',
      id: 's22-linea',
      titulo: 'Dos alfiles al ataque',
      cabecera: 'Najer – Ivanov · Moscú, 2004',
      fen: 'r1b2rk1/1p1nqppp/p1p1p3/4P3/2P2P2/2bBP3/P2B2PP/R2Q1RK1 w - - 0 14',
      lado: 'w',
      intro: 'Una partida de 2004 en Moscú: Najer jugó con blancas contra Ivanov y ganó. Las negras acaban de cambiar su alfil por un caballo, y las blancas se quedan con los dos alfiles. Vemos las jugadas 14 a 27.',
      pasos: [
        {
          san: 'Bxc3 Nc5',
          di: 'Las blancas recapturan con el alfil y mantienen la pareja. El caballo negro salta a c5 y ataca al alfil de d3.',
          hacer: [{ marcar: ['c3', 'd3'], tipo: 'sol' }, { flecha: ['c5', 'd3'] }],
        },
        {
          san: 'Bc2 b5',
          di: 'El alfil no se deja cambiar: se retira a c2 y sigue mirando hacia h7. Las negras empujan el peón a b5.',
          hacer: [{ flecha: ['d3', 'c2'] }],
        },
        {
          san: 'Qh5 h6',
          di: 'La dama blanca sube a h5, cerca del rey. Las negras mueven el peón a h6.',
        },
        {
          san: 'Rad1 bxc4',
          di: 'La torre blanca va a d1. Las negras comen el peón de c4.',
        },
        {
          san: 'Rd4 a5',
          di: 'La torre sube a d4. Las negras empujan el peón de a.',
        },
        {
          san: 'Rf3 Nd3',
          di: 'La torre pasa a f3. El caballo negro salta a d3 y se mete entre los alfiles.',
          hacer: [{ marcar: ['d3'], tipo: 'zona' }],
        },
        {
          san: 'Rg3 Qa3',
          di: 'La torre llega a g3, mirando al rey. La dama negra se va lejos, a a3.',
        },
        {
          san: 'Bd2 f5',
          di: 'El alfil de c3 vuelve a d2. Las negras empujan el peón a f5.',
        },
        {
          san: 'exf6 Rxf6',
          di: 'El peón blanco come en f6 y se abren más líneas. La torre negra recaptura.',
        },
        {
          san: 'Rd8+ Rf8',
          di: 'La torre da jaque en d8. La torre negra vuelve a f8.',
        },
        {
          san: 'Qxh6 Qe7',
          di: 'La dama come el peón de h6 y se acerca al rey, junto a la torre de g3. Las dos miran al peón de g7. La dama negra va a e7.',
          hacer: [{ marcar: ['g7'], tipo: 'objetivo' }],
        },
        {
          san: 'Bc3 e5',
          di: 'El alfil pasa a c3 y apunta por la gran diagonal a g7: ahora lo atacan tres piezas (dama, torre y alfil) y lo defienden dos. Las negras tapan con e5.',
          hacer: [{ marcar: 'linea:c3-g7', tipo: 'pista' }],
        },
        {
          san: 'Bxe5 Nxe5',
          di: 'El alfil come en e5. El caballo negro recaptura, y deja la diagonal del otro alfil libre.',
          hacer: [{ marcar: 'linea:c2-h7', tipo: 'pista' }],
        },
        {
          san: 'Qh7+',
          di: 'La dama da jaque en h7, protegida por el alfil de c2. Según el motor de análisis, las blancas dan mate en 3 jugadas. El PGN termina aquí.',
          hacer: [{ flecha: ['h6', 'h7'] }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes lo fuerte que es la pareja de alfiles!' },
  ],
};
