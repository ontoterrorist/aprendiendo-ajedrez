// Partida clásica 21: La Bourdonnais – McDonnell, Londres 1834 (duelos de 1834 entre ambos), 0-1. Gambito de dama aceptado con un alfil que salta a f2.
// Elección documentada: de las muchas partidas de 1834 entre los dos me quedo con esta porque (1) aparece en colecciones de partidas famosas
// (immortal_games.pgn) y en el manual de Lasker; (2) la idea se ve en el tablero: un alfil que toma en f2, una dama perdida a cambio de piezas
// y una horquilla de caballo (jaque al rey y ataque a la torre); (3) las blancas son La Bourdonnais, como pide el título "Blancas – Negras".
// La famosa partida siciliana de Kasparov (Mis grandes predecesores, 16.ª del match) tiene a McDonnell con blancas y no encaja con este título.
// Fuentes de las jugadas: immortal_games.pgn ("La Bourdonnais - McDonnell", 1834, 0-1, 38 jugadas, termina 38...Rh3#) y Lasker's Manual of Chess
// (mismas jugadas hasta la 36...Ne3). Los PGN no traen número de partida ni evento; "Londres" viene del match de 1834.
// La línea se corta tras 24...Nxd2 (las negras ya ganan por mucho). Lleva el color del ganador: las negras (lado 'b').
// Los ejercicios tienen los colores invertidos (blancas siempre al mover). Comprobado con Stockfish (prof. 20): 14...Ne3+ y 21...Bxf3 son las mejores;
// 23...Nxf3+ gana mucho (la mejor era 23...Bxd2+); 9.Kxf2 era mejor que 9.Kf1.
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c21',
  numero: 21,
  titulo: 'Bourdonnais – McDonnell',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Bourdonnais – McDonnell',
      texto: 'Londres, 1834. Una partida famosa: con negras, McDonnell salta con su alfil a f2 y gana con una horquilla de caballo.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c21-linea',
      titulo: 'El alfil que salta a f2',
      cabecera: 'La Bourdonnais – McDonnell · Londres, 1834',
      lado: 'b',
      intro: 'En 1834 estos dos maestros se enfrentaron muchas veces en Londres. Esta es una de sus partidas más famosas: McDonnell, con negras, sacrifica y gana con ideas muy claras. Vemos las primeras 24 jugadas.',
      pasos: [
        {
          san: 'd4 d5 c4 dxc4',
          di: 'La Bourdonnais abre con el peón de dama y ofrece un peón con c4 (el gambito de dama). McDonnell lo acepta y se lo come. Las blancas lo querrán recuperar con piezas activas.',
        },
        {
          san: 'e4 e5',
          di: 'Las blancas toman el centro con e4. McDonnell no se asusta: contesta e5 y ataca el centro con un peón.',
          hacer: [{ flecha: ['e5', 'd4'] }],
        },
        {
          san: 'd5 f5',
          di: 'd5 gana espacio y cierra el centro. McDonnell ataca el peón de e4 con f5: así obliga a las blancas a decidir qué hacer con él.',
          hacer: [{ flecha: ['f5', 'e4'] }],
        },
        {
          san: 'Nc3 Nf6',
          di: 'El caballo blanco defiende e4. McDonnell saca su caballo a f6, que también mira a e4: dos piezas negras contra un solo peón.',
        },
        {
          san: 'Bxc4 Bc5',
          di: 'Las blancas recuperan el peón con el alfil. McDonnell pone su alfil en c5, apuntando a f2: esa casilla solo la cuida el rey, y es una zona débil.',
          hacer: [{ flecha: ['c5', 'f2'] }],
        },
        {
          san: 'Nf3 Qe7',
          di: 'Nf3 saca una pieza más. McDonnell mueve la dama a e7: protege su alfil de c5 y se prepara para enrocar.',
        },
        {
          san: 'Bg5 Bxf2+',
          di: 'El alfil de g5 clava el caballo de f6 contra la dama. ¡Y McDonnell responde con un golpe audaz: Bxf2+, jaque y un peón de regalo!',
          hacer: [{ marcar: ['f2'], tipo: 'sol' }],
          variantes: [
            {
              nombre: 'Con el rey: Kxf2',
              san: 'Kxf2 Qc5+ Ke1 Qxc4 Nxe5',
              di: 'Tomar el alfil con el rey era mejor: Stockfish ve a las blancas algo mejor aquí. El rey se escapa a e1 y las blancas toman el peón de e5.',
            },
          ],
        },
        {
          san: 'Kf1 Bb6',
          di: 'Las blancas no toman el alfil: el rey va a f1. Fue una jugada menos buena (Stockfish prefería Kxf2). McDonnell retira el alfil a b6, a salvo y con un peón de más.',
        },
        {
          san: 'Qe2 f4',
          di: 'La dama blanca sale a e2. McDonnell avanza f4: gana espacio y le quita casillas al alfil de g5, que ya no puede irse por f4 ni por e3.',
          hacer: [{ marcar: ['f4'], tipo: 'zona' }],
        },
        {
          san: 'Rd1 Bg4',
          di: 'La torre blanca sale a d1. McDonnell desarrolla su alfil a g4 y clava el caballo de f3: detrás de él está la dama de e2.',
          hacer: [{ flecha: ['g4', 'e2'] }],
        },
        {
          san: 'd6 cxd6',
          di: 'El peón de d5 salta a d6 para abrir camino. McDonnell lo captura con el peón de c y ya lleva dos peones de ventaja.',
        },
        {
          san: 'Nd5 Nxd5',
          di: 'El caballo salta a d5 y ataca la dama de e7. McDonnell se come el caballo, pero así deja f6: ahora el alfil de g5 puede tomar la dama.',
        },
        {
          san: 'Bxe7 Ne3+',
          di: 'El alfil blanco se come la dama. Pero McDonnell ya lo tenía previsto: ¡Ne3+! Da jaque al rey de f1 y a la vez ataca la torre de d1. Una horquilla.',
          hacer: [{ flecha: ['e3', 'f1'] }, { flecha: ['e3', 'd1'] }],
        },
        {
          san: 'Ke1 Kxe7',
          di: 'El rey se va a e1 y McDonnell toma el alfil con su rey. Cambió la dama por un caballo y un alfil, tiene dos peones más y el caballo de e3 sigue atacando la torre.',
        },
        {
          san: 'Qd3 Rd8',
          di: 'La dama blanca va a d3 para pelear en la columna d. McDonnell pone una torre en d8, frente a la dama y la torre rivales.',
        },
        {
          san: 'Rd2 Nc6',
          di: 'La torre blanca huye a d2. McDonnell saca su último caballo a c6: ya tiene todas sus piezas jugando mientras las blancas siguen enredadas.',
        },
        {
          san: 'b3 Ba5',
          di: 'b3 protege el alfil de c4. McDonnell lleva el alfil a a5 y clava la torre de d2 contra el rey de e1: esa torre no se puede mover sin peligro.',
          hacer: [{ flecha: ['a5', 'e1'] }],
        },
        {
          san: 'a3 Rac8',
          di: 'a3 prepara b4 para echar al alfil de a5. McDonnell trae la otra torre a c8, que ahora apunta al alfil de c4.',
        },
        {
          san: 'Rg1 b5',
          di: 'La torre blanca de h1 se pasa a g1. McDonnell empuja el peón a b5 y ataca el alfil de c4.',
          hacer: [{ flecha: ['b5', 'c4'] }],
        },
        {
          san: 'Bxb5 Bxf3',
          di: 'El alfil blanco se come el peón. McDonnell quita al caballo de f3: era el que protegía a las dos torres y al rey. ¡La mejor jugada, según Stockfish!',
          hacer: [{ flecha: ['g4', 'f3'] }],
        },
        {
          san: 'gxf3 Nd4',
          di: 'Las blancas toman con el peón de g. El caballo negro salta a d4: ataca el alfil de b5 y el peón de f3, que será su próximo blanco.',
          hacer: [{ flecha: ['d4', 'f3'] }],
        },
        {
          san: 'Bc4 Nxf3+',
          di: 'El alfil se salva en c4. ¡Y ahora llega la horquilla final: Nxf3+ da jaque al rey y ataca las dos torres, la de d2 y la de g1!',
          hacer: [{ flecha: ['f3', 'd2'] }, { flecha: ['f3', 'g1'] }, { flecha: ['f3', 'e1'] }],
        },
        {
          san: 'Kf2 Nxd2',
          di: 'El rey se aparta y el caballo se come la torre de d2. Las negras ganan muchísimo material y aquí cortamos la lección: ¡la partida ya está decidida!',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c21-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '3r1k1r/pp2q1pp/5n2/2b1pPB1/3NP3/1B1P4/PP2b1PP/RN2K2R w KQ - 0 14',
        objetivo: 'llega', pieza: 'd4', destino: 'e6', solucion: ['d4e6'],
        enunciado: 'Colores cambiados: perdiste la dama, pero tu caballo puede dar jaque y atacar una torre a la vez.',
        explicacion: 'Ne6+ da jaque al rey y ataca la torre de d8: una horquilla.',
        pistas: { 'no-cumple-objetivo': 'Salta con el caballo de d4 a una casilla que dé jaque al rey.', 'pieza-no-corresponde': 'Usa el caballo de d4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c21-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '4k1r1/3r2pp/pp1qNn2/4pPB1/Bb2P3/2NP4/P3K1PP/2RR4 w - - 0 21',
        objetivo: 'llega', pieza: 'g5', destino: 'f6', solucion: ['g5f6'],
        enunciado: 'Colores cambiados: el caballo rival protege sus dos torres y a su rey. ¡Quítalo con tu alfil!',
        explicacion: 'Bxf6 elimina al defensor; después tu caballo podrá saltar con jaque y atacar las torres.',
        pistas: { 'no-cumple-objetivo': 'Toma con el alfil de g5 el caballo de f6.', 'pieza-no-corresponde': 'Usa el alfil de g5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c21-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '4k1r1/3r3p/pp1qNp2/2bNpP2/B3P3/3P4/P3K1PP/2RR4 w - - 2 23',
        objetivo: 'llega', pieza: 'd5', destino: 'f6', solucion: ['d5f6'],
        enunciado: 'Colores cambiados: tu caballo puede dar jaque y atacar las dos torres rivales. ¡Encuéntralo!',
        explicacion: 'Nxf6+ es jaque y ataca las torres de d7 y g8: una horquilla que gana mucho material.',
        pistas: { 'no-cumple-objetivo': 'El caballo de d5 salta a f6, tomando un peón con jaque.', 'pieza-no-corresponde': 'Usa el caballo de d5.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de La Bourdonnais y McDonnell!' },
  ],
};
