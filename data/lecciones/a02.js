// Apertura 2: Gambito Escocés con blancas. 1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Bc4 Nf6 5.e5 d5 6.Bb5 Ne4 7.Nxd4 Bd7 8.Bxc6 bxc6 9.O-O Bc5 10.f3 Ng5 11.f4 Ne4 12.Be3
// Todas las líneas (principal y variantes) se comprobaron con el explorador de Lichess (partidas de maestros, lichess.ovh/masters).
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'a02',
  numero: 2,
  titulo: 'Gambito Escocés',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Gambito Escocés',
      texto: 'Una apertura valiente: ofreces un peón para sacar tus piezas rápido.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a02-linea',
      titulo: 'El Gambito Escocés',
      cabecera: 'Gambito Escocés · con blancas',
      lado: 'w',
      intro: 'Un gambito es una jugada valiente: regalas un peón para ganar tiempo y piezas activas. Aquí lo recuperas enseguida. Llevas las blancas. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Las dos partes abren con el peón del rey y se pelean por el centro. Lo de siempre en las aperturas abiertas: mucho espacio para las piezas.',
          hacer: [{ marcar: ['d4', 'e4', 'd5', 'e5'], tipo: 'zona' }],
        },
        {
          san: 'Nf3 Nc6',
          di: 'El caballo ataca el peón de e5 y las negras lo defienden con su caballo. Todavía no pasa nada raro, pero las piezas ya van saliendo.',
          hacer: [{ flecha: ['f3', 'e5'] }],
        },
        {
          san: 'd4 exd4',
          di: '¡Empieza la pelea! El peón de d4 desafía al peón de e5. Las negras lo comen. Las blancas dejan el peón a un lado, porque ya piensan en sacar piezas.',
          hacer: [{ marcar: ['d4'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: '4.Nxd4: el Escocés clásico',
              san: 'Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4',
              di: 'Aquí no hay gambito: el caballo recupera el peón de inmediato. Es el Escocés clásico, muy sólido. Con e5 y Qe2 las blancas echan atrás al caballo negro y c4 gana más espacio.',
            },
          ],
        },
        {
          san: 'Bc4',
          di: 'El alfil sale a c4 y vigila f7. La idea del gambito: sacar piezas rápido, sin prisa por recuperar el peón. El caballo lo recogerá cuando convenga.',
          hacer: [{ flecha: ['c4', 'f7'] }],
          variantes: [
            {
              nombre: '4…Bc5 5.c3: otro peón',
              san: 'Bc5 c3 Nf6 e5 d5 Bb5 Ne4 cxd4 Bb6 Nc3',
              di: 'Con c3 las blancas ofrecen otro peón para abrir más líneas. Si no lo toman, e5 gana espacio y cxd4 recupera el material con un buen centro.',
            },
          ],
        },
        {
          san: 'Nf6 e5',
          di: 'El caballo negro ataca e4. Las blancas no se defienden: ¡atacan! e5 empuja al caballo y le quita casillas. Atacar primero suele ser buena idea.',
          hacer: [{ flecha: ['e5', 'f6'] }],
          variantes: [
            {
              nombre: '5…Ng4: el rey se queda sin casa',
              san: 'Ng4 O-O d6 exd6 Bxd6 Re1+ Kf8',
              di: 'Si el caballo va a g4, las blancas enrocan y abren la columna e. Tras exd6 y el jaque de la torre, el rey negro queda incómodo y ya no puede enrocar.',
            },
          ],
        },
        {
          san: 'd5 Bb5',
          di: 'Las negras contestan con d5 y atacan al alfil. El alfil salta a b5 y clava el caballo de c6: si se mueve, el alfil ataca al rey.',
          hacer: [{ flecha: ['b5', 'c6'] }, { flecha: ['c6', 'e8'] }],
        },
        {
          san: 'Ne4 Nxd4',
          di: 'El caballo negro salta a e4 y apunta a f2. Las blancas por fin recogen el peón de d4 con el caballo. ¡Material igualado, y con piezas más activas!',
          hacer: [{ flecha: ['f3', 'd4'] }],
          variantes: [
            {
              nombre: '7…Bc5: Be3 lo protege todo',
              san: 'Bc5 Be3 Bd7 Bxc6 bxc6 O-O',
              di: 'El alfil negro ataca el caballo de d4. Be3 lo protege y gana una pieza más en juego. Tras Bxc6 los peones negros se doblan y las blancas enrocan tranquilas.',
            },
          ],
        },
        {
          san: 'Bd7 Bxc6',
          di: 'Las negras desclavan con Bd7. Las blancas cambian el alfil por el caballo de c6: así los peones negros quedarán doblados, dos en la misma columna.',
          hacer: [{ marcar: ['c6'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: '8…Bxc6: otra recaptura',
              san: 'Bxc6 O-O Bc5 Be3',
              di: 'Si las negras recapturan con el alfil, las blancas enrocan sin miedo. Cuando el alfil ataque el caballo de d4, Be3 lo protegerá.',
            },
          ],
        },
        {
          san: 'bxc6 O-O',
          di: 'Peones doblados en la columna c: una pequeña debilidad para el futuro. Las blancas enrocan: rey a salvo y torre lista, con un caballo fuerte en d4.',
          hacer: [{ marcar: ['c7', 'c6'], tipo: 'x' }, { marcar: ['g1', 'f1'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '9…Be7: otro plan negro',
              san: 'Be7 f3 Ng5 f4 Ne4',
              di: 'Las negras guardan el alfil en e7. Las blancas siguen igual: f3 ataca el caballo, f4 vuelve a atacarlo y todos los peones blancos avanzan juntos.',
            },
          ],
        },
        {
          san: 'Bc5 f3',
          di: 'El alfil negro ataca el caballo de d4. Las blancas responden con f3 y atacan el caballo de e4. Si cambian en d4, la dama blanca recaptura sin problemas.',
          hacer: [{ flecha: ['c5', 'd4'] }, { flecha: ['f3', 'e4'] }],
        },
        {
          san: 'Ng5 f4',
          di: 'El caballo negro huye a g5, pero el peón de f4 lo ataca otra vez. Los peones blancos avanzan y ganan espacio, dejando al caballo sin casillas cómodas.',
          hacer: [{ flecha: ['f4', 'g5'] }],
        },
        {
          san: 'Ne4 Be3',
          di: 'El caballo vuelve a e4. Be3 protege el caballo de d4 y casi todo el equipo blanco está en juego. El siguiente paso: Nc3 y las torres a la acción.',
          hacer: [{ marcar: ['d4', 'e3'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a02-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqkb1r/ppp2ppp/2n5/1B1pP3/3pn3/5N2/PPP2PPP/RNBQK2R w KQkq - 2 7',
        objetivo: 'llega', pieza: 'f3', destino: 'd4', solucion: ['f3d4'],
        enunciado: 'Es la hora de recuperar el peón del gambito. ¿Con qué pieza?',
        explicacion: 'Nxd4: el caballo come el peón y queda en el centro, mirando a c6.',
        pistas: { 'no-cumple-objetivo': 'Usa el caballo de f3: puede saltar a d4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a02-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2qkb1r/pppb1ppp/2n5/1B1pP3/3Nn3/8/PPP2PPP/RNBQK2R w KQkq - 1 8',
        objetivo: 'llega', pieza: 'b5', destino: 'c6', solucion: ['b5c6'],
        enunciado: 'El alfil blanco quiere cambiarse por el caballo de c6. ¡Hazlo!',
        explicacion: 'Bxc6 cambia alfil por caballo. Si recapturan con el peón, las negras quedan con peones doblados.',
        pistas: { 'no-cumple-objetivo': 'Mueve tu alfil de b5 hasta c6, donde está el caballo negro.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces el Gambito Escocés! Valentía, piezas activas y centro.' },
  ],
};
