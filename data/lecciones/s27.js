// Superaventura 27: Dos debilidades.
// Idea: si ataco una sola debilidad, el rival junta sus piezas y la defiende. Si creo una segunda en otro lado, sus piezas no llegan a todo.
// Partida real: Fischer – Gadia, Mar del Plata, 1960 (ronda 3, 31 de marzo), 1-0 en 23 jugadas. Cabecera tomada del PGN
// (Event/Site "Mar del Plata", Date 1960.03.31, Round 3). Jugadas de "chessvibes.training_002_2011-05-14.pgn" (termina en 23.Nxe7+ 1-0)
// y del PGN de Grooten, "Understanding Before Moving 3 - Najdorf & Scheveningen" (mismas jugadas hasta 23.Nxe7+; ahi sigue 23...Qxe7).
// Se muestra de la jugada 16 a la 23 (el final de la partida). Con Stockfish: Nd5, Ra1, a4, Nxe7+, Bxc6, Rad1 y c3 son la mejor jugada
// en sus posiciones (Bd5 en la jugada 16 no es la primera opcion del motor, por eso la explicacion no dice nada de ella).
// Idea de las dos debilidades (peon de d6 y peones de a6/b5) tomada del plan Ra1 + a4 de Fischer. Lleva el color del ganador: blancas.
// Los ejercicios salen de posiciones de esa partida, con blancas al mover.

const W6 = '2r3k1/5ppp/pqrp1b2/1p2pP2/4P3/2NQ4/PPP3PP/3R1R1K w - - 2 19';
const W10 = '2rq2k1/4bppp/p1rp4/1p1NpP2/4P3/2PQ4/PP4PP/3R1R1K w - - 1 21';
const W12 = '2rq2k1/4b1pp/p1rp1p2/1p1NpP2/4P3/2PQ4/PP4PP/R4R1K w - - 0 22';
const W14 = '1r1q2k1/4b1pp/p1rp1p2/1p1NpP2/P3P3/2PQ4/1P4PP/R4R1K w - - 1 23';

export default {
  id: 's27',
  numero: 27,
  titulo: 'Dos debilidades',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Dos debilidades',
      texto: 'Si el rival cuida un punto flojo, busca otro. ¡Sus piezas no llegan a todo!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: W10,
      modo: 'suelta',
      pasos: [
        { di: 'Mira el peón negro de d6. Es un punto flojo del rival.', hacer: [{ marcar: ['d6'], tipo: 'objetivo' }] },
        { di: 'Pero lo cuidan la torre, la dama y el alfil negros.', hacer: [{ flecha: ['c6', 'd6'] }, { flecha: ['d8', 'd6'] }, { flecha: ['e7', 'd6'] }] },
        { di: 'Con un solo punto flojo, el rival junta sus piezas y lo defiende.', hacer: [{ limpiar: true }, { marcar: ['d6'], tipo: 'x' }] },
        { di: '¡Busca otro punto flojo, lejos del primero! Mira los peones a6 y b5.', hacer: [{ limpiar: true }, { marcar: ['a6', 'b5'], tipo: 'zona' }] },
        { di: 'Mi torre va a la columna a y mi peón a4 ataca a b5.', hacer: [{ mover: ['d1', 'a1'] }, { mover: ['a2', 'a4'] }, { flecha: ['a4', 'b5'] }] },
        { di: 'Ahora hay dos frentes. Las piezas negras no pueden cuidarlos a la vez.', hacer: [{ reiniciar: true }, { marcar: ['d6', 'b5'], tipo: 'objetivo' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's27-e1', tipo: 'toca', modo: 'ajedrez', fen: W10,
        objetivo: 'toca', acepta: { lista: ['d6', 'a6', 'b5'] }, solucion: ['d6'],
        enunciado: 'Toca el peón negro que cuidan la torre de c6, la dama y el alfil.',
        explicacion: 'El peón de d6 es el primer punto flojo: tres piezas negras lo cuidan.',
        pistas: { 'toca-otra': 'Busca un peón negro al que lleguen tres piezas negras.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's27-e2', tipo: 'toca', modo: 'ajedrez', fen: W12,
        objetivo: 'toca', acepta: { lista: ['a6', 'b5', 'd6'] }, solucion: ['b5'],
        enunciado: 'Tu peón de a2 irá a a4. ¿A qué peón negro atacará? Tócalo.',
        explicacion: 'El peón de a4 ataca a b5: ese es el segundo punto flojo.',
        pistas: { 'toca-otra': 'Un peón ataca en diagonal, hacia adelante. Mira desde a4.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Crea la segunda debilidad',
      ejercicios: [
        {
          id: 's27-e3', tipo: 'mueve', modo: 'ajedrez', fen: W6,
          objetivo: 'llega', pieza: 'c3', destino: 'd5', solucion: ['c3d5'],
          enunciado: 'Pon tu caballo en el centro y ataca a la dama negra de b6.',
          explicacion: 'Nd5 ataca la dama y las piezas negras quedan pasivas.',
          pistas: {
            'pieza-no-corresponde': 'El caballo salta en forma de L. Usa el de c3.',
            'no-cumple-objetivo': 'Busca una casilla desde donde el caballo mire a b6.',
          },
        },
        {
          id: 's27-e4', tipo: 'mueve', modo: 'ajedrez', fen: W10,
          objetivo: 'llega', pieza: 'd1', destino: 'a1', solucion: ['d1a1'],
          enunciado: 'El rival cuida d6. ¡Abre otro frente! Lleva una torre a la columna a.',
          explicacion: 'Ra1 prepara el ataque por el lado de la dama: es la segunda debilidad.',
          pistas: {
            'pieza-no-corresponde': 'Una torre se mueve recto. Usa la de la columna d.',
            'no-cumple-objetivo': 'Lleva la torre de d1 a la esquina a1.',
          },
        },
        {
          id: 's27-e5', tipo: 'mueve', modo: 'ajedrez', fen: W12,
          objetivo: 'llega', pieza: 'a2', destino: 'a4', solucion: ['a2a4'],
          enunciado: 'Ataca el peón negro de b5 con tu peón de la columna a.',
          explicacion: 'a4 ataca a b5. Ahora las negras deben cuidar dos lados a la vez.',
          pistas: {
            'pieza-no-corresponde': 'Busca el peón de la columna a. Puede dar dos pasos.',
            'no-cumple-objetivo': 'El peón de a2 salta a a4 y queda frente a b5.',
          },
        },
        {
          id: 's27-e6', tipo: 'mueve', modo: 'ajedrez', fen: W14,
          objetivo: 'llega', pieza: 'd5', destino: 'e7', solucion: ['d5e7'],
          enunciado: 'La torre de c6 se quedó sin ayuda. ¡Come el alfil con jaque!',
          explicacion: 'Nxe7+ da jaque y destapa a tu dama, que mira a la torre de c6.',
          pistas: {
            'pieza-no-corresponde': 'El caballo de d5 puede comer con jaque.',
            'no-cumple-objetivo': 'Busca el alfil negro que el caballo puede comer.',
          },
        },
      ],
    },
    {
      tipo: 'linea',
      id: 's27-linea',
      titulo: 'Del peón de d6 al peón de b5',
      cabecera: 'Fischer – Gadia · Mar del Plata, 1960',
      fen: 'r4rk1/5ppp/pqbp1b2/1p2pP2/4P3/1BNQ4/PPP3PP/R4R1K w - - 0 16',
      lado: 'w',
      final: 'abandono',
      intro: 'Una partida real de Bobby Fischer con blancas contra Olicio Gadia, en Mar del Plata, 1960. Vemos las jugadas 16 a 23, el final: un peón flojo en el centro y otro punto flojo en el lado de la dama.',
      pasos: [
        {
          san: 'Bd5 Rac8',
          di: 'El alfil de b3 salta a d5 y mira al alfil negro de c6. Las negras ponen una torre en c8.',
          hacer: [{ flecha: ['b3', 'd5'] }],
        },
        {
          san: 'Bxc6 Rxc6',
          di: 'Cambio de alfiles. Al negro solo le queda el alfil de casillas oscuras, que nunca podrá cambiar un caballo mío en una casilla clara como d5.',
        },
        {
          san: 'Rad1 Rfc8',
          di: 'La torre sube a d1: mi dama y mi torre miran la columna d, donde está el peón de d6. Las negras ponen la otra torre en c8.',
          hacer: [{ marcar: ['d6'], tipo: 'objetivo' }, { marcar: ['linea:d1-d6'], tipo: 'pista' }],
        },
        {
          san: 'Nd5 Qd8',
          di: 'El caballo salta a d5 y ataca a la dama negra. Ella tiene que irse a d8 y se queda pasiva, cuidando d6.',
          hacer: [{ flecha: ['d5', 'b6'] }, { marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'c3 Be7',
          di: 'Un movimiento tranquilo: el peón de c3 vigila b4 y d4. El alfil negro va a e7 para cuidar otra vez el peón de d6.',
        },
        {
          san: 'Ra1 f6',
          di: '¡La segunda debilidad! La torre va a a1 para atacar por el lado de la dama. Las negras juegan f6 para proteger su peón de e5.',
          hacer: [{ flecha: ['d1', 'a1'] }, { marcar: ['a6', 'b5'], tipo: 'zona' }],
        },
        {
          san: 'a4 Rb8',
          di: 'El peón de a4 ataca a b5. Las negras mueven una torre a b8 para cuidarlo, pero la torre de c6 se queda sola.',
          hacer: [{ flecha: ['a4', 'b5'] }, { marcar: ['c6'], tipo: 'x' }],
        },
        {
          san: 'Nxe7+',
          di: 'El caballo come el alfil con jaque. Si la dama negra lo recoge, mi dama da jaque en d5 y se come la torre de c6. La partida terminó aquí con victoria de Fischer.',
          hacer: [{ flecha: ['d5', 'e7'] }, { marcar: ['c6'], tipo: 'objetivo' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes crear una segunda debilidad!' },
  ],
};
