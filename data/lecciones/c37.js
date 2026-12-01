// Partida clásica 37: Carl Schlechter – Emanuel Lasker, match por el título mundial de 1910 (fecha del PGN: 1910.01.21), 1-0 en 58 jugadas.
// Elección documentada: de las partidas del match entre Schlechter (blancas) y Lasker, esta es la única de la colección con victoria de Schlechter
// (las demás con Schlechter de blancas son tablas; la otra victoria decisiva del match es con Lasker de blancas: Lasker – Schlechter).
// Es una partida de lucha donde la ventaja cambia de manos: Schlechter se equivoca (44.Qb4), Lasker se equivoca dos veces (54...Qc5 y 55...Rb8)
// y Schlechter gana. Mensaje para niños: nunca des la partida por ganada ni por perdida. Dura 58 jugadas, así que la línea muestra solo el final
// (desde la jugada 43, con FEN), unos 16 pasos.
// Fuentes de las jugadas: PGN "1910a World Championship.pgn" (World Championships Matches 1896 to 2012, cabecera "9th World Championship", 1910.01.21,
// 115 plies, última jugada 58.Qa3) y copia de "Emanuel Lasker - GameBase" (mismas jugadas, 58...Kc8 añadida). Se corta en 58.Qa3, común a ambas copias.
// Valoraciones (Stockfish, profundidad 20): 44.Qb4 es un error (mejor 44.Qc3: -0.45; tras 44.Qb4 Qb5 las negras llevan -3.8);
// 54...Qc5 es un error (mejor 54...c3: -0.64; tras 54...Qc5 55.Qa6 las blancas llevan +2.3); 55...Rb8 es peor aún (55...c3 sigue en +1.6; 55...Rb8 56.Ra7+ da +6.4).
// Lleva el color del ganador: las blancas (lado 'w'). Ejercicio 1: colores cambiados (la jugada de Lasker, negra, se ve como jugada blanca).
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c37',
  numero: 37,
  titulo: 'Schlechter – Lasker',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Schlechter – Lasker',
      texto: 'Match por el título mundial, 1910. Una partida donde la ventaja cambia de manos.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c37-linea',
      titulo: 'Ni ganada ni perdida',
      cabecera: 'Schlechter – Lasker · Match por el título mundial, 1910',
      fen: '4r3/2k3p1/q1pp1p2/6p1/3QP1P1/1R5P/5PK1/8 w - - 4 43',
      lado: 'w',
      intro: 'En 1910 Carl Schlechter y Emanuel Lasker jugaron un match por el título mundial. Esta partida duró 58 jugadas y la ganó Schlechter. Vemos el final, desde la jugada 43: ¡los dos se equivocan!',
      pasos: [
        {
          san: 'Rb1 Re5',
          di: 'Mira: Lasker tiene un peón de más (cinco contra cuatro). Schlechter pone su torre en b1 y Lasker centraliza la suya en e5, desde donde vigila el peón de e4.',
          variantes: [
            {
              nombre: 'Mejor era Qc3',
              san: 'Qc3 Qe2',
              di: 'Con Qc3 la dama blanca se queda cerca de su rey y la ventaja de las negras es pequeña. La jugada de la partida fue peor.',
            },
          ],
        },
        {
          san: 'Qb4 Qb5',
          di: 'Schlechter lleva la dama a b4 y es un error. Lasker contesta Qb5: ataca esa dama, y las negras pasan a estar mucho mejor. Según la computadora, ¡más de tres peones mejor!',
          hacer: [{ flecha: ['a6', 'b5'] }],
        },
        {
          san: 'Qe1 Qd3',
          di: 'Schlechter retrocede la dama a e1 y así protege su torre. Lasker coloca su dama en d3, muy metida en el campo blanco, y ataca la torre de b1.',
        },
        {
          san: 'Rb4 c5',
          di: 'La torre blanca sale a b4 para molestar, pero Lasker juega c5 y la ataca con un peón. Una pieza no quiere quedarse delante de un peón enemigo.',
        },
        {
          san: 'Ra4 c4',
          di: 'La torre se refugia en a4. El peón de Lasker avanza a c4 y protege a su dama de d3: los peones negros avanzados ayudan a sus piezas.',
        },
        {
          san: 'Qa1 Qxe4+',
          di: 'Schlechter apunta con la dama a la torre de e5. Lasker no se asusta: se come el peón de e4 con jaque. Ahora las negras tienen dos peones de más.',
          hacer: [{ marcar: ['e4'], tipo: 'objetivo' }],
        },
        {
          san: 'Kh2 Rb5',
          di: 'El rey se aparta del jaque, a h2. La torre negra pasa a b5, y desde ahí puede entrar por la columna b.',
        },
        {
          san: 'Qa2 Qe5+',
          di: 'Schlechter ataca el peón de c4 con la dama. Lasker responde con un jaque desde e5, que además centraliza su dama.',
        },
        {
          san: 'Kg1 Qe1+',
          di: 'El rey vuelve a g1. Lasker da otro jaque con la dama, ahora por la primera fila. Las negras llevan la iniciativa.',
        },
        {
          san: 'Kh2 d5',
          di: 'Otra vez el rey a h2. Ahora el peón de d5 protege al de c4, y las negras siguen con dos peones de más.',
        },
        {
          san: 'Ra8 Qb4',
          di: 'Schlechter busca juego: su torre va a a8, a la última fila, cerca del rey negro. Lasker lleva la dama a b4 y sigue un poco mejor.',
        },
        {
          san: 'Kg2',
          di: 'Schlechter solo mueve el rey y espera. Ahora Lasker tiene que elegir bien su jugada: se acerca el momento clave de la partida.',
          variantes: [
            {
              nombre: 'Mejor era c3',
              san: 'c3 Re8',
              di: 'Con c3 el peón negro se acerca a coronar, y las negras siguen un poco mejor. La jugada de la partida fue un error.',
            },
          ],
        },
        {
          san: 'Qc5 Qa6',
          di: 'Lasker juega Qc5. Parece natural, pero es un error: Schlechter responde Qa6, prepara Ra7+, y desde aquí las blancas están mejor.',
          hacer: [{ flecha: ['a2', 'a6'] }],
        },
        {
          san: 'Rb8 Ra7+',
          di: 'Lasker intenta frenar el ataque con Rb8, pero es todavía peor. Schlechter da jaque con Ra7+: su torre está protegida por la dama.',
          hacer: [{ marcar: ['a7'], tipo: 'sol' }],
        },
        {
          san: 'Kd8 Rxg7',
          di: 'El rey negro escapa a d8. Schlechter se come el peón de g7 con la torre y sigue atacando por la séptima fila.',
        },
        {
          san: 'Qb6 Qa3',
          di: 'Lasker intenta defenderse con la dama en b6. Schlechter mantiene el control con Qa3: las blancas tienen una ventaja enorme y ganaron la partida.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c37-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '1r6/5pk1/7p/1q2p1p1/4R1P1/Q1PP1P2/2K3P1/8 w - - 7 44',
        objetivo: 'llega', pieza: 'a3', destino: 'b4', solucion: ['a3b4'],
        enunciado: 'Colores cambiados: la dama rival está en b5 y la tuya en a3. ¡Ataca a su dama con la tuya!',
        explicacion: 'Qb4: tu dama ataca a la rival y tienes gran ventaja. Es la idea que Lasker jugó en la partida.',
        pistas: { 'no-cumple-objetivo': 'Lleva tu dama de a3 a b4: desde ahí ataca a la dama rival de b5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c37-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'R7/2k3p1/5p2/1rqp2p1/2p3P1/7P/Q4PK1/8 w - - 4 55',
        objetivo: 'llega', pieza: 'a2', destino: 'a6', solucion: ['a2a6'],
        enunciado: 'Eres Schlechter. Tu torre está en a8 y tu dama en a2. Sube la dama por la columna a para preparar un jaque.',
        explicacion: 'Qa6! prepara Ra7+. Es la mejor jugada, y con ella las blancas pasan a estar mejor.',
        pistas: { 'no-cumple-objetivo': 'La dama sube por la columna a hasta la casilla a6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c37-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'Rr6/2k3p1/Q4p2/2qp2p1/2p3P1/7P/5PK1/8 w - - 6 56',
        objetivo: 'llega', pieza: 'a8', destino: 'a7', solucion: ['a8a7'],
        enunciado: 'Eres Schlechter. Tu torre de a8 está atacada, pero puede dar jaque protegida por tu dama. ¡Hazlo!',
        explicacion: 'Ra7+: la torre da jaque, tu dama la protege y las blancas ganan la partida.',
        pistas: { 'no-cumple-objetivo': 'La torre de a8 da un paso y da jaque desde a7.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Schlechter y Lasker!' },
  ],
};
