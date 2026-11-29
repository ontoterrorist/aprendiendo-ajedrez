// Partida clásica 4: Anderssen – Dufresne, Berlín 1852 ("La Siempreviva", en inglés "Evergreen Game").
// Fuente de las jugadas: colección PGN de Eric (tools/buscar-partida.mjs anderssen dufresne --anio=1852):
// "Winning Chess Tactics" (Seirawan) 1-0, 47 medias jugadas (24 por bando); el final coincide con "1000 Most Famous Chess Combinations" (Sukhin)
// y con el problema de mate en 4 de Bill Harvey (Qxd7+ Kxd7 Bf5+ Ke8 Bd7+ Kf8 Bxe7#). La partida se muestra completa.
// Las jugadas son las de la partida; las explicaciones son de Pipo (originales, CC BY 4.0).

export default {
  id: 'c04',
  numero: 4,
  titulo: 'La Siempreviva',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'La Siempreviva',
      texto: 'Berlín, 1852. Anderssen entrega dos caballos, una torre y la dama, y da mate con alfiles. Una partida que no se marchita nunca.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c04-linea',
      titulo: 'La Siempreviva',
      cabecera: 'Anderssen – Dufresne · Berlín, 1852',
      lado: 'w',
      final: 'mate',
      intro: 'Adolf Anderssen llevó las blancas contra Jean Dufresne. Son 24 jugadas completas y terminan en mate. Se llama "Siempreviva" porque, como esa flor, nunca se marchita.',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Las dos partes abren con el peón del rey para tomar el centro.',
        },
        {
          san: 'Nf3 Nc6',
          di: 'El caballo blanco ataca el peón de e5 y el caballo negro lo defiende. Cada bando saca una pieza menor: eso es desarrollar.',
        },
        {
          san: 'Bc4 Bc5',
          di: 'Los dos alfiles apuntan al peón más débil del rival: f7 para las blancas y f2 para las negras. Es una apertura muy antigua y muy sana.',
          hacer: [{ flecha: ['c4', 'f7'] }, { flecha: ['c5', 'f2'] }],
        },
        {
          san: 'b4 Bxb4',
          di: '¡Un gambito! Las blancas regalan el peón de b4 para ganar tiempo. Esta idea se llama Gambito Evans. Las negras aceptan el regalo.',
          hacer: [{ marcar: ['b4'], tipo: 'objetivo' }],
        },
        {
          san: 'c3 Ba5',
          di: 'El peón de c3 ataca el alfil y el alfil se retira a a5. Con cada jugada las blancas construyen un centro grande que luego usarán.',
          hacer: [{ flecha: ['c3', 'b4'] }],
        },
        {
          san: 'd4 exd4',
          di: 'El peón de d4 ataca a e5 y abre el centro. Las negras se llevan otro peón: ya van dos arriba. Las blancas no quieren recuperarlos, quieren atacar.',
        },
        {
          san: 'O-O d3',
          di: 'Anderssen enroca: rey a salvo y la torre en juego. El peón negro de d3 clava la espina en el campo blanco, pero está solo y puede ser un blanco.',
          hacer: [{ marcar: ['d3'], tipo: 'luna' }],
        },
        {
          san: 'Qb3 Qf6',
          di: 'La dama apoya al alfil contra f7. Las negras defienden con su dama en f6, que también mira hacia f3.',
          hacer: [{ flecha: ['b3', 'f7'] }],
        },
        {
          san: 'e5 Qg6',
          di: 'El peón de e5 ataca la dama, que se va a g6. Con el peón avanzado las blancas ganan espacio en el centro.',
          hacer: [{ flecha: ['e5', 'f6'] }],
        },
        {
          san: 'Re1 Nge7',
          di: 'La torre se coloca detrás del peón de e5 y apoya el ataque por esa columna. Las negras sacan el otro caballo, pero todavía no enrocaron.',
          hacer: [{ marcar: ['e1'], tipo: 'luz' }],
        },
        {
          san: 'Ba3 b5',
          di: 'Ba3 apunta a e7 y a f8, así el rey negro se queda en el centro. Las negras empujan b5 para echar al alfil blanco de c4.',
          hacer: [{ flecha: ['a3', 'e7'] }],
        },
        {
          san: 'Qxb5 Rb8',
          di: 'La dama come el peón de b5 y ataca. Las negras la atacan a su vez con la torre de b8.',
          hacer: [{ flecha: ['b5', 'b8'] }],
        },
        {
          san: 'Qa4 Bb6',
          di: 'La dama en a4 clava el caballo de c6 contra el rey: si se mueve, la dama ve a e8. También ataca el alfil de a5, que se retira a b6.',
          hacer: [{ marcar: ['c6', 'e8'], tipo: 'zona' }],
        },
        {
          san: 'Nbd2 Bb7',
          di: 'Sale el caballo de b1: todas las piezas blancas juegan. Las negras también sacan el alfil de c8 para atacar la casilla g2.',
        },
        {
          san: 'Ne4 Qf5',
          di: 'El caballo salta a e4, un puesto central muy fuerte. La dama negra lo ataca desde f5.',
          hacer: [{ flecha: ['f5', 'e4'] }],
        },
        {
          san: 'Bxd3 Qh5',
          di: 'El alfil come el peón de d3 y protege al caballo. Detrás del caballo, apunta a la dama negra: si el caballo se mueve, la dama queda atacada. Se va a h5, lejos de su rey.',
          hacer: [{ flecha: ['d3', 'f5'] }],
        },
        {
          san: 'Nf6+ gxf6',
          di: '¡Otro sacrificio! El caballo salta a f6 con jaque y ataca también la dama de h5: un doble ataque. Las negras lo comen con el peón de g7.',
          hacer: [{ flecha: ['e4', 'f6'] }],
        },
        {
          san: 'exf6 Rg8',
          di: 'El peón de f6 ahora apunta a e7 y g7. La torre negra sube a g8 para atacar a g2. Parece que las negras ganan, ¡pero las blancas tienen la jugada!',
          hacer: [{ marcar: ['f6'], tipo: 'sol' }],
        },
        {
          san: 'Rad1 Qxf3',
          di: 'La otra torre va a la columna d. Las negras se comen el caballo de f3 y atacan con la dama la torre de d1 y el alfil de d3. ¡Parece que se acabó para las blancas!',
          hacer: [{ flecha: ['f3', 'd1'] }, { flecha: ['f3', 'd3'] }],
        },
        {
          san: 'Rxe7+ Nxe7',
          di: '¡Regala una torre con jaque! El caballo que come en e7 abandona c6, y con eso abre el camino a la dama blanca.',
          hacer: [{ flecha: ['e1', 'e7'] }, { flecha: ['a4', 'd7'] }],
        },
        {
          san: 'Qxd7+ Kxd7',
          di: '¡Y ahora regala la dama! Es un sacrificio para desviar al rey negro hasta d7, justo donde Anderssen lo quiere para el golpe final.',
          hacer: [{ flecha: ['a4', 'd7'] }],
        },
        {
          san: 'Bf5+ Ke8',
          di: 'Jaque doble: al moverse el alfil de d3, la torre de d1 también da jaque. Contra un jaque doble no se puede tapar ni comer: el rey tiene que moverse.',
          hacer: [{ flecha: ['d3', 'f5'] }, { flecha: ['d1', 'd7'] }],
        },
        {
          san: 'Bd7+ Kf8',
          di: 'Otra vez jaque. El alfil de d7 está protegido por la torre, así que el rey no puede comerlo. En la partida el rey se fue a f8.',
          hacer: [{ marcar: ['d7'], tipo: 'sol' }],
        },
        {
          san: 'Bxe7#',
          di: '¡Jaque mate! Dos alfiles y un peón bastan: el de d7 vigila e8, el de e7 da jaque y lo protege el peón de f6. Las negras tenían más material, pero no sirvió.',
          hacer: [{ flecha: ['a3', 'e7'] }, { marcar: ['d7', 'f6'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c04-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '1r2k1r1/pbppnp1p/1bn2P2/8/Q7/B1PB1q2/P4PPP/3RR1K1 w - - 0 20',
        objetivo: 'llega', destino: 'e7', pieza: 'e1', solucion: ['e1e7'],
        enunciado: 'Las negras atacan tu torre y tu alfil, ¡pero tú das el primer golpe! Lleva la torre de e1 a e7 con jaque.',
        explicacion: 'Rxe7+ obliga al caballo de c6 a comerla. Así deja de tapar la diagonal de la dama.',
        pistas: { 'no-cumple-objetivo': 'La torre sube por la columna e hasta la casilla e7.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c04-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '1r2k1r1/pbppnp1p/1b3P2/8/Q7/B1PB1q2/P4PPP/3R2K1 w - - 0 21',
        objetivo: 'llega', destino: 'd7', pieza: 'a4', solucion: ['a4d7'],
        enunciado: 'El caballo ya no tapa la diagonal. ¡Entrega la dama con jaque! Llévala de a4 a d7.',
        explicacion: 'Qxd7+ obliga al rey a comerla y lo deja justo en d7, donde el alfil dará un jaque doble.',
        pistas: { 'no-cumple-objetivo': 'La dama va por la diagonal hasta el peón de d7.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c04-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '1r3kr1/pbpBnp1p/1b3P2/8/8/B1P2q2/P4PPP/3R2K1 w - - 4 24',
        objetivo: 'mate1', solucion: ['a3e7'],
        enunciado: 'El rey negro está en f8. ¿Con qué alfil das el mate?',
        explicacion: 'Bxe7 es mate: el alfil de d7 vigila e8, el peón de f6 protege el alfil y el rey no tiene casillas.',
        pistas: { 'no-cumple-objetivo': 'El alfil de a3 tiene la diagonal abierta hasta e7.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces La Siempreviva! Dos caballos, una torre y una dama regalados… para dar mate con alfiles.' },
  ],
};
