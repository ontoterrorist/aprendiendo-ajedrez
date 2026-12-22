// Partida clásica 86: Kasparov – Karpov, match por el título mundial, Moscú 1985 (cabecera del PGN: "11th matchgame, Moscow (Game 37)", fecha 1985.??.??), 1-0.
// Nimzo-India con 4.Nf3 y 5.Bg5. Se ve entera: 25 jugadas de blancas (el PGN termina en 25.Be4+, con victoria de Kasparov).
// Elección documentada: de la pareja Kasparov – Karpov en 1985 el índice trae varias; me quedo con la "11th matchgame" (la que pidió Eric),
// y es didáctica: un sacrificio de dama (23.Qxd7!) seguido de dos jaques que ganan material.
// Comprobado con Stockfish (prof. 18): en la posición tras 22...Rcd8, 23.Qxd7 da unos +7.6 y la jugada tranquila Bb3 deja la partida en 0.0.
// Tras 23...Rxd7, 24.Re8+ Kh7 25.Be4+ gana: en la posición de 24 las otras jugadas (b4, Rd2) dan ventaja negra.
// Fuente: "Nimzo-Indian Kasparov Variation [Everyman 2003] - Ward Chris.pgn" (PGN de Eric, 49 semijugadas), vía tools/buscar-partida.mjs.
// Lleva el color del ganador: las blancas (lado 'w'). Los ejercicios tienen blancas al mover (posiciones reales, sin voltear).
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c86',
  numero: 86,
  titulo: 'Kasparov – Karpov',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Kasparov – Karpov',
      texto: 'Moscú, 1985. Una dama regalada y dos jaques seguidos.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c86-linea',
      titulo: 'La dama que se entrega',
      cabecera: 'Kasparov – Karpov · Moscú, 1985 (match por el título, partida 11)',
      lado: 'w',
      final: 'abandono',
      intro: 'Garry Kasparov llevó las blancas contra Anatoly Karpov en el match por el título mundial de 1985. Ganó en 25 jugadas con un golpe sorpresa: entregó su dama para atacar con torre y alfil. ¡Mira cómo!',
      pasos: [
        {
          san: 'd4 Nf6',
          di: 'Kasparov abre con el peón de dama y ocupa el centro. Karpov saca el caballo a f6: vigila e4 y d5, dos casillas muy importantes.',
        },
        {
          san: 'c4 e6',
          di: 'El peón de c4 gana más espacio. Karpov responde e6: así abre el camino de su alfil de f8 y prepara una defensa muy sólida.',
        },
        {
          san: 'Nc3 Bb4',
          di: 'El caballo blanco sale a c3 y el alfil negro lo clava contra el rey. Esa clavada es la marca de la Defensa Nimzo-India.',
        },
        {
          san: 'Nf3 O-O',
          di: 'Kasparov saca el otro caballo, que cuida el centro. Karpov enroca: pone su rey a salvo y conecta sus torres.',
        },
        {
          san: 'Bg5 c5',
          di: 'El alfil de c1 sale a g5 y clava el caballo de f6. Karpov contesta c5: ataca el peón de d4 y abre la lucha por el centro.',
        },
        {
          san: 'e3 cxd4',
          di: 'e3 da paso al alfil de f1 y protege d4. Karpov cambia su peón de c5 por el de d4 para abrir la columna c.',
        },
        {
          san: 'exd4 h6',
          di: 'El peón de e3 recupera en d4. Karpov juega h6 y le pregunta al alfil de g5 qué piensa hacer.',
        },
        {
          san: 'Bh4 d5',
          di: 'El alfil se queda clavando el caballo. Karpov planta un peón en d5: quiere un centro firme y que sus piezas respiren.',
        },
        {
          san: 'Rc1 dxc4',
          di: 'La torre ocupa la columna c, donde hay un peón por tomar. Karpov se lo come con dxc4 y gana un peón por un momento.',
        },
        {
          san: 'Bxc4 Nc6',
          di: 'El alfil de f1 recupera el peón y apunta a e6. Karpov saca su caballo a c6: protege el centro y vigila d4.',
        },
        {
          san: 'O-O Be7',
          di: 'Las blancas enrocan y sus piezas ya están listas. Karpov retira su alfil a e7 para deshacer la clavada del caballo.',
        },
        {
          san: 'Re1 b6',
          di: 'La torre blanca apunta a la columna e, detrás del peón de e6. Karpov juega b6: prepara sacar el alfil a b7.',
        },
        {
          san: 'a3 Bb7',
          di: 'a3 le quita b4 al caballo y al alfil negros. Karpov pone el alfil en b7, en la diagonal larga, aunque su caballo de c6 le tapa el paso.',
        },
        {
          san: 'Bg3 Rc8',
          di: 'El alfil de h4 se retira a g3, desde donde vigila la diagonal hacia c7 y b8. Karpov pone una torre en c8, en la misma columna que la torre blanca de c1.',
        },
        {
          san: 'Ba2 Bd6',
          di: 'El alfil blanco se coloca en a2, en una diagonal que pasa por d5 y e6, detrás del peón negro de e6. Karpov lleva su alfil a d6 para cambiarlo por el de g3.',
        },
        {
          san: 'd5 Nxd5',
          di: 'Kasparov empuja d5 para abrir la posición. Karpov toma el peón con el caballo de f6.',
        },
        {
          san: 'Nxd5 Bxg3',
          di: 'El caballo de c3 captura el caballo negro de d5. Karpov contesta tomando el alfil de g3, lo que le deja a las blancas peones doblados cerca de su rey.',
        },
        {
          san: 'hxg3 exd5',
          di: 'El peón recupera el alfil y Karpov toma el caballo de d5. Las piezas se han cambiado, pero el material sigue igualado.',
        },
        {
          san: 'Bxd5 Qf6',
          di: 'El alfil blanco toma el peón en d5 y queda muy activo en el centro. Karpov saca la dama a f6, que apunta a b2 y al caballo de f3.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'Qa4 Rfd8',
          di: 'Qa4: la dama y el alfil atacan juntos al caballo de c6. Karpov lleva la torre a d8 para vigilar la columna d.',
          hacer: [{ flecha: ['a4', 'c6'] }, { flecha: ['d5', 'c6'] }],
        },
        {
          san: 'Rcd1 Rd7',
          di: 'La torre blanca se pone en la columna d, detrás del alfil. Karpov coloca una torre en d7 para disputar la columna d.',
        },
        {
          san: 'Qg4 Rcd8',
          di: 'La dama blanca sale a g4 y ataca la torre de d7. Karpov defiende con la otra torre. Parece que todo está protegido, pero...',
          hacer: [{ flecha: ['g4', 'd7'] }],
          variantes: [
            {
              nombre: 'Una jugada tranquila: Bb3',
              san: 'Bb3 Rxd1',
              di: 'Con Bb3 y cambios de torres, el motor ve la partida igualada. La jugada de Kasparov, en cambio, gana.',
            },
          ],
        },
        {
          san: 'Qxd7 Rxd7',
          di: '¡Kasparov entrega la dama por una torre! Parece mala idea, pero ahora la torre negra de d7 queda en una columna llena de peligros.',
          hacer: [{ flecha: ['g4', 'd7'] }, { marcar: ['d7'], tipo: 'objetivo' }],
        },
        {
          san: 'Re8+ Kh7',
          di: 'Primer jaque: la torre de e1 entra en e8 y obliga al rey a ir a h7. Sin dama, Kasparov ataca con torres y alfil.',
          hacer: [{ flecha: ['e1', 'e8'] }],
          variantes: [
            {
              nombre: 'Si no hay segundo jaque: Rd2',
              san: 'Rd2 g6',
              di: 'Con una jugada pasiva como Rd2, las blancas se quedan sin dama y pierden. El segundo jaque es la clave.',
            },
          ],
        },
        {
          san: 'Be4+',
          di: 'Segundo jaque: el alfil se aparta con jaque desde e4. Al rey negro le quedan pocos recursos y la torre de d7 cae después. Aquí termina la partida: gana Kasparov.',
          hacer: [{ flecha: ['d5', 'e4'] }, { marcar: ['d7'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c86-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '3r2k1/pb1r1pp1/1pn2q1p/3B4/6Q1/P4NP1/1P3PP1/3RR1K1 w - - 7 23',
        objetivo: 'captura', pieza: 'g4', destino: 'd7', solucion: ['g4d7'],
        enunciado: 'La torre de d7 parece bien protegida. ¡Entrega tu dama y captúrala!',
        explicacion: 'Qxd7! cambia dama por torre, pero abre un ataque que gana material.',
        pistas: { 'no-cumple-objetivo': 'Tu dama de g4 mira en diagonal hacia la torre de d7.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c86-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '6k1/pb1r1pp1/1pn2q1p/3B4/8/P4NP1/1P3PP1/3RR1K1 w - - 0 24',
        objetivo: 'llega', pieza: 'e1', destino: 'e8', solucion: ['e1e8'],
        enunciado: 'Tu dama ya no está. Da jaque con una torre para atacar al rey.',
        explicacion: 'Re8+ obliga al rey negro a moverse y prepara el segundo jaque.',
        pistas: { 'no-cumple-objetivo': 'La torre de la columna e puede subir hasta la fila 8.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c86-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '4R3/pb1r1ppk/1pn2q1p/3B4/8/P4NP1/1P3PP1/3R2K1 w - - 2 25',
        objetivo: 'llega', pieza: 'd5', destino: 'e4', solucion: ['d5e4'],
        enunciado: 'El rey negro está en h7. ¡Da el segundo jaque con tu alfil!',
        explicacion: 'Be4+ da jaque y, después de g6, la torre de d7 cae.',
        pistas: { 'no-cumple-objetivo': 'Tu alfil de d5 puede ir a e4 y dar jaque al rey de h7.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Kasparov y Karpov!' },
  ],
};
