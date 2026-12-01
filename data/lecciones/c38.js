// Partida clásica 38: José Raúl Capablanca – David Janowski, La Habana 1913 (cabecera del PGN: "Havana International Masters Tournament", 1913.??.??), 1-0 en 52 jugadas.
// Elección documentada: en los PGN hay dos partidas distintas Capablanca – Janowski de 1913 con victoria blanca: la de Nueva York (Ruy López con 3.Nc3, 54 jugadas, copia de
// Emms, "Dangerous Weapons: The Ruy Lopez") y esta de La Habana (52 jugadas, del libro "Chess Fundamentals" de Capablanca). Elijo la de La Habana porque tiene una idea
// que un niño recuerda: el alfil que ataca una torre encerrada por sus propias piezas (Bh6 contra la torre de f8) y Capablanca gana torre por alfil.
// Dudas: el nombre del evento en la cabecera ("Havana International Masters Tournament") puede ser un nombre puesto por el compilador del PGN; por eso la cabecera
// de la lección dice solo "La Habana, 1913". Hay además una tercera partida Janowski – Capablanca (La Habana 1913), que ganó Janowski; no se usa.
// Fuente de las jugadas: "Mega Training Pack\! Everyman e-books in pgn format\Jose Capablanca\Chess Fundamentals [Everyman 2007] - Capablanca Jose.pgn" (103 plies, 52.g4).
// Se muestran las primeras 32 jugadas (hasta 32...Kf7, con las blancas mejor: +2.4 a profundidad 18); la partida siguió hasta la jugada 52 con victoria de Capablanca.
// Valoraciones (Stockfish, profundidad 18): 12...g6 es un error (mejor 12...Nc5: +0.38; tras 12...g6 13.Bh6 las blancas llevan +1.8); 13.Bh6 es la mejor.
// Lleva el color del ganador: las blancas (lado 'w'). Los ejercicios son con blancas, sin cambiar colores.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c38',
  numero: 38,
  titulo: 'Capablanca – Janowski',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Capablanca – Janowski',
      texto: 'La Habana, 1913. Un alfil que ataca una torre sin salida.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c38-linea',
      titulo: 'La torre sin salida',
      cabecera: 'Capablanca – Janowski · La Habana, 1913',
      lado: 'w',
      intro: 'En La Habana, en 1913, Capablanca ganó esta partida a David Janowski en 52 jugadas. Vemos las primeras 32: un alfil que ataca una torre sin salida y una ventaja que va creciendo.',
      pasos: [
        {
          san: 'e4 e5 Nf3 Nc6',
          di: 'Las dos partes empiezan igual: peón de rey al centro y caballos a sus casillas naturales. Capablanca lleva las blancas.',
        },
        {
          san: 'Bb5 Nf6 O-O d6',
          di: 'Capablanca presiona el caballo de c6 con el alfil y enroca. Janowski defiende su peón de e5 con d6, una jugada muy sólida.',
        },
        {
          san: 'Bxc6+ bxc6 d4 Be7',
          di: 'Capablanca cambia su alfil por el caballo: los peones negros quedan doblados en la columna c. Después abre el centro con d4, y el alfil de Janowski va a e7.',
        },
        {
          san: 'Nc3 Nd7 dxe5 dxe5',
          di: 'Se cambian los peones del centro y la columna d queda abierta. Capablanca desarrolla su caballo; Janowski lleva el suyo a d7.',
        },
        {
          san: 'Qe2 O-O Rd1 Bd6',
          di: 'La dama sale a e2 y la torre ocupa la columna d, que quedó abierta. Janowski enroca y coloca su alfil en d6.',
        },
        {
          san: 'Bg5 Qe8 Nh4',
          di: 'El alfil blanco ataca la dama negra desde g5, y Janowski la mueve a e8. Capablanca lleva su caballo a h4, camino de f5, una casilla muy activa.',
          variantes: [
            {
              nombre: 'Mejor era Nc5',
              san: 'Nc5 Nf5',
              di: 'Con el caballo en c5 las negras están bien colocadas y la partida sigue casi igual. La jugada de la partida fue peor.',
            },
          ],
        },
        {
          san: 'g6 Bh6',
          di: 'Janowski juega g6 para frenar al caballo, pero es un error: Bh6 ataca la torre de f8, que no tiene ninguna casilla libre. Su dama, su rey y su peón la rodean.',
          hacer: [{ flecha: ['g5', 'h6'] }, { marcar: ['f8'], tipo: 'objetivo' }],
        },
        {
          san: 'Nc5 Rd2 Rb8 Nd1',
          di: 'Janowski lleva el caballo a c5. Capablanca pone la torre en d2 (la dama la protege). Janowski ataca b2 con su torre y Capablanca lo protege con el caballo en d1.',
        },
        {
          san: 'Rb4 c4 Ne6',
          di: 'La torre negra pasa a b4. Capablanca juega c4 y cierra la cuarta fila. El caballo negro va a e6, pero la torre de f8 sigue sin salida.',
        },
        {
          san: 'Bxf8 Qxf8 Ne3',
          di: 'Ahora sí: Bxf8. Capablanca da un alfil y se lleva una torre, que vale más: ya tiene ventaja de material. Después saca el caballo a e3.',
          hacer: [{ marcar: ['f8'], tipo: 'sol' }],
        },
        {
          san: 'Nd4 Qd1 c5 b3',
          di: 'Janowski coloca su caballo en d4, protegido por el peón de e5, y juega c5. Capablanca pone la dama en d1 y protege su peón de c4 con b3.',
        },
        {
          san: 'Rb8 Nf3 f5 exf5',
          di: 'Janowski vuelve con la torre a b8. El caballo blanco regresa a f3 y ataca al caballo de d4 y al peón de e5. Las negras rompen con f5 y Capablanca toma el peón.',
        },
        {
          san: 'gxf5 Nf1 f4 Nxd4',
          di: 'Janowski recupera el peón con g6xf5. Capablanca retira el caballo a f1 y Janowski avanza f4. Entonces Capablanca cambia los caballos: Nxd4.',
        },
        {
          san: 'cxd4 Qh5 Bb7 Re1',
          di: 'El peón negro recupera en d4. Capablanca pone la dama en h5, donde ataca el peón de e5. Janowski saca el alfil a b7 y Capablanca lleva la torre a e1.',
        },
        {
          san: 'c5 f3 Re8 Rde2',
          di: 'Janowski protege d4 con c5. Capablanca juega f3 y cierra la diagonal del alfil de b7. Sus dos torres se colocan en la columna e para presionar el peón de e5.',
        },
        {
          san: 'Re6 Rxe5 Bxe5 Rxe5',
          di: 'Las negras defienden e5 con la torre. Capablanca da una torre por el alfil y el peón de e5 y simplifica: le quedan torre, caballo y dama contra torre, alfil y dama.',
        },
        {
          san: 'Rh6 Qe8 Qxe8 Rxe8+ Kf7',
          di: 'La torre negra ataca la dama desde h6. Capablanca ofrece cambiar damas con Qe8 y al cambiarlas su torre llega a e8 con jaque. Las blancas tienen ventaja y ganaron en 52 jugadas.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c38-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1b1qrk1/p1pn1p1p/2pb2p1/4p1B1/4P2N/2N5/PPP1QPPP/R2R2K1 w - - 0 13',
        objetivo: 'llega', pieza: 'g5', destino: 'h6', solucion: ['g5h6'],
        enunciado: 'Eres Capablanca. La torre negra de f8 está rodeada por sus propias piezas. ¡Ataca esa torre con tu alfil!',
        explicacion: 'Bh6!: la torre de f8 está encerrada por su dama, su rey y su peón, y el alfil la ataca.',
        pistas: { 'no-cumple-objetivo': 'Lleva el alfil de g5 a h6: desde ahí mira la torre de f8.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c38-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '2b1qrk1/p1p2p1p/2pbn1pB/4p3/1rP1P2N/8/PP1RQPPP/R2N2K1 w - - 1 17',
        objetivo: 'captura', destino: 'f8', solucion: ['h6f8'],
        enunciado: 'Eres Capablanca. Tu alfil de h6 sigue atacando la torre de f8. ¡Cómela!',
        explicacion: 'Bxf8: das un alfil y ganas una torre. Una torre vale más que un alfil, y vas ganando.',
        pistas: { 'no-cumple-objetivo': 'Captura con el alfil de h6 la torre que está en f8.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Capablanca y Janowski!' },
  ],
};
