// Partida clásica 26: Johannes Zukertort – Joseph Henry Blackburne, Londres 1883 (encabezado del PGN: "London International Masters", 1883.05.05), 1-0 en 33 jugadas.
// Elección documentada: es una partida famosa del torneo de Londres de 1883 y tiene una idea que un niño recuerda: abrir la diagonal del alfil de b2
// con un jaque descubierto (d5+) y rematar con un sacrificio de torre (Rf8+). Dura 33 jugadas y termina con la dama negra perdida.
// Fuentes de las jugadas (mismas 33 jugadas en las dos): PGN "Chapter 9. Dynamic Middlegame Plans (part I)" del curso de Toufighi (Advanced Tactics & Combinations Manual)
// y PGN de "Lasker's Manual of Chess" (este termina en 32.Bg7+, la partida sigue con 33.Qxe7 y abandono según el resultado 1-0 del primero).
// Los números de jugada y los ejercicios salen del mismo PGN; los he comprobado con Stockfish (25.fxg6, 27.d5+ y 28.Qb4 son la mejor jugada en su posición).
// Lleva el color del ganador: las blancas (lado 'w'). Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c26',
  numero: 26,
  titulo: 'Zukertort – Blackburne',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Zukertort – Blackburne',
      texto: 'Londres, 1883. Un jaque descubierto, una torre que se sacrifica y una dama que cae.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c26-linea',
      titulo: 'El alfil de la diagonal larga',
      cabecera: 'Zukertort – Blackburne · Londres, 1883',
      lado: 'w',
      final: 'abandono',
      intro: 'En el torneo de Londres de 1883, Johannes Zukertort ganó con blancas a Joseph Blackburne en 33 jugadas. Fíjate en el alfil de b2: su diagonal larga apunta al rey negro, y todo el final sale de ahí.',
      pasos: [
        {
          san: 'c4 e6 e3 Nf6',
          di: 'Zukertort empieza con el peón de c4 y lo sigue con e3. Blackburne contesta e6 y saca el caballo a f6. Todavía no pasa nada raro: cada uno prepara sus piezas.',
        },
        {
          san: 'Nf3 b6 Be2 Bb7',
          di: 'Las blancas sacan el caballo y el alfil. Las negras juegan b6 y ponen el alfil en b7, para mirar el centro desde lejos por la diagonal larga.',
        },
        {
          san: 'O-O d5 d4 Bd6',
          di: 'Zukertort enroca. Blackburne planta un peón en d5 y las blancas igualan con d4: los dos tienen centro. El alfil negro se va a d6 para apuntar al lado del rey.',
        },
        {
          san: 'Nc3 O-O',
          di: 'Sale el otro caballo blanco y las negras enrocan. Los dos reyes están a salvo, y ahora empieza la lucha por el centro.',
        },
        {
          san: 'b3 Nbd7',
          di: 'Mira b3: abre el camino del alfil blanco a b2. Desde ahí mirará toda la diagonal larga hasta el rincón del rey negro. Guárdate ese detalle, ¡es la clave de la partida!',
          hacer: [{ marcar: ['b2'], tipo: 'sol' }],
        },
        {
          san: 'Bb2 Qe7',
          di: 'El alfil se instala en b2. Las negras ponen la dama en e7, detrás del alfil de d6. La diagonal b2–h8 está cerrada por el peón blanco de d4, por ahora.',
          hacer: [{ flecha: ['b2', 'h8'] }],
        },
        {
          san: 'Nb5 Ne4',
          di: 'El caballo blanco salta a b5 y amenaza al alfil de d6. Blackburne contesta con su caballo a e4, que protege y se coloca bien en el centro.',
        },
        {
          san: 'Nxd6 cxd6',
          di: 'El caballo cambia por el alfil negro. Las negras recapturan con el peón de c y abren la columna c para sus torres.',
        },
        {
          san: 'Nd2 Ndf6',
          di: 'El caballo blanco va a d2 para pelear por la casilla e4. Las negras llevan el otro caballo a f6, así que ahora hay dos caballos negros apuntando al centro.',
        },
        {
          san: 'f3 Nxd2',
          di: 'f3 ataca al caballo de e4. Blackburne lo cambia por el de d2 antes de que lo echen: así no pierde tiempo.',
        },
        {
          san: 'Qxd2 dxc4',
          di: 'La dama recupera en d2. Las negras toman el peón de c4 y las blancas van a recuperarlo con el alfil.',
        },
        {
          san: 'Bxc4 d5',
          di: 'El alfil recupera el peón, y Blackburne juega d5: ataca al alfil blanco y echa el centro hacia delante.',
        },
        {
          san: 'Bd3 Rfc8',
          di: 'El alfil blanco se retira a d3, apuntando hacia el lado del rey negro. Las negras llevan una torre a la columna c, que está abierta.',
        },
        {
          san: 'Rae1 Rc7',
          di: 'Zukertort pone una torre en la columna e: va a necesitarla. Las negras doblan sus torres en la columna c, la que tienen abierta.',
        },
        {
          san: 'e4 Rac8',
          di: 'e4: las blancas abren el centro y atacan a d5. Blackburne responde llevando su otra torre a c8. Las dos torres negras vigilan la columna c.',
        },
        {
          san: 'e5 Ne8',
          di: 'e5 empuja al caballo de f6 hacia atrás, a e8. Las blancas ganan espacio por el lado del rey negro y empiezan a atacarlo.',
        },
        {
          san: 'f4 g6',
          di: 'f4 apoya al peón de e5. Las negras juegan g6 para cerrar el paso hacia su rey. Los peones blancos avanzan juntos, como un pequeño ejército.',
        },
        {
          san: 'Re3 f5',
          di: 'La torre blanca sube a e3 para ayudar en el ataque. Blackburne empuja f5 para frenar los peones blancos.',
        },
        {
          san: 'exf6 Nxf6',
          di: 'Las blancas capturan al paso: el peón de e5 se come al de f5 como si hubiera dado un solo paso. Es una jugada especial. El caballo recupera en f6.',
          hacer: [{ flecha: ['e5', 'f6'] }],
        },
        {
          san: 'f5 Ne4',
          di: 'f5 sigue el ataque: el peón apunta a g6. El caballo negro salta a e4 y ataca la dama de d2, pero choca con el alfil blanco.',
        },
        {
          san: 'Bxe4 dxe4',
          di: 'El alfil blanco se lleva el caballo. El peón negro recaptura en e4. Ahora el alfil blanco ya no está, pero el ataque sigue.',
        },
        {
          san: 'fxg6 Rc2',
          di: 'El peón de f5 captura en g6 y apunta a h7. Blackburne mete la torre a c2, atacando la dama y el alfil de b2: parece peligroso, pero las blancas tienen la respuesta.',
          hacer: [{ flecha: ['f5', 'g6'] }, { flecha: ['c7', 'c2'] }],
        },
        {
          san: 'gxh7+ Kh8',
          di: 'El peón captura en h7 con jaque. El rey negro se va a h8, justo al final de la diagonal larga del alfil de b2. Ahora solo falta un jaque que abra el camino.',
          hacer: [{ marcar: ['h8'], tipo: 'objetivo' }],
        },
        {
          san: 'd5+ e5',
          di: '¡Jaque descubierto! El peón de d4 avanza y deja libre la diagonal del alfil, que da jaque al rey de h8. Las negras bloquean con e5.',
          hacer: [{ flecha: ['b2', 'h8'] }, { flecha: ['d4', 'd5'] }],
        },
        {
          san: 'Qb4 R8c5',
          di: 'La dama blanca sale del ataque de la torre y mira a la dama negra de e7. Blackburne pone su torre en c5, justo en medio de esa diagonal, para tapar a su dama.',
          hacer: [{ flecha: ['b4', 'e7'] }],
        },
        {
          san: 'Rf8+ Kxh7',
          di: '¡Sacrificio de torre! Rf8+ da jaque y fuerza al rey negro. Las negras no toman la torre con la dama: el rey negro captura el peón de h7.',
          hacer: [{ marcar: ['f8'], tipo: 'sol' }],
        },
        {
          san: 'Qxe4+ Kg7',
          di: 'La dama captura en e4 con jaque: apunta al rey negro por la diagonal. El rey se va a g7. Parece que se defiende, pero el alfil de b2 todavía tiene algo que decir.',
        },
        {
          san: 'Bxe5+ Kxf8',
          di: 'El alfil captura en e5 con jaque y el rey negro se come la torre de f8. Fíjate: la dama blanca de e4 y la dama negra de e7 están una frente a la otra, con el alfil en medio.',
          hacer: [{ flecha: ['e4', 'e7'] }],
        },
        {
          san: 'Bg7+ Kg8',
          di: 'El alfil se aparta con jaque a g7 y destapa a la dama blanca, que ahora ataca directamente a la dama negra. El rey negro está obligado a contestar el jaque.',
          hacer: [{ flecha: ['e4', 'e7'] }, { marcar: ['g7'], tipo: 'sol' }],
        },
        {
          san: 'Qxe7',
          di: 'La dama blanca se lleva a la dama negra. Las negras se rinden: han perdido su dama y no tienen compensación. Un alfil que mira toda la diagonal gana la partida.',
          hacer: [{ flecha: ['e4', 'e7'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c26-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '2r3k1/pbr1q2p/1p2p1p1/5P2/3Pp3/1P2R3/PB1Q2PP/5RK1 w - - 0 25',
        objetivo: 'captura', destino: 'g6', solucion: ['f5g6'],
        enunciado: 'Eres Zukertort. Tu peón de f5 puede capturar y abrir el camino hacia el rey. ¡Cómete algo!',
        explicacion: 'fxg6: el peón captura y apunta a h7. Así empieza el ataque al rey negro.',
        pistas: { 'no-cumple-objetivo': 'Tu peón de f5 puede comerse el peón de g6, en diagonal.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c26-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '2r4k/pb2q2P/1p2p3/8/3Pp3/1P2R3/PBrQ2PP/5RK1 w - - 1 27',
        objetivo: 'llega', pieza: 'd4', destino: 'd5', solucion: ['d4d5'],
        enunciado: 'Eres Zukertort. El rey negro está en h8, al final de la diagonal de tu alfil. ¡Abre el camino con un jaque!',
        explicacion: 'd5+: es un jaque descubierto. Al apartarse el peón, tu alfil de b2 da jaque al rey de h8.',
        pistas: { 'no-cumple-objetivo': 'El peón de d4 se mueve y deja libre la diagonal del alfil de b2.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c26-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '2r4k/pb2q2P/1p6/3Pp3/4p3/1P2R3/PBrQ2PP/5RK1 w - - 0 28',
        objetivo: 'llega', pieza: 'd2', destino: 'b4', solucion: ['d2b4'],
        enunciado: 'Eres Zukertort. Tu dama está atacada por la torre de c2. Escápate y ataca a la dama rival a la vez.',
        explicacion: 'Qb4: la dama sale de peligro y ataca a la dama negra de e7. ¡Dos cosas en una jugada!',
        pistas: { 'no-cumple-objetivo': 'Lleva la dama por la diagonal hasta b4: desde ahí mira a la dama negra.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Zukertort y Blackburne!' },
  ],
};
