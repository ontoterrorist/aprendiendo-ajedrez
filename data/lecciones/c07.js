// Partida clásica 7: Rotlewi – Rubinstein, Lodz 1907. "La Inmortal de Rubinstein": una dama y dos torres regaladas.
// Fuente de las jugadas: PGN de la carpeta de Eric (tools/buscar-partida.mjs, cabecera Event "59: Lodz", 1907, 0-1, 50 semijugadas) del curso
// "Advanced Tactics & Combinations Manual" (Toufighi, TLS); coincide con la versión de otro PGN de la carpeta. La partida se muestra completa.
// Los ejercicios usan la posición con los colores volteados (arriba/abajo y blancas/negras) porque en los ejercicios siempre mueven las blancas.
// Las explicaciones son de Pipo (originales, CC BY 4.0).

export default {
  id: 'c07',
  numero: 7,
  titulo: 'Rotlewi – Rubinstein',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Rotlewi – Rubinstein',
      texto: 'Lodz, 1907. La Inmortal de Rubinstein: regalar todo para ganar.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c07-linea',
      titulo: 'La Inmortal de Rubinstein',
      cabecera: 'Rotlewi – Rubinstein · Lodz, 1907',
      lado: 'b',
      final: 'abandono',
      intro: 'Akiba Rubinstein jugó con negras y ganó en solo 25 jugadas: aquí está la partida entera. Esta vez tú llevas las negras. Mira cómo regala una torre, luego la otra y cómo la dama blanca queda sin salida. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'd4 d5',
          di: 'Peones de dama: cada bando quiere el centro del tablero. Las blancas abren con d4 y las negras responden con el mismo peón.',
        },
        {
          san: 'Nf3 e6',
          di: 'Caballo a f3 y peón a e6: las negras protegen d5 y abren el camino de su alfil de casillas claras.',
        },
        {
          san: 'e3 c5',
          di: 'e3 libera al alfil blanco. Las negras atacan el centro blanco con c5: un peón del lado que golpea al peón d4.',
        },
        {
          san: 'c4 Nc6',
          di: 'c4 ataca el peón d5. Las negras sacan el caballo a c6 y suman presión sobre d4.',
        },
        {
          san: 'Nc3 Nf6',
          di: 'Cada uno saca su caballo de rey o de dama. Primero las piezas pequeñas, luego el enroque: así se empieza.',
        },
        {
          san: 'dxc5 Bxc5',
          di: 'Las blancas se comen el peón c5, y las negras lo recuperan con el alfil, que sale activo hacia la diagonal que termina en g1, cerca del rey blanco.',
          hacer: [{ flecha: ['c5', 'g1'] }],
        },
        {
          san: 'a3 a6',
          di: 'Los dos preparan un avance en el lado de la dama: a3 deja listo b4, y a6 deja listo b5. Son jugadas tranquilas, pero con idea.',
        },
        {
          san: 'b4 Bd6',
          di: 'b4 echa al alfil, que se retira a d6. Desde ahí apunta a h2, la casilla de al lado del rey blanco. Guarda esa diagonal.',
          hacer: [{ flecha: ['d6', 'h2'] }],
        },
        {
          san: 'Bb2 O-O',
          di: 'El alfil blanco se instala en la gran diagonal y las negras enrocan. Ya están listas todas las piezas pequeñas.',
        },
        {
          san: 'Qd2 Qe7',
          di: 'La dama blanca sale a d2. La dama negra va a e7: desde ahí podrá viajar hacia el lado del rey blanco. Guárdalo, porque lo usará más tarde.',
        },
        {
          san: 'Bd3 dxc4',
          di: 'Bd3 apunta al lado del rey negro. Pero las negras comen el peón c4 y abren la columna d para su torre.',
        },
        {
          san: 'Bxc4 b5',
          di: 'El alfil recupera el peón. Las negras empujan b5 y lo obligan a retirarse: ganan espacio y un tiempo.',
        },
        {
          san: 'Bd3 Rd8',
          di: 'La torre negra llega a la columna d, justo donde están el alfil de d3 y la dama de d2. Una columna abierta es una autopista para las torres.',
          hacer: [{ flecha: ['d8', 'd3'] }],
        },
        {
          san: 'Qe2 Bb7',
          di: 'La dama blanca se aparta de la columna. El alfil negro va a b7: apunta por la diagonal larga hacia h1, justo donde está el rey blanco tras enrocar.',
          hacer: [{ flecha: ['b7', 'h1'] }],
        },
        {
          san: 'O-O Ne5',
          di: 'Las blancas enrocan, y el caballo negro salta a e5, una casilla central magnífica: ataca al alfil de d3 y al caballo de f3.',
          hacer: [{ flecha: ['e5', 'd3'] }, { flecha: ['e5', 'f3'] }],
        },
        {
          san: 'Nxe5 Bxe5',
          di: 'Cambian los caballos. El alfil negro queda en el centro de e5 y mira hacia c3 y hacia el lado del rey blanco.',
        },
        {
          san: 'f4 Bc7',
          di: 'f4 echa al alfil, que se retira a c7 pero sigue atento al peón f4. Las blancas han adelantado peones del lado de su rey: eso lo debilita.',
        },
        {
          san: 'e4 Rac8',
          di: 'Las blancas ocupan el centro con e4 y se ven fuertes. Pero las negras ponen la segunda torre en c8: ahora sus dos torres miran hacia el caballo de c3.',
        },
        {
          san: 'e5 Bb6+',
          di: 'e5 cierra la diagonal del alfil negro y ataca al caballo de f6. Las negras contestan con jaque desde b6 y ganan un tiempo. Ese tiempo es oro.',
          hacer: [{ flecha: ['b6', 'g1'] }],
        },
        {
          san: 'Kh1 Ng4',
          di: 'El rey se mueve a h1 y el caballo salta a g4: ataca el peón e5 y la casilla h2, y deja libre el camino de la dama hacia h4.',
          hacer: [{ flecha: ['g4', 'h2'] }, { flecha: ['e7', 'h4'] }],
        },
        {
          san: 'Be4 Qh4',
          di: '¡Qh4! Amenaza Qxh2 mate: h2 lo atacan la dama y el caballo, y solo lo defiende el rey. Las blancas pusieron el alfil en e4 para frenar al alfil de b7, pero ahora les falta una defensa.',
          hacer: [{ flecha: ['h4', 'h2'] }, { flecha: ['g4', 'h2'] }],
        },
        {
          san: 'g3 Rxc3',
          di: 'g3 ataca a la dama. Cualquiera la retiraría, pero Rubinstein juega Rxc3: ¡regala una torre! Con la dama atacada, empieza su combinación.',
          hacer: [{ flecha: ['c8', 'c3'] }],
        },
        {
          san: 'gxh4 Rd2',
          di: 'Las blancas se comen la dama, y la otra torre salta a d2: ataca a la vez a la dama de e2 y al alfil de b2. ¡Un segundo regalo!',
          hacer: [{ flecha: ['c3', 'd2'] }, { marcar: ['e2', 'b2'], tipo: 'objetivo' }],
        },
        {
          san: 'Qxd2 Bxe4+',
          di: 'La dama se come la torre, y llega Bxe4+: jaque, y además la dama blanca de d2 queda bajo el fuego de la torre de d8. No tiene tiempo para nada más.',
          hacer: [{ flecha: ['b7', 'e4'] }, { flecha: ['d8', 'd2'] }],
        },
        {
          san: 'Qg2 Rh3',
          di: 'Qg2 es lo único que tapa el jaque, pero ahora la dama queda clavada por el alfil. Rh3 amenaza Rxh2 mate y la dama no puede comer la torre. Las blancas se rindieron.',
          hacer: [{ flecha: ['h3', 'h2'] }, { marcar: ['g2'], tipo: 'objetivo' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c07-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r4r1k/1b2q2p/p1n3p1/1p2bpNQ/1P2p3/PB2P3/1B3PPP/2RR2K1 w - - 0 22',
        objetivo: 'captura', destino: 'c6', solucion: ['c1c6'],
        enunciado: 'Eres Rubinstein (aquí con blancas). Tu dama está atacada: ¡regala la torre en c6!',
        explicacion: 'Rxc6 es el primer regalo: así empieza la Inmortal.',
        pistas: { 'no-cumple-objetivo': 'Una de tus torres puede comerse el caballo de c6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c07-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r4r1k/1b2q2p/p1R5/1p2bpNp/1P2p3/PB2P3/1B3PPP/3R2K1 w - - 0 23',
        objetivo: 'llega', pieza: 'd1', destino: 'd7', solucion: ['d1d7'],
        enunciado: 'Perdiste la dama, pero sigue: ¡sube la torre de d1 a d7!',
        explicacion: 'Rd7 ataca la dama y el alfil. Si se la comen, llega el jaque del alfil.',
        pistas: { 'no-cumple-objetivo': 'Sube la torre de d1 por su columna, hasta la fila 7.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c07-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r4r1k/1b1q3p/p1R5/1p2bpNp/1P2p3/PB2P3/1B3PPP/6K1 w - - 0 24',
        objetivo: 'captura', destino: 'e5', solucion: ['b2e5'],
        enunciado: 'Tu alfil de b2 puede comerse el alfil de e5 con jaque.',
        explicacion: 'Bxe5+ da jaque; la dama enemiga debe taparlo y queda clavada. Luego Rh6 amenaza mate.',
        pistas: { 'no-cumple-objetivo': 'Tu alfil de la diagonal larga puede capturar al alfil enemigo.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la Inmortal de Rubinstein!' },
  ],
};
