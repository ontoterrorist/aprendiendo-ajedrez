// Partida clásica 96: Vladimir Kramnik – Viswanathan Anand, Campeonato del Mundo, Bonn 2008, partida del 20 de octubre (0-1, 35 jugadas). Defensa Semieslava (variante Meran) y una trampa con dos damas atacadas.
// Elección documentada: de las 11 partidas del match (carpeta "World Championships Matches 1896 to 2012", archivo "2008 World Championship - quasi rematch.pgn") esta tiene un golpe que un niño recuerda:
// 29.Nxd4?? Qxd4! 30.Rd1 Nf6! y el caballo ataca la dama blanca mientras el peón de f4 le tapa el camino a la otra dama.
// Las jugadas son las del PGN (cabecera "Kramnik, Vladimir - Anand, Viswanathan", World Championship, 2008.10.20, 0-1, 70 plies). La cabecera no trae número de partida, así que no lo digo.
// La línea empieza en la jugada 14 (tras 13...Qb6, con fen) y llega hasta 35...fxe3 (22 pasos). No declaro 'final' porque el PGN no trae jugada de abandono. Lleva el color del ganador: las negras (lado 'b').
// Valoraciones con Stockfish: 29.Nxd4 deja -4,8 tras 29...Qxd4 (las otras jugadas negras dan +1,8 a +2,9 a las blancas); 30...Nf6 y 31...Nxg4 son las mejores (+4,5 para las negras, vistas con colores cambiados); tras 35...fxe3 la valoración es -5,9.
// Los ejercicios usan FEN volteado (turno de negras en la partida): el niño juega con blancas en el tablero espejo.

export default {
  id: 'c96',
  numero: 96,
  titulo: 'Kramnik – Anand',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Kramnik – Anand',
      texto: 'Bonn, 2008. Un campeonato del mundo y una trampa con dos damas frente a frente.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c96-linea',
      titulo: 'La trampa de las dos damas',
      cabecera: 'Kramnik – Anand · Campeonato del Mundo, Bonn, 2008',
      fen: 'r1b1kb1r/3n1p1p/1q2pp2/1p6/3p4/3B1N2/PP3PPP/R1BQ1RK1 w kq - 2 14',
      lado: 'b',
      intro: 'Bonn, 2008: Vladimir Kramnik jugó con blancas contra Viswanathan Anand en un campeonato del mundo. Ganaron las negras. Empezamos en la jugada 14 y vemos hasta la jugada 35. Fíjate en el peón de f4: ¡hace una gran jugada sin moverse!',
      pasos: [
        {
          san: 'Qe2 Bb7',
          di: 'La dama blanca sale a e2. El alfil negro se pone en b7, en una diagonal larga que apunta al lado del rey blanco.',
        },
        {
          san: 'Bxb5 Rg8',
          di: 'El alfil blanco se come el peón de b5 y el material queda igual. Anand pone una torre en g8: desde ahí mira el peón de g2.',
          hacer: [{ marcar: ['b5'], tipo: 'x' }],
        },
        {
          san: 'Bf4 Bd6',
          di: 'El alfil blanco sale a f4. Anand lleva su alfil a d6 para pelear por esa diagonal.',
        },
        {
          san: 'Bg3 f5',
          di: 'El alfil se retira a g3 y evita el cambio. El peón negro avanza a f5 y gana espacio en el centro.',
        },
        {
          san: 'Rfc1 f4',
          di: 'La torre blanca va a la columna c. El peón negro avanza otra vez, a f4, y ataca al alfil de g3.',
          hacer: [{ marcar: ['f4'], tipo: 'sol' }],
        },
        {
          san: 'Bh4 Be7',
          di: 'El alfil se va a h4. Las negras lo atacan con el alfil de e7.',
          hacer: [{ flecha: ['e7', 'h4'] }],
        },
        {
          san: 'a4 Bxh4',
          di: 'Kramnik avanza el peón a a4. Anand cambia su alfil por el alfil de h4.',
        },
        {
          san: 'Nxh4 Ke7',
          di: 'El caballo recupera en h4. El rey negro va a e7: así sus dos torres quedan conectadas.',
        },
        {
          san: 'Ra3 Rac8',
          di: 'La torre blanca baja a a3. Anand pone una torre en c8 para pelear por la columna c.',
        },
        {
          san: 'Rxc8 Rxc8',
          di: 'Cambio de una torre por otra. Quedan menos piezas, así que cada pieza vale más.',
        },
        {
          san: 'Ra1 Qc5',
          di: 'La torre blanca vuelve a a1. La dama negra se instala en c5, una casilla activa y central.',
        },
        {
          san: 'Qg4 Qe5',
          di: 'La dama blanca sale a g4 y apunta al peón de e6. La dama negra se centraliza en e5.',
          hacer: [{ marcar: ['e6'], tipo: 'objetivo' }],
        },
        {
          san: 'Nf3 Qf6',
          di: 'El caballo vuelve a f3 y ataca a la dama negra. Anand la retira a f6.',
        },
        {
          san: 'Re1 Rc5',
          di: 'La torre blanca va a e1. La torre negra sube a c5 y ataca al alfil de b5.',
          hacer: [{ flecha: ['c5', 'b5'] }],
        },
        {
          san: 'b4 Rc3',
          di: 'El peón de b4 ataca la torre negra. Anand la lleva a c3, desde donde ataca al caballo de f3.',
          hacer: [{ flecha: ['c3', 'f3'] }],
        },
        {
          san: 'Nxd4 Qxd4',
          di: '¡Trampa! El caballo se come el peón de d4, pero queda sin protección y la dama negra se lo come. Y la dama blanca de g4 no puede tomar en d4: el peón de f4 le tapa la fila.',
          hacer: [{ marcar: ['d4'], tipo: 'x' }, { marcar: ['f4'], tipo: 'sol' }],
        },
        {
          san: 'Rd1 Nf6',
          di: 'La torre blanca ataca a la dama de d4. Pero Anand responde con Nf6: el caballo ataca a la dama blanca de g4. ¡Ahora hay dos damas atacadas!',
          hacer: [{ flecha: ['f6', 'g4'] }, { flecha: ['d1', 'd4'] }],
        },
        {
          san: 'Rxd4 Nxg4',
          di: 'Cada bando se lleva una dama. El resultado: las negras tienen una pieza de más, porque ganaron el caballo de d4.',
          hacer: [{ marcar: ['g4'], tipo: 'x' }],
        },
        {
          san: 'Rd7+ Kf6',
          di: 'Kramnik busca jaques con la torre. El rey negro va a f6 y se pone a salvo.',
        },
        {
          san: 'Rxb7 Rc1+',
          di: 'La torre blanca se lleva el alfil de b7. Anand responde con jaque de torre en c1.',
        },
        {
          san: 'Bf1 Ne3',
          di: 'El alfil se interpone en f1. Ahora el alfil está clavado: si se mueve, la torre negra da jaque al rey. El caballo salta a e3.',
          hacer: [{ marcar: ['f1'], tipo: 'zona' }],
        },
        {
          san: 'fxe3 fxe3',
          di: 'Kramnik se come el caballo y el peón de f4 recupera en e3. Ese peón amenaza avanzar a e2 y atacar al alfil clavado. Las negras ganaron esta partida.',
          hacer: [{ marcar: ['e3'], tipo: 'sol' }, { flecha: ['e3', 'e2'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c96-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '4r1k1/5ppp/2R5/pp1n1Pq1/1b6/4PQ2/1B1NKP1P/8 w - - 0 29',
        objetivo: 'captura', destino: 'd5', solucion: ['f3d5'],
        enunciado: 'Colores cambiados: eres Anand y juegas con blancas. Un caballo rival quedó sin protección. ¡Cómelo!',
        explicacion: 'Qxd4: la dama gana un caballo, porque la otra dama no puede tomarla.',
        pistas: { 'no-cumple-objetivo': 'Captura el caballo de d5 con tu dama.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c96-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '3r2k1/5ppp/2R5/pp1Q1Pq1/1b6/4P3/1B1NKP1P/8 w - - 1 30',
        objetivo: 'llega', pieza: 'd2', destino: 'f3', solucion: ['d2f3'],
        enunciado: 'Colores cambiados: la torre rival ataca tu dama de d5. ¡Ataca tú a la dama de g5 con un caballo!',
        explicacion: 'Nf6: el caballo ataca la dama rival, y ahora hay dos damas atacadas.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el caballo de d2.',
          'no-cumple-objetivo': 'Lleva el caballo de d2 a f3.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c96-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '6k1/5ppp/2R5/pp1r1Pq1/1b6/4PN2/1B2KP1P/8 w - - 0 31',
        objetivo: 'captura', destino: 'g5', solucion: ['f3g5'],
        enunciado: 'Colores cambiados: tu dama ya cayó en d5. ¡Captura la dama rival de g5!',
        explicacion: 'Nxg4: el caballo se lleva la dama y las negras quedan con una pieza de más.',
        pistas: { 'no-cumple-objetivo': 'Tu caballo de f3 puede capturar la dama de g5.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la trampa de Anand contra Kramnik!' },
  ],
};
