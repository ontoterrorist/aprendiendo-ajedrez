// Partida clásica 3: Anderssen – Kieseritzky, Londres 1851 ("La Inmortal").
// Fuente de las jugadas: colección PGN de Eric (tools/buscar-partida.mjs anderssen kieseritzky --anio=1851):
// "Dangerous Weapons: 1 e4 e5" (Emms, Everyman 2008) y "Winning Chess Tactics" (Seirawan), 23 jugadas, 1-0. Ambas coinciden salvo el orden de 18…Bxg1 y 19…Qxa1+;
// se usa el orden habitual (18…Bxg1 19.e5 Qxa1+), que es legal y es el de la partida tal como se publica.
// Las jugadas son las de la partida; las explicaciones son de Pipo (originales, CC BY 4.0).

export default {
  id: 'c03',
  numero: 3,
  titulo: 'La Inmortal',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'La Inmortal',
      texto: 'Londres, 1851. Anderssen regala un alfil, dos torres y hasta la dama… ¡y gana igual! Una partida amistosa que dio la vuelta al mundo.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c03-linea',
      titulo: 'La Inmortal',
      cabecera: 'Anderssen – Kieseritzky · Londres, 1851',
      lado: 'w',
      final: 'mate',
      intro: 'Adolf Anderssen, profesor de Breslau, jugó con blancas contra Lionel Kieseritzky. Dura 23 jugadas y termina en mate. Las negras terminan con mucho más material, pero su rey cae igual.',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Las dos partes abren con el peón del rey para pelear por el centro.',
        },
        {
          san: 'f4 exf4',
          di: 'Las blancas ofrecen un peón: esto se llama gambito. A cambio quieren abrir la columna f y atacar rápido. Las negras aceptan el regalo.',
          hacer: [{ marcar: ['f4'], tipo: 'objetivo' }],
        },
        {
          san: 'Bc4 Qh4+',
          di: 'El alfil mira a f7. Pero al mover el peón de f2 se abrió un camino hacia el rey blanco, y la dama negra da jaque en h4.',
          hacer: [{ flecha: ['c4', 'f7'] }, { flecha: ['h4', 'e1'] }],
        },
        {
          san: 'Kf1 b5',
          di: 'El rey blanco pierde el derecho a enrocar, pero Anderssen no se asusta. Las negras contraatacan ofreciendo un peón para desviar al alfil.',
          hacer: [{ marcar: ['b5'], tipo: 'luna' }],
        },
        {
          san: 'Bxb5 Nf6',
          di: 'El alfil come el peón. Las negras sacan un caballo y atacan e4. Las dos partes se lanzan al ataque sin pensar demasiado en defender.',
        },
        {
          san: 'Nf3 Qh6',
          di: 'El caballo sale con ganancia de tiempo: ataca la dama, que debe irse a h6. Así las blancas desarrollan una pieza a la vez que molestan.',
          hacer: [{ flecha: ['f3', 'h4'] }],
        },
        {
          san: 'd3 Nh5',
          di: 'El peón de d3 protege e4 y libera al alfil de c1. El caballo negro va a h5: quiere saltar a g3 con jaque y atacar a la vez al rey y a la torre.',
          hacer: [{ flecha: ['h5', 'g3'] }],
        },
        {
          san: 'Nh4 Qg5',
          di: 'Las blancas llevan el caballo a h4 y el plan es seguir hasta f5. La dama negra se va a g5, desde donde mira a g2 y también al caballo de h4.',
        },
        {
          san: 'Nf5 c6',
          di: 'El caballo salta a f5, apoyado por el peón de e4, y apunta a g7. Con c6 las negras atacan al alfil de b5. ¡Pero Anderssen sigue atacando!',
          hacer: [{ flecha: ['f5', 'g7'] }],
        },
        {
          san: 'g4 Nf6',
          di: 'El peón de g4 ataca el caballo de h5, que se va a f6. Anderssen lanza sus peones de ataque, aunque deja al rey sin protección. ¡Valiente!',
          hacer: [{ flecha: ['g4', 'h5'] }],
        },
        {
          san: 'Rg1 cxb5',
          di: 'La torre apoya al peón de g4. Las negras se llevan el alfil de b5, que ya no se puede salvar. Anderssen no cambia de plan: sigue atacando.',
          hacer: [{ marcar: ['g1'], tipo: 'luz' }],
        },
        {
          san: 'h4 Qg6',
          di: 'El peón de h4 ataca a la dama negra, que tiene que cambiar de casilla. Cada empujón de peón gana espacio y tiempo.',
          hacer: [{ flecha: ['h4', 'g5'] }],
        },
        {
          san: 'h5 Qg5',
          di: 'El peón sigue empujando y la dama vuelve a g5. Los peones blancos avanzan como una ola y la dama negra no encuentra descanso.',
        },
        {
          san: 'Qf3 Ng8',
          di: 'La dama blanca por fin se une al ataque: mira el peón de f4. Las negras retroceden el caballo hasta g8; sus piezas están lejos del juego.',
          hacer: [{ flecha: ['f3', 'f4'] }],
        },
        {
          san: 'Bxf4 Qf6',
          di: 'El alfil come el peón y ataca a la dama negra, que se va a f6. Las blancas recuperan el peón y casi todas sus piezas están en juego.',
          hacer: [{ flecha: ['f4', 'g5'] }],
        },
        {
          san: 'Nc3 Bc5',
          di: 'Sale el último caballo blanco. El alfil negro apunta a la torre de g1: si no hacen algo, la pierden. Pero Anderssen tiene otra idea.',
          hacer: [{ flecha: ['c5', 'g1'] }],
        },
        {
          san: 'Nd5 Qxb2',
          di: 'El caballo ataca a la dama negra y amenaza más cosas. La dama negra se come el peón de b2 y de paso ataca la torre de a1. ¡Qué hambre!',
          hacer: [{ flecha: ['d5', 'f6'] }, { flecha: ['b2', 'a1'] }],
        },
        {
          san: 'Bd6 Bxg1',
          di: 'Bd6 no defiende nada: Anderssen deja que le coman la torre de g1. El alfil se mete en la casa del rey negro y le quita casillas. Atacar vale más que defender.',
          hacer: [{ marcar: ['d6'], tipo: 'sol' }],
        },
        {
          san: 'e5 Qxa1+',
          di: 'El peón de e5 corta la diagonal larga a1–h8: la dama negra, en a1, ya no puede ayudar a defender g7 ni f6. Las negras se comen la segunda torre con jaque.',
          hacer: [{ marcar: ['e5'], tipo: 'luz' }, { flecha: ['a1', 'h8'] }],
        },
        {
          san: 'Ke2 Na6',
          di: 'El rey se esconde en e2. Las blancas llevan dos torres menos, pero la dama negra está lejos de su rey. El caballo de b8, atacado por el alfil de d6, se salva en a6.',
        },
        {
          san: 'Nxg7+ Kd8',
          di: 'El caballo come g7 con jaque. El rey negro solo puede ir a d8, porque el alfil de d6 le cierra e7 y f8. Todo está listo para el golpe final.',
          hacer: [{ flecha: ['f5', 'g7'] }, { marcar: ['e7', 'f8'], tipo: 'zona' }],
        },
        {
          san: 'Qf6+ Nxf6',
          di: '¡La dama blanca se entrega con jaque! El único modo de salvar al rey es comerla con el caballo de g8. Pero así la casilla e7 queda a merced del alfil.',
          hacer: [{ flecha: ['f3', 'f6'] }],
        },
        {
          san: 'Be7#',
          di: '¡Jaque mate! Alfil y dos caballos bastan: el de d5 protege el alfil y vigila c7, el de g7 vigila e8, y las propias piezas negras tapan el resto. ¡Inmortal!',
          hacer: [{ flecha: ['d6', 'e7'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c03-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bk2nr/p2p1pNp/n2B4/1p1NP2P/6P1/3P1Q2/P1P1K3/q5b1 w - - 1 22',
        objetivo: 'llega', destino: 'f6', pieza: 'f3', solucion: ['f3f6'],
        enunciado: 'Anderssen tiene la dama y está mal de material, pero tiene un jaque genial. Lleva la dama de f3 a f6.',
        explicacion: 'Qf6+ obliga al caballo a comerla y deja libre la casilla e7 para el jaque mate.',
        pistas: { 'no-cumple-objetivo': 'La dama sube por la columna f hasta la casilla f6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c03-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bk3r/p2p1pNp/n2B1n2/1p1NP2P/6P1/3P4/P1P1K3/q5b1 w - - 0 23',
        objetivo: 'mate1', solucion: ['d6e7'],
        enunciado: 'El caballo negro se comió la dama. ¿Cuál es el mate?',
        explicacion: 'Be7 es mate: el alfil da jaque desde e7, protegido por el caballo de d5, y al rey no le quedan casillas.',
        pistas: { 'no-cumple-objetivo': 'Un alfil puede dar el mate yendo a una casilla vecina al rey.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces La Inmortal! Un ataque valiente vale más que un puñado de piezas.' },
  ],
};
