// Táctica 6: Desviar y atraer.
// Desviar: obligar a un defensor a abandonar su puesto. Atraer: ofrecer una pieza para que el rival lleve la suya a una casilla mala.
// Sobrecarga: un defensor con dos trabajos a la vez; al comer uno de ellos, el otro queda libre.
// La línea final es Belitzmann – Rubinstein, 1917 (PGN de la carpeta de Eric: Polgár, "Chess: 5334 Problems, Combinations and Games"; comprobada con el validador).
// Las explicaciones de Capi son originales (CC BY 4.0).

const DESVIAR = '3q2k1/5ppp/8/2B5/8/8/5PPP/4R1K1 w - - 0 1';
const SOBRECARGA = '3q2k1/5ppp/1n6/8/8/4B3/5PPP/4R1K1 w - - 0 1';
const ATRAER = '3q2k1/5p1p/6p1/8/6N1/8/5PPP/4R1K1 w - - 0 1';

export default {
  id: 't06',
  numero: 6,
  titulo: 'Desviar y atraer',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Desviar y atraer',
      texto: 'A veces hay que sacar al guardián de su puesto o invitar a una pieza a una trampa. ¡Vamos a ser astutos!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: DESVIAR,
      modo: 'suelta',
      pasos: [
        { di: 'Quieres dar mate en e8, pero la dama negra cuida esa casilla. Ella es la guardiana.', hacer: [{ marcar: 'e8', tipo: 'objetivo' }, { flecha: ['d8', 'e8'] }] },
        { di: 'Desviar es obligar a la guardiana a irse. Tu alfil salta a b6 y amenaza a la dama.', hacer: [{ limpiar: true }, { mover: ['c5', 'b6'] }, { flecha: ['b6', 'd8'] }] },
        { di: 'Si la dama se come el alfil, abandona su puesto. Ya no cuida e8.', hacer: [{ mover: ['d8', 'b6'] }] },
        { di: 'Ahora tu torre da jaque mate en e8. ¡Un alfil por una victoria!', hacer: [{ mover: ['e1', 'e8'] }, { marcar: 'e8', tipo: 'objetivo' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't06-e1', tipo: 'toca', modo: 'ajedrez',
        fen: '3q2k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1',
        objetivo: 'toca', acepta: { lista: ['d8'] }, solucion: ['d8'],
        enunciado: 'Tu torre quiere dar mate en e8. Toca la pieza negra que guarda esa casilla.',
        explicacion: 'La dama de d8 es la guardiana. Si la desvías, el mate cae solo.',
        pistas: { 'toca-otra': 'Busca la pieza negra que, si tú llegas a e8, se come a tu torre.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't06-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '3q2k1/5ppp/8/2B5/8/8/5PPP/4R1K1 w - - 0 1',
        objetivo: 'llega', pieza: 'c5', destino: 'b6', solucion: ['c5b6'],
        enunciado: 'Desvía a la dama con tu alfil. ¡Amenázala!',
        explicacion: 'Si la dama come el alfil, tu torre da mate en e8. Si no, tú comes la dama.',
        pistas: {
          'pieza-no-corresponde': 'Aquí el que desvía es el alfil. Se mueve en diagonal.',
          'no-cumple-objetivo': 'Busca una casilla desde donde el alfil mire a la dama negra.',
        },
      },
    },
    {
      tipo: 'explicacion',
      fen: SOBRECARGA,
      modo: 'suelta',
      pasos: [
        { di: 'La dama negra tiene dos trabajos: cuida e8 y también cuida a su caballo de b6.', hacer: [{ marcar: ['e8', 'b6'], tipo: 'zona' }, { flecha: ['d8', 'b6'] }] },
        { di: 'Eso es una sobrecarga: un defensor con más trabajo del que puede hacer.', hacer: [{ limpiar: true }, { marcar: 'd8', tipo: 'x' }] },
        { di: 'Tu alfil se come el caballo. La dama puede recapturar, pero tiene que dejar su otro trabajo.', hacer: [{ limpiar: true }, { mover: ['e3', 'b6'] }, { mover: ['d8', 'b6'] }] },
        { di: 'Y ahora e8 está sin guardia: la torre da mate. ¡Un solo defensor no puede con todo!', hacer: [{ mover: ['e1', 'e8'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't06-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '3q2k1/2n2ppp/8/8/5B2/8/5PPP/4R1K1 w - - 0 1',
        objetivo: 'captura', destino: 'c7', solucion: ['f4c7'],
        enunciado: 'La dama negra defiende el caballo y también e8. ¡Cómete el caballo!',
        explicacion: 'Si la dama recaptura en c7, la torre da mate en e8.',
        pistas: { 'pieza-no-corresponde': 'Busca la pieza tuya que llega al caballo negro.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: ATRAER,
      modo: 'suelta',
      pasos: [
        { di: 'Atraer es regalar algo para que una pieza rival caiga en una casilla mala.', hacer: [{ marcar: 'e8', tipo: 'objetivo' }] },
        { di: 'Sacrificas la torre en e8 con jaque. La dama se la come porque casi no tiene otra opción.', hacer: [{ limpiar: true }, { mover: ['e1', 'e8'] }, { mover: ['d8', 'e8'] }] },
        { di: 'Ahora salta el caballo: da jaque al rey y ataca a la dama a la vez. ¡Una horquilla!', hacer: [{ mover: ['g4', 'f6'] }, { flecha: ['f6', 'e8'] }, { flecha: ['f6', 'g8'] }] },
        { di: 'El rey se aparta y el caballo se come la dama. Diste una torre y ganaste una dama.', hacer: [{ mover: ['g8', 'g7'] }, { mover: ['f6', 'e8'] }] },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'Desvía, atrae y gana',
      ejercicios: [
        {
          id: 't06-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: '3q2k1/5p1p/6p1/3N4/8/8/5PPP/4R1K1 w - - 0 1',
          objetivo: 'llega', pieza: 'e1', destino: 'e8', solucion: ['e1e8'],
          enunciado: 'Atrae a la dama negra a e8 con tu torre. Después tu caballo tendrá una sorpresa.',
          explicacion: 'Si la dama come, tu caballo salta a f6 con jaque y ataca a la dama: la ganas.',
          pistas: {
            'pieza-no-corresponde': 'El sacrificio lo hace la torre, que va recta.',
            'no-cumple-objetivo': 'Lleva la torre a la casilla que cuida la dama negra, con jaque.',
          },
        },
        {
          id: 't06-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: '6rk/6pp/7N/8/8/8/5PPP/6K1 w - - 0 1',
          objetivo: 'mate1', solucion: ['h6f7'],
          enunciado: 'El rey negro está encerrado por sus propias piezas. ¡Da jaque mate con el caballo!',
          explicacion: 'Es el mate ahogado: el rey no puede salir, todo su alrededor está ocupado.',
          pistas: { 'no-cumple-objetivo': 'El caballo salta en L. Busca la casilla que ataca al rey en h8.' },
        },
        {
          id: 't06-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: '5r1k/6pp/7N/8/8/1Q6/5PPP/6K1 w - - 0 1',
          objetivo: 'llega', pieza: 'b3', destino: 'g8', solucion: ['b3g8'],
          enunciado: 'Sacrifica la dama para atraer a la torre y después da mate con el caballo.',
          explicacion: 'Si la torre se come tu dama, el caballo salta a f7 y es mate. El rey no puede comerla: tu caballo la protege.',
          pistas: {
            'pieza-no-corresponde': 'Aquí la que se sacrifica es la dama, que es la más valiosa.',
            'no-cumple-objetivo': 'La dama va por la diagonal hasta la casilla que está justo al lado del rey.',
          },
        },
      ],
    },
    {
      tipo: 'linea',
      id: 't06-linea',
      titulo: 'Una dama para atraer al rey',
      cabecera: 'Belitzmann – Rubinstein · 1917',
      lado: 'b',
      final: 'mate',
      intro: 'Una partida de 1917 del gran Akiba Rubinstein. Tú llevas las negras y ganas en 18 jugadas. Mira cómo regalas la dama para atraer al rey a una casilla fatal. ¡Dale a Siguiente!',
      pasos: [
        { san: 'e4 e5 Nf3 Nc6', di: 'Las dos partes abren con el peón del rey y sacan un caballo. Un comienzo muy clásico.' },
        {
          san: 'Nc3 Nf6 Bb5 Nd4',
          di: 'Tu caballo salta a d4 y ataca a la vez al alfil de b5 y al caballo de f3.',
          hacer: [{ flecha: ['d4', 'b5'] }, { flecha: ['d4', 'f3'] }],
        },
        {
          san: 'Bc4 Bc5 Nxe5 Qe7',
          di: 'El alfil blanco se retira y tú sacas el tuyo a c5. Las blancas comen el peón de e5, pero tu dama lo ataca desde e7.',
          hacer: [{ flecha: ['e7', 'e5'] }],
        },
        {
          san: 'Nd3 d5 Nxd5 Qxe4+',
          di: 'El caballo se retira a d3. Tú abres el centro con d5; las blancas comen ese peón y tú comes el de e4 con jaque. Tu dama quedó muy activa.',
        },
        {
          san: 'Ne3 Bd6 O-O b5',
          di: 'Un caballo tapa el jaque en e3. Tu alfil de d6 apunta a h2, cerca del rey blanco. Las blancas enrocan y tú empujas b5 contra su alfil.',
          hacer: [{ marcar: 'linea:d6-h2', tipo: 'pista' }],
        },
        {
          san: 'Bb3 Bb7 Ne1 Qh4',
          di: 'Tu otro alfil se asoma en b7 y mira la casilla h1. Las blancas llevan un caballo a e1 y tú acercas la dama a su rey.',
          hacer: [{ marcar: 'linea:b7-h1', tipo: 'pista' }],
        },
        {
          san: 'g3 Qh3 c3 h5',
          di: 'Las blancas atacan tu dama con g3 y ella baja a h3, junto a su rey. Tras c3, tú lanzas el peón de h: quiere llegar a h4.',
        },
        {
          san: 'cxd4 h4',
          di: 'Las blancas ganan un caballo, pero tú sigues tu plan: h4 ataca a g3 y deja la columna h libre para tu torre de h8.',
          hacer: [{ flecha: ['h4', 'g3'] }, { marcar: 'h8', tipo: 'sol' }],
        },
        {
          san: 'Qe2 Qxh2+',
          di: '¡Atención! Tu dama se come el peón de h2 con jaque. Es un regalo: quieres atraer al rey a h2, donde tu peón y tu torre lo esperan.',
          hacer: [{ marcar: 'h2', tipo: 'objetivo' }],
        },
        {
          san: 'Kxh2 hxg3+',
          di: 'El rey no tiene otra salida y se come la dama. Tu peón captura en g3 y destapa la torre: ¡doble jaque, del peón y de la torre!',
          hacer: [{ flecha: ['g3', 'h2'] }, { flecha: ['h8', 'h2'] }],
        },
        {
          san: 'Kg1 Rh1#',
          di: 'El rey huye a g1 y tu torre baja a h1, protegida por el alfil de b7. Jaque mate. Una dama regalada atrajo al rey a su perdición.',
          hacer: [{ flecha: ['h8', 'h1'] }, { flecha: ['b7', 'h1'] }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes desviar, atraer y aprovechar sobrecargas!' },
  ],
};
