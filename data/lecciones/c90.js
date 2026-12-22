// Partida clásica 90: Anand – Karpov, final del Campeonato del Mundo FIDE, Lausana 1998 (cabecera del PGN: "FIDE World Championship - Final", fecha 1998.01.08, 1-0 en 43 jugadas).
// Ataque Trompowsky (1.d4 Nf6 2.Bg5) con enroques en lados opuestos. Anand (blancas) gana con un salto de caballo a g6 que ataca dama y torre, y otro a f7.
// Elección documentada: de las partidas Anand – Karpov de ese match que trae el índice (tools/buscar-partida.mjs Anand Karpov --anio=1998) las victorias de Anand con blancas son dos:
// la del 3 de enero (Española, 42 jugadas, con una dama negra que corona) y la del 8 de enero (Trompowsky). Me quedo con la del 8: tiene dos saltos de caballo muy claros y una idea que se entiende
// (los enroques en lados opuestos: cada rey sufre el ataque del otro). Las otras partidas de la pareja son tablas o victorias de Karpov.
// Fuente de las jugadas: "1998 FIDE World Championship - Final.pgn" (carpeta "19) 1997-8 FIDE World Championship", Mega Training Pack de Eric; termina en 42.Nxe6, 83 semijugadas),
// ampliada con 42...Qa3 43.Rd1 de "The Trompowsky 2nd Edition [Everyman 2007] - Davies Nigel.pgn" (85 semijugadas, mismas 42 primeras jugadas; el PGN de Davies dice "FIDE World Ch. KO, Lausanne").
// El archivo "The Veresov Opening" trae las mismas jugadas (con otro orden de jugadas al comienzo) y la cabecera "Lausanne (Game 79)": no la uso. El PGN del match no trae número de ronda: solo se dice la fecha.
// Se muestra desde la jugada 17 (fen: posición tras 16...Rdf8) hasta 43.Rd1 (Stockfish, prof. 18: unos +7 para blancas). DUDA: no he podido confirmar con otra fuente cómo terminó (se supone que Karpov abandonó).
// Comprobado con Stockfish: 25.dxe6 (+0,3, la mejor), 29.Nxh8 (+4,2, la mejor), 30.Nf7 (+4,5 contra +0,3 de la segunda) y 31.Qxf3 (+4,4 contra +1,2 de la segunda) son las mejores jugadas en sus posiciones.
// Lleva el color del ganador: las blancas (lado 'w'). Los ejercicios tienen blancas al mover (posiciones reales, sin voltear).
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c90',
  numero: 90,
  titulo: 'Anand – Karpov',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Anand – Karpov',
      texto: 'Lausana, 1998. Un caballo que salta en dos golpes seguidos.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c90-linea',
      titulo: 'Dos saltos de caballo',
      cabecera: 'Anand – Karpov · Final del Mundial FIDE, Lausana, 1998 (8 de enero)',
      fen: '2k2r1r/1ppbqpb1/p1npp3/7p/2BPP3/N1P2R2/PP1QN1PP/5RK1 w - - 2 17',
      lado: 'w',
      final: 'abandono',
      intro: 'Viswanathan Anand llevó las blancas contra Anatoly Karpov en la final del Campeonato del Mundo FIDE de 1998, tras un Ataque Trompowsky. Empezamos en la jugada 17. Los dos reyes están enrocados lejos uno del otro. Mira los saltos de caballo.',
      pasos: [
        {
          san: 'b4 Na7',
          di: 'Anand empuja el peón de b contra el rey negro, que enrocó largo. Karpov esconde su caballo en a7, desde donde vigila c6 y b5.',
          hacer: [{ flecha: ['b3', 'b4'] }],
        },
        {
          san: 'Nc2 Bh6',
          di: 'El caballo de a3 vuelve al juego por c2. Karpov coloca su alfil en h6, que mira hacia f4.',
        },
        {
          san: 'Qe1 Kb8',
          di: 'La dama blanca va a e1. Karpov mueve el rey a b8.',
        },
        {
          san: 'Bd3 Bc6',
          di: 'El alfil se coloca en d3, detrás de sus peones. Karpov saca el alfil negro a c6, hacia la gran diagonal.',
        },
        {
          san: 'Nf4 Rfg8',
          di: 'El caballo de e2 salta a f4, una casilla muy activa que mira hacia h5, e6 y g6. Karpov lleva una torre a g8, que ocupa la columna g.',
          hacer: [{ flecha: ['c2', 'f4'] }, { marcar: ['g6'], tipo: 'zona' }],
        },
        {
          san: 'd5 Be8',
          di: 'El peón de d4 avanza y ataca al alfil de c6, que se retira a e8. Anand abre la posición con este avance.',
          hacer: [{ flecha: ['d4', 'd5'] }],
        },
        {
          san: 'Qf2 Bg7',
          di: 'La dama blanca se pone en f2, cerca de las torres que esperan en la columna f. Karpov lleva el alfil a g7.',
        },
        {
          san: 'Nd4 Bd7',
          di: 'El otro caballo salta a d4 y se acerca al centro. Karpov devuelve su alfil a d7.',
        },
        {
          san: 'dxe6 Bxd4',
          di: 'El peón de d5 toma en e6 y ataca al alfil de d7. Karpov se lleva el caballo de d4 con su alfil.',
        },
        {
          san: 'cxd4 fxe6',
          di: 'El peón de c3 recupera el alfil. Karpov toma el peón de e6 con el peón de f7: la columna f queda abierta, con las torres blancas apuntando.',
        },
        {
          san: 'e5 Bc6',
          di: 'El peón de e4 avanza a e5 y se apoya en su amigo d4. Karpov saca su alfil a c6, que mira hacia la torre blanca de f3.',
          hacer: [{ flecha: ['e4', 'e5'] }],
        },
        {
          san: 'Ng6 Qd8',
          di: '¡Salto! El caballo cae en g6 y ataca a la vez la dama de e7 y la torre de h8. Karpov salva la dama llevándola a d8.',
          hacer: [{ flecha: ['f4', 'g6'] }, { marcar: ['e7', 'h8'], tipo: 'objetivo' }],
        },
        {
          san: 'Nxh8 Bxf3',
          di: 'El caballo gana la torre de h8. Karpov toma la torre blanca de f3 con su alfil. Ahora el caballo de h8 está en el borde, atacado.',
          hacer: [{ flecha: ['g6', 'h8'] }],
        },
        {
          san: 'Nf7 Qh4',
          di: 'Segundo salto: el caballo huye de h8 a f7 y ataca la dama de d8. Karpov la lleva a h4, desde donde ataca a la dama blanca.',
          hacer: [{ flecha: ['h8', 'f7'] }, { marcar: ['d8'], tipo: 'objetivo' }],
        },
        {
          san: 'Qxf3 Qxd4+',
          di: 'La dama blanca toma el alfil de f3 y recupera la pieza. Karpov toma el peón de d4 con jaque.',
        },
        {
          san: 'Kh1 d5',
          di: 'El rey blanco se esconde en h1. Karpov empuja el peón a d5 para abrir líneas para sus piezas.',
        },
        {
          san: 'Rd1 Qxb4',
          di: 'La torre blanca se pone en d1, detrás de su alfil, frente a la dama de d4. Karpov mueve la dama y toma el peón de b4.',
        },
        {
          san: 'Rb1 Qa4',
          di: 'Anand ataca la dama con la torre. Karpov la retira a a4 y sigue buscando peones.',
        },
        {
          san: 'Qxh5 Nc6',
          di: 'La dama blanca toma el peón de h5 y apunta a los peones de las negras. Karpov trae su caballo de a7 a c6.',
        },
        {
          san: 'Qe2 Ka7',
          di: 'Anand retira la dama a e2, donde cuida a su rey. Karpov mueve el rey a a7.',
        },
        {
          san: 'Qf2+ b6',
          di: 'La dama da jaque desde f2. Karpov pone el peón en b6 para protegerse.',
        },
        {
          san: 'Rc1 Kb7',
          di: 'La torre blanca va a c1 y mira el flanco de dama. Karpov mueve el rey a b7.',
        },
        {
          san: 'h3 Rc8',
          di: 'Anand juega h3 para dar aire a su rey. Karpov coloca su torre en c8, frente a la torre blanca.',
        },
        {
          san: 'Qf6 Nd4',
          di: 'La dama blanca entra en f6 y presiona la posición negra. Karpov salta con el caballo a d4, hacia el centro.',
          hacer: [{ flecha: ['c6', 'd4'] }],
        },
        {
          san: 'Nd8+ Kb8',
          di: 'El caballo blanco da jaque desde d8 al rey de b7. Karpov mueve el rey a b8.',
          hacer: [{ flecha: ['f7', 'd8'] }],
        },
        {
          san: 'Nxe6 Qa3',
          di: 'El caballo toma el peón de e6 y ataca al caballo de d4. Karpov mueve la dama a a3 y busca contraataque.',
        },
        {
          san: 'Rd1',
          di: 'Anand coloca la torre en d1 y mantiene la presión. Según el motor, las blancas tienen una ventaja muy grande. Aquí termina la partida.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c90-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '1k1q2rr/npp5/p1bpp1N1/4P2p/1P1P4/3B1R2/P4QPP/5RK1 w - - 3 29',
        objetivo: 'llega', pieza: 'g6', destino: 'h8', solucion: ['g6h8'],
        enunciado: 'Tu caballo de g6 ataca una torre. ¡Tómala!',
        explicacion: 'Nxh8 gana una torre y es la mejor, según el motor.',
        pistas: { 'no-cumple-objetivo': 'Tu caballo de g6 puede saltar a h8.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c90-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '1k1q2rN/npp5/p2pp3/4P2p/1P1P4/3B1b2/P4QPP/5RK1 w - - 0 30',
        objetivo: 'llega', pieza: 'h8', destino: 'f7', solucion: ['h8f7'],
        enunciado: 'Tu caballo de h8 está en el borde. Sálvalo y ataca la dama rival a la vez.',
        explicacion: 'Nf7 ataca la dama de d8 y es la mejor, según el motor.',
        pistas: { 'no-cumple-objetivo': 'Tu caballo de h8 puede ir a f7, una casilla desde la que ataca.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c90-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '1k4r1/npp2N2/p2pp3/4P2p/1P1P3q/3B1b2/P4QPP/5RK1 w - - 2 31',
        objetivo: 'llega', pieza: 'f2', destino: 'f3', solucion: ['f2f3'],
        enunciado: 'El alfil negro de f3 está al alcance de tu dama. ¡Tómalo!',
        explicacion: 'Qxf3 recupera la pieza y es la mejor, según el motor.',
        pistas: { 'no-cumple-objetivo': 'Tu dama de f2 puede subir una casilla y tomar el alfil.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Anand y Karpov!' },
  ],
};
