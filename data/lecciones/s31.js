// Superaventura 31: Enroques opuestos (cada rey enroca en un lado distinto: carrera de ataques contra el rey rival).
// Partida elegida: Kramnik – Radjabov, Linares 2003 (1-0, 36 jugadas, Francesa Avance). Kramnik enroca largo (10.O-O-O) y Radjabov
// corto (9...O-O). Kramnik avanza el peón f y lanza sus piezas contra el rey negro. Se ven las jugadas 22 a 36 (15 jugadas).
// Fuente de las jugadas: PGN de la carpeta de Eric, "Kramnik - Move by Move" (Lakdawala, Everyman 2013), partida 35 del libro;
// la misma partida está en "Who Dares Wins! Attacking the King on Opposite Sides" (D'Costa, Everyman 2010).
// Comprobado con Stockfish (prof. 16): f5, Rh3, Rxh6, Rh8+, Qxf8+, Ng5+ y Rh1+ son la primera opción del motor
// (ventaja de +1,6 tras f5, y de +6 en adelante tras Rh3). Qe8+ y Qf6 no son la primera opción, pero siguen ganando: por eso
// no se dicen "la mejor" ni se piden como ejercicio.
// Las blancas son el color del ganador (lado 'w'); los ejercicios son posiciones reales con las blancas al mover (sin voltear).
// Las explicaciones de Capi son originales (CC BY 4.0).

// Posición tras 21...Qc7, con 22.f5 por jugar (inicio de la línea).
const INICIO = '2b2rk1/r1q3p1/p3ppQp/1p1pP3/3N1P2/3R4/PPP3PP/1K1R4 w - - 5 22';

export default {
  id: 's31',
  numero: 31,
  titulo: 'Enroques opuestos',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Enroques opuestos',
      texto: 'Cada rey se esconde en un lado distinto. ¡Y empieza la carrera de ataques!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: INICIO,
      modo: 'suelta',
      pasos: [
        { di: 'Mira los reyes: el blanco está en b1 y el negro en g8. ¡Enrocaron en lados distintos!', hacer: [{ marcar: ['b1', 'g8'], tipo: 'zona' }] },
        { di: 'Ahora cada bando ataca al rey rival. Es una carrera: gana quien llega primero.', hacer: [{ limpiar: true }] },
        { di: 'Los peones blancos del lado negro pueden avanzar sin miedo: su propio rey está lejos, en el otro lado.', hacer: [{ flecha: ['f4', 'f5'] }, { marcar: ['g2', 'h2'], tipo: 'luz' }] },
        { di: 'El peón de f5 atacaría el peón de e6 y abriría camino hacia el rey negro.', hacer: [{ limpiar: true }, { marcar: ['e6'], tipo: 'objetivo' }, { marcar: ['g8'], tipo: 'x' }] },
        { di: 'Las torres blancas esperan en la columna d. Cuando se abra una columna hacia el rey rival, entrarán.', hacer: [{ limpiar: true }, { marcar: ['d1', 'd3'], tipo: 'sol' }] },
        { di: 'En una carrera cada jugada cuenta. Si una jugada no ataca ni defiende, ¡llegas tarde!', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's31-e1', tipo: 'toca', modo: 'ajedrez', fen: INICIO,
        objetivo: 'toca', acepta: { lista: ['b1'] }, solucion: ['b1'],
        enunciado: 'Toca el rey blanco, que enrocó en el lado de la dama.',
        explicacion: 'El rey blanco está en b1: enrocó largo. El negro enrocó corto, en g8.',
        pistas: { 'toca-otra': 'El lado de la dama es el de la izquierda. Busca allí un rey.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's31-e2', tipo: 'toca', modo: 'ajedrez', fen: INICIO,
        objetivo: 'toca', acepta: { lista: ['g8'] }, solucion: ['g8'],
        enunciado: 'Ahora toca el rey negro, el que vas a atacar.',
        explicacion: 'El rey negro está en g8, en el lado del rey. Está lejos de tu rey: ¡ataca sin miedo!',
        pistas: { 'toca-otra': 'Busca el rey que está a la derecha del tablero.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's31-e3', tipo: 'mueve', modo: 'ajedrez', fen: INICIO,
        objetivo: 'llega', pieza: 'f4', destino: 'f5', solucion: ['f4f5'],
        enunciado: 'Lanza el peón de f hacia el rey negro: un paso adelante.',
        explicacion: 'f5 ataca el peón de e6 y abre caminos hacia el rey negro.',
        pistas: {
          'pieza-no-corresponde': 'Usa el peón de la columna f.',
          'no-cumple-objetivo': 'El peón de f4 da un solo paso hacia adelante.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's31-e4', tipo: 'mueve', modo: 'ajedrez',
        fen: '2b2rk1/r5p1/pq2ppQp/1p1pPP2/3N4/3R4/PPP3PP/1K1R4 w - - 1 23',
        objetivo: 'llega', pieza: 'd3', destino: 'h3', solucion: ['d3h3'],
        enunciado: 'Lleva una torre a la columna h, hacia el rey negro.',
        explicacion: 'Rh3 pone la torre a la columna h. Ahora el peón de h6 está atacado por la dama y por la torre.',
        pistas: {
          'pieza-no-corresponde': 'Mueve la torre de d3.',
          'no-cumple-objetivo': 'La torre de d3 corre por la tercera fila hasta la columna h.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Entra al ataque',
      ejercicios: [
        {
          id: 's31-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: '2b2rk1/r5p1/pq2p1Qp/1p1ppP2/3N4/7R/PPP3PP/1K1R4 w - - 0 24',
          objetivo: 'llega', pieza: 'h3', destino: 'h6', solucion: ['h3h6'],
          enunciado: 'Come el peón que está delante del rey negro con tu torre.',
          explicacion: 'Rxh6 come el peón de h6. Tu torre y tu dama ya miran el rey negro.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la torre de h3.',
            'no-cumple-objetivo': 'La torre sube por la columna h y come un peón.',
          },
        },
        {
          id: 's31-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: '2b1Qrk1/r5p1/pq2p2R/1p1ppP2/3N4/8/PPP3PP/1K1R4 w - - 3 26',
          objetivo: 'llega', pieza: 'h6', destino: 'h8', solucion: ['h6h8'],
          enunciado: 'Da jaque con la torre. El rey tiene que comerla, ¡y tu dama gana la torre de f8!',
          explicacion: 'Rh8+ obliga al rey a comer la torre. Luego Qxf8+ gana la otra torre con jaque.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la torre de h6.',
            'no-cumple-objetivo': 'La torre sube por la columna h hasta el borde y da jaque.',
          },
        },
        {
          id: 's31-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: '2b1Qr1k/r5p1/pq2p3/1p1ppP2/3N4/8/PPP3PP/1K1R4 w - - 0 27',
          objetivo: 'llega', pieza: 'e8', destino: 'f8', solucion: ['e8f8'],
          enunciado: 'Ahora tu dama come una torre y da jaque.',
          explicacion: 'Qxf8+ come la torre de f8 con jaque. Entregaste una torre y ganaste otra.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la dama, que está en e8.',
            'no-cumple-objetivo': 'La dama come a su vecina de la fila: la torre de f8.',
          },
        },
        {
          id: 's31-e8', tipo: 'mueve', modo: 'ajedrez',
          fen: '2b2Q2/r1q3pk/p3P3/1p1p4/4p3/5N2/PPP3PP/1K1R4 w - - 0 30',
          objetivo: 'llega', pieza: 'f3', destino: 'g5', solucion: ['f3g5'],
          enunciado: 'Da jaque con el caballo al rey de h7.',
          explicacion: 'Ng5+ da jaque al rey de h7 y el caballo se acerca al ataque.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el caballo de f3.',
            'no-cumple-objetivo': 'El caballo salta hacia adelante, a la columna g.',
          },
        },
        {
          id: 's31-e9', tipo: 'mueve', modo: 'ajedrez',
          fen: '2b5/r1q5/p3P1p1/1p1p1QN1/4p1Pk/8/PPP5/1K1R4 w - - 0 34',
          objetivo: 'llega', pieza: 'd1', destino: 'h1', solucion: ['d1h1'],
          enunciado: 'Da jaque con tu torre por la columna h.',
          explicacion: 'Rh1+ da jaque por la columna h. Ahora el rey negro se queda sin refugio.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la torre de d1.',
            'no-cumple-objetivo': 'La torre baja por la primera fila hasta la columna h.',
          },
        },
      ],
    },
    {
      tipo: 'linea',
      id: 's31-linea',
      titulo: 'La carrera de Kramnik',
      cabecera: 'Kramnik – Radjabov · Linares, 2003',
      fen: INICIO,
      lado: 'w',
      final: 'abandono',
      intro: 'Vladimir Kramnik (blancas) enrocó largo y Teimour Radjabov (negras) enrocó corto. Kramnik ganó esta partida en Linares, 2003. Vemos de la jugada 22 a la 36: fíjate cómo ataca al rey negro.',
      pasos: [
        {
          san: 'f5 Qb6',
          di: 'Kramnik avanza el peón de f contra el rey negro y ataca el peón de e6. La dama negra pasa a b6 y ataca el caballo de d4.',
          hacer: [{ flecha: ['f4', 'f5'] }, { marcar: ['e6'], tipo: 'objetivo' }],
        },
        {
          san: 'Rh3 fxe5',
          di: 'La torre blanca va a la columna h y apunta al peón de h6, pegado al rey negro. Las negras comen el peón de e5.',
          hacer: [{ flecha: ['d3', 'h3'] }, { marcar: ['h6'], tipo: 'x' }],
        },
        {
          san: 'Rxh6 Rf6',
          di: 'La torre come el peón de h6. Las negras ponen la torre en f6 para cerrar el camino de la dama blanca.',
          hacer: [{ flecha: ['h3', 'h6'] }],
        },
        {
          san: 'Qe8+ Rf8',
          di: 'La dama blanca da jaque desde e8 y la torre negra vuelve a f8 a tapar.',
          hacer: [{ flecha: ['g6', 'e8'] }],
        },
        {
          san: 'Rh8+ Kxh8',
          di: 'Kramnik entrega una torre con jaque: el rey negro está obligado a comerla.',
          hacer: [{ flecha: ['h6', 'h8'] }, { marcar: ['h8'], tipo: 'x' }],
        },
        {
          san: 'Qxf8+ Kh7',
          di: 'La dama come la torre de f8 con jaque. El rey negro se va a h7. Kramnik dio una torre y ganó otra.',
          hacer: [{ flecha: ['e8', 'f8'] }],
        },
        {
          san: 'Nf3 Qc7',
          di: 'El caballo se acerca al ataque por f3. La dama negra cambia de sitio, a c7.',
          hacer: [{ flecha: ['d4', 'f3'] }],
        },
        {
          san: 'fxe6 e4',
          di: 'El peón blanco come en e6, ya muy cerca de la casilla f7. Las negras empujan el peón de e4 para atacar el caballo.',
          hacer: [{ flecha: ['f5', 'e6'] }],
        },
        {
          san: 'Ng5+ Kh6',
          di: 'El caballo da jaque desde g5 y el rey negro sale a h6.',
          hacer: [{ flecha: ['f3', 'g5'] }],
        },
        {
          san: 'h4 Kh5',
          di: 'Ahora avanza el peón de h, otro peón que se lanza contra el rey negro. El rey negro se va a h5.',
          hacer: [{ flecha: ['h2', 'h4'] }],
        },
        {
          san: 'Qf5 g6',
          di: 'La dama llega a f5 y el rey negro está casi rodeado. Las negras empujan el peón de g6 para atacar la dama.',
          hacer: [{ flecha: ['f8', 'f5'] }],
        },
        {
          san: 'g4+ Kxh4',
          di: 'El peón de g da jaque y el rey negro come el peón de h4. Los peones de g y h abrieron las casillas del rey negro.',
          hacer: [{ flecha: ['g2', 'g4'] }],
        },
        {
          san: 'Rh1+ Kg3',
          di: 'La torre blanca entra por la columna h con jaque. El rey negro avanza hasta g3, muy lejos de su refugio.',
          hacer: [{ flecha: ['d1', 'h1'] }],
        },
        {
          san: 'Rg1+ Kh4',
          di: 'La torre da otro jaque por la columna g y el rey negro vuelve a h4.',
          hacer: [{ flecha: ['h1', 'g1'] }],
        },
        {
          san: 'Qf6',
          di: 'La dama llega a f6. En el PGN la partida termina aquí, con victoria de Kramnik: su ataque llegó mucho antes que el de las negras.',
          hacer: [{ flecha: ['f5', 'f6'] }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes jugar con enroques opuestos: lanza tus peones y tus piezas contra el rey rival!' },
  ],
};
