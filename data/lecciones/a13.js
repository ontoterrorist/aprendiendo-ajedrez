// Apertura básica 13: Ruy López (blancas). 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 d6 8.c3 O-O 9.h3 Re8 10.d4 Bb7
// Estilo: peones centrales. Una sola línea principal con cuatro variantes: Berlinesa (3…Nf6), Cambio (4.Bxc6), Abierta (5…Nxe4) y Marshall (7…O-O).
// Fuentes PGN de Eric (solo jugadas, los comentarios son de Capi): cursos "Short & Sweet: Logozar's 1.e4 repertoire" (línea principal hasta 13…Nbd7,
// aquí recortada en 10…Bb7), "Short & Sweet: The Ruy Lopez" y "GermanMC - Ruy Lopez - Masterclass Edition" (Abierta, Berlinesa),
// "Psilohead - Ruy Lopez common lines" (Cambio 4.Bxc6 dxc6 5.O-O Qd6 6.b3 Ne7 7.d3 f6) y "Short and Sweet: Jan Gustafsson's 1. e4 e5" (Marshall).
// Cada jugada de la línea y de las variantes se buscó con tools/explorar-apertura.mjs.
// Stockfish (prof. 16): la línea principal termina en +0,40 para las blancas (ventaja mínima normal); la variante del Cambio en -0,30 y la Abierta en +0,32,
// es decir, posiciones parejas. Por eso el texto no afirma que nadie "gana": solo dice que las posiciones son sanas para ambos bandos.
// Recorte: la línea principal sigue en las fuentes hasta 13.Nf1; aquí se corta en la jugada 10 para no pasar de 10 jugadas por bando.

const FEN_ANTES_BA4 = 'r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4';
const FEN_ANTES_C3 = 'r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQR1K1 w kq - 0 8';

export default {
  id: 'a13',
  numero: 13,
  titulo: 'Ruy López',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Ruy López',
      texto: 'La apertura española: tu alfil presiona al caballo que defiende e5 y el juego es de paciencia. Con blancas.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a13-principal',
      titulo: 'Ruy López: la línea principal',
      cabecera: 'Ruy López · Variante cerrada · con blancas · peones centrales',
      lado: 'w',
      intro: 'La Ruy López sale de 1.e4 e5. Tu alfil ataca al caballo de c6, que defiende el peón de e5. No es un ataque rápido: es un plan largo y firme. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 e5 Nf3',
          di: 'Abres con e4 y las negras contestan e5. Tu caballo sale a f3 y ataca el peón de e5: sacas una pieza y presionas al mismo tiempo.',
          hacer: [{ marcar: ['e4', 'e5'], tipo: 'zona' }, { flecha: ['f3', 'e5'] }],
        },
        {
          san: 'Nc6 Bb5',
          di: 'El caballo negro defiende e5. Tu alfil sale a b5 y presiona a ese caballo defensor. Así nace la Ruy López, la apertura española.',
          hacer: [{ flecha: ['b5', 'c6'] }, { marcar: ['e5'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: '¿Y si 3…Nf6? (Berlinesa)',
              san: 'Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8',
              di: 'Es la Defensa Berlinesa: se cambian las damas muy pronto y el rey negro se queda en el centro. Es muy sólida y tiene su propia lección.',
            },
          ],
        },
        {
          san: 'a6',
          di: 'Con a6 las negras le preguntan al alfil qué piensa hacer: ¿cambia o se retira? Tú puedes hacer cualquiera de las dos cosas.',
          hacer: [{ flecha: ['a6', 'b5'] }],
          variantes: [
            {
              nombre: '¿Y si 4.Bxc6? (Cambio)',
              san: 'Bxc6 dxc6 O-O Qd6 b3 Ne7 d3 f6',
              di: 'Cambias el alfil por el caballo y las negras quedan con peones doblados en la columna c. Es una idea tranquila, con juego parejo para ambos.',
            },
          ],
        },
        {
          san: 'Ba4 Nf6 O-O',
          di: 'Te retiras a a4 y sigues presionando. Las negras atacan e4 con Nf6; tú enrocas: rey a salvo y torre libre. Primero la seguridad, después el ataque.',
          hacer: [{ marcar: ['g1', 'f1'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '¿Y si 5…Nxe4? (Abierta)',
              san: 'Nxe4 d4 b5 Bb3 d5 dxe5 Be6',
              di: 'Las negras se comen e4 y el juego se abre: piezas por todas partes y mucha acción. Es la Ruy López abierta, con su propia lección.',
            },
          ],
        },
        {
          san: 'Be7 Re1',
          di: 'Las negras preparan su enroque con Be7. Tu torre se va a e1: defiende el peón de e4 y apunta al centro, donde pasará lo importante.',
          hacer: [{ flecha: ['e1', 'e4'] }],
        },
        {
          san: 'b5 Bb3',
          di: 'b5 echa al alfil de a4. Lo llevas a b3: sigue apuntando a f7 por la diagonal y está fuera de peligro. Es una retirada, no una derrota.',
          hacer: [{ flecha: ['b3', 'f7'] }],
          variantes: [
            {
              nombre: '¿Y si 7…O-O? (Marshall)',
              san: 'O-O c3 d5 exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6',
              di: 'Las negras ofrecen un peón a cambio de ataque. Se llama gambito Marshall, y tiene su propia lección en la zona avanzada.',
            },
          ],
        },
        {
          san: 'd6 c3',
          di: 'Con d6 las negras refuerzan e5. Tú juegas c3: prepara d4, para tener dos peones en el centro, y le da al alfil una casilla de huida, c2.',
          hacer: [{ marcar: ['c3', 'e4'], tipo: 'sol' }, { flecha: ['c3', 'd4'] }],
        },
        {
          san: 'O-O h3',
          di: 'Las negras enrocan. h3 es una jugada de prevención: le quita la casilla g4 al alfil negro para que no clave tu caballo de f3.',
          hacer: [{ marcar: ['g4'], tipo: 'x' }],
        },
        {
          san: 'Re8 d4',
          di: 'La torre negra apoya e5 desde e8. Tú avanzas d4 y plantas dos peones juntos en el centro, e4 y d4: ya tienes lo que buscabas.',
          hacer: [{ marcar: ['d4', 'e4'], tipo: 'zona' }],
        },
        {
          san: 'Bb7',
          di: 'El alfil negro sale a b7 y mira hacia e4. Las dos partes tienen sus piezas listas: ahora vienen las maniobras con paciencia, sin prisa.',
          hacer: [{ flecha: ['b7', 'e4'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a13-e1', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_BA4,
        objetivo: 'llega', pieza: 'b5', destino: 'a4', solucion: ['b5a4'],
        enunciado: 'Las negras jugaron a6 y le preguntan a tu alfil qué hará. Retíralo a a4.',
        explicacion: 'Ba4 mantiene la presión sobre el caballo de c6 y el alfil sigue a salvo.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el alfil de b5, el que presiona al caballo.',
          'no-cumple-objetivo': 'El alfil retrocede un paso por la diagonal, hasta la casilla a4.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a13-e2', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_C3,
        objetivo: 'llega', pieza: 'c2', destino: 'c3', solucion: ['c2c3'],
        enunciado: 'Prepara d4 y dale una casilla de huida a tu alfil: avanza un paso el peón de c.',
        explicacion: 'c3 prepara d4 y deja c2 libre para el alfil.',
        pistas: {
          'pieza-no-corresponde': 'Usa el peón de la columna c, junto a tu dama.',
          'no-cumple-objetivo': 'El peón de c2 avanza un solo paso.',
        },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la Ruy López! Presiona al caballo, enroca y arma tu centro con calma.' },
  ],
};
