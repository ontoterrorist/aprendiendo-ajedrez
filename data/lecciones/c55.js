// Partida clásica 55: Alekhine – Marshall, Baden-Baden 1925, 1-0 en 30 jugadas (PGN: Event "Baden-Baden", Date 1925, ECO D06, anotada por Lorin D'Costa). Gambito de Dama con enroques opuestos.
// SUSTITUCIÓN: el encargo era Alekhine – Vidmar, Nottingham 1936. En los PGN de Eric no hay ninguna Alekhine–Vidmar de Nottingham 1936: la única de 1936 es de
// "Hastings" (Nigel Davies, "The Rules of Winning Chess", 135 semijugadas), con cabecera dudosa (evento Hastings, sin fecha ni ronda, y el archivo es un libro de ejemplos) y muy larga.
// Por eso uso esta Alekhine–Marshall (Baden-Baden 1925): tiene cabecera clara, 1-0, y una idea que un niño recuerda: dos peones (el de f y el de e) corren hacia
// la octava fila y uno corona dama con jaque.
// Fuente de las jugadas: PGN de Eric, Everyman e-books / Lorin d,Costa / "Who Dares Wins! - Attacking the King on Opposite Sides [Everyman 2010] - D'costa Lorin.pgn" (59 semijugadas).
// La fuente termina en 30.e8=Q+; no declaro `final` (la partida no termina en mate en la fuente). Variante final comprobada con Stockfish: 30...Qxe8 31.Bxd5+ Bxd5 32.Rxe8#.
// Comprobado con Stockfish (prof. 18): 20...Nd5 es un error (la mejor era 20...Qf8, +1,7; con Nd5 sube a +5,7); 21.f6 es la mejor (+5,6, lo siguiente +0,3);
// 26.e6 es la mejor (+7,0 contra +3,9); 30.e8=Q+ lleva a mate en 3.
// Lleva el color del ganador: blancas (lado 'w'). Los textos de Capi son originales (CC BY 4.0).

export default {
  id: 'c55',
  numero: 55,
  titulo: 'Alekhine – Marshall',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Alekhine – Marshall',
      texto: 'Baden-Baden, 1925. Un peón que corre hasta coronar dama con jaque.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c55-linea',
      titulo: 'Los peones que corren',
      cabecera: 'Alekhine – Marshall · Baden-Baden, 1925',
      lado: 'w',
      intro: 'En Baden-Baden 1925, Alexander Alekhine jugó con blancas contra Frank Marshall y ganó. Con los reyes en lados opuestos, los peones corren al ataque. Vemos las 30 jugadas de la fuente, hasta la coronación.',
      pasos: [
        {
          san: 'd4 d5 c4 Nf6',
          di: 'Alekhine abre con d4 y c4: es el Gambito de Dama, que ofrece un peón para dominar el centro. Marshall contesta con d5 y saca el caballo.',
        },
        {
          san: 'cxd5 Nxd5 e4 Nf6',
          di: 'Se cambia un peón en d5. Alekhine empuja e4, que ataca al caballo y forma un centro grande. El caballo vuelve a f6.',
        },
        {
          san: 'Bd3 e5 dxe5 Ng4',
          di: 'El alfil sale a d3. Marshall ataca el centro con e5; Alekhine toma, y el caballo negro sale a g4 para recuperar el peón.',
        },
        {
          san: 'Nf3 Nc6 Bg5 Be7',
          di: 'Nf3 protege el peón de e5, que el caballo de c6 también ataca. Bg5 ataca la dama y Marshall la protege con Be7.',
        },
        {
          san: 'Bxe7 Qxe7 Nc3 Ncxe5',
          di: 'Se cambian los alfiles. Alekhine saca su caballo a c3 y el caballo negro de c6 toma el peón de e5.',
        },
        {
          san: 'Nxe5 Qxe5 h3 Nf6',
          di: 'Cambio de caballos: la dama negra toma en e5 y queda en el centro. h3 echa al caballo de g4, que vuelve a f6.',
        },
        {
          san: 'Qd2 Bd7 Qe3 Bc6',
          di: 'La dama blanca se acerca a la negra, y Marshall pone su alfil en c6, en la diagonal larga.',
        },
        {
          san: 'O-O-O O-O f4 Qe6',
          di: 'Alekhine enroca largo y Marshall enroca corto: con los reyes en lados distintos, cada uno ataca con sus peones. f4 ataca la dama, que se va a e6.',
          hacer: [{ flecha: ['f2', 'f4'] }],
        },
        {
          san: 'e5 Rfe8 Rhe1 Rad8',
          di: 'e5 avanza y ataca al caballo de f6. Las torres ocupan las columnas abiertas: Alekhine en e1 y Marshall en e8 y d8.',
        },
        {
          san: 'f5 Qe7',
          di: '¡f5! Otro peón blanco avanza y ataca la dama de e6, que se va a e7. Los peones se acercan al rey negro.',
          hacer: [{ flecha: ['f4', 'f5'] }],
        },
        {
          san: 'Qg5',
          di: 'Qg5 ataca el caballo de f6, que está justo delante de la dama de e7. Ahora Marshall tiene que elegir bien su jugada.',
          variantes: [
            {
              nombre: 'Mejor era Qf8',
              san: 'Qf8 Qh4',
              di: 'Con Qf8 las blancas siguen algo mejor (unos 1,7 peones), pero nada decidido. Marshall jugó otra cosa, y todo se hundió.',
            },
          ],
        },
        {
          san: 'Nd5 f6',
          di: 'Nd5 fue un error. ¡f6! El peón ataca la dama y rompe el escudo del rey negro.',
          hacer: [{ flecha: ['f5', 'f6'] }],
        },
        {
          san: 'Qf8 Bc4',
          di: 'La dama se retira a f8. El alfil de Alekhine va a c4 y ataca el caballo de d5.',
        },
        {
          san: 'Nxc3 Rxd8',
          di: 'El caballo negro se come el caballo de c3. Alekhine toma la torre de d8.',
        },
        {
          san: 'Rxd8 fxg7',
          di: 'Marshall recupera la torre. Pero el peón toma en g7 y ataca la dama de f8: el rey negro casi no tiene defensas.',
          hacer: [{ marcar: ['g7'], tipo: 'sol' }],
        },
        {
          san: 'Nxa2+ Kb1',
          di: 'El caballo negro da jaque desde a2, y el rey blanco se va a b1: allí ataca al caballo.',
        },
        {
          san: 'Qe8 e6',
          di: 'La dama negra escapa a e8. Alekhine empuja e6: su peón de e está a dos pasos de coronar.',
          hacer: [{ flecha: ['e5', 'e6'] }, { marcar: ['e8'], tipo: 'objetivo' }],
        },
        {
          san: 'Be4+ Ka1',
          di: 'El alfil negro da jaque desde e4 y el rey blanco se esconde en a1.',
        },
        {
          san: 'f5 e7+',
          di: '¡e7+! El peón da jaque descubierto: el alfil de c4 queda libre y apunta al rey negro. Además, el peón está a un paso de coronar.',
          hacer: [{ flecha: ['e6', 'e7'] }],
        },
        {
          san: 'Rd5 Qf6',
          di: 'La torre negra tapa el jaque en d5. Alekhine trae su dama a f6: el rey negro está rodeado.',
        },
        {
          san: 'Qf7 e8=Q+',
          di: '¡e8=Q+! El peón corona dama con jaque. Según Stockfish, las blancas ganan: es mate en tres. Esta es la última jugada de la fuente.',
          hacer: [{ marcar: ['e8'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: 'Si toman la dama nueva',
              san: 'Qxe8 Bxd5+ Bxd5 Rxe8#',
              di: 'Si la dama negra toma en e8, el alfil da jaque en d5, y después la torre toma en e8: ¡jaque mate!',
            },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c55-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '3rr1k1/ppp1qppp/2b5/3nPPQ1/8/2NB3P/PP4P1/2KRR3 w - - 3 21',
        objetivo: 'llega', pieza: 'f5', destino: 'f6', solucion: ['f5f6'],
        enunciado: 'Eres Alekhine. Las negras fallaron. ¡Empuja tu peón de f5 a f6 y ataca su dama!',
        explicacion: 'f6! ataca la dama de e7 y rompe el escudo del rey negro.',
        pistas: { 'no-cumple-objetivo': 'El peón de f5 da un paso adelante, a f6.', 'pieza-no-corresponde': 'Mueve el peón de f5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c55-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '3rq1k1/ppp2pPp/2b5/4P1Q1/2B5/7P/nP4P1/1K2R3 w - - 2 26',
        objetivo: 'llega', pieza: 'e5', destino: 'e6', solucion: ['e5e6'],
        enunciado: 'Tienes un peón en g7 y otro en e5. ¡Avanza el de e5 a e6, camino de coronar!',
        explicacion: 'e6: según Stockfish, la mejor. Ahora amenaza e7 y coronar.',
        pistas: { 'no-cumple-objetivo': 'El peón de e5 sigue su camino a e6.', 'pieza-no-corresponde': 'Mueve el peón de e5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c55-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '6k1/ppp1PqPp/5Q2/3r1p2/2B1b3/7P/nP4P1/K3R3 w - - 3 30',
        objetivo: 'corona', solucion: ['e7e8q'],
        enunciado: 'Tu peón de e7 está a un paso. ¡Corónalo en dama y da jaque!',
        explicacion: 'e8=Q+ da jaque y las blancas ganan: es mate en tres.',
        pistas: { 'no-cumple-objetivo': 'El peón de e7 avanza a la última fila y se convierte en dama.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Alekhine y Marshall!' },
  ],
};
