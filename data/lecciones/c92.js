// Partida clásica 92: Kramnik – Kasparov, Campeonato del Mundo Clásico, Londres 2000, partida 10 (24 de octubre). 1-0 en 25 jugadas. Nimzo-India (ECO E54).
// Elección documentada: del match de Londres 2000 (Kramnik ganó las partidas 2 y 10; las demás de la lista fueron tablas) me quedo con la 10:
// (1) dura solo 25 jugadas, así que se ve entera hasta el abandono; (2) el sacrificio 15.Bxe6 y el final con jaque descubierto son fáciles de ver en el tablero.
// La partida 2 (Grünfeld, 40 jugadas, 2000.10.10) es más larga y más técnica.
// Fuente de las jugadas: PGN de Eric (carpeta World Championships Matches 1896 to 2012, "2000 Classical World Championship.pgn"; cabecera: Kramnik, Vladimir – Kasparov, Garry; Round 10; PlyCount 49).
// Comprobaciones con Stockfish (prof. 20): 15.Bxe6 es la única jugada buena (0.00; las otras dejan a las blancas peor, de -0.97 para abajo);
// tras 15.Bxe6 el motor prefiere 15...Rc7 (0.00) a 15...fxe6 (+0.33): diferencia pequeña, no la llamo error; 19...Qxb2 es un error grave (+4.75 después de 20.Rxc8; 19...Qd3 dejaba solo +0.25);
// 24.Nd8+ da +6.1 (como las mejores) y 25.Qe7 es la preferida (+6.4).
// Lleva el color del ganador: las blancas (lado 'w'). Las jugadas se agrupan como (negra, blanca) desde la jugada 1...: así las variantes salen justo después de la blanca clave.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c92',
  numero: 92,
  titulo: 'Kramnik – Kasparov',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Kramnik – Kasparov',
      texto: 'Londres, 2000. Un alfil que se sacrifica y un jaque que se descubre.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c92-linea',
      titulo: 'El sacrificio en e6',
      cabecera: 'Kramnik – Kasparov · Londres, 2000 (partida 10)',
      lado: 'w',
      final: 'abandono',
      intro: 'En el Campeonato del Mundo de 2000, Vladimir Kramnik llevó las blancas contra Garry Kasparov y ganó en solo 25 jugadas. Fíjate cómo un alfil sacrificado abre el camino de la dama al rey.',
      pasos: [
        {
          san: 'd4',
          di: 'Kramnik abre con el peón de dama: ocupa el centro y deja salir al alfil de c1.',
        },
        {
          san: 'Nf6 c4',
          di: 'Kasparov saca el caballo a f6. Kramnik empuja el peón de c4 para tener aún más espacio en el centro.',
        },
        {
          san: 'e6 Nc3',
          di: 'Las negras abren la diagonal de su alfil de f8 con e6. El caballo blanco sale a c3 y vigila el centro.',
        },
        {
          san: 'Bb4 e3',
          di: 'El alfil negro clava al caballo de c3: esta es la Defensa Nimzo-India. Kramnik juega e3 con calma para sacar el alfil de f1.',
        },
        {
          san: 'O-O Bd3',
          di: 'Kasparov enroca. El alfil blanco va a d3: apunta a la diagonal hacia el rey negro y protege su centro.',
        },
        {
          san: 'd5 Nf3',
          di: 'Las negras plantan un peón en d5 para pelear por el centro. Kramnik saca el caballo a f3: es una pieza más en juego.',
        },
        {
          san: 'c5 O-O',
          di: 'El peón de c5 ataca a d4. Kramnik enroca: antes de abrir la partida pone su rey a salvo.',
        },
        {
          san: 'cxd4 exd4',
          di: 'Se cambian peones. Kramnik recapturó con el peón de e3 y quedó con un peón solo en d4: se llama peón aislado, pero da más espacio a sus piezas.',
        },
        {
          san: 'dxc4 Bxc4',
          di: 'El peón negro toma en c4 y el alfil de d3 lo recupera. Ahora el alfil blanco apunta al peón de e6 desde c4.',
          hacer: [{ flecha: ['c4', 'e6'] }],
        },
        {
          san: 'b6 Bg5',
          di: 'Kasparov prepara su alfil en b7. Kramnik clava el caballo de f6 contra la dama de d8: el caballo no puede moverse a la ligera.',
          hacer: [{ flecha: ['g5', 'f6'] }],
        },
        {
          san: 'Bb7 Re1',
          di: 'El alfil negro se pone en b7 y mira hacia el centro. La torre blanca va a e1: así queda lista para la columna e.',
        },
        {
          san: 'Nbd7 Rc1',
          di: 'El caballo negro sale a d7 y refuerza al de f6. La otra torre se pone en c1, frente a la columna c.',
        },
        {
          san: 'Rc8 Qb3',
          di: 'La torre negra va a c8 y ataca al alfil de c4. Kramnik lleva la dama a b3: ella y el alfil juntos apuntan al peón de e6.',
          hacer: [{ marcar: ['e6'], tipo: 'objetivo' }],
        },
        {
          san: 'Be7 Bxf6',
          di: 'El alfil negro se retira a e7 para desclavar el caballo. Pero Kramnik cambia su alfil por el caballo de f6: quita una defensa de e6.',
        },
        {
          san: 'Nxf6 Bxe6',
          di: '¡El sacrificio! El alfil toma el peón de e6. Si el peón de f7 lo captura, se abre la columna e y mi dama llega a e6 con jaque. Stockfish dice que era la única buena.',
          hacer: [{ flecha: ['c4', 'e6'] }, { marcar: ['e7'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: 'El programa prefería Rc7',
              san: 'Rc7 Ng5',
              di: 'Con Rc7 las negras no capturan y el programa ve la partida igual. Con fxe6 las blancas quedan algo mejor, pero la diferencia es pequeña.',
            },
          ],
        },
        {
          san: 'fxe6 Qxe6+',
          di: 'El peón de f7 toma el alfil. Ahora la dama blanca captura en e6 con jaque: la columna e quedó abierta y el alfil de e7 está en peligro.',
        },
        {
          san: 'Kh8 Qxe7',
          di: 'El rey se aparta del jaque. La dama blanca captura el alfil de e7; la torre de e1 la protege, así que no pueden cambiar damas sin perder material.',
          hacer: [{ marcar: ['e7'], tipo: 'sol' }],
        },
        {
          san: 'Bxf3 gxf3',
          di: 'Kasparov cambia su alfil por el caballo de f3. Kramnik recaptura con el peón de g y mantiene su ventaja material: tiene la dama activa y dos peones más.',
        },
        {
          san: 'Qxd4 Nb5',
          di: 'La dama negra captura el peón de d4. El caballo blanco salta a b5 y ataca a la dama: también apunta a d6 y a las casillas del rey.',
          hacer: [{ flecha: ['c3', 'b5'] }],
          variantes: [
            {
              nombre: 'Era mejor Qd3',
              san: 'Qd3 Rxc8',
              di: 'Con Qd3 las negras evitaban lo peor: el programa ve la ventaja blanca mucho menor, solo un cuarto de peón.',
            },
          ],
        },
        {
          san: 'Qxb2 Rxc8',
          di: 'La dama toma el peón de b2, pero ¡es un error! Kramnik cambia las torres y sigue atacando: Stockfish ve a las blancas muy por delante.',
          hacer: [{ marcar: ['b2'], tipo: 'x' }],
        },
        {
          san: 'Rxc8 Nd6',
          di: 'Las torres se cambian. El caballo salta a d6: ataca a la torre de c8 y vigila f7 y e8, las casillas por las que entra al rey.',
          hacer: [{ flecha: ['b5', 'd6'] }],
        },
        {
          san: 'Rb8 Nf7+',
          di: 'La torre se retira a b8. El caballo da jaque desde f7, y la dama de e7 lo protege: el rey tiene que moverse.',
        },
        {
          san: 'Kg8 Qe6',
          di: 'El rey va a g8. Kramnik pone la dama en e6, detrás del caballo de f7: un jaque descubierto está a un paso.',
          hacer: [{ flecha: ['e6', 'g8'] }],
        },
        {
          san: 'Rf8 Nd8+',
          di: 'La torre ataca al caballo. ¡Pero el caballo se va y la dama de e6 da jaque descubierto! Las blancas ganan: el programa ve más de seis peones de ventaja.',
          hacer: [{ flecha: ['f7', 'd8'] }, { marcar: ['g8'], tipo: 'zona' }],
        },
        {
          san: 'Kh8 Qe7',
          di: 'El rey va a h8. La dama a e7 ataca la torre de f8 y el caballo de f6 a la vez. Kasparov abandonó: Kramnik ganó esta partida en 25 jugadas.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c92-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '2rq1rk1/pb2bppp/1p2pn2/8/2BP4/1QN2N2/PP3PPP/2R1R1K1 w - - 0 15',
        objetivo: 'llega', destino: 'e6', pieza: 'c4', solucion: ['c4e6'],
        enunciado: 'El peón de e6 tiene pocos defensores. ¡Sacrifica el alfil tomándolo!',
        explicacion: 'Bxe6! abre la columna e. Stockfish lo prefiere claramente a las demás jugadas.',
        pistas: { 'no-cumple-objetivo': 'El alfil de c4 captura el peón de e6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c92-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '2r2r1k/p3Q1pp/1p3n2/1N6/8/5P2/Pq3P1P/2R1R1K1 w - - 0 20',
        objetivo: 'llega', destino: 'c8', pieza: 'c1', solucion: ['c1c8'],
        enunciado: 'La dama negra se fue a b2. ¡Cambia las torres y sigue el ataque!',
        explicacion: 'Rxc8! quita la defensa del rey. Con otra jugada la partida quedaba casi igual.',
        pistas: { 'no-cumple-objetivo': 'La torre de c1 captura la torre de c8.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c92-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '3N1r1k/p5pp/1p2Qn2/8/8/5P2/Pq3P1P/4R1K1 w - - 8 25',
        objetivo: 'llega', destino: 'e7', pieza: 'e6', solucion: ['e6e7'],
        enunciado: 'Tu dama puede atacar la torre de f8 y el caballo de f6 a la vez. ¡Juégala!',
        explicacion: 'Qe7 es la jugada preferida del programa. Kasparov abandonó.',
        pistas: { 'no-cumple-objetivo': 'La dama de e6 avanza un paso a e7.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Kramnik y Kasparov!' },
  ],
};
