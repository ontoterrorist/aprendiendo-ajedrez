// Apertura 3: Negras con 1…e5 (I). El centro de la partida: 1.e4 e5 2.Nf3 Nc6 y las tres grandes ideas de las blancas.
// Las líneas se comprobaron con el explorador de maestros de Lichess (https://explorer.lichess.ovh/masters): cada jugada
// principal tiene cientos o miles de partidas. Las explicaciones son de Capi (originales, CC BY 4.0).
// El niño lleva las negras (lado 'b'): repite sus jugadas y el rival (las blancas) contesta solo.

// Posición de la trampa del Ruy López (jugadas 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.Bxc6 dxc6 6.Nxe5 Qd4 7.Nf3),
// con los colores volteados para que el niño mueva con blancas: allí las negras juegan Qxe4+, aquí Qxe5+.
const ESPEJO_TRAMPA_RUY = 'rnbqk2r/pppp1ppp/5n2/3Qp3/8/P1P2N2/1PP2PPP/R1B1KB1R w KQkq - 2 7';

export default {
  id: 'a03',
  numero: 3,
  titulo: 'Negras con 1…e5 (I)',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Negras con 1…e5 (I)',
      texto: 'Con las negras también se pelea por el centro. Hoy: las tres grandes ideas de las blancas.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a03-italiana',
      titulo: 'Contra la Italiana: 3.Bc4 Bc5',
      cabecera: 'Apertura Italiana (Giuoco Piano) · Negras',
      lado: 'b',
      intro: 'Tú llevas las negras: las blancas mueven primero y tú contestas. Empezamos con la Italiana, la apertura más clásica. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Las blancas toman el centro con e4. Tú contestas con e5: el centro también es tuyo. Primera regla de las negras: si te ofrecen el centro, ¡pelea por él!',
          hacer: [{ marcar: ['e4', 'e5'], tipo: 'zona' }],
        },
        {
          san: 'Nf3 Nc6',
          di: 'El caballo blanco ataca tu peón de e5. Lo defiendes con Nc6: sacas una pieza y proteges el peón con la misma jugada. ¡Dos ideas en una!',
          hacer: [{ flecha: ['f3', 'e5'] }, { flecha: ['c6', 'e5'] }],
        },
        {
          san: 'Bc4 Bc5',
          di: 'El alfil blanco apunta a f7, el punto flojo junto a tu rey. Tú sacas tu alfil a c5 y apuntas al punto flojo de ellos, f2. ¡Cada bando vigila al otro!',
          hacer: [{ flecha: ['c4', 'f7'] }, { flecha: ['c5', 'f2'] }],
          variantes: [
            {
              nombre: '¿Y si 4.b4? (Gambito Evans)',
              san: 'b4 Bxb4 c3 Ba5 d4 d6',
              di: 'Te ofrecen un peón para ganar tiempo. Cómelo, retira el alfil a a5 y defiende con d6. Si juegas con calma, puedes quedarte con el peón de más.',
            },
            {
              nombre: '¿Y si 4.d3?',
              san: 'd3 Nf6 c3 d6',
              di: 'Las blancas esperan con calma. Tú sigues igual: Nf6 y d6. Llegas a la misma posición de esta lección por otro camino.',
            },
          ],
        },
        {
          san: 'c3 Nf6',
          di: 'c3 prepara d4 para quitarte el centro. Tú sacas el caballo del rey a f6: ataca e4 y te acerca al enroque. Ya tienes tres piezas en juego.',
          hacer: [{ flecha: ['f6', 'e4'] }],
          variantes: [
            {
              nombre: '¿Y si 5.d4?',
              san: 'd4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5',
              di: 'Cambian peones en el centro. Tú das jaque con Bb4+, cambias alfiles y juegas d5: con ese peón tu centro vuelve a estar firme.',
            },
          ],
        },
        {
          san: 'd3 d6',
          di: 'd3 protege e4 con calma. Tú proteges e5 con d6 y abres el camino de tu alfil de c8. Los dos tienen un centro firme: ahora a terminar el desarrollo.',
          hacer: [{ marcar: ['d6'], tipo: 'sol' }, { flecha: ['d6', 'e5'] }],
        },
        {
          san: 'O-O O-O',
          di: 'Los dos reyes se esconden con el enroque: rey a la esquina y torre al centro. Cuando el rey está seguro, ya se puede pensar en atacar.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'Re1 a6',
          di: 'La torre blanca va a la columna e. Tú juegas a6: le quitas a las blancas la casilla b5 y preparas un lugar seguro, a7, para tu alfil de c5.',
          hacer: [{ flecha: ['c5', 'a7'] }],
        },
        {
          san: 'Bb3 Ba7',
          di: 'El alfil blanco se va a b3 y tú a a7. Cada alfil sigue mirando a su punto débil: f2 para ti, f7 para ellos. Tienes un juego sólido y sin riesgos.',
          hacer: [{ flecha: ['a7', 'f2'] }, { flecha: ['b3', 'f7'] }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'a03-dos-caballos',
      titulo: 'Contra 3.Bc4: Dos caballos y Na5',
      cabecera: 'Defensa de los dos caballos · Negras',
      lado: 'b',
      intro: 'También puedes contestar 3.Bc4 con el segundo caballo. Pero ojo: hay una trampa famosa, el Hígado Frito. Aquí aprenderás a esquivarla.',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Igual que antes: centro por centro. Tu peón de e5 se pone enfrente del de e4.',
        },
        {
          san: 'Nf3 Nc6',
          di: 'El caballo ataca e5 y tu caballo lo defiende. Las dos partes sacan piezas pequeñas lo antes posible.',
        },
        {
          san: 'Bc4 Nf6',
          di: 'Ahora sacas el segundo caballo en vez del alfil. Ataca el peón de e4 y obliga a las blancas a tomar una decisión. Es la defensa de los dos caballos.',
          hacer: [{ flecha: ['f6', 'e4'] }],
          variantes: [
            {
              nombre: '¿Y si 4.d3?',
              san: 'd3 Bc5 c3 d6',
              di: 'Las blancas esperan. Tú sacas el alfil a c5 y defiendes con d6: es la misma posición de la Italiana que ya conoces.',
            },
            {
              nombre: '¿Y si 4.d4?',
              san: 'd4 exd4 O-O Nxe4 Re1 d5 Bxd5 Qxd5 Nc3 Qa5 Nxe4 Be6',
              di: 'Las blancas abren el juego con d4. Tú comes e4, frenas el ataque con d5 y pones a salvo tu dama con Qa5. Al final tus piezas quedan bien puestas.',
            },
          ],
        },
        {
          san: 'Ng5 d5 exd5',
          di: 'Ng5 amenaza f7, tu punto débil. La mejor defensa es el centro: d5 cierra el paso del alfil de c4. Las blancas capturan el peón y ahora hay que tener cuidado.',
          hacer: [{ flecha: ['g5', 'f7'] }, { marcar: ['f7'], tipo: 'zona' }],
          variantes: [
            {
              nombre: 'Peligro: 5…Nxd5 (Hígado Frito)',
              san: 'Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3',
              di: 'Es la trampa del Hígado Frito: Nxf7 y tu rey sale al centro, perseguido por todas las piezas blancas. Por eso aquí no comes: juegas Na5.',
            },
          ],
        },
        {
          san: 'Na5 Bb5+',
          di: 'Na5 ataca el alfil de c4 y no come el peón: así esquivas la trampa. Es un pequeño gambito: regalas un peón para ganar tiempo. El alfil huye con jaque.',
          hacer: [{ flecha: ['a5', 'c4'] }],
        },
        {
          san: 'c6 dxc6',
          di: 'Con c6 tapas el jaque y amenazas el alfil. Las blancas capturan tu peón de c6, pero tú tienes un plan para recuperarlo enseguida.',
          hacer: [{ marcar: ['c6'], tipo: 'sol' }],
        },
        {
          san: 'bxc6 Be2',
          di: 'bxc6 abre la columna b y refuerza tu centro. Las blancas siguen con un peón de más, pero su alfil tiene que retirarse: tú ganas jugadas.',
          hacer: [{ flecha: ['b7', 'c6'] }],
        },
        {
          san: 'h6 Nf3',
          di: 'h6 ataca al caballo de g5: tiene que retirarse. Otra vez las blancas pierden tiempo y tú sigues sacando provecho de tus piezas activas.',
          hacer: [{ marcar: ['h6'], tipo: 'sol' }, { flecha: ['h6', 'g5'] }],
        },
        {
          san: 'e4 Ne5',
          di: 'e4 ataca al caballo de f3 y gana espacio. Tu peón avanza con tiempo y los caballos blancos se quedan con pocas casillas buenas.',
          hacer: [{ flecha: ['e4', 'f3'] }],
        },
        {
          san: 'Bc5',
          di: 'Bc5 apunta a f2 y completa tu desarrollo. Tienes un peón menos, pero casi todas tus piezas están en juego. ¡Esa es la idea de este gambito!',
          hacer: [{ flecha: ['c5', 'f2'] }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'a03-escocesa',
      titulo: 'Contra la Escocesa: 3.d4 exd4',
      cabecera: 'Partida Escocesa · Negras',
      lado: 'b',
      intro: 'Ahora las blancas rompen el centro con d4. Tú cambias peones, y luego vas por un plan sencillo con Nf6. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Centro contra centro, como siempre.',
        },
        {
          san: 'Nf3 Nc6',
          di: 'El caballo blanco ataca e5 y tu caballo lo defiende.',
        },
        {
          san: 'd4 exd4',
          di: 'Las blancas abren el centro con d4. No le tengas miedo: captura con exd4. Así cambias un peón tuyo por uno de ellos y el centro queda más libre.',
          hacer: [{ flecha: ['e5', 'd4'] }],
          variantes: [
            {
              nombre: '¿Y si 4.Bc4? (Gambito Escocés)',
              san: 'Bc4 Bc5 c3 Nf6',
              di: 'Las blancas dan un peón por tiempo. Tú sacas el alfil a c5 y luego el caballo a f6. Si mantienes tus piezas activas, estás bien.',
            },
          ],
        },
        {
          san: 'Nxd4',
          di: 'Las blancas recuperan el peón con el caballo, que queda en el centro. Aquí tienes dos buenas respuestas: Nf6 (la principal) o Bc5.',
          hacer: [{ marcar: ['d4'], tipo: 'zona' }],
          variantes: [
            {
              nombre: '¿Y si 4…Bc5?',
              san: 'Bc5 Be3 Qf6 c3 Nge7',
              di: 'Con Bc5 atacas el caballo. Si juegan Be3, contestas Qf6 y luego Nge7. Aquí la dama sale pronto, pero con un buen motivo: presiona d4 y c3.',
            },
          ],
        },
        {
          san: 'Nf6',
          di: 'Nf6 ataca el peón de e4 y saca tu segundo caballo. Ahora el caballo blanco de d4 mira de frente a tu caballo de c6.',
          hacer: [{ flecha: ['f6', 'e4'] }],
          variantes: [
            {
              nombre: '¿Y si 5.Nc3?',
              san: 'Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5 cxd5 O-O O-O',
              di: 'Con el alfil clavas el caballo de c3 y luego rompes con d5. Terminas con un centro sólido y los dos reyes enrocados.',
            },
          ],
        },
        {
          san: 'Nxc6 bxc6',
          di: 'Cambian los caballos. Recapturas con el peón de b para mantener un peón fuerte en c6 y abrir la columna b para tu torre.',
          hacer: [{ flecha: ['b7', 'c6'] }],
        },
        {
          san: 'e5 Qe7',
          di: 'e5 ataca tu caballo de f6. Tú juegas Qe7: la dama aprieta el peón de e5 y deja libre la casilla d5 para tu caballo.',
          hacer: [{ flecha: ['e7', 'e5'] }],
        },
        {
          san: 'Qe2 Nd5',
          di: 'La dama blanca protege el peón de e5 y tu caballo salta a d5, una casilla central muy cómoda. Ahora viene una celada.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'c4 Ba6',
          di: 'c4 ataca tu caballo, pero Ba6 apunta a la dama de e2. Si las blancas comen con cxd5, Bxe2 se lleva su dama. Ese es el truco de esta línea.',
          hacer: [{ flecha: ['a6', 'e2'] }],
        },
        {
          san: 'b3 g6',
          di: 'b3 protege el peón de c4. Tú juegas g6 y preparas el alfil en g7, que presionará el peón de e5. Tienes un juego sano y con pocas sorpresas.',
          hacer: [{ marcar: ['g6'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'a03-ruy-lopez',
      titulo: 'Contra la Española: 3.Bb5 a6',
      cabecera: 'Ruy López (Apertura Española) · Negras',
      lado: 'b',
      intro: 'La Ruy López es la apertura más famosa y la más jugada por los campeones. Con a6 le preguntas al alfil qué quiere hacer. ¡Vamos!',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Siempre el mismo comienzo: tu peón de e5 se planta en el centro.',
        },
        {
          san: 'Nf3 Nc6',
          di: 'El caballo ataca e5 y tu caballo lo defiende.',
        },
        {
          san: 'Bb5 a6',
          di: 'El alfil blanco ataca a tu caballo defensor. Con a6 le preguntas qué quiere hacer: ¿se queda o cambia? Es la jugada típica de la Ruy López.',
          hacer: [{ flecha: ['b5', 'c6'] }],
          variantes: [
            {
              nombre: '¿Y si 4.Bxc6? (Cambio)',
              san: 'Bxc6 dxc6 O-O f6 d4 exd4 Nxd4 c5',
              di: 'Si cambian el alfil por tu caballo, recapturas con dxc6 y defiendes e5 con f6. Tienes dos alfiles y mucho espacio para jugar.',
            },
          ],
        },
        {
          san: 'Ba4 Nf6',
          di: 'El alfil se retira y tú sacas el caballo a f6. Con él atacas e4. Ya tienes dos piezas fuera y tu peón de e5 sigue firme.',
          hacer: [{ flecha: ['f6', 'e4'] }],
          variantes: [
            {
              nombre: '¿Y si 5.Bxc6? ¡Trampa!',
              san: 'Bxc6 dxc6 Nxe5 Qd4 Nf3 Qxe4+',
              di: 'Parece que las blancas ganan el peón de e5, pero Qd4 ataca el caballo y el peón de e4 a la vez. Al final tú ganas un peón con jaque. ¡Cuidado con las capturas a ciegas!',
            },
          ],
        },
        {
          san: 'O-O Be7',
          di: 'Las blancas enrocan. Tú juegas Be7: el alfil tapa la columna e, por donde vendrá la torre, y prepara tu enroque. Sencillo y sólido.',
          hacer: [{ marcar: ['e7'], tipo: 'sol' }],
        },
        {
          san: 'Re1 b5',
          di: 'La torre blanca apunta a e5. Tú juegas b5 y atacas el alfil de a4: tiene que decidir adónde ir. Tu peón gana espacio en el flanco.',
          hacer: [{ flecha: ['b5', 'a4'] }],
        },
        {
          san: 'Bb3 d6',
          di: 'El alfil se va a b3 y tú pones el peón en d6. Así defiendes e5 por segunda vez y tu alfil de c8 queda libre.',
          hacer: [{ flecha: ['d6', 'e5'] }],
        },
        {
          san: 'c3 O-O',
          di: 'c3 prepara d4. Tú enrocas y tu rey queda a salvo. Mira cómo tus piezas están ordenadas: peones al centro, piezas fuera y rey en su casa.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'h3 Na5',
          di: 'h3 le quita a tu alfil de c8 la casilla g4. Tú juegas Na5 y atacas el alfil de b3: las blancas tienen que moverlo o cambiarlo.',
          hacer: [{ flecha: ['a5', 'b3'] }],
        },
        {
          san: 'Bc2 c5',
          di: 'El alfil se retira a c2 y tú juegas c5, ganando espacio. Tus peones de c5, d6 y e5 forman una cadena firme. ¡Esta es la posición típica de la Ruy López!',
          hacer: [{ marcar: ['c5', 'd6', 'e5'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a03-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: ESPEJO_TRAMPA_RUY,
        objetivo: 'llega', pieza: 'd5', destino: 'e5', solucion: ['d5e5'],
        enunciado: 'La trampa de la Ruy López, vista al revés. Con tu dama, ¡gana el peón de e5 dando jaque!',
        explicacion: 'Qxe5+ gana un peón con jaque: así caen las negras en esta trampa.',
        pistas: { 'no-cumple-objetivo': 'Tu dama de d5 está atacada. Úsala para comer un peón con jaque.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya sabes responder a 1.e4 con 1…e5 contra la Italiana, la Escocesa y la Ruy López!' },
  ],
};
