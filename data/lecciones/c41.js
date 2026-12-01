// Partida clásica 41: José Raúl Capablanca – Frank Marshall, Nueva York 1918 (cabecera del PGN: "Capablanca, J. - Marshall, F.", "New York", 1918.??.??), 1-0 en 36 jugadas.
// Cambio de título respecto a lo pedido ("Marshall – Capablanca"): la partida más famosa entre los dos en Nueva York 1918 es esta, con Capablanca de BLANCAS,
// la del Ataque Marshall de la Ruy López (8...d5). En los PGN existe además otra partida "Marshall, Frank - Capablanca, Jose", New York 1918, 0-1 en 39 jugadas
// (Gambito de Dama Rehusado, del libro "Chess Fundamentals" de Capablanca; empieza 1.d4 d5 2.Nf3 Nf6 3.c4 e6 4.Nc3 Nbd7 5.Bg5 Be7). Si Eric prefiere esa, hay que cambiar el título a "Marshall – Capablanca".
// Elección documentada: tiene una idea muy clara para niños (un sacrificio de peón para atacar el rey; Capablanca pone su rey a salvo, caminando de g1 a c2, y gana con un peón que corona).
// Dura 36 jugadas, termina con un golpe táctico (36.Bxf7+) y se ve entera.
// Fuente de las jugadas: "7. Chess Magazines\Chess Everyman e-books CB & PGN\! Everyman e-books in pgn format\Cyrus Lakdawala\Capablanca - Move by Move (Everyman 2012) - Lakdawala Cyrus.pgn"
// (cabecera "Capablanca, J. - Marshall, F.", "New York", 1918, 71 plies, última jugada 36.Bxf7+, resultado 1-0).
// Valoraciones (Stockfish, profundidad 18): 14.hxg4 (variante, tras 13...Ng4 14.hxg4 Qh4) da a las negras -3.3; 18.Kf1 es la única jugada legal; 30.axb5 es la mejor (+5.8);
// 33.b6 es la mejor (+6.3); 36.Bxf7+ es la mejor y gana por la fuerza (mate en 6).
// Lleva el color del ganador: las blancas (lado 'w'). Los ejercicios son con blancas, sin cambiar colores.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c41',
  numero: 41,
  titulo: 'Capablanca – Marshall',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Capablanca – Marshall',
      texto: 'Nueva York, 1918. Un peón regalado para atacar, un rey que se pone a salvo y un peón que corona.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c41-linea',
      titulo: 'El rey que huyó a c2',
      cabecera: 'Capablanca – Marshall · Nueva York, 1918',
      lado: 'w',
      final: 'abandono',
      intro: 'En Nueva York, en 1918, Frank Marshall regaló un peón para atacar a Capablanca. Capablanca defendió con calma, puso su rey a salvo y ganó en 36 jugadas. Ese golpe con d5 se llama hoy Ataque Marshall.',
      pasos: [
        {
          san: 'e4 e5 Nf3 Nc6',
          di: 'Las dos partes empiezan con el peón de rey y los caballos. Capablanca juega con blancas y Marshall con negras.',
        },
        {
          san: 'Bb5 a6 Ba4 Nf6',
          di: 'Capablanca presiona el caballo de c6 con el alfil (la Ruy López). Tras a6, el alfil se retira a a4 sin cambiarse. Marshall saca su caballo a f6.',
        },
        {
          san: 'O-O Be7 Re1 b5',
          di: 'Capablanca enroca y pone la torre en e1 para proteger el peón de e4. Marshall saca el alfil a e7 y empuja b5, atacando el alfil de a4.',
        },
        {
          san: 'Bb3 O-O c3 d5',
          di: 'El alfil se retira a b3 y Marshall enroca. Capablanca prepara d4 con c3, y Marshall juega d5: ofrece un peón para atacar. Esta idea se llama hoy Ataque Marshall.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'exd5 Nxd5 Nxe5 Nxe5',
          di: 'Capablanca toma el peón de d5 y Marshall recupera con el caballo. Capablanca toma el peón de e5 con el caballo y Marshall cambia los caballos.',
        },
        {
          san: 'Rxe5 Nf6 Re1 Bd6',
          di: 'La torre toma el caballo en e5: las blancas tienen un peón de más. Marshall retira el caballo a f6 y Capablanca regresa a e1. El alfil negro va a d6 y apunta al rey blanco.',
          hacer: [{ flecha: ['d6', 'h2'] }],
        },
        {
          san: 'h3 Ng4',
          di: 'Capablanca juega h3 para frenar el ataque, pero Marshall salta con el caballo a g4, junto a un alfil que apunta al rey blanco. El peón blanco puede comerse el caballo, pero cuidado.',
          variantes: [
            {
              nombre: 'Si toma el caballo',
              san: 'hxg4 Qh4',
              di: 'Si Capablanca toma el caballo, Marshall juega Qh4 y ataca el rey con la dama y el alfil: las negras quedan mucho mejor.',
            },
          ],
        },
        {
          san: 'Qf3 Qh4 d4 Nxf2',
          di: 'Capablanca pone la dama en f3 y Marshall la suya en h4. Capablanca avanza d4 y Marshall toma el peón de f2 con el caballo: abre el ataque contra el rey blanco.',
        },
        {
          san: 'Re2 Bg4 hxg4 Bh2+',
          di: 'Capablanca defiende con Re2, que ataca al caballo de f2. Marshall ofrece el alfil en g4 para abrir la columna h. Capablanca lo toma y Marshall da jaque con Bh2+.',
        },
        {
          san: 'Kf1 Bg3 Rxf2 Qh1+',
          di: 'El rey solo tiene una casilla: f1 es su única jugada legal. El alfil de g3 protege al caballo de f2, pero Capablanca toma ese caballo con la torre. Marshall da jaque con la dama en h1.',
        },
        {
          san: 'Ke2 Bxf2 Bd2 Bh4',
          di: 'El rey se escapa a e2. Marshall se come la torre con el alfil. Capablanca saca su alfil de c1 a d2, y Marshall retira el suyo a h4. Capablanca ya está mejor.',
        },
        {
          san: 'Qh3 Rae8+ Kd3 Qf1+',
          di: 'Capablanca pone la dama en h3 y Marshall sigue con jaques: Rae8+ y Qf1+. El rey blanco camina a d3 para escapar de ellos.',
        },
        {
          san: 'Kc2 Bf2 Qf3 Qg1',
          di: 'El rey llega a c2, lejos del ataque: Capablanca ha puesto su rey a salvo. Marshall coloca el alfil en f2 y Capablanca su dama en f3. Marshall lleva su dama a g1.',
          hacer: [{ marcar: ['c2'], tipo: 'sol' }],
        },
        {
          san: 'Bd5 c5 dxc5 Bxc5',
          di: 'Capablanca coloca el alfil en d5, que apunta al peón de f7. Marshall juega c5, y se cambian peones: dxc5 y Bxc5.',
        },
        {
          san: 'b4 Bd6 a4 a5',
          di: 'Capablanca empuja sus peones del lado de la dama, b4 (que ataca el alfil de c5) y a4. Marshall intenta frenarlos con a5.',
        },
        {
          san: 'axb5 axb4 Ra6 bxc3',
          di: 'Se abre la columna a. Capablanca captura en b5, Marshall en b4 y la torre blanca sube a a6. Marshall toma el peón de c3.',
        },
        {
          san: 'Nxc3 Bb4 b6 Bxc3',
          di: 'Capablanca recupera el peón con el caballo. Marshall ataca ese caballo con Bb4, pero el peón de b5 avanza a b6: ya está a dos pasos de coronar. Marshall cambia en c3.',
          hacer: [{ flecha: ['b5', 'b6'] }],
        },
        {
          san: 'Bxc3 h6 b7 Re3',
          di: 'Capablanca recupera con el alfil. Marshall juega h6 para dar aire a su rey. El peón blanco llega a b7, a un paso de coronar, y la torre negra ataca la dama desde e3.',
          hacer: [{ marcar: ['b8'], tipo: 'objetivo' }],
        },
        {
          san: 'Bxf7+',
          di: '¡El golpe final! Si las negras toman con la torre, b8=Q+ corona con jaque. Según el análisis, las blancas dan mate en 6 jugadas. Capablanca ganó la partida.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c41-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '4rrk1/5ppp/3b4/pp1B4/PP4P1/2P2Q2/2KB2P1/RN4q1 w - - 0 30',
        objetivo: 'captura', destino: 'b5', solucion: ['a4b5'],
        enunciado: 'Eres Capablanca. Tu peón de a4 puede comer el peón de b5 y abrir la columna a para tu torre. ¡Hazlo!',
        explicacion: 'axb5! abre la columna a para tu torre y deja un peón avanzado. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'Captura con el peón de a4 el peón negro que está en b5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c41-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '4rrk1/5ppp/R7/1P1B4/1b4P1/2N2Q2/2KB2P1/6q1 w - - 1 33',
        objetivo: 'llega', pieza: 'b5', destino: 'b6', solucion: ['b5b6'],
        enunciado: 'Eres Capablanca. Tu peón de b5 quiere llegar a la última fila. ¡Empújalo a b6!',
        explicacion: 'b6! El peón se acerca a coronar y la ventaja blanca crece. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'El peón de b5 da un paso adelante, a b6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c41-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '5rk1/1P3pp1/R6p/3B4/6P1/2B1rQ2/2K3P1/6q1 w - - 1 36',
        objetivo: 'llega', pieza: 'd5', destino: 'f7', solucion: ['d5f7'],
        enunciado: 'Eres Capablanca. Tu alfil de d5 puede capturar el peón de f7 con jaque. ¡Hazlo!',
        explicacion: 'Bxf7+! abre el camino de tu peón de b7, y las blancas dan mate en pocas jugadas.',
        pistas: { 'no-cumple-objetivo': 'El alfil de d5 se come el peón de f7 y da jaque al rey.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Capablanca y Marshall!' },
  ],
};
