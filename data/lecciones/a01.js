// Apertura 1: La Italiana (Giuoco Piano) con blancas. 1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d4 exd4 6.cxd4 Bb4+ 7.Bd2 ...
// Todas las líneas (principal y variantes) se comprobaron con el explorador de Lichess (partidas de maestros, lichess.ovh/masters).
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'a01',
  numero: 1,
  titulo: 'La Italiana',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'La Italiana',
      texto: 'Una apertura clásica y amigable: centro, alfil a c4 y enroque.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a01-linea',
      titulo: 'La Italiana: Giuoco Piano',
      cabecera: 'La Italiana · Giuoco Piano · con blancas',
      lado: 'w',
      intro: 'La Italiana es una de las aperturas más antiguas y queridas. Llevas las blancas: pelea por el centro, saca tus piezas y enroca. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Las blancas abren con el peón del rey: ¡quieren el centro! Las negras responden igual. Con este duelo de peones empiezan miles de partidas.',
          hacer: [{ marcar: ['d4', 'e4', 'd5', 'e5'], tipo: 'zona' }],
        },
        {
          san: 'Nf3 Nc6',
          di: 'El caballo sale a f3, ataca el peón de e5 y le deja libre el camino al alfil. Las negras defienden el peón con su caballo. ¡Primero las piezas pequeñas!',
          hacer: [{ flecha: ['f3', 'e5'] }],
        },
        {
          san: 'Bc4',
          di: 'El alfil apunta a f7, el peón más débil de las negras: solo lo protege el rey. Además prepara el enroque. Así nace la Italiana.',
          hacer: [{ flecha: ['c4', 'f7'] }, { marcar: ['f7'], tipo: 'pista' }],
          variantes: [
            {
              nombre: '3…Nf6: la trampa del Hígado Frito',
              san: 'Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3',
              di: 'Si las negras comen con 5…Nxd5?, las blancas sacrifican el caballo en f7 y el rey negro sale al centro, sin enroque y en peligro. Lo correcto era 5…Na5.',
            },
            {
              nombre: '3…Nf6 4.d4: abrir el juego',
              san: 'Nf6 d4 exd4 O-O Nxe4 Re1 d5 Bxd5 Qxd5 Nc3 Qa5',
              di: 'Las blancas ofrecen un peón para abrir líneas. Si las negras lo comen con 5…Nxe4, Re1 las incomoda y tras Bxd5 y Nc3 la dama negra debe huir: las blancas ganan tiempo.',
            },
          ],
        },
        {
          san: 'Bc5',
          di: 'Las negras copian la idea: su alfil apunta a f2, el punto débil blanco. Es un duelo de espejos. A esta posición se le llama Giuoco Piano: "juego tranquilo".',
          hacer: [{ flecha: ['c5', 'f2'] }, { marcar: ['f2'], tipo: 'pista' }],
          variantes: [
            {
              nombre: '4.d3: el plan tranquilo (Pianissimo)',
              san: 'd3 Nf6 O-O d6 c3 a6 a4',
              di: 'Con d3 y el enroque las blancas van despacio: refuerzan e4, ponen el rey a salvo y preparan d4 más adelante. Es el Giuoco Pianissimo: "juego muy tranquilo".',
            },
          ],
        },
        {
          san: 'c3 Nf6',
          di: 'c3 prepara el empujón d4 para llevarse todo el centro, y le da al alfil una casilla para retirarse. Las negras sacan su caballo y atacan el peón de e4.',
          hacer: [{ marcar: ['d4'], tipo: 'objetivo' }, { flecha: ['f6', 'e4'] }],
        },
        {
          san: 'd4 exd4',
          di: '¡Golpe al centro! El peón de d4 ataca al peón negro y al alfil de c5. Las negras comen en d4, pero eso solo abre la puerta de la recaptura.',
          hacer: [{ flecha: ['d4', 'c5'] }, { flecha: ['d4', 'e5'] }],
        },
        {
          san: 'cxd4 Bb4+',
          di: 'Las blancas recuperan el peón y ya tienen dos peones en el centro: d4 y e4. Las negras responden con jaque para ganar un poco de tiempo.',
          hacer: [{ marcar: ['d4', 'e4'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '7.Nc3: el ataque Möller',
              san: 'Nc3 Nxe4 O-O Bxc3 d5 Bf6 Re1 Ne7 Rxe4 d6',
              di: 'Con Nc3 las blancas dejan que las negras coman e4: a cambio recuperan el caballo, ganan mucho espacio y las negras quedan algo atrasadas. Es afilado, ¡pero muy vistoso!',
            },
          ],
        },
        {
          san: 'Bd2',
          di: 'Con Bd2 las blancas cubren el jaque y sacan una pieza más. Ahora, si las negras cambian el alfil, las blancas recapturan con un caballo.',
          hacer: [{ flecha: ['d2', 'b4'] }],
          variantes: [
            {
              nombre: '7…Nxe4: sacrificio en f7',
              san: 'Nxe4 Bxb4 Nxb4 Bxf7+ Kxf7 Qb3+ d5 Ne5+',
              di: 'Si las negras se llevan el peón, Bxb4 y luego Bxf7+ arrastran su rey al centro. Con Qb3+ y Ne5+ hay mucho juego, pero Stockfish la ve igualada: es una línea afilada, no una trampa que gane.',
            },
          ],
        },
        {
          san: 'Bxd2+ Nbxd2',
          di: 'Cambio de alfiles. Las blancas recapturan con el caballo de b1: así sacan otra pieza y mantienen el de f3 vigilando el centro. ¡Cada jugada suma!',
          hacer: [{ marcar: ['d2', 'f3'], tipo: 'sol' }],
        },
        {
          san: 'd5 exd5',
          di: 'Las negras rompen con d5: quieren cambiar peones y liberar su juego. Las blancas toman en d5. Fíjate: aún hay que sacar el rey a un lugar seguro.',
          hacer: [{ marcar: ['d5'], tipo: 'pista' }],
        },
        {
          san: 'Nxd5 Qb3',
          di: 'Las negras recuperan el peón. La dama sale a b3 con doble idea: apunta al peón de b7 y respalda al alfil, que ya mira al caballo de d5.',
          hacer: [{ flecha: ['b3', 'b7'] }, { flecha: ['c4', 'd5'] }],
        },
        {
          san: 'Nce7 O-O O-O',
          di: 'Las negras defienden con Nce7 y las dos partes enrocan. Las blancas tienen piezas activas, un peón en d4 y el rey a salvo. ¡Esa es la receta de la Italiana!',
          hacer: [{ marcar: ['g1', 'f1'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a01-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqk2r/pppp1ppp/2n2n2/2b5/2BpP3/2P2N2/PP3PPP/RNBQK2R w KQkq - 0 6',
        objetivo: 'llega', pieza: 'c3', destino: 'd4', solucion: ['c3d4'],
        enunciado: 'Las negras comieron tu peón en d4. ¡Recupéralo y arma el centro!',
        explicacion: 'cxd4: otra vez tienes peones en d4 y e4, el centro es tuyo.',
        pistas: { 'no-cumple-objetivo': 'Come con el peón de c3, que mira hacia d4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a01-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 6',
        objetivo: 'captura', destino: 'f7', solucion: ['g5f7'],
        enunciado: 'Las negras comieron un peón con el caballo. ¡Castígalo en f7!',
        explicacion: 'Nxf7 ataca la dama y la torre a la vez. Es la trampa del Hígado Frito.',
        pistas: { 'no-cumple-objetivo': 'Tu caballo de g5 puede saltar a comer en f7.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la Italiana! Centro, piezas fuera y enroque.' },
  ],
};
