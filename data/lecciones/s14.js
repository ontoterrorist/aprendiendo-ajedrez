// Superaventura 14: Romper el centro.
// Idea: un avance de peón en el centro (aquí e3-e4 y e4-e5) abre líneas para las piezas y gana espacio. Se hace cuando las piezas ya están listas.
// Partida real: Botvinnik – Kurajica, Hastings, 1966 (1-0, 41 jugadas). Botvinnik lleva las blancas.
// Fuente de las jugadas: PGN "Excelling at Chess [Everyman 2002] - Aagaard Jacob.pgn" (Everyman e-books de Eric). La misma partida (en trozos) está en "Mastering Chess Strategy [Everyman 2010] - Hellsten Johan.pgn".
// El fragmento (jugadas 15 a 26) parte de la posición tras 14...Nc6. Se contrastó con Stockfish: 18.e4 y 20.e5 son buenas (20.e5 deja a las blancas con gran ventaja), y 19...Red8 fue un error de las negras.
// Las explicaciones de Capi son originales (CC BY 4.0).

// Posición real tras 17...Nh5: mis torres están en e1 y f1, detrás del peón de e3.
const ANTES = 'r2qr1k1/p4pp1/1pn5/3p1N1n/3P3p/P2QPP2/1B4PP/4RRK1 w - - 2 18';

export default {
  id: 's14',
  numero: 14,
  titulo: 'Romper el centro',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Romper el centro',
      texto: 'Un peón avanza y de pronto se abren caminos para tus piezas. ¡Elige bien el momento!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: ANTES,
      modo: 'suelta',
      pasos: [
        { di: 'Mira el centro: mis peones de d4 y e3, y el peón negro de d5.', hacer: [{ marcar: ['d4', 'e3'], tipo: 'objetivo' }, { marcar: ['d5'], tipo: 'x' }] },
        { di: 'Puedo romper el centro con un avance de peón: e3-e4.', hacer: [{ limpiar: true }, { mover: ['e3', 'e4'] }, { flecha: ['e3', 'e4'] }] },
        { di: 'Ahora mi peón ataca a d5 y se abre la columna e. ¡Mis torres de e1 y f1 ya están listas!', hacer: [{ limpiar: true }, { flecha: ['e4', 'd5'] }, { marcar: ['e1', 'f1'], tipo: 'luz' }] },
        { di: 'Y otro avance, e4-e5, le quita a las negras las casillas f6 y d6.', hacer: [{ limpiar: true }, { mover: ['e4', 'e5'] }, { marcar: ['f6', 'd6'], tipo: 'x' }] },
        { di: 'Romper el centro abre líneas y gana espacio. Antes de romper, pon tus piezas listas.', hacer: [{ limpiar: true }, { marcar: ['e5'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's14-e1', tipo: 'toca', modo: 'ajedrez', fen: ANTES,
        objetivo: 'toca', acepta: { lista: ['e3'] }, solucion: ['e3'],
        enunciado: 'Toca el peón del centro que puede avanzar para romper.',
        explicacion: 'El peón de e3 puede avanzar a e4. El de d4 está bloqueado por d5.',
        pistas: { 'toca-otra': 'Busca un peón blanco del centro con la casilla de delante libre.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's14-e2', tipo: 'mueve', modo: 'ajedrez', fen: ANTES,
        objetivo: 'llega', pieza: 'e3', destino: 'e4', solucion: ['e3e4'],
        enunciado: 'Rompe el centro con el peón de e3.',
        explicacion: 'Botvinnik jugó e4: ataca d5 y abre la columna e para sus torres.',
        pistas: {
          'pieza-no-corresponde': 'Usa el peón de e3.',
          'no-cumple-objetivo': 'Avanza el peón una casilla.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Con la partida de Botvinnik',
      ejercicios: [
        {
          id: 's14-e3', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r2r2k1/p4pp1/1pn2q2/3p1N1n/3PP2p/P2Q1P2/6PP/2B1RRK1 w - - 3 20',
          objetivo: 'llega', pieza: 'e4', destino: 'e5', solucion: ['e4e5'],
          enunciado: 'Partida real. Avanza otra vez el peón de e4 para atacar la dama.',
          explicacion: 'e5 ataca a la dama negra y le quita f6 y d6. Una gran jugada.',
          pistas: {
            'pieza-no-corresponde': 'Usa el peón de e4.',
            'no-cumple-objetivo': 'Un paso más con el peón, hacia la dama negra.',
          },
        },
        {
          id: 's14-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r2r2k1/p4pp1/1pn3q1/3pPN1n/3P3p/P2Q1P2/6PP/2B1RRK1 w - - 1 21',
          objetivo: 'llega', pieza: 'f3', destino: 'f4', solucion: ['f3f4'],
          enunciado: 'Protege el peón de e5 con otro peón.',
          explicacion: 'Con f4, el peón de e5 queda protegido y las blancas siguen con espacio.',
          pistas: {
            'pieza-no-corresponde': 'Usa el peón de f3.',
            'no-cumple-objetivo': 'Un peón en f4 cuida a e5.',
          },
        },
        {
          id: 's14-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r2r2k1/p4pp1/1pn5/3pPN1n/3P1Pqp/P2Q4/6PP/2B1RRK1 w - - 1 22',
          objetivo: 'llega', pieza: 'f1', destino: 'f3', solucion: ['f1f3'],
          enunciado: 'Sube la torre de f1 a f3 para unirte al ataque.',
          explicacion: 'Con las columnas abiertas, las torres entran al ataque. Botvinnik jugó Rf3.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la torre de f1.',
            'no-cumple-objetivo': 'La torre sube por la columna f, dos casillas.',
          },
        },
      ],
    },
    // Línea final: Botvinnik – Kurajica, Hastings 1966 (jugadas 15 a 26 de 41).
    {
      tipo: 'linea',
      id: 's14-linea',
      titulo: 'e4 y e5 en Hastings',
      cabecera: 'Botvinnik – Kurajica · Hastings, 1966',
      fen: 'r2qr1k1/p4ppp/1pn2n2/3p4/3P4/P2QPPN1/6PP/R1B2RK1 w - - 3 15',
      lado: 'w',
      intro: 'Botvinnik (blancas) jugó contra Kurajica en Hastings, en 1966. Vemos las jugadas 15 a 26 de 41: primero prepara sus piezas y luego rompe el centro con e4 y e5. Botvinnik ganó.',
      pasos: [
        {
          san: 'Bb2 h5',
          di: 'El alfil se pone en b2. Las negras empujan el peón de h5.',
          hacer: [{ marcar: ['b2'], tipo: 'luz' }],
        },
        {
          san: 'Rae1 h4',
          di: 'La torre va a e1, detrás del peón de e3: así estará lista cuando se abra la columna e. El peón negro ataca al caballo de g3.',
          hacer: [{ marcar: ['e1'], tipo: 'luz' }, { flecha: ['h4', 'g3'] }],
        },
        {
          san: 'Nf5 Nh5',
          di: 'El caballo salta a f5. El caballo negro va a h5: ya no vigila e4.',
          hacer: [{ flecha: ['g3', 'f5'] }, { marcar: ['e4'], tipo: 'zona' }],
        },
        {
          san: 'e4 Qf6',
          di: '¡La ruptura! e3-e4 ataca a d5 y abre la columna e. La dama negra ataca al caballo de f5.',
          hacer: [{ flecha: ['e3', 'e4'] }, { flecha: ['e4', 'd5'] }],
        },
        {
          san: 'Bc1 Red8',
          di: 'El alfil vuelve a c1 y mira hacia h6. La torre negra va a d8: fue un error, porque no ve el golpe e5.',
          hacer: [{ flecha: ['c1', 'h6'] }],
        },
        {
          san: 'e5 Qg6',
          di: 'Segundo avance: e4-e5 ataca a la dama y le quita las casillas f6 y d6. La dama se va a g6.',
          hacer: [{ flecha: ['e5', 'f6'] }, { marcar: ['f6', 'd6'], tipo: 'x' }],
        },
        {
          san: 'f4 Qg4',
          di: 'El peón de f4 protege a e5. La dama negra sale a g4.',
          hacer: [{ flecha: ['f4', 'e5'] }],
        },
        {
          san: 'Rf3 Re8',
          di: 'Con la columna f abierta, la torre sube a f3 para unirse al ataque.',
          hacer: [{ flecha: ['f1', 'f3'] }],
        },
        {
          san: 'Ref1 Rad8',
          di: 'La otra torre también va a la columna f. Las dos torres apuntan al flanco de rey negro.',
          hacer: [{ marcar: ['f1', 'f3'], tipo: 'luz' }],
        },
        {
          san: 'h3 Qg6',
          di: 'El peón de h3 echa a la dama negra de g4.',
          hacer: [{ flecha: ['h3', 'g4'] }],
        },
        {
          san: 'Nxh4 Qe4',
          di: 'El caballo gana el peón de h4. La dama negra se mete en e4, pero las blancas la tienen vigilada.',
          hacer: [{ marcar: ['h4'], tipo: 'sol' }],
        },
        {
          san: 'g4 Nxd4',
          di: 'El peón de g4 ataca al caballo de h5. Las negras contestan con Nxd4. Las blancas están mucho mejor y Botvinnik ganó la partida.',
          hacer: [{ flecha: ['g4', 'h5'] }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes romper el centro: piezas listas, avance de peón y líneas abiertas!' },
  ],
};
