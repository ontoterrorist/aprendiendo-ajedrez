// Partida clásica 44: Friedrich Sämisch – Aron Nimzowitsch, Copenhague 1923, 0-1 en 25 jugadas. La del "zugzwang inmortal": las blancas tienen que mover y cualquier jugada las perjudica. Defensa India de Dama.
// Elección documentada: es una partida corta (25 jugadas) y completa, con un plan que los niños entienden (avanzar peones para ganar espacio, b4, y luego tomar la iniciativa con las torres),
// y termina con la idea más famosa del zugzwang: no hay jugada buena. La otra Sämisch – Nimzowitsch de 1923 del índice es de Karlsbad (142 plies, otra partida distinta).
// Fuente de las jugadas: PGN de la carpeta de Eric: Nimzowitsch, "My System" (1992), "Samisch - Nimzowitsch, Copenhagen (Game 8) pg.85", 1923, 0-1, 50 plies (25 jugadas, la última 25...h6).
// Termina en 25...h6 y las blancas se rinden (el resultado del PGN es 0-1). Lleva el color del ganador: las negras (lado 'b').
// Los ejercicios tienen los colores invertidos (blancas siempre al mover): el peón de Nimzowitsch se ve como peón blanco.
// Valoraciones con Stockfish: 17...b4 mejor (-0,81); 21...Rxf2 mejor (-3,0, aunque las negras están una pieza abajo); 24...Bd3 muy buena (-5,4; Re2 es aún mejor); tras 25...h6, todas las jugadas blancas dejan a las negras con ventaja de unos +6,5 o más.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c44',
  numero: 44,
  titulo: 'Sämisch – Nimzowitsch',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Sämisch – Nimzowitsch',
      texto: 'Copenhague, 1923. Una partida que termina sin que las blancas tengan una buena jugada.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c44-linea',
      titulo: 'El zugzwang',
      cabecera: 'Sämisch – Nimzowitsch · Copenhague, 1923',
      lado: 'b',
      final: 'abandono',
      intro: 'En Copenhague, en 1923, Aron Nimzowitsch jugó con negras contra Friedrich Sämisch y ganó en solo 25 jugadas. Al final, las blancas están en zugzwang: les toca mover y cualquier jugada les hace daño.',
      pasos: [
        {
          san: 'd4 Nf6',
          di: 'Sämisch abre con el peón de dama. Nimzowitsch saca el caballo a f6 para vigilar el centro, sin apurarse a poner peones.',
        },
        {
          san: 'c4 e6',
          di: 'Las blancas ganan espacio con c4. Nimzowitsch juega e6 y deja el camino abierto a su alfil.',
        },
        {
          san: 'Nf3 b6',
          di: 'Sale el caballo a f3. Con b6, Nimzowitsch prepara su alfil en b7: desde allí mirará a lo largo de la gran diagonal.',
        },
        {
          san: 'g3 Bb7',
          di: 'Las blancas también preparan un alfil en la diagonal: g3. El alfil negro llega a b7 y vigila la casilla e4 desde lejos.',
        },
        {
          san: 'Bg2 Be7',
          di: 'Los dos alfiles apuntan al centro desde las esquinas. Nimzowitsch pone su otro alfil en e7 para enrocar enseguida.',
        },
        {
          san: 'Nc3 O-O',
          di: 'Sämisch saca otra pieza y Nimzowitsch enroca. Los dos reyes ya están seguros y es hora de pensar planes.',
        },
        {
          san: 'O-O d5',
          di: 'Las blancas también enrocan. Nimzowitsch avanza el peón de d: ocupa el centro con un peón, en lugar de solo vigilarlo.',
        },
        {
          san: 'Ne5 c6',
          di: 'El caballo blanco se planta en e5, en el centro. Nimzowitsch protege el peón de d5 con c6 y se prepara para jugar en el lado de la dama.',
        },
        {
          san: 'cxd5 cxd5',
          di: 'Se cambian los peones de la columna c. Nimzowitsch queda con un peón fuerte en d5 y con una columna c abierta para sus torres.',
        },
        {
          san: 'Bf4 a6',
          di: 'El alfil sale a f4 para apoyar al caballo de e5. Nimzowitsch juega a6 para poder avanzar el peón de b sin que nada lo moleste.',
        },
        {
          san: 'Rc1 b5',
          di: 'Una torre blanca toma la columna c. Nimzowitsch avanza el peón de b a b5: sus peones del lado de la dama empiezan a ganar espacio.',
        },
        {
          san: 'Qb3 Nc6',
          di: 'La dama blanca sale a b3 y ataca al peón de d5. Nimzowitsch saca el caballo a c6 y ataca al caballo blanco de e5: quiere cambiarlo.',
        },
        {
          san: 'Nxc6 Bxc6',
          di: 'Se cambian los caballos. El alfil negro se pone en c6, donde protege los peones de b5 y d5.',
        },
        {
          san: 'h3 Qd7',
          di: 'Las blancas dan aire a su rey con h3. Nimzowitsch pone la dama en d7: protege a sus alfiles y se prepara para atacar.',
        },
        {
          san: 'Kh2 Nh5',
          di: 'Sämisch mueve su rey a h2. El caballo negro salta a h5 y ataca al alfil de f4: ahora el alfil tendrá que irse.',
          hacer: [{ flecha: ['f6', 'h5'] }, { marcar: ['f4'], tipo: 'zona' }],
        },
        {
          san: 'Bd2 f5',
          di: 'El alfil retrocede a d2. Nimzowitsch avanza el peón a f5: controla la casilla e4 y gana espacio por el lado del rey.',
        },
        {
          san: 'Qd1 b4',
          di: 'La dama blanca sale de b3. ¡Entonces el peón negro avanza a b4! Ataca al caballo de c3 y le quita casillas. Es la mejor jugada, según el motor.',
          hacer: [{ flecha: ['b5', 'b4'] }, { marcar: ['c3'], tipo: 'zona' }],
        },
        {
          san: 'Nb1 Bb5',
          di: 'El caballo blanco tiene que retirarse a b1, y queda en un rincón. Nimzowitsch saca el alfil a b5: apunta al peón de e2, con la torre de f1 detrás.',
        },
        {
          san: 'Rg1 Bd6',
          di: 'La torre de f1 se va a g1. Nimzowitsch lleva el alfil de e7 a d6 y apunta hacia el rey blanco.',
        },
        {
          san: 'e4 fxe4',
          di: 'Sämisch intenta abrir el centro con e4. Nimzowitsch toma el peón con f5xe4 y deja la columna f abierta para sus torres.',
        },
        {
          san: 'Qxh5 Rxf2',
          di: 'La dama blanca gana el caballo de h5. Pero Nimzowitsch responde con Rxf2: su torre entra en la séptima fila blanca y ataca. Aunque está una pieza menos, tiene mucha ventaja.',
          hacer: [{ marcar: ['f2'], tipo: 'sol' }],
        },
        {
          san: 'Qg5 Raf8',
          di: 'La dama blanca se va a g5. Nimzowitsch pone la otra torre en la columna f: sus dos torres juntas apuntan al rey blanco.',
        },
        {
          san: 'Kh1 R8f5',
          di: 'El rey blanco se mueve a h1. Nimzowitsch ataca a la dama con Rf5 y la obliga a retirarse.',
        },
        {
          san: 'Qe3 Bd3',
          di: 'La dama baja a e3. El alfil negro se mete en d3, protegido por el peón de e4, y ataca al caballo de b1. Las piezas blancas casi no tienen casillas buenas.',
          hacer: [{ marcar: ['d3'], tipo: 'sol' }, { flecha: ['b5', 'd3'] }],
        },
        {
          san: 'Rce1 h6',
          di: 'Las blancas defienden con Rce1. Nimzowitsch juega una jugada tranquila: h6. ¡Zugzwang! A las blancas les toca mover y cualquier jugada les trae problemas. Las blancas se rinden.',
          variantes: [
            {
              nombre: 'Si el alfil juega Bc1',
              san: 'Bc1 Bxb1',
              di: 'El alfil tapa la fila 1 y la torre de e1 ya no protege al caballo de b1. Las negras ganan una pieza.',
            },
            {
              nombre: 'Si la dama toma en d3',
              san: 'Qxd3 exd3',
              di: 'El peón de e4 protege al alfil de d3: las blancas dan la dama por un alfil.',
            },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c44-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '2rq1r2/pp1bppbk/2n3pp/3p4/1P1P1P1N/P1B1P3/3QB1PP/R4RK1 w - - 1 17',
        objetivo: 'llega', destino: 'b5', pieza: 'b4', solucion: ['b4b5'],
        enunciado: 'Colores cambiados: tu peón de b4 puede avanzar y atacar al caballo rival. ¡Empújalo!',
        explicacion: 'b5! ataca al caballo y le quita casillas: esa fue la jugada de Nimzowitsch.',
        pistas: { 'no-cumple-objetivo': 'El peón de b4 da un paso hacia adelante, a b5.', 'pieza-no-corresponde': 'Usa el peón de b4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c44-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '1nr3r1/pp1b1pbk/6pp/1P1pP3/1B1P3q/P2BP3/3Q2PP/R4RK1 w - - 0 21',
        objetivo: 'captura', destino: 'f7', solucion: ['f1f7'],
        enunciado: 'Colores cambiados: el rival te ganó una pieza, pero tu torre puede entrar en su séptima fila. ¡Captura!',
        explicacion: 'Rxf7: la torre ataca y compensa la pieza. Es la mejor jugada, según el motor.',
        pistas: { 'no-cumple-objetivo': 'Captura el peón de f7 con tu torre de f1.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c44-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '1nr3rk/pp1b1Rb1/4q1pp/1P1pP3/1B1P1R2/P2BP3/3Q2PP/6K1 w - - 5 24',
        objetivo: 'llega', destino: 'd6', pieza: 'b4', solucion: ['b4d6'],
        enunciado: 'Colores cambiados: tu alfil de b4 puede ir a una casilla fuerte, protegida por tu peón. ¿Cuál?',
        explicacion: 'Bd6: el peón de e5 lo protege y ataca al caballo rival, que casi no puede moverse.',
        pistas: { 'no-cumple-objetivo': 'Lleva el alfil a d6, delante de tu peón de e5.', 'pieza-no-corresponde': 'Usa el alfil de b4.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Sämisch y Nimzowitsch!' },
  ],
};
