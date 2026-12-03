// Trampas 10: Trampas de las Indias. Cuatro trampas, todas las pone el bando negro: Gambito Budapest (7.a3? Ngxe5 y Nd3#), Gambito Fajarowicz (6.g3? Nxf2!),
// Nimzoíndia con 4.Qb3 (8.Bb5? Nxc5 y tenedor en d3) y Grünfeld con 5.Bg5 Ne4 6.Nxd5? Nxg5 7.Nxg5 e6 (dos caballos atacados).
// Quedaron fuera las ideas de India de Rey (Sämisch/Cuatro peones) e India de Dama:
// las líneas halladas en los PGN no ganan material de forma clara con Stockfish (≈0,0 a +1,2) o dependen de un cálculo muy largo.
// Fuentes PGN (cursos de Eric): "Timothy Taylor - The Budapest Gambit (Everyman)" y "Plichta - The Fearsome Budapest Gambit" (4.Bf4 Nc6 5.Nf3 Bb4+ 6.Nbd2 Qe7 7.a3 Ngxe5 8.axb4 Nd3#),
// árbol de trampas "traps" (Mega Training Pack/Tactics/Traps): Fajarowicz 4.Nf3 d6 5.exd6 Bxd6 6.g3 Nxf2 y Nimzoíndia 4.Qb3 Nc6 5.e3 d5 6.c5 e5 7.dxe5 Ne4 8.Bb5 Nxc5 9.Qxb4 Nd3+.
// Comprobado con Stockfish (prof. 18): 7.a3? Ngxe5 8.axb4 Nd3# (mate) y 7.e3 deja ≈+0,4; 6.g3? Nxf2 7.Kxf2 Bxg3+ 8.hxg3 Qxd1 (≈−4,3) y 6.Nbd2 deja ≈+0,7;
// 8.Bb5 Nxc5 9.Qxb4? Nd3+ 10.Bxd3 Nxb4 (≈−5,4; ya 8.Bb5 deja a las blancas peor, ≈−2,0) y 8.Nf3 O-O deja ≈−0,9 a las negras. Las defensas 7.e3, 6.Nbd2 y 8.Nf3 las respalda solo Stockfish.
// Grünfeld: "700 Opening Traps by Bill Wall" y árbol de trampas "traps" (1.d4 Nf6 2.c4 g6 3.Nc3 d5 4.Nf3 Bg7 5.Bg5 Ne4 6.Nxd5 Nxg5 7.Nxg5 e6; el resto, desde 8.Nxc7+, lo respalda solo Stockfish).
// Stockfish (prof. 18 a 20, una línea): tras 7…e6 las blancas quedan ≈−5,5; 8.Nxc7+ Qxc7 9.Ne4 f5 10.Nc3 Qxc4 deja ≈−5,1 (pieza por uno o dos peones); la defensa 6.Bf4 Nxc3 7.bxc3 O-O deja ≈+0,2 (solo Stockfish).
// Las explicaciones de Capi son originales (CC BY 4.0). Los ejercicios "al espejo" (colores cambiados) lo dicen en su enunciado.

export default {
  id: 'x10',
  numero: 10,
  titulo: 'Trampas de las Indias',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Trampas de las Indias',
      texto: 'Las defensas con ...Nf6 regalan peones y clavan piezas para sorprender. Aprende cuatro golpes con negras.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'x10-budapest',
      titulo: 'Gambito Budapest: mate de caballo',
      cabecera: 'Gambito Budapest · trampa de las negras · con negras · desarrollo rápido',
      lado: 'b',
      intro: 'En el Gambito Budapest regalas un peón y atacas rápido con tus caballos. Si las blancas dan un golpe a tu alfil sin cuidado, tu caballo se come e5 y da un mate por sorpresa en d3. Llevas las negras.',
      pasos: [
        {
          san: 'd4 Nf6 c4 e5',
          di: 'Contra c4, las negras juegan ...e5: un peón de regalo para activar sus piezas. Es el Gambito Budapest.',
          hacer: [{ marcar: ['e5'], tipo: 'zona' }],
        },
        {
          san: 'dxe5 Ng4',
          di: 'Las blancas aceptan el peón. Tu caballo salta a g4 y ataca el peón de e5 para recuperarlo pronto.',
          hacer: [{ flecha: ['g4', 'e5'] }],
        },
        {
          san: 'Bf4 Nc6',
          di: 'El alfil blanco defiende e5. Tú sacas el otro caballo a c6, que también presiona ese peón.',
          hacer: [{ flecha: ['c6', 'e5'] }],
        },
        {
          san: 'Nf3 Bb4+',
          di: 'Las blancas sacan el caballo. Tú das jaque con el alfil: deben taparlo con una pieza.',
          hacer: [{ flecha: ['f8', 'b4'] }],
        },
        {
          san: 'Nbd2 Qe7',
          di: 'El caballo tapa, pero queda clavado: si se mueve, el alfil ataca al rey. Tu dama sale a e7 y apunta a e5 y b4.',
          hacer: [{ marcar: ['d2'], tipo: 'x' }, { flecha: ['b4', 'e1'] }],
          variantes: [
            {
              nombre: 'Cómo evitarla: 7.e3',
              san: 'e3 Ngxe5 Nxe5 Nxe5 Be2',
              di: 'Las blancas deben jugar e3 y desarrollar con calma: la partida sigue pareja. El error es el golpe al alfil con a3.',
            },
          ],
        },
        {
          san: 'a3 Ngxe5',
          di: 'a3? ataca tu alfil, pero el caballo de d2 sigue clavado. Tú comes en e5 con el caballo de g4, que ahora apunta a d3.',
          hacer: [{ flecha: ['e5', 'd3'] }],
        },
        {
          san: 'axb4 Nd3#',
          di: 'Las blancas ganan un alfil, pero ...Nd3# es mate: el rey está rodeado por sus propias piezas y nadie captura al caballo.',
          hacer: [{ marcar: ['d3'], tipo: 'sol' }],
        },
      ],
      final: 'mate',
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x10-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2qkb1r/1p1npppp/5n2/1pp2b2/4N3/2N5/PPPPQPPP/R1B1K2R w KQkq - 0 8',
        objetivo: 'mate1', solucion: ['e4d6'],
        enunciado: 'Al espejo: tú llevas las blancas. ¡Aprovecha la trampa y da mate con el caballo!',
        explicacion: 'Nd6#: el rey está rodeado por sus propias piezas y nadie puede capturar el caballo.',
        pistas: { 'no-cumple-objetivo': 'Tu caballo de e4 salta a la casilla d6, junto al rey rival.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x10-fajarowicz',
      titulo: 'Gambito Fajarowicz: ¡Nxf2!',
      cabecera: 'Gambito Fajarowicz · trampa de las negras · con negras · desarrollo rápido',
      lado: 'b',
      intro: 'El Fajarowicz es primo del Budapest: ...e5 y luego el caballo salta a e4. Si las blancas "se defienden" con g3, un sacrificio de caballo en f2 les cuesta la dama. Llevas las negras.',
      pasos: [
        {
          san: 'd4 Nf6 c4 e5',
          di: 'Empiezas igual que en el Budapest: ...Nf6 y, tras c4, el peón de regalo ...e5.',
          hacer: [{ marcar: ['e5'], tipo: 'zona' }],
        },
        {
          san: 'dxe5 Ne4',
          di: 'Esta vez el caballo salta a e4, en pleno centro. Es el Gambito Fajarowicz: un caballo muy activo a cambio del peón.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }],
        },
        {
          san: 'Nf3 d6',
          di: 'Las blancas sacan el caballo. Tú atacas e5 con ...d6 y abres la diagonal de tu alfil de f8.',
          hacer: [{ flecha: ['d6', 'e5'] }],
        },
        {
          san: 'exd6 Bxd6',
          di: 'Se cambian peones y tu alfil se instala en d6, desde donde mira hacia g3 y h2. Ojo con esa diagonal.',
          hacer: [{ flecha: ['d6', 'h2'] }],
          variantes: [
            {
              nombre: 'Cómo evitarla: 6.Nbd2',
              san: 'Nbd2 Qe7 g3 O-O Bg2 Rd8',
              di: 'Las blancas deben cambiar el caballo de e4 con Nbd2. Quedan mejor y tu gambito no funciona. g3 es un error en esta posición.',
            },
          ],
        },
        {
          san: 'g3 Nxf2',
          di: 'g3? parece proteger, pero debilita f2. ¡...Nxf2! se come el peón y ataca la dama de d1 y la torre de h1 a la vez.',
          hacer: [{ flecha: ['f2', 'd1'] }, { flecha: ['f2', 'h1'] }],
        },
        {
          san: 'Kxf2 Bxg3+',
          di: 'El rey recoge el caballo. Entonces ...Bxg3+ da jaque comiendo otro peón. Está todo preparado.',
          hacer: [{ flecha: ['d6', 'g3'] }],
        },
        {
          san: 'hxg3 Qxd1',
          di: 'Las blancas comen el alfil, pero la columna d está abierta y tu dama se lleva la suya. Nadie la puede capturar. Dama por caballo y alfil: ganas material.',
          hacer: [{ marcar: ['d1'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x10-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rnbqkb1r/pp2pp1p/5np1/2p1N3/8/3B4/PPP2PPP/RNBQK2R w KQkq - 0 6',
        objetivo: 'captura', destino: 'f7', solucion: ['e5f7'],
        enunciado: 'Al espejo: tú llevas las blancas. ¡Aprovecha la trampa! Tu caballo se come el peón de f7.',
        explicacion: 'Nxf7 ataca a la dama y a la torre a la vez. Si el rey la recoge, la dama rival cae en d8.',
        pistas: { 'no-cumple-objetivo': 'Tu caballo de e5 salta a la casilla del peón que protege al rey rival, f7.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x10-nimzo',
      titulo: 'Nimzoíndia: tenedor en d3',
      cabecera: 'Defensa Nimzoíndia · trampa de las negras · con negras · alfil clavando',
      lado: 'b',
      intro: 'En la Nimzoíndia, tu alfil clava el caballo de c3. Si las blancas juegan Qb3 y luego se descuidan con Bb5, tu caballo ataca la dama y, cuando coma tu alfil, un tenedor en d3 decide. Llevas las negras.',
      pasos: [
        {
          san: 'd4 Nf6 c4 e6',
          di: 'Las negras sacan el caballo y juegan ...e6, abriendo el camino a su alfil de f8.',
        },
        {
          san: 'Nc3 Bb4',
          di: 'Tu alfil clava el caballo de c3 contra el rey: esta es la Defensa Nimzoíndia. Esa clavada controla el centro.',
          hacer: [{ flecha: ['b4', 'c3'] }],
        },
        {
          san: 'Qb3 Nc6',
          di: 'La dama blanca ataca tu alfil y el peón de b7. Tú sacas el caballo a c6, que protege al alfil de b4.',
          hacer: [{ flecha: ['b3', 'b4'] }, { flecha: ['c6', 'b4'] }],
        },
        {
          san: 'e3 d5',
          di: 'Las blancas preparan su desarrollo con e3. Tú ocupas el centro con ...d5.',
        },
        {
          san: 'c5 e5',
          di: 'c5 gana espacio, pero tú contestas con un golpe central: ...e5, que abre la posición.',
          hacer: [{ marcar: ['e5'], tipo: 'zona' }],
        },
        {
          san: 'dxe5 Ne4',
          di: 'Las blancas comen. Tu caballo salta a e4: ataca c3, c5 y d2, y deja tu alfil de b4 bien protegido por el caballo de c6.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }],
          variantes: [
            {
              nombre: 'Cómo evitarla: 8.Nf3',
              san: 'Nf3 O-O Be2',
              di: 'Las blancas deben desarrollar con Nf3. Quedan algo peor, pero no pierden material. La salida del alfil a b5 es lo que cae en la trampa.',
            },
          ],
        },
        {
          san: 'Bb5 Nxc5',
          di: 'Bb5 clava tu caballo de c6. Tú contestas ...Nxc5: el caballo ataca la dama de b3 y parece dejar tu alfil de b4 colgando.',
          hacer: [{ flecha: ['c5', 'b3'] }, { marcar: ['b4'], tipo: 'objetivo' }],
        },
        {
          san: 'Qxb4 Nd3+',
          di: 'Qxb4? se come el alfil... y ...Nd3+ es un tenedor: el caballo da jaque al rey y ataca a la dama a la vez.',
          hacer: [{ flecha: ['d3', 'e1'] }, { flecha: ['d3', 'b4'] }],
        },
        {
          san: 'Bxd3 Nxb4',
          di: 'Las blancas capturan el caballo, pero ...Nxb4 se lleva la dama. Cambiaste un alfil y un caballo por la dama: ganas material.',
          hacer: [{ marcar: ['b4'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x10-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1b1k1nr/pp3ppp/2n1p3/1q6/1bNPp3/2N5/PPP2PPP/R1BQK2R w KQkq - 0 9',
        objetivo: 'llega', pieza: 'c4', destino: 'd6', solucion: ['c4d6'],
        enunciado: 'Al espejo: tú llevas las blancas. ¡Aprovecha la trampa! Haz el tenedor con tu caballo.',
        explicacion: 'Nd6+ da jaque al rey y ataca a la dama en b5 a la vez: la dama cae.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el caballo de la casilla c4.',
          'no-cumple-objetivo': 'El caballo salta a d6, dando jaque al rey en e8.',
        },
      },
    },
    {
      tipo: 'linea',
      id: 'x10-grunfeld',
      titulo: 'Grünfeld: dos caballos en la mira',
      cabecera: 'Defensa Grünfeld · trampa de las negras · con negras · fianchetto',
      lado: 'b',
      intro: 'En la Grünfeld retas el centro blanco con ...d5. Si las blancas atacan tu caballo con Bg5 y tú saltas a e4, quizá se tienten con comer en d5. Entonces ...e6 ataca dos caballos a la vez. Llevas las negras.',
      pasos: [
        {
          san: 'd4 Nf6 c4 g6',
          di: 'Sacas el caballo y juegas ...g6: preparas el alfil de g7, que mirará por la diagonal larga hacia el centro blanco.',
          hacer: [{ marcar: ['g6'], tipo: 'zona' }],
        },
        {
          san: 'Nc3 d5',
          di: 'Ahora ...d5: retas el centro con un peón, en vez de esperar. Es el golpe que da nombre a la Defensa Grünfeld.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'Nf3 Bg7',
          di: 'Las blancas desarrollan el caballo. Tú pones el alfil en g7, desde donde presiona el peón de d4.',
          hacer: [{ flecha: ['g7', 'd4'] }],
        },
        {
          san: 'Bg5 Ne4',
          di: 'Bg5 ataca tu caballo. ...Ne4 responde con un golpe doble: ataca el alfil de g5 y el caballo de c3. Ahora las blancas deben elegir bien.',
          hacer: [{ flecha: ['e4', 'g5'] }, { flecha: ['e4', 'c3'] }],
          variantes: [
            {
              nombre: 'Cómo evitarla: 6.Bf4',
              san: 'Bf4 Nxc3 bxc3 O-O',
              di: 'Retirar el alfil a f4 es lo correcto: tras ...Nxc3 y bxc3 el juego queda parejo. Comer en d5 es lo que cae en la trampa.',
            },
          ],
        },
        {
          san: 'Nxd5 Nxg5',
          di: 'Nxd5? gana un peón, pero deja el alfil colgando. Tú comes en g5 con el caballo.',
          hacer: [{ marcar: ['d5'], tipo: 'objetivo' }],
        },
        {
          san: 'Nxg5 e6',
          di: 'Las blancas recapturan. Entonces ...e6: el peón ataca el caballo de d5 y tu dama, por la diagonal, ataca el de g5. No pueden salvar ambos.',
          hacer: [{ flecha: ['e6', 'd5'] }, { flecha: ['d8', 'g5'] }],
        },
        {
          san: 'Nxc7+ Qxc7',
          di: 'Nxc7+ se come un peón con jaque, pero tu dama recoge el caballo. Quedas con una pieza más a cambio de dos peones.',
          hacer: [{ marcar: ['c7'], tipo: 'sol' }],
        },
        {
          san: 'Ne4 f5',
          di: 'El otro caballo huye a e4, pero ...f5 lo echa de nuevo. Las blancas siguen sin enrocar y su centro se debilita.',
          hacer: [{ flecha: ['f7', 'f5'] }],
        },
        {
          san: 'Nc3 Qxc4',
          di: 'Tu dama se come también el peón de c4. Con una pieza de ventaja, Stockfish te da cerca de cinco peones.',
          hacer: [{ marcar: ['c4'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x10-e8', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2qkb1r/pp2pppp/8/2pp4/3n2n1/6P1/PPP1PPBP/RNBQK2R w KQkq - 0 7',
        objetivo: 'llega', pieza: 'e2', destino: 'e3', solucion: ['e2e3'],
        enunciado: 'Al espejo: tú llevas las blancas. ¡Aprovecha la trampa! Ataca los dos caballos con un peón.',
        explicacion: 'e3 ataca el caballo de d4 y abre tu dama contra el de g4: uno de los dos cae.',
        pistas: {
          'pieza-no-corresponde': 'Usa el peón que está delante de tu rey, en e2.',
          'no-cumple-objetivo': 'El peón de e2 avanza una casilla y abre la columna de tu dama.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: '¿Caes o no caes?',
      ejercicios: [
        {
          id: 'x10-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1b1k2r/ppppqppp/2n5/4P3/1bP2Bn1/5N2/PP1NPPPP/R2QKB1R w KQkq - 7 7',
          objetivo: 'llega', pieza: 'e2', destino: 'e3', solucion: ['e2e3'],
          enunciado: '¿Caes? a3 parece natural, pero cae en la trampa del Budapest. Juega el peón de e.',
          explicacion: 'e3 desarrolla con calma. Con a3?, ...Ngxe5 amenaza axb4 Nd3#, un mate de caballo.',
          pistas: {
            'pieza-no-corresponde': 'Usa el peón que está delante de tu rey, en e2.',
            'no-cumple-objetivo': 'El peón de e2 avanza una casilla.',
          },
        },
        {
          id: 'x10-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnbqk2r/ppp2ppp/3b4/8/2P1n3/5N2/PP2PPPP/RNBQKB1R w KQkq - 0 6',
          objetivo: 'llega', pieza: 'b1', destino: 'd2', solucion: ['b1d2'],
          enunciado: '¿Caes? g3 parece proteger, pero pierde la dama. Cambia el caballo de e4 con el de b1.',
          explicacion: 'Nbd2 deja mejor a las blancas. g3? permite ...Nxf2 y ...Bxg3+ con ventaja negra.',
          pistas: {
            'pieza-no-corresponde': 'El caballo de dama, el que está en b1.',
            'no-cumple-objetivo': 'El caballo de b1 sale a d2 y ataca al caballo negro de e4.',
          },
        },
        {
          id: 'x10-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bqk2r/ppp2ppp/2n5/2PpP3/1b2n3/1QN1P3/PP3PPP/R1B1KBNR w KQkq - 1 8',
          objetivo: 'llega', pieza: 'g1', destino: 'f3', solucion: ['g1f3'],
          enunciado: '¿Caes? Bb5 parece una amenaza, pero termina costándote la dama. Saca el caballo de rey.',
          explicacion: 'Nf3 desarrolla y protege. Con Bb5?, ...Nxc5 y, si comes en b4, ...Nd3+.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el caballo que aún está junto a tu rey, en g1.',
            'no-cumple-objetivo': 'El caballo de g1 salta a f3.',
          },
        },
        {
          id: 'x10-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnbq1b1r/pp2pk2/5np1/2p5/8/8/PPP2PPP/RNBQK2R w KQ - 0 8',
          objetivo: 'captura', destino: 'd8', solucion: ['d1d8'],
          enunciado: 'Al espejo: tú llevas las blancas. La columna d está abierta y la dama rival no tiene protección.',
          explicacion: 'Qxd8 gana la dama: nadie la protege. Sacrificar caballo y alfil antes valió la pena.',
          pistas: {
            'pieza-no-corresponde': 'Usa tu dama, la que está en d1.',
            'no-cumple-objetivo': 'Tu dama sube por la columna d hasta capturar la dama rival.',
          },
        },
        {
          id: 'x10-e9', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnbqk2r/ppp1ppbp/6p1/3p2B1/2PPn3/2N2N2/PP2PPPP/R2QKB1R w KQkq - 4 6',
          objetivo: 'llega', pieza: 'g5', destino: 'f4', solucion: ['g5f4'],
          enunciado: '¿Caes? Tu alfil está atacado y d5 parece regalado. No comas: retira el alfil a f4.',
          explicacion: 'Bf4 deja el juego parejo. Con Nxd5?, ...Nxg5 y ...e6 atacan dos caballos a la vez.',
          pistas: {
            'pieza-no-corresponde': 'Mueve tu alfil, el que está en g5.',
            'no-cumple-objetivo': 'El alfil retrocede por la diagonal hasta f4.',
          },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Conoces cuatro trampas de las Indias! Budapest, Fajarowicz, Nimzoíndia y Grünfeld: gana a los que muerden el cebo.' },
  ],
};
