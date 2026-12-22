// Apertura intermedia 7: Nimzoíndia (1.d4 Nf6 2.c4 e6 3.Nc3 Bb4). El niño lleva las negras (lado 'b'): el alfil de b4 clava el caballo de c3.
// Fuentes (solo jugadas; los textos de Capi son originales), consultadas con tools/explorar-apertura.mjs en los PGN de Eric:
//   - GermanMC, "Nimzo-Indian Defense: Tournament Edition" (Rubinstein 4.e3 O-O 5.Bd3 d5 6.Nf3 c5 7.O-O Nc6 8.a3 Bxc3 9.bxc3 dxc4 10.Bxc4 Qc7;
//     11.Bb2 e5 12.h3 Bf5; 11.Ba2; 11.Bd3 e5 12.Qc2 Re8; 8.cxd5; Clásica 4.Qc2 O-O 5.a3 Bxc3+ 6.Qxc3 b6 7.Bg5 Bb7 8.e3 d6 9.f3 Nbd7 10.Bd3 c5 11.Ne2 Rc8; 7.Nf3).
//   - Ganguly, "Lifetime Repertoires: Nimzo + Semi-Tarrasch, parte 1" (6.a3 Bxc3 7.bxc3 dxc4 8.Bxc4 c5; 6.cxd5 exd5 7.Nge2 Bd6; 5.e4 d5 6.e5 Ne4).
//   - Marin, "Positional Nimzoindian Repertoire, parte 1" y Keetman, "The Fierce Nimzo-Indian" (Clásica 8.f3 h6 9.Bh4 d5; 8.Nh3 h6 9.Bh4 d6).
//   - Ward, "Nimzo-Indian Kasparov Variation" y Emms, "The Nimzo-Indian: Move by Move" (4.Nf3 c5 5.g3 cxd4 6.Nxd4 O-O 7.Bg2 d5 8.Qb3 Bxc3+ 9.Qxc3 e5 10.Nb3 d4 11.Qa5 Qe8 12.O-O Nc6;
//     5.d5 Ne4 6.Bd2 Bxc3 7.bxc3 d6; 5.Bg5 Bxc3+ 6.bxc3 Qa5; 5.a3 Bxc3+ 6.bxc3 Nc6), y Sielecki, "Opening Repertoire: Nimzo and Bogo Indian" (5.Bg5, 5.a3).
// Stockfish (prof. 14) recorrió las tres líneas y todas las variantes: todas las posiciones quedan entre -0,5 y +0,6 (equilibradas): los textos no prometen ventajas.
// Estilo: la Rubinstein y la 4.Nf3 usan peones centrales (...d5, ...c5, ...e5); la Clásica 4.Qc2 lleva el alfil de c8 a b7 (fianchetto).
// Los ejercicios son con las blancas (regla del proyecto): colores volteados (espejo) de la posición real de las negras.

const ESPEJO_CLAVADA = 'r1bqkbnr/pp2pppp/2n5/2pp4/8/4PN2/PPPP1PPP/RNBQKB1R w KQkq - 1 3'; // tras 3.Nc3: Bb4 (aquí Bf1-b5)
const ESPEJO_ANTES_D5 = 'r1bqk1nr/pp3ppp/2nbp3/1Bpp4/8/4PN2/PPPP1PPP/RNBQ1RK1 w kq - 2 5'; // tras 5.Bd3: d5 (aquí d2-d4)
const ESPEJO_ANTES_BXC3 = 'r1bq1rk1/1p3ppp/p1nbpn2/1Bpp4/2PP4/2N1PN2/PP3PPP/R1BQ1RK1 w - - 0 8'; // tras 8.a3: Bxc3 (aquí Bxc6)
const ESPEJO_ANTES_B6 = 'r1b1kbnr/1p2pppp/p1q5/2pp4/8/4PN2/PPPP1PPP/RNBQ1RK1 w kq - 0 6'; // tras 6.Qxc3: b6 (aquí b2-b3)

// Posición real tras 8.a3 (para la explicación del plan de cada bando).
const TRAS_8_A3 = 'r1bq1rk1/pp3ppp/2n1pn2/2pp4/1bPP4/P1NBPN2/1P3PPP/R1BQ1RK1 b - - 0 8';

export default {
  id: 'i07',
  numero: 7,
  titulo: 'Nimzoíndia',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Nimzoíndia',
      texto: 'Tu alfil sale a b4 y clava el caballo de c3. Cambias alfil por caballo, dejas peones doblados al rival y peleas por el centro con tus peones.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'i07-rubinstein',
      titulo: 'Rubinstein: 4.e3 O-O',
      cabecera: 'Nimzoíndia, Sistema Rubinstein · Negras · peones centrales',
      lado: 'b',
      intro: 'La Nimzoíndia es famosa por su plan sencillo: clavas el caballo, lo cambias si hace falta y peleas por el centro con peones. Esta es la línea principal de las blancas con 4.e3.',
      pasos: [
        {
          san: 'd4 Nf6',
          di: 'Las blancas ocupan el centro con d4. Tú sacas el caballo a f6: vigila e4 y d5 y te acerca al enroque.',
          hacer: [{ flecha: ['f6', 'e4'] }, { flecha: ['f6', 'd5'] }],
        },
        {
          san: 'c4 e6',
          di: 'Con c4 tienen más espacio. Tú juegas e6: abres la diagonal del alfil de f8 y dejas listo el golpe d5 en el centro.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }],
        },
        {
          san: 'Nc3 Bb4',
          di: 'Bb4 clava el caballo de c3: mientras el rey blanco siga en e1, el caballo no puede irse sin dejar el rey en jaque. Y ese caballo vigilaba e4.',
          hacer: [{ flecha: ['b4', 'c3'] }, { marcar: ['e4'], tipo: 'zona' }],
        },
        {
          san: 'e3 O-O',
          di: 'e3 abre el camino del alfil de f1. Tú enrocas: tu rey ya está a salvo y tu torre sale de la esquina. Ahora no hay prisa por cambiar el alfil.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'Bd3 d5',
          di: 'El alfil blanco apunta al lado de tu rey. Tú contestas con d5: plantas un peón firme en el centro. Esta es la idea de las negras: peones centrales.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '¿Y si 6.a3?',
              san: 'a3 Bxc3 bxc3 dxc4 Bxc4 c5',
              di: 'Las blancas preguntan al alfil enseguida. Cambias en c3, recoges el peón de c4 y golpeas el centro con c5. Quedas bien.',
            },
            {
              nombre: '¿Y si 6.cxd5?',
              san: 'cxd5 exd5 Nge2 Bd6',
              di: 'Cambian en d5 y tú recapturas con el peón. Después Bd6 retira el alfil a una buena diagonal y lo apunta al lado del rey blanco.',
            },
          ],
        },
        {
          san: 'Nf3 c5',
          di: 'Sale el caballo del rey. Tú presionas d4 con c5: el centro blanco empieza a sentir tu presencia por los dos lados.',
          hacer: [{ flecha: ['c5', 'd4'] }, { flecha: ['d5', 'c4'] }],
        },
        {
          san: 'O-O Nc6',
          di: 'Las blancas enrocan. Tu caballo sale a c6 y presiona también d4. Cada pieza tuya apunta al centro.',
          hacer: [{ flecha: ['c6', 'd4'] }],
          variantes: [
            {
              nombre: '¿Y si 8.cxd5?',
              san: 'cxd5 exd5 dxc5 Bxc5',
              di: 'Las blancas cambian peones y te piden una decisión. Recapturas con el peón y, tras dxc5, tu alfil recupera el peón de c5 con buen juego.',
            },
          ],
        },
        {
          san: 'a3 Bxc3',
          di: 'a3 pregunta al alfil: ¿te vas o cambias? Cambia tu alfil por el caballo de c3. Cedes la pareja de alfiles, pero vas a dañar la estructura de peones blanca.',
          hacer: [{ flecha: ['b4', 'c3'] }, { marcar: ['a3'], tipo: 'zona' }],
        },
        {
          san: 'bxc3 dxc4',
          di: 'Las blancas recapturan con el peón de b y quedan con peones doblados: c3 y c4. Tú te comes el peón de c4: ahora las blancas deben recuperarlo.',
          hacer: [{ marcar: ['c3', 'c4'], tipo: 'x' }],
        },
        {
          san: 'Bxc4 Qc7',
          di: 'El alfil recupera el peón. Tú juegas Qc7: la dama apoya el golpe e5 y deja libre d8 para tu torre. Así preparas tu centro.',
          hacer: [{ flecha: ['c7', 'e5'] }],
          variantes: [
            {
              nombre: '¿Y si 11.Ba2?',
              san: 'Ba2 e5 h3 Bf5',
              di: 'El alfil se retira a a2 y sigue mirando a f7. Tú juegas e5 y sacas tu alfil de c8 a f5, que antes estaba encerrado.',
            },
            {
              nombre: '¿Y si 11.Bd3?',
              san: 'Bd3 e5 Qc2 Re8',
              di: 'Otra retirada del alfil. Tú sigues con e5 y pones la torre en e8: presionas el centro y te preparas para cambiar en d4.',
            },
          ],
        },
        {
          san: 'Bb2 e5',
          di: 'El alfil blanco sale a b2 y mira al centro, aunque su peón de c3 le tapa el paso. Tú juegas e5: tu peón ocupa el centro y tus piezas lo apoyan. ¡Pelea por el centro!',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }, { marcar: ['c3'], tipo: 'zona' }],
        },
        {
          san: 'h3 Bf5',
          di: 'h3 da aire al rey. Tú sacas el alfil de c8 a f5: lo habías tenido encerrado detrás de tus peones. Ahora todas tus piezas están en juego.',
          hacer: [{ flecha: ['c8', 'f5'] }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i07-clasica',
      titulo: 'Clásica: 4.Qc2 O-O',
      cabecera: 'Nimzoíndia, Variante Clásica · Negras · fianchetto',
      lado: 'b',
      intro: 'Con 4.Qc2 las blancas protegen c3 para recapturar con la dama y no tener peones doblados. Tú cambiarás el alfil igual, y sacarás el otro alfil por b7.',
      pasos: [
        {
          san: 'd4 Nf6 c4 e6',
          di: 'Igual que antes: caballo a f6 y peón a e6. Las blancas ocupan el centro y tú esperas con piezas y peones listos.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }],
        },
        {
          san: 'Nc3 Bb4',
          di: 'Tu alfil clava el caballo de c3. Es la jugada que da nombre a la Nimzoíndia.',
          hacer: [{ flecha: ['b4', 'c3'] }],
        },
        {
          san: 'Qc2 O-O',
          di: 'La dama blanca se pone en c2: así podrá recapturar en c3 con la dama y no con el peón. Tú enrocas con calma.',
          hacer: [{ marcar: ['c2'], tipo: 'zona' }],
          variantes: [
            {
              nombre: '¿Y si 5.e4?',
              san: 'e4 d5 e5 Ne4',
              di: 'Las blancas avanzan en el centro. Tú pegas en d5 y, con e5, tu caballo salta a e4: te instalas en una casilla muy cómoda.',
            },
          ],
        },
        {
          san: 'a3 Bxc3+',
          di: 'a3 pregunta al alfil y tú cambias en c3, con jaque. Entregas la pareja de alfiles: es el precio de esta línea.',
          hacer: [{ flecha: ['b4', 'c3'] }],
        },
        {
          san: 'Qxc3 b6',
          di: 'La dama recaptura y las blancas tienen una estructura sana. Tú juegas b6: preparas sacar el alfil de c8 a b7, a la gran diagonal.',
          hacer: [{ marcar: ['b6'], tipo: 'sol' }, { flecha: ['c8', 'b7'] }],
          variantes: [
            {
              nombre: '¿Y si 7.Nf3?',
              san: 'Nf3 Bb7 e3 d6',
              di: 'Las blancas sacan el caballo antes. Tú juegas Bb7 y d6: el alfil vigila e4, y el peón de d6 protege tu centro. Posición equilibrada.',
            },
          ],
        },
        {
          san: 'Bg5 Bb7',
          di: 'Bg5 clava tu caballo de f6 contra la dama. Tú sacas el alfil a b7: queda en la gran diagonal, mirando a e4 y al centro.',
          hacer: [{ flecha: ['g5', 'f6'] }, { flecha: ['b7', 'e4'] }],
          variantes: [
            {
              nombre: '¿Y si 8.f3?',
              san: 'f3 h6 Bh4 d5',
              di: 'Las blancas preparan e4 con f3. Tú preguntas al alfil con h6 y, cuando se retire, juegas d5: te adelantas y ocupas el centro antes que ellas.',
            },
            {
              nombre: '¿Y si 8.Nh3?',
              san: 'Nh3 h6 Bh4 d6',
              di: 'El caballo busca f2. Tú vuelves a preguntar con h6 y luego d6 refuerza e5, otra casilla del centro. Es una posición tranquila.',
            },
          ],
        },
        {
          san: 'e3 d6',
          di: 'Las blancas se preparan para abrir con f3 y e4. Tú juegas d6: apoyas e5 y dejas libre el camino al caballo de b8.',
          hacer: [{ marcar: ['d6'], tipo: 'sol' }],
        },
        {
          san: 'f3 Nbd7',
          di: 'f3 prepara e4. El caballo de b8 sale a d7 para vigilar e5 y también c5 y f6. Todas las piezas tuyas están contra el centro.',
          hacer: [{ flecha: ['d7', 'e5'] }],
        },
        {
          san: 'Bd3 c5',
          di: 'El alfil blanco sale a d3. Tú juegas c5, el golpe contra el peón de d4: tu alfil y tus peones van a por el centro.',
          hacer: [{ flecha: ['c5', 'd4'] }],
        },
        {
          san: 'Ne2 Rc8',
          di: 'Con el caballo en e2 el peón de d4 recibe apoyo. Tú pones la torre en c8, en la columna c, lista para cuando se abra con ...cxd4.',
          hacer: [{ marcar: ['c8', 'c7', 'c6'], tipo: 'pista' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i07-nf3',
      titulo: 'Variante 4.Nf3 c5',
      cabecera: 'Nimzoíndia, Variante 4.Nf3 · Negras · peones centrales',
      lado: 'b',
      intro: 'Con 4.Nf3 las blancas sacan el caballo antes de decidir. Tú respondes con c5 y presionas d4 enseguida. Es una línea moderna y muy activa para las negras.',
      pasos: [
        {
          san: 'd4 Nf6 c4 e6 Nc3 Bb4',
          di: 'Comienzo ya conocido de la Nimzoíndia: caballo a f6, e6 y alfil que clava el caballo de c3.',
          hacer: [{ flecha: ['b4', 'c3'] }],
        },
        {
          san: 'Nf3 c5',
          di: 'Las blancas sacan el caballo. Tú juegas c5 de inmediato: atacas el peón de d4 y abres el juego antes de que las blancas jueguen e3.',
          hacer: [{ marcar: ['c5'], tipo: 'sol' }, { flecha: ['c5', 'd4'] }],
          variantes: [
            {
              nombre: '¿Y si 5.d5?',
              san: 'd5 Ne4 Bd2 Bxc3 bxc3 d6',
              di: 'Las blancas avanzan. Tu caballo salta a e4, cambias el alfil en c3 y juegas d6: tu caballo queda firme en e4, muy bien puesto.',
            },
            {
              nombre: '¿Y si 5.Bg5?',
              san: 'Bg5 Bxc3+ bxc3 Qa5',
              di: 'Cambias el alfil por el caballo y dejas peones doblados a las blancas. Con Qa5 presionas el peón de c3 y aprietas el centro.',
            },
            {
              nombre: '¿Y si 5.a3?',
              san: 'a3 Bxc3+ bxc3 Nc6',
              di: 'Cambias el alfil enseguida. Tras bxc3, sacas el caballo a c6 y presionas el centro. Las blancas quedan con peones doblados.',
            },
          ],
        },
        {
          san: 'g3 cxd4',
          di: 'Las blancas preparan el fianchetto con g3. Tú capturas en d4: las blancas tendrán que recapturar con el caballo y ya no tendrán un peón en el centro.',
          hacer: [{ flecha: ['c5', 'd4'] }],
        },
        {
          san: 'Nxd4 O-O',
          di: 'El caballo blanco recapturó en d4. Tú enrocas: tu rey está a salvo y tu torre apunta al centro.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'Bg2 d5',
          di: 'El alfil blanco apunta a la gran diagonal. Tú juegas d5: un peón firme en el centro que frena al alfil de g2 y apoya a tus piezas.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'Qb3 Bxc3+',
          di: 'La dama ataca tu alfil de b4 y apoya al peón de c4, que presiona d5. Tú cambias el alfil en c3 con jaque: sales de la amenaza y haces lo que querías.',
          hacer: [{ flecha: ['b3', 'b4'] }, { flecha: ['b4', 'c3'] }],
        },
        {
          san: 'Qxc3 e5',
          di: 'La dama recaptura. Tú empujas e5: atacas el caballo de d4 y construyes un centro con dos peones, d5 y e5.',
          hacer: [{ marcar: ['d5', 'e5'], tipo: 'sol' }, { flecha: ['e5', 'd4'] }],
        },
        {
          san: 'Nb3 d4',
          di: 'El caballo se retira y tú sigues: d4 ataca a la dama. Tus peones centrales avanzan y ganan espacio mientras las blancas se defienden.',
          hacer: [{ flecha: ['d4', 'c3'] }],
        },
        {
          san: 'Qa5 Qe8',
          di: 'La dama blanca ataca tu peón de e5. Tú juegas Qe8: proteges e5 desde atrás y esquivas el cambio de damas. Una jugada tranquila y firme.',
          hacer: [{ flecha: ['e8', 'e5'] }],
        },
        {
          san: 'O-O Nc6',
          di: 'Las blancas enrocan. Tu caballo sale a c6: protege e5, ataca la dama blanca y completa tu desarrollo. Tienes un centro de peones fuerte.',
          hacer: [{ marcar: ['d4', 'e5'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'explicacion',
      fen: TRAS_8_A3,
      modo: 'suelta',
      pasos: [
        { di: 'Tu alfil de b4 aprieta al caballo de c3, que vigila e4.', hacer: [{ marcar: ['b4'], tipo: 'sol' }, { flecha: ['b4', 'c3'] }] },
        { di: 'Con a3, las blancas le preguntan: ¿te vas o cambias?', hacer: [{ limpiar: true }, { marcar: ['a3'], tipo: 'zona' }] },
        { di: 'Tú cambias: tu alfil se come el caballo.', hacer: [{ limpiar: true }, { mover: ['b4', 'c3'] }] },
        { di: 'Las blancas recapturan con el peón de b.', hacer: [{ mover: ['b2', 'c3'] }] },
        { di: 'Cedes la pareja de alfiles, pero ellas quedan con peones doblados: c3 y c4.', hacer: [{ marcar: ['c3', 'c4'], tipo: 'x' }] },
        { di: 'Tu plan: atacar c4 con dxc4 y construir el centro con e5.', hacer: [{ limpiar: true }, { flecha: ['d5', 'c4'] }, { marcar: ['c3'], tipo: 'x' }] },
        { di: 'El plan blanco: abrir el juego con e4 y usar sus dos alfiles.', hacer: [{ limpiar: true }, { flecha: ['e3', 'e4'] }, { marcar: ['c1', 'd3'], tipo: 'zona' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'i07-e1', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_CLAVADA,
        objetivo: 'llega', pieza: 'f1', destino: 'b5', solucion: ['f1b5'],
        enunciado: 'Al espejo: la clavada de la Nimzoíndia. Saca el alfil a la casilla que aprieta al caballo.',
        explicacion: 'Bb4 (b5 aquí) clava el caballo contra el rey.',
        pistas: {
          'pieza-no-corresponde': 'Usa el alfil y busca la casilla frente al caballo clavado.',
          'no-cumple-objetivo': 'Busca la diagonal que pasa por el caballo y llega hasta el rey.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Ideas de la Nimzoíndia',
      ejercicios: [
        {
          id: 'i07-e2', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_D5,
          objetivo: 'llega', pieza: 'd2', destino: 'd4', solucion: ['d2d4'],
          enunciado: 'Al espejo: planta un peón firme en el centro y avanza dos casillas el peón de d.',
          explicacion: 'd5 en la partida real: el peón central de las negras.',
          pistas: { 'no-cumple-objetivo': 'El peón de d se planta en el centro con un salto de dos casillas.' },
        },
        {
          id: 'i07-e3', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_BXC3,
          objetivo: 'captura', destino: 'c6', solucion: ['b5c6'],
          enunciado: 'Al espejo: las negras preguntaron con a6. Responde cambiando alfil por caballo.',
          explicacion: 'Bxc6 (Bxc3 en la partida real) deja peones doblados al rival.',
          pistas: { 'no-cumple-objetivo': 'Tu alfil puede comerse el caballo que estaba apretando.' },
        },
        {
          id: 'i07-e4', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_B6,
          objetivo: 'llega', pieza: 'b2', destino: 'b3', solucion: ['b2b3'],
          enunciado: 'Al espejo: prepara el alfil en la gran diagonal y avanza un paso el peón de b.',
          explicacion: 'b6 en la partida real: el alfil sale a b7.',
          pistas: { 'no-cumple-objetivo': 'Un paso del peón de b abre el camino al alfil.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la Nimzoíndia! Clavas el caballo, lo cambias cuando haga falta y peleas por el centro con peones.' },
  ],
};
