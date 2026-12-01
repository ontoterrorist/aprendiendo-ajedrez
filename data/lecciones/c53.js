// Partida clásica 53: Flohr – Botvinnik, match Moscú–Leningrado 1933 (cabecera PGN: Event "Moscow/Leningrad m", Site "Leningrad", Round 10, EventDate 1933.11.28), 0-1.
// Elección documentada: una Defensa Holandesa con la formación de peones "muro de piedra" (c6, d5, e6, f5) y un final táctico muy claro:
// el sacrificio de dama 26...hxg3! y el golpe 32...Nf2+ (caballo que ataca rey y dama). Idea para niños: "un buen sacrificio gana más de lo que cuesta".
// Fuente de las jugadas: PGN de Eric, "6. Libros/La defensa holandesa Sistema Stonewall PGN-Curso.pgn" (64 semijugadas; ECO A95).
// El PGN termina en 32...Nf2+ (sin resultado en la jugada; el encabezado dice 0-1): no declaro `final`.
// DUDA: el encargo decía "Moscú, 1933"; el PGN dice match Moscú–Leningrado y esta partida figura en Leningrado. Hay otras copias del match
// (Flohr–Botvinnik 1-0, 137 semijugadas; Botvinnik–Flohr 1-0) que no son esta partida.
// Comprobado con Stockfish (prof. 18): 12.Nd2 deja a las negras mejor (-0,8; la mejor era e3, +0,3) y 12...Ne4 es la mejor negra (-0,87);
// 26.Bf3 es un error grave (de -1,1 con 26.h3 a -6,9); 26...hxg3 es la mejor (-6,9 contra -2,3 de lo siguiente); 32...Nf2+ gana la dama (-8,8).
// Lleva el color del ganador: negras (lado 'b'). Los ejercicios tienen los colores invertidos (blancas siempre al mover).
// Los textos de Capi son originales (CC BY 4.0).

export default {
  id: 'c53',
  numero: 53,
  titulo: 'Flohr – Botvinnik',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Flohr – Botvinnik',
      texto: 'Match de 1933. Una dama regalada y un caballo que ataca a dos a la vez.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c53-linea',
      titulo: 'La dama que se regala',
      cabecera: 'Flohr – Botvinnik · Match Moscú–Leningrado, 1933 (partida 10)',
      lado: 'b',
      intro: 'En el match de 1933, Mijaíl Botvinnik jugó con negras contra Salo Flohr y ganó. Mira cómo regala su dama para ganar más. Vemos todas las jugadas de la fuente, hasta el golpe final con el caballo.',
      pasos: [
        {
          san: 'd4 e6 c4 f5',
          di: 'Flohr abre con d4 y c4. Botvinnik contesta e6 y f5: es la Defensa Holandesa, que pone un peón adelante para controlar la casilla e4.',
        },
        {
          san: 'g3 Nf6 Bg2 Be7',
          di: 'Las blancas preparan su alfil en g2 y las negras sacan caballo y alfil. Los dos desarrollan sus piezas con calma.',
        },
        {
          san: 'Nc3 d5 Nf3 c6',
          di: 'Con d5 y c6, las negras forman una muralla de peones en c6, d5, e6 y f5: es la formación llamada "muro de piedra".',
          hacer: [{ marcar: ['c6', 'd5', 'e6', 'f5'], tipo: 'zona' }],
        },
        {
          san: 'O-O O-O b3 Qe8',
          di: 'Los dos enrocan. Flohr prepara su alfil en la diagonal larga con b3. La dama negra va a e8, camino de h5, para atacar por el lado del rey blanco.',
        },
        {
          san: 'Bb2 Nbd7 Qd3 Qh5',
          di: 'Se desarrollan las piezas. La dama negra llega a h5: desde allí ayudará a atacar el lado del rey de Flohr.',
        },
        {
          san: 'cxd5 exd5',
          di: 'Se cambia un peón por otro en el centro. Las negras quedan con peones en c6, d5 y f5, que cuidan casillas centrales.',
          variantes: [
            {
              nombre: 'Mejor era e3',
              san: 'e3 Ne4',
              di: 'Con e3, Stockfish ve la partida casi igual. Pero Flohr jugó Nd2 y dejó que las negras mejoraran.',
            },
          ],
        },
        {
          san: 'Nd2 Ne4',
          di: 'El caballo blanco va a d2, y eso deja a Botvinnik poner su caballo en e4: un puesto central muy cómodo, protegido por el peón de d5.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }],
        },
        {
          san: 'f3 Nxc3',
          di: 'f3 ataca al caballo, pero Botvinnik lo cambia por el caballo de c3 antes de que lo echen.',
        },
        {
          san: 'Bxc3 f4',
          di: 'El alfil recupera en c3. Ahora el peón de f4 ataca al peón de g3: las negras se lanzan contra el rey blanco.',
          hacer: [{ flecha: ['f4', 'g3'] }],
        },
        {
          san: 'Rfe1 Bd6 Nf1 Rf7',
          di: 'Las blancas llevan piezas a defender. Botvinnik pone el alfil en d6 y la torre en f7: suma fuerzas para el ataque.',
        },
        {
          san: 'e3 fxg3',
          di: 'Flohr empuja e3 y las negras abren la posición con fxg3: el peón de g3 desaparece y el rey blanco queda más al aire.',
        },
        {
          san: 'Nxg3 Qh4',
          di: 'El caballo recupera en g3. La dama negra lo ataca desde h4: Botvinnik sigue apretando.',
        },
        {
          san: 'Nf1 Nf6 Re2 Bd7',
          di: 'Las blancas retroceden y se defienden. Las negras terminan de poner sus piezas: caballo a f6 y alfil a d7, listas para el ataque.',
        },
        {
          san: 'Be1 Qg5',
          di: 'El alfil de e1 ataca la dama negra, que se retira a g5 sin perder su presión.',
        },
        {
          san: 'Bg3 Bxg3',
          di: 'El alfil blanco ofrece cambio en g3 y Botvinnik lo acepta.',
        },
        {
          san: 'Nxg3 h5',
          di: 'El caballo recupera en g3. Botvinnik avanza el peón de h: quiere abrir líneas contra el rey blanco.',
        },
        {
          san: 'f4 Qg4',
          di: 'El peón de f4 ataca la dama, que baja a g4 y sigue vigilando. Las negras tienen mucha presión.',
        },
        {
          san: 'Rf2 h4',
          di: 'Flohr pone la torre en f2. Botvinnik empuja el peón a h4: ataca el caballo de g3 y prepara una combinación.',
          hacer: [{ flecha: ['h5', 'h4'] }],
          variantes: [
            {
              nombre: 'Con h3 se aguantaba más',
              san: 'h3 Qe6',
              di: 'Con h3, el peón ataca la dama. Las negras seguirían mejor (Stockfish: algo más de un peón), pero no habría pasado lo que viene.',
            },
          ],
        },
        {
          san: 'Bf3 hxg3',
          di: 'Flohr ataca la dama con Bf3, pero fue un error. ¡Botvinnik deja la dama colgada y toma el caballo! Es un golpe enorme: Stockfish ve más de seis peones de ventaja.',
          hacer: [{ flecha: ['h4', 'g3'] }],
        },
        {
          san: 'Bxg4 gxf2+',
          di: 'El alfil se come la dama. El peón de g3 captura la torre de f2, ¡con jaque! Ahora el peón de f2 molesta muchísimo al rey blanco.',
          hacer: [{ marcar: ['f2'], tipo: 'sol' }],
        },
        {
          san: 'Kg2 Nxg4',
          di: 'El rey se aparta y el caballo negro se come el alfil que había tomado la dama. Botvinnik dio dama por torre y alfil, y ya está ganando.',
        },
        {
          san: 'h3 Nf6',
          di: 'h3 ataca el caballo de g4, que vuelve a f6. El peón negro de f2 sigue vivo, pegado al rey blanco.',
        },
        {
          san: 'Kxf2 Ne4+',
          di: 'El rey blanco se come el peón de f2, pero el caballo vuelve con jaque desde e4.',
        },
        {
          san: 'Kg2 Bxh3+',
          di: 'El rey se va a g2. Botvinnik sacrifica su alfil en h3, con jaque: quiere atraer al rey a un lugar donde pueda ser atacado.',
          hacer: [{ marcar: ['h3'], tipo: 'x' }],
        },
        {
          san: 'Kxh3 Nf2+',
          di: 'El rey toma el alfil. Y entonces el caballo salta a f2: ¡da jaque al rey y ataca la dama de d3 a la vez! No se pueden salvar los dos. Esta es la última jugada de la fuente.',
          hacer: [{ flecha: ['e4', 'f2'] }, { marcar: ['d3', 'h3'], tipo: 'objetivo' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c53-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r4rk1/pb1nppbp/1pnq2p1/3p4/3P1P1Q/2P2N2/PP1NB1PP/R1B2RK1 w - - 1 12',
        objetivo: 'llega', pieza: 'f3', destino: 'e5', solucion: ['f3e5'],
        enunciado: 'Colores cambiados: ¡pon tu caballo en el centro! Llévalo de f3 a e5, donde lo protege un peón.',
        explicacion: 'Ne5: un caballo central y protegido molesta mucho al rival.',
        pistas: { 'no-cumple-objetivo': 'El caballo de f3 salta al centro, a e5.', 'pieza-no-corresponde': 'Mueve el caballo de f3.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c53-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r5k1/p4r1p/1p1qpbn1/3p1pQP/3P4/2P2N2/PP1B1RP1/R5K1 w - - 1 26',
        objetivo: 'llega', pieza: 'h5', destino: 'g6', solucion: ['h5g6'],
        enunciado: 'Colores cambiados: tu dama está atacada, pero hay un golpe mejor. ¡Toma el caballo con tu peón de h5!',
        explicacion: 'Si toman la dama, tu peón captura la torre con jaque. Ganas más de lo que regalas.',
        pistas: { 'no-cumple-objetivo': 'El peón de h5 captura en diagonal, en g6.', 'pieza-no-corresponde': 'Usa el peón de h5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c53-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r7/p7/1p1qp2k/3pNp2/3P4/2P5/PP3RP1/R5K1 w - - 0 32',
        objetivo: 'llega', pieza: 'e5', destino: 'f7', solucion: ['e5f7'],
        enunciado: 'Colores cambiados: tu caballo puede atacar al rey y a la dama a la vez. ¡Llévalo a f7!',
        explicacion: 'Nf7+ es una horquilla: el rey se mueve y el caballo se come la dama.',
        pistas: { 'no-cumple-objetivo': 'El caballo de e5 salta a f7 y mira al rey y a la dama.', 'pieza-no-corresponde': 'Mueve el caballo de e5.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Flohr y Botvinnik!' },
  ],
};
