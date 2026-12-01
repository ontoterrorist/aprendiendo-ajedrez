// Partida clásica 23: Morphy – Anderssen, París 1858 (match), 1-0 en 17 jugadas. Siciliana con dos caballos que saltan con jaque y un jaque descubierto.
// Elección documentada: partida corta y célebre del match de 1858 (aparece en Kasparov, "Mis grandes predecesores", y en la colección de partidas famosas
// de Eric). Se ve entera, 17 jugadas, y enseña ideas claras: no dejar al rey en el centro, caballos que dan jaque y atacan torres, y el jaque descubierto.
// Fuentes de las jugadas: Christoph Scheerer, "The Greatest Ever Chess Opening Ideas" (Everyman 2008): "Morphy, P. - Anderssen, A., Paris (match), 1858, 1-0, 33 plies";
// e immortal_games.pgn ("Morphy - Anderssen", 1858, 1-0): mismas jugadas, solo cambia el orden de 2.d4 cxd4 3.Nf3 (transposición).
// La partida termina en 17.Ke2 (resultado 1-0: Anderssen se rinde). Lleva el color del ganador: las blancas (lado 'w'). Los ejercicios no necesitan voltearse.
// Comprobado con Stockfish (prof. 20): 7...Nf6 era mejor que 7...f5; 9.Nd5, 14.Bxd5+ y 15.Qh5+ son las mejores jugadas; 14...Kg6 fue el error decisivo
// (14...Ke7 mantenía la igualdad); 11.Nxa8 era aún mejor que 11.Qf3+.
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c23',
  numero: 23,
  titulo: 'Morphy – Anderssen',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Morphy – Anderssen',
      texto: 'París, 1858. Dos caballos que saltan con jaque y un rey negro que se queda sin refugio.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c23-linea',
      titulo: 'Los caballos de Morphy',
      cabecera: 'Morphy – Anderssen · París, 1858 (match)',
      lado: 'w',
      final: 'abandono',
      intro: 'En París, en 1858, Paul Morphy jugó un match contra Adolf Anderssen. En esta partida ganó en solo 17 jugadas y Anderssen se rindió. Fíjate cómo los caballos atacan al rey que se quedó en el centro.',
      pasos: [
        {
          san: 'e4 c5',
          di: 'Morphy abre con el peón de rey. Anderssen responde con c5: la Defensa Siciliana, una forma de pelear por el centro sin copiar al rival.',
        },
        {
          san: 'Nf3 Nc6',
          di: 'Cada uno saca un caballo al centro. El de Morphy mira a d4; el de Anderssen defiende esa casilla de las blancas.',
        },
        {
          san: 'd4 cxd4',
          di: 'Morphy abre el centro con d4. Anderssen cambia su peón de c por el de d.',
        },
        {
          san: 'Nxd4 e6',
          di: 'El caballo blanco recupera el peón y queda muy bien en el centro. Anderssen abre el camino de su alfil y su dama con e6.',
        },
        {
          san: 'Nb5 d6',
          di: 'El caballo salta a b5: desde ahí mira a d6 y a c7. Anderssen tapa con d6 para que no entre.',
          hacer: [{ flecha: ['b5', 'd6'] }, { flecha: ['b5', 'c7'] }],
        },
        {
          san: 'Bf4 e5',
          di: 'El alfil de c1 sale a f4 y también ataca a d6. Anderssen empuja e5 y echa al alfil.',
        },
        {
          san: 'Be3 f5',
          di: 'El alfil se retira a e3. Anderssen avanza f5 para ganar espacio, pero así deja a su rey sin protección. Stockfish prefiere sacar el caballo a f6.',
          hacer: [{ marcar: ['e8'], tipo: 'zona' }],
        },
        {
          san: 'N1c3 f4',
          di: 'Morphy saca el otro caballo a c3. Anderssen empuja f4 para atacar el alfil de e3 con un peón.',
          hacer: [{ flecha: ['f4', 'e3'] }],
        },
        {
          san: 'Nd5 fxe3',
          di: '¡Nd5! Morphy deja que le coman el alfil: sus dos caballos van a atacar al rey. Es la mejor jugada, según Stockfish. Anderssen toma el alfil.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'Nbc7+ Kf7',
          di: '¡Nbc7+! El caballo da jaque al rey y ataca la torre de a8 a la vez: una horquilla. El rey negro sale a f7.',
          hacer: [{ flecha: ['c7', 'e8'] }, { flecha: ['c7', 'a8'] }],
          variantes: [
            {
              nombre: 'Aún mejor: Nxa8',
              san: 'Nxa8 Nf6 Nac7 exf2+',
              di: 'Tomar la torre con Nxa8 era todavía más fuerte, según Stockfish. Pero Morphy elige seguir atacando al rey.',
            },
          ],
        },
        {
          san: 'Qf3+ Nf6',
          di: 'La dama da jaque por la columna f. Anderssen lo tapa con el caballo de f6. Pero su rey sigue muy expuesto.',
        },
        {
          san: 'Bc4 Nd4',
          di: 'Bc4 pone el alfil detrás del caballo de d5: ¡apunta al rey de f7! Si el caballo se mueve, habrá jaque descubierto. Anderssen ataca la dama con Nd4.',
          hacer: [{ flecha: ['c4', 'f7'] }, { marcar: ['d5'], tipo: 'zona' }],
        },
        {
          san: 'Nxf6+ d5',
          di: 'Nxf6+ : el caballo se mueve y el alfil de c4 da jaque descubierto. Anderssen tapa el jaque con el peón de d5.',
          hacer: [{ flecha: ['c4', 'f7'] }],
        },
        {
          san: 'Bxd5+',
          di: 'El alfil toma el peón de d5 con otro jaque. Ahora el rey negro tiene que elegir adonde ir.',
          variantes: [
            {
              nombre: 'Mejor defensa: Ke7',
              san: 'Ke7 Qh5 gxf6 Qf7+ Kd6 Nxa8',
              di: 'Con Ke7 las negras aguantaban, según Stockfish: la partida seguía igualada. Al rey le conviene huir hacia sus piezas, no hacia el ataque.',
            },
          ],
        },
        {
          san: 'Kg6 Qh5+',
          di: 'Anderssen manda el rey a g6: ¡error! Con Ke7 se habría defendido mejor. Morphy contesta con Qh5+, la mejor jugada: otro jaque.',
          hacer: [{ flecha: ['f3', 'h5'] }],
        },
        {
          san: 'Kxf6 fxe3',
          di: 'El rey negro, perseguido, tiene que comerse el caballo de f6. Morphy recupera su peón en e3.',
        },
        {
          san: 'Nxc2+ Ke2',
          di: 'Anderssen da jaque con el caballo, que ataca a la vez la torre de a1. El rey de Morphy se refugia en e2 y Anderssen se rinde. ¡Una victoria en 17 jugadas!',
          hacer: [{ flecha: ['c2', 'a1'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c23-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqkbnr/pp4pp/2np4/1N2p3/4Pp2/2N1B3/PPP2PPP/R2QKB1R w KQkq - 0 9',
        objetivo: 'llega', pieza: 'c3', destino: 'd5', solucion: ['c3d5'],
        enunciado: 'Tu alfil de e3 está atacado, pero no lo muevas. ¡Salta con el caballo de c3 al centro!',
        explicacion: 'Nd5! prepara Nbc7+ con jaque y ataque a la torre. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'El caballo de c3 salta a la casilla central d5.', 'pieza-no-corresponde': 'Usa el caballo de c3.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c23-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bq1b1r/ppN2kpp/5N2/3pp3/2BnP3/4pQ2/PPP2PPP/R3K2R w KQ - 0 14',
        objetivo: 'llega', pieza: 'c4', destino: 'd5', solucion: ['c4d5'],
        enunciado: 'Tu alfil de c4 puede comerse un peón y dar jaque al rey de f7. ¿Cuál?',
        explicacion: 'Bxd5+ da jaque y es la mejor jugada: con otras, las blancas quedan peor.',
        pistas: { 'no-cumple-objetivo': 'El alfil de c4 toma el peón de d5 y da jaque.', 'pieza-no-corresponde': 'Usa el alfil de c4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c23-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bq1b1r/ppN3pp/5Nk1/3Bp3/3nP3/4pQ2/PPP2PPP/R3K2R w KQ - 1 15',
        objetivo: 'llega', pieza: 'f3', destino: 'h5', solucion: ['f3h5'],
        enunciado: 'El rey negro está en g6. Persíguelo con la dama y dale jaque.',
        explicacion: 'Qh5+ da jaque y obliga al rey a comerse el caballo de f6. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'La dama de f3 sube por la diagonal hasta h5.', 'pieza-no-corresponde': 'Usa la dama de f3.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Morphy y Anderssen!' },
  ],
};
