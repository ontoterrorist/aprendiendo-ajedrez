// Superaventura 29: Profilaxis.
// Idea: adivinar lo que quiere hacer el rival y evitarlo antes de que lo haga.
// Partida real: Kasparov – Beliavsky, Candidatos (cuartos de final), Moscu, 1983, partida 9 (19 de marzo), 1-0 en 32 jugadas.
// Cabecera: PGN "1983 Candidates Matches.pgn" (Mega Training Pack; "Candidates - 2nd quarter-final", 1983.03.19, 63 plies) y
// "A Ferocious Opening Repertoire" de Lakdawala ("9th matchgame, Moscow", mismas jugadas, termina en 32.Qd2).
// El fragmento (desde la jugada 18) coincide con la posicion y las jugadas del libro de Dvoretsky "Recognizing Your Opponent's Resources"
// ("Kasparov - Beliavsky, Candidates' Match, 9th Game Moscow 1983"), de donde viene la idea de 18.Bh4. Se corta en 25...Nh5: mas alla
// las fuentes se ordenan distinto (jugadas 26-29), asi que no se muestra. Con Stockfish: Bh4 (mejor, +3,0 contra +1,65 de Ne2),
// c3 (mejor), Ne3 (mejor), Ngf5 (mejor), Ng3 y Ndf1 de las mejores. Lleva el color del ganador: blancas.
// Los ejercicios salen de posiciones de esa partida, con blancas al mover.

const P0 = 'r1bq1rk1/pp3pb1/3p1n1p/1BpPp3/Pn2P3/2N2PB1/1PPN2P1/R2QR1K1 w - - 1 18';
const P4 = 'r1bq2rk/pp3pb1/3p1n1p/1BpPp3/Pn2P2B/5P2/1PPNN1P1/R2QR1K1 w - - 4 3';
const P10 = 'r1b2qrk/pp3pbn/n2p3p/1BpPp3/P3P2B/2P2PN1/1P4P1/R2QRNK1 w - - 5 6';
const P14 = 'r1b2qrk/pp3p2/n2p1n1p/1BpPp3/P3P3/2P1NPN1/1P4P1/R2QR1K1 w - - 0 8';

export default {
  id: 's29',
  numero: 29,
  titulo: 'Profilaxis',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Profilaxis',
      texto: 'Adivina lo que quiere hacer el rival y quítaselo antes de que lo haga.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: P0,
      modo: 'suelta',
      pasos: [
        { di: 'Mira el caballo negro de f6. Piensa: ¿qué quiere hacer?', hacer: [{ marcar: ['f6'], tipo: 'sol' }] },
        { di: 'Quiere saltar a h5 y atacar mi alfil de g3.', hacer: [{ flecha: ['f6', 'h5'] }, { flecha: ['h5', 'g3'] }] },
        { di: 'Puedo esperar a que lo haga... o impedirlo antes.', hacer: [{ limpiar: true }, { marcar: ['g3'], tipo: 'luz' }] },
        { di: 'Muevo mi alfil a h4. Ahora mira por la diagonal hasta la dama de d8.', hacer: [{ limpiar: true }, { mover: ['g3', 'h4'] }, { marcar: ['linea:h4-d8'], tipo: 'pista' }] },
        { di: 'Si el caballo salta a h5, mi alfil se come la dama. ¡Ya no puede!', hacer: [{ mover: ['f6', 'h5'] }, { flecha: ['h4', 'd8'] }, { marcar: ['d8'], tipo: 'objetivo' }] },
        { di: 'Eso es profilaxis: ver la idea del rival y quitársela antes.', hacer: [{ reiniciar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's29-e1', tipo: 'toca', modo: 'ajedrez', fen: P0,
        objetivo: 'toca', acepta: { lista: ['h5', 'g4', 'h7'] }, solucion: ['h5'],
        enunciado: 'El caballo negro quiere atacar tu alfil de g3. ¿A qué casilla vacía saltaría? Tócala.',
        explicacion: 'Desde h5 el caballo atacaría al alfil de g3.',
        pistas: { 'toca-otra': 'El caballo salta en L. Busca una casilla desde donde mire a g3.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's29-e2', tipo: 'mueve', modo: 'ajedrez', fen: P0,
        objetivo: 'llega', pieza: 'g3', destino: 'h4', solucion: ['g3h4'],
        enunciado: 'Evita su idea antes de que la haga: lleva tu alfil de g3 a h4.',
        explicacion: 'Con Bh4, si el caballo salta a h5, el alfil se come la dama de d8.',
        pistas: {
          'pieza-no-corresponde': 'Usa el alfil que está en g3.',
          'no-cumple-objetivo': 'El alfil sube una casilla en diagonal, a h4.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Piensa como el rival',
      ejercicios: [
        {
          id: 's29-e3', tipo: 'mueve', modo: 'ajedrez', fen: P4,
          objetivo: 'llega', pieza: 'c2', destino: 'c3', solucion: ['c2c3'],
          enunciado: 'El caballo negro de b4 está muy cómodo. ¡Échalo con un peón!',
          explicacion: 'c3 ataca al caballo y lo manda a a6, al borde del tablero.',
          pistas: {
            'pieza-no-corresponde': 'Un peón puede atacar al caballo de b4.',
            'no-cumple-objetivo': 'El peón de c2 da un paso a c3 y ataca a b4.',
          },
        },
        {
          id: 's29-e4', tipo: 'mueve', modo: 'ajedrez', fen: P10,
          objetivo: 'llega', pieza: 'f1', destino: 'e3', solucion: ['f1e3'],
          enunciado: 'Saca el caballo de f1 a e3: desde ahí vigila f5 y g4.',
          explicacion: 'Ne3 vigila f5 y g4, casillas por donde el rival querría pasar.',
          pistas: {
            'pieza-no-corresponde': 'Usa el caballo de la primera fila, al lado del rey.',
            'no-cumple-objetivo': 'El caballo de f1 salta en L hasta e3.',
          },
        },
        {
          id: 's29-e5', tipo: 'mueve', modo: 'ajedrez', fen: P14,
          objetivo: 'llega', pieza: 'g3', destino: 'f5', solucion: ['g3f5'],
          enunciado: 'Pon el caballo de g3 en f5: ningún peón negro podrá echarlo de ahí.',
          explicacion: 'Las negras no tienen peón en e6 ni g6: el caballo de f5 está seguro.',
          pistas: {
            'pieza-no-corresponde': 'Usa el caballo de g3.',
            'no-cumple-objetivo': 'El caballo de g3 salta a f5, en el centro del campo rival.',
          },
        },
      ],
    },
    {
      tipo: 'linea',
      id: 's29-linea',
      titulo: 'Un alfil que se adelanta a la idea del rival',
      cabecera: 'Kasparov – Beliavsky · Moscú, 1983 (Candidatos, partida 9)',
      fen: P0,
      lado: 'w',
      intro: 'Una partida real de Garry Kasparov con blancas contra Alexander Beliavsky, en los Candidatos de Moscú, 1983. Kasparov ganó. Vemos las jugadas 18 a 25: primero evita la idea del rival y luego coloca sus caballos con calma.',
      pasos: [
        {
          san: 'Bh4 Kh8',
          di: 'Kasparov ve que el caballo quiere ir a h5 y mueve el alfil a h4: si salta, el alfil come la dama. Las negras mueven el rey a h8.',
          hacer: [{ flecha: ['h4', 'd8'] }, { marcar: ['h5'], tipo: 'x' }],
        },
        {
          san: 'Ne2 Rg8',
          di: 'El caballo de c3 va a e2 para ir a g3, la casilla que dejó el alfil. La torre negra se pone en g8.',
          hacer: [{ flecha: ['c3', 'e2'] }],
        },
        {
          san: 'c3 Na6',
          di: 'El peón de c3 ataca al caballo de b4, que se va a a6, al borde del tablero.',
          hacer: [{ flecha: ['c3', 'b4'] }],
        },
        {
          san: 'Ng3 Qf8',
          di: 'El caballo llega a g3. La dama negra va a f8.',
          hacer: [{ flecha: ['e2', 'g3'] }],
        },
        {
          san: 'Ndf1 Nh7',
          di: 'El otro caballo va a f1, camino de e3. El caballo negro se va a h7.',
          hacer: [{ flecha: ['d2', 'f1'] }],
        },
        {
          san: 'Ne3 Bf6',
          di: 'El caballo en e3 vigila f5 y g4. El alfil negro va a f6 y ofrece cambiar mi alfil.',
          hacer: [{ marcar: ['f5', 'g4'], tipo: 'zona' }],
        },
        {
          san: 'Bxf6+ Nxf6',
          di: 'Cambio de alfiles, con jaque al rey de h8. El caballo negro recaptura en f6.',
        },
        {
          san: 'Ngf5 Nh5',
          di: 'El caballo de g3 salta a f5: no hay peón negro que pueda echarlo. El caballo negro va a h5. Kasparov ganó la partida unas jugadas más tarde.',
          hacer: [{ marcar: ['f5'], tipo: 'sol' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes adelantarte a las ideas del rival!' },
  ],
};
