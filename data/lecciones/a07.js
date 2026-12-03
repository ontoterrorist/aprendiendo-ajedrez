// Apertura 7: Defensa Francesa (básica, con negras · peones centrales).
// Línea principal: 1.e4 e6 2.d4 d5 3.Nc3 Nf6 4.Bg5 Be7 5.e5 Nfd7 6.Bxe7 Qxe7 7.f4 O-O 8.Nf3 c5 9.Qd2 Nc6 10.dxc5 Nxc5.
// Fuentes PGN de Eric (explorador): cursos de la Defensa Francesa (Starting Out – The French; Short & Sweet – The French Defense;
// The Classical French – Move by Move; Play the French). Cada jugada de la línea principal y de las variantes figura ahí
// (la línea principal con 7…O-O 8.Nf3 c5 9.Qd2 Nc6 10.dxc5 Nxc5 aparece en dos cursos; 3.Nd2 c5, 3.e5 c5 y 3.exd5 exd5 tienen cientos de líneas).
// Stockfish (prof. 18): 8…c5 es la mejor jugada de la posición (+0,5 para las blancas, es decir, igualdad práctica);
// tras 10…Nxc5 la posición queda igualada (+0,2). Nc3 en el ejercicio 2 es la mejor jugada (empata con a3).
// El niño lleva las negras (lado 'b'); los ejercicios usan la posición volteada (colores y filas invertidos) para que muevan las blancas.
// Las explicaciones son de Capi (originales, CC BY 4.0).

// Tras 7…O-O 8.Nf3, con colores volteados: aquí c4 equivale al 8…c5 de las negras.
const ESPEJO_ANTES_DE_C5 = 'r2qkb1r/ppp3pp/2n2n2/3p1p2/3Pp3/4P3/PPPNQPPP/RNB2RK1 w kq - 2 8';
// Tras 9.Qd2, con colores volteados: aquí Nc3 equivale al 9…Nc6 de las negras.
const ESPEJO_ANTES_DE_NC6 = 'r3kb1r/pppq2pp/2n2n2/3p1p2/2PPp3/4P3/PP1NQPPP/RNB2RK1 w kq - 1 9';

export default {
  id: 'a07',
  numero: 7,
  titulo: 'Defensa Francesa',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Defensa Francesa',
      texto: 'Una muralla de peones en el centro y un golpe con ...c5 para romperla. Firme y con plan.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a07-francesa',
      titulo: 'Defensa Francesa: variante Clásica',
      cabecera: 'Defensa Francesa · variante Clásica 4.Bg5 · Negras · peones centrales',
      lado: 'b',
      intro: 'Tú llevas las negras. La Francesa levanta una cadena de peones (e6 y d5) y después la rompe con ...c5. Es una defensa sólida, con plan claro. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 e6',
          di: 'Las blancas abren con e4. Tú contestas e6: así preparas d5 para pelear por el centro, y tu peón de e6 queda protegido por el peón de f7.',
          hacer: [{ marcar: ['e6'], tipo: 'zona' }, { flecha: ['e6', 'd5'] }],
        },
        {
          san: 'd4 d5',
          di: 'Las blancas toman más centro con d4 y tú plantas d5, que ataca el peón de e4. Ahora tus peones de e6 y d5 se apoyan: ¡nace la cadena de la Francesa!',
          hacer: [{ marcar: ['e6', 'd5'], tipo: 'sol' }, { flecha: ['d5', 'e4'] }],
          variantes: [
            {
              nombre: '¿Y si 3.Nd2? (Tarrasch)',
              san: 'Nd2 c5 exd5 exd5 Ngf3 Nc6 Bb5 Bd6',
              di: 'El caballo defiende e4 sin clavarse. Tú atacas el centro con c5; si las blancas cambian en d5, recapturas con el peón y sacas piezas rápido: caballo a c6 y alfil a d6.',
            },
            {
              nombre: '¿Y si 3.e5? (Avance)',
              san: 'e5 c5 c3 Nc6 Nf3 Qb6',
              di: 'Las blancas avanzan y cierran el centro. Tú golpeas la base de su cadena (d4) con c5, sacas el caballo a c6 y pones la dama en b6 para presionar d4 y b2.',
            },
            {
              nombre: '¿Y si 3.exd5? (Cambio)',
              san: 'exd5 exd5 Bd3 Nc6 c3 Bd6',
              di: 'Cambian peones y el centro se abre: queda un juego simétrico. Tú sacas piezas con calma (Nc6, Bd6) y las blancas las suyas. Aquí gana quien juegue mejor, no quien memorice más.',
            },
          ],
        },
        {
          san: 'Nc3 Nf6',
          di: 'Nc3 defiende e4 y aumenta la presión. Tú sacas el caballo a f6, que también ataca e4. Ya hay dos piezas atacando ese peón: ¡las blancas deben hacer algo!',
          hacer: [{ flecha: ['c3', 'e4'] }, { flecha: ['f6', 'e4'] }],
        },
        {
          san: 'Bg5 Be7',
          di: 'El alfil blanco clava tu caballo de f6 contra la dama. Tú contestas con Be7: rompes la clavada y preparas el enroque.',
          hacer: [{ flecha: ['g5', 'f6'] }, { marcar: ['e7'], tipo: 'luz' }],
        },
        {
          san: 'e5 Nfd7',
          di: 'e5 le quita su casilla a tu caballo y cierra el centro. Tú lo retiras a d7: desde allí vigila e5 y c5. Los peones blancos de d4 y e5 forman una cadena rival.',
          hacer: [{ marcar: ['d4', 'e5'], tipo: 'objetivo' }, { flecha: ['d7', 'e5'] }],
        },
        {
          san: 'Bxe7 Qxe7',
          di: 'Cambio de alfiles. Recapturas con la dama, que queda bien puesta en e7. Ojo: tu alfil de c8 está encerrado detrás de tu peón de e6. Es el punto flojo de la Francesa.',
          hacer: [{ marcar: ['c8'], tipo: 'pista' }, { marcar: ['e6'], tipo: 'zona' }],
        },
        {
          san: 'f4 O-O',
          di: 'Con f4 las blancas defienden su peón de e5 y toman espacio. Tú enrocas: rey a salvo y torre libre. Ahora toca atacar la cadena blanca por la base.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'Nf3 c5',
          di: '¡La ruptura! c5 golpea la base de la cadena blanca (d4). Es la jugada que da vida a la Francesa. Para Stockfish, 8…c5 es la mejor opción de las negras.',
          hacer: [{ flecha: ['c5', 'd4'] }, { marcar: ['d4'], tipo: 'objetivo' }],
        },
        {
          san: 'Qd2 Nc6',
          di: 'Sacas el caballo a c6 y presionas aún más el peón de d4: ahora lo atacan c5 y c6. Ese peón blanco está bajo mucha presión.',
          hacer: [{ flecha: ['c6', 'd4'] }, { flecha: ['c5', 'd4'] }],
        },
        {
          san: 'dxc5 Nxc5',
          di: 'Las blancas cambian en c5 y tú recapturas con el caballo de d7, que ahora es una pieza activa. Posición igualada, con tu juego fluido y planes claros.',
          hacer: [{ marcar: ['c5'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a07-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: ESPEJO_ANTES_DE_C5,
        objetivo: 'llega', pieza: 'c2', destino: 'c4', solucion: ['c2c4'],
        enunciado: 'La Francesa, vista al revés. Tienes una cadena de peones en el centro. ¡Golpea su base con tu peón de c!',
        explicacion: 'c4 es la ruptura de la Francesa: ataca la base de la cadena rival. Con las negras sería ...c5.',
        pistas: { 'no-cumple-objetivo': 'Avanza dos casillas el peón de c2. Ataca el peón de d5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a07-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: ESPEJO_ANTES_DE_NC6,
        objetivo: 'llega', pieza: 'b1', destino: 'c3', solucion: ['b1c3'],
        enunciado: 'Ya golpeaste con c4. Ahora suma otra pieza a la presión sobre el peón de d5: saca tu caballo de b1.',
        explicacion: 'Nc3 ataca d5 junto al peón de c4. Con las negras sería ...Nc6, presionando d4.',
        pistas: { 'no-cumple-objetivo': 'Tu caballo de b1 salta a c3, desde donde mira al peón de d5.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la Francesa! Cadena de peones, enroque y ruptura con ...c5.' },
  ],
};
