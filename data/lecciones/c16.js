// Partida clásica 16: Spassky – Bronstein, Campeonato de la URSS, Leningrado 1960 (Gambito de Rey).
// Fuente de las jugadas: PGN "The Expert King's Gambit" (935 partidas), contrastado con la colección de V. Sukhin
// "1000 Most Famous Chess Combinations" (misma partida, desde 16.Nxf7) y con la cabecera del PGN de Mihail Marin,
// "Learn from Spassky" (2020): URS-ch27, Leningrado, 1960, 1-0 en 23 jugadas (la partida termina con 23.Qe4+).
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c16',
  numero: 16,
  titulo: 'Spassky – Bronstein',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Spassky – Bronstein',
      texto: 'Leningrado, 1960. Campeonato de la URSS: Boris Spassky ataca con el Gambito de Rey y se lleva la partida con un gran ataque.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c16-linea',
      titulo: 'Un Gambito de Rey con sorpresas',
      cabecera: 'Spassky – Bronstein · Leningrado, 1960',
      lado: 'w',
      final: 'abandono',
      intro: 'Una partida corta: dura 23 jugadas. Spassky, con blancas, ofrece un peón y ataca sin pausa; en la última jugada las blancas tienen una ventaja decisiva y Bronstein abandona. Llevas las blancas.',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Las dos partes abren con el peón del rey y reclaman el centro, como casi siempre.',
        },
        {
          san: 'f4 exf4',
          di: 'Es el Gambito de Rey: las blancas ofrecen el peón f para abrir la columna f y atacar rápido. Las negras aceptan el regalo.',
        },
        {
          san: 'Nf3 d5',
          di: 'El caballo sale y vigila la zona del rey negro. Las negras no se quedan con el peón a la defensiva: contraatacan en el centro con d5.',
        },
        {
          san: 'exd5 Bd6',
          di: 'Las blancas toman d5. El alfil negro va a d6, desde donde protege su peón de f4 y mira hacia el rey blanco.',
          hacer: [{ flecha: ['d6', 'f4'] }],
        },
        {
          san: 'Nc3 Ne7',
          di: 'Sale el otro caballo blanco. El caballo negro va a e7 para preparar el enroque y recuperar pronto el peón de d5.',
        },
        {
          san: 'd4 O-O',
          di: 'El peón d abre camino al alfil de c1 y toma espacio en el centro. Las negras enrocan y ponen su rey a salvo.',
        },
        {
          san: 'Bd3 Nd7',
          di: 'El alfil blanco apunta al lado del rey negro. El caballo negro sale a d7 y prepara su salto a f6 o a d5.',
        },
        {
          san: 'O-O h6',
          di: 'Las blancas enrocan. h6 le quita la casilla g5 a las piezas blancas y le da un lugar al rey negro.',
        },
        {
          san: 'Ne4 Nxd5',
          di: 'El caballo salta a e4 y ataca el alfil de d6. Las negras ya recuperaron su peón: ahora el caballo de d5 mira hacia el centro.',
          hacer: [{ flecha: ['e4', 'd6'] }],
        },
        {
          san: 'c4 Ne3',
          di: 'c4 ataca el caballo negro. Pero Ne3 amenaza a la dama y a la torre de f1 a la vez: eso es una horquilla de caballo.',
          hacer: [{ flecha: ['e3', 'd1'] }, { flecha: ['e3', 'f1'] }],
        },
        {
          san: 'Bxe3 fxe3',
          di: 'El alfil blanco captura el caballo y el peón negro recoge e3. Ese peón avanzado se queda muy cerca de las piezas blancas.',
        },
        {
          san: 'c5 Be7',
          di: 'c5 ataca el alfil de d6, que se retira a e7. Pero el peón negro de e3 sigue vivo y traerá problemas.',
        },
        {
          san: 'Bc2 Re8',
          di: 'El alfil blanco protege el caballo de e4. La torre negra va a e8 y presiona ese mismo caballo.',
          hacer: [{ flecha: ['e8', 'e4'] }],
        },
        {
          san: 'Qd3 e2',
          di: 'La dama defiende el caballo. Pero e2 ataca la torre blanca de f1 y amenaza con coronar. ¡Las negras se meten por el medio de las blancas!',
          hacer: [{ flecha: ['e2', 'f1'] }],
        },
        {
          san: 'Nd6 Nf8',
          di: 'El caballo salta a d6 y ataca la torre de e8 y el peón de f7. Spassky juega al ataque, aunque la torre de f1 sigue en peligro.',
          hacer: [{ flecha: ['d6', 'e8'] }, { flecha: ['d6', 'f7'] }],
        },
        {
          san: 'Nxf7 exf1=Q+',
          di: 'Spassky no salva la torre: toma el peón de f7 y amenaza a la dama negra. Las negras coronan una dama nueva con jaque. ¡Parece un desastre blanco!',
          hacer: [{ flecha: ['f7', 'd8'] }],
        },
        {
          san: 'Rxf1 Bf5',
          di: 'Las blancas recapturan con la torre. El alfil negro ataca la dama de d3: las negras quieren cambiarla y quedarse con la ventaja.',
          hacer: [{ flecha: ['f5', 'd3'] }],
        },
        {
          san: 'Qxf5 Qd7',
          di: 'La dama toma el alfil. Las negras proponen cambiar damas con Qd7, pero Spassky no cambia: sus piezas están mejor puestas.',
        },
        {
          san: 'Qf4 Bf6',
          di: 'La dama se retira sin cambiar y protege al caballo de f7. El alfil negro va a f6 para tapar la columna.',
        },
        {
          san: 'N3e5 Qe7',
          di: 'El otro caballo salta a e5 y ataca a la dama negra, que se va a e7. Los caballos blancos ya rodean al rey enemigo.',
        },
        {
          san: 'Bb3 Bxe5',
          di: 'El alfil blanco apunta a f7 y, detrás del caballo, al rey negro. Las negras toman el caballo de e5.',
          hacer: [{ flecha: ['b3', 'g8'] }],
        },
        {
          san: 'Nxe5+ Kh7',
          di: 'El caballo de f7 recaptura en e5 y descubre el jaque del alfil de b3. Es un jaque descubierto: da jaque la pieza que estaba detrás. El rey huye a h7.',
          hacer: [{ flecha: ['b3', 'g8'] }],
        },
        {
          san: 'Qe4+',
          di: 'Qe4+ da jaque. Si el rey se mueve, el caballo salta con jaque y la dama blanca se come a la dama negra. Con tanta ventaja, las negras abandonan.',
          hacer: [{ flecha: ['e4', 'h7'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c16-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r3rnk1/ppp1qNp1/7p/2P1b3/3P1Q2/1B6/PP4PP/5RK1 w - - 0 22',
        objetivo: 'llega', destino: 'e5', pieza: 'f7', solucion: ['f7e5'],
        enunciado: 'Recaptura en e5 con el caballo y descubre un jaque con el alfil.',
        explicacion: 'Nxe5+: el caballo se va de f7 y el alfil de b3 da jaque. ¡Jaque descubierto!',
        pistas: { 'no-cumple-objetivo': 'El caballo de f7 puede capturar en e5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c16-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r3rn2/ppp1q1pk/7p/2P1N3/3P1Q2/1B6/PP4PP/5RK1 w - - 1 23',
        objetivo: 'llega', destino: 'e4', pieza: 'f4', solucion: ['f4e4'],
        enunciado: 'El rey negro está en h7. Da jaque con la dama: ¡prepara un golpe con el caballo!',
        explicacion: 'Qe4+ da jaque. Si el rey se mueve, tu caballo salta con jaque y tu dama ataca a la dama negra.',
        pistas: { 'no-cumple-objetivo': 'La dama de f4 puede ir a una casilla de la columna e.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces un gran ataque de Spassky!' },
  ],
};
