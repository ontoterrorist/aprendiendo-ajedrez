// Partida clásica 15: Fischer – Spassky, Reikiavik 1972, partida 6 del Campeonato del Mundo (Gambito de Dama rehusado).
// Fuente de las jugadas: PGN de Cyrus Lakdawala, "Fischer – Move by Move" (Everyman, 2015), contrastado con el PGN de
// Mihail Marin, "Learn from Fischer" (2020): 23 de julio de 1972, 1-0 en 41 jugadas (Spassky abandona tras 41.Qf4).
// Las explicaciones son de Pipo (originales, CC BY 4.0).

export default {
  id: 'c15',
  numero: 15,
  titulo: 'Fischer – Spassky',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Fischer – Spassky',
      texto: 'Reikiavik, 1972. Partida 6 del Campeonato del Mundo: Bobby Fischer, con blancas, gana al campeón Boris Spassky.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c15-linea',
      titulo: 'Un Gambito de Dama de campeonato',
      cabecera: 'Fischer – Spassky · Reikiavik, 1972 (partida 6)',
      lado: 'w',
      intro: 'Fischer abrió con 1.c4 y llegó a un Gambito de Dama. La partida dura 41 jugadas y Spassky abandonó. Aquí vemos hasta la 28, cuando las blancas ya dominan el tablero. Llevas las blancas.',
      pasos: [
        {
          san: 'c4 e6',
          di: 'Las blancas empujan el peón c y aprietan el centro desde el flanco. Las negras eligen e6, una defensa muy sólida, aunque deja encerrado a su alfil de c8.',
        },
        {
          san: 'Nf3 d5',
          di: 'El caballo sale a su mejor casilla y las negras plantan un peón en d5, en pleno centro.',
        },
        {
          san: 'd4 Nf6',
          di: 'Con d4 aparece el Gambito de Dama: el peón c ofrece cambiarse por el peón d5. Las negras no lo toman todavía y sacan el caballo a f6 para defender.',
        },
        {
          san: 'Nc3 Be7',
          di: 'Cada bando sigue sacando sus piezas. El alfil negro en e7 prepara el enroque.',
        },
        {
          san: 'Bg5 O-O',
          di: 'Bg5 clava el caballo de f6 contra la dama: si el caballo se mueve, el alfil ataca a la dama. Las negras enrocan para poner su rey a salvo.',
          hacer: [{ flecha: ['g5', 'd8'] }],
        },
        {
          san: 'e3 h6',
          di: 'e3 abre el camino al alfil de f1. Con h6 las negras le preguntan al alfil blanco: ¿te quedas o te vas?',
        },
        {
          san: 'Bh4 b6',
          di: 'El alfil mantiene la clavada. Con b6 las negras preparan sacar su alfil de c8 y ganar espacio en el flanco de dama.',
        },
        {
          san: 'cxd5 Nxd5',
          di: 'Las blancas cambian el peón c por el de d5 y las negras recapturan con el caballo. Quien tiene menos espacio, como las negras, se alegra cuando se cambian piezas.',
        },
        {
          san: 'Bxe7 Qxe7',
          di: 'Los alfiles se cambian. Con menos piezas en el tablero, las negras respiran con más aire.',
        },
        {
          san: 'Nxd5 exd5',
          di: 'Cambio de caballos. Fíjate en los peones: las blancas tienen más por el lado del rey. Más adelante los usarán para atacar.',
        },
        {
          san: 'Rc1 Be6',
          di: 'La torre ocupa la columna c, que ya no tiene peones blancos que la estorben. El alfil negro sale a e6 y protege el peón de d5.',
        },
        {
          san: 'Qa4 c5',
          di: 'La dama ataca el peón a7. Las negras empujan c5 para dar vida a sus peones y pelear por el centro.',
        },
        {
          san: 'Qa3 Rc8',
          di: 'La dama vigila el peón c5. Las negras ponen una torre en la columna c, donde están sus peones.',
        },
        {
          san: 'Bb5 a6',
          di: 'El alfil blanco sale a b5 con la idea de incomodar. Las negras responden a6 y lo obligan a decidirse.',
        },
        {
          san: 'dxc5 bxc5',
          di: 'Tras el cambio, las negras quedan con dos peones juntos, c5 y d5, sin vecinos que los apoyen. Se llaman peones colgantes: fuertes si avanzan, débiles si los atacan.',
          hacer: [{ marcar: ['c5', 'd5'], tipo: 'zona' }],
        },
        {
          san: 'O-O Ra7',
          di: 'Las blancas enrocan. La torre negra baja a a7 para defender su fila 7, donde viven sus peones.',
        },
        {
          san: 'Be2 Nd7',
          di: 'El alfil se retira a e2 y guarda al rey. El caballo negro sale a d7 para apoyar el peón de c5.',
        },
        {
          san: 'Nd4 Qf8',
          di: 'El caballo salta a d4, un puesto firme desde el que mira el alfil de e6. La dama negra se retira a f8.',
          hacer: [{ flecha: ['d4', 'e6'] }],
        },
        {
          san: 'Nxe6 fxe6',
          di: 'El caballo cambia al alfil negro, que defendía d5. Las negras recapturan con el peón f, y su peón de e6 queda como un blanco fácil.',
        },
        {
          san: 'e4 d4',
          di: 'e4 pone un peón blanco en el centro. Las negras avanzan d4 y ganan espacio, pero ese peón queda un poco solo.',
        },
        {
          san: 'f4 Qe7',
          di: 'f4 prepara e5 y f5: los peones blancos avanzan juntos como una ola. La dama negra se coloca en e7 para defender.',
        },
        {
          san: 'e5 Rb8',
          di: 'e5 le quita casillas al caballo negro y apoya el ataque. Mira cómo crece la presión sobre el lado del rey.',
        },
        {
          san: 'Bc4 Kh8',
          di: 'El alfil blanco mira al peón de e6. El rey negro se va a h8 para no quedar en la misma diagonal.',
          hacer: [{ flecha: ['c4', 'e6'] }],
        },
        {
          san: 'Qh3 Nf8',
          di: 'La dama va a h3 y también apunta a e6. El caballo negro vuelve a f8 para defender ese peón.',
          hacer: [{ flecha: ['h3', 'e6'] }],
        },
        {
          san: 'b3 a5',
          di: 'b3 protege al alfil de c4 y deja todo listo. Las negras avanzan a5: una jugada tranquila antes de la tormenta.',
        },
        {
          san: 'f5 exf5',
          di: '¡El golpe de Fischer! f5 ataca e6 y abre la columna f. Si las negras no toman, pierden el peón; si lo toman, se abren las líneas contra su rey.',
          hacer: [{ flecha: ['f4', 'f5'] }],
        },
        {
          san: 'Rxf5 Nh7',
          di: 'La torre blanca se come f5 y presiona. El caballo negro se arrincona en h7: todas sus piezas están amontonadas, sin poder ayudar.',
        },
        {
          san: 'Rcf1 Qd8',
          di: 'Las dos torres blancas apuntan a la columna f. Las negras están muy apretadas y las blancas tienen todas sus piezas activas. ¡Ventaja enorme!',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c15-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '2r2qk1/r2n1pp1/p3b2p/2pp4/3N4/Q3P3/PP2BPPP/2R2RK1 w - - 6 19',
        objetivo: 'llega', destino: 'e6', pieza: 'd4', solucion: ['d4e6'],
        enunciado: 'Cambia tu caballo por el alfil negro que protege d5.',
        explicacion: 'Nxe6 fxe6: sin el alfil, las blancas podrán jugar e4 y presionar el centro negro.',
        pistas: { 'no-cumple-objetivo': 'Tu caballo de d4 puede saltar sobre el alfil de e6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c15-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '1r3n1k/r3q1p1/4p2p/p1p1P3/2Bp1P2/1P5Q/P5PP/2R2RK1 w - - 0 26',
        objetivo: 'llega', destino: 'f5', pieza: 'f4', solucion: ['f4f5'],
        enunciado: 'Un peón da el golpe decisivo: empuja el peón f para atacar e6.',
        explicacion: 'f5 ataca e6 y abre líneas contra el rey negro. Fue la jugada clave de Fischer.',
        pistas: { 'no-cumple-objetivo': 'Es un peón el que da el golpe, y está en la columna f.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces una gran partida de Fischer!' },
  ],
};
