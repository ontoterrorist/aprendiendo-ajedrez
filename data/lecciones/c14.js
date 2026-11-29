// Partida clásica 14: Donald Byrne – Robert J. Fischer, Nueva York 1956 (Memorial Rosenwald), "la Partida del Siglo".
// Fuente de las jugadas: PGN de Adam Hunt, "Chess Strategy – Move by Move" (Everyman, 2013), contrastado con la cabecera
// del PGN de Mihail Marin, "Learn from Fischer" (2020): Rosenwald, 17 de octubre de 1956, 0-1 en 41 jugadas (41…Tc2#).
// Las explicaciones son de Pipo (originales, CC BY 4.0). Los ejercicios voltean los colores del FEN real porque juegan negras.

export default {
  id: 'c14',
  numero: 14,
  titulo: 'Byrne – Fischer',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Byrne – Fischer',
      texto: 'Nueva York, 1956. Un niño de 13 años, Bobby Fischer, regala su dama y gana. La llamaron "la Partida del Siglo".',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c14-linea',
      titulo: 'La Partida del Siglo',
      cabecera: 'Donald Byrne – Robert Fischer · Nueva York, 1956',
      lado: 'b',
      intro: 'Fischer tenía 13 años y lleva las negras. La partida completa dura 41 jugadas y acaba en mate; aquí vemos hasta la 25, cuando ya tiene el juego ganado. Memoriza el sacrificio de dama.',
      pasos: [
        {
          san: 'Nf3 Nf6',
          di: 'Los dos bandos sacan un caballo hacia el centro. Los caballos salen primero porque desde ahí vigilan casillas importantes.',
        },
        {
          san: 'c4 g6',
          di: 'Las blancas empujan el peón c para pelear por el centro. Las negras juegan g6: preparan el alfil en g7, desde donde vigilará la diagonal larga.',
        },
        {
          san: 'Nc3 Bg7',
          di: 'Sale otro caballo blanco y el alfil negro se instala en g7: desde esa esquina protege al rey y mira todo el tablero.',
        },
        {
          san: 'd4 O-O',
          di: 'Las blancas ya tienen dos peones en el centro. Las negras enrocan: rey a salvo y torre lista para entrar en la pelea.',
        },
        {
          san: 'Bf4 d5',
          di: 'El alfil blanco sale pronto. Las negras responden d5: golpean el centro blanco para que no crezca sin pelea.',
        },
        {
          san: 'Qb3 dxc4',
          di: 'La dama blanca ataca d5. Las negras cambian de plan: dxc4 se come un peón y de paso ataca a la dama.',
          hacer: [{ flecha: ['c4', 'b3'] }],
        },
        {
          san: 'Qxc4 c6',
          di: 'La dama recupera el peón. Las negras juegan c6: protegen d5 y se preparan para sacar los caballos con calma.',
        },
        {
          san: 'e4 Nbd7',
          di: 'Las blancas tienen un centro enorme, con peones en e4 y d4. El caballo negro sale a d7, y desde ahí irá a b6 a molestar a la dama.',
        },
        {
          san: 'Rd1 Nb6',
          di: 'La torre blanca va a la columna d. Nb6 ataca la dama, que tendrá que moverse otra vez. Las negras ganan tiempo con cada golpe.',
          hacer: [{ flecha: ['b6', 'c4'] }],
        },
        {
          san: 'Qc5 Bg4',
          di: 'Bg4 clava el caballo de f3 contra la torre: si el caballo se mueve, el alfil se come la torre. Clavar es dejar una pieza pegada a otra más valiosa.',
          hacer: [{ flecha: ['g4', 'd1'] }],
        },
        {
          san: 'Bg5 Na4',
          di: 'El alfil blanco apunta al peón e7. Pero el caballo negro salta a a4 y ataca a la dama de nuevo: ya la ha perseguido dos veces.',
          hacer: [{ flecha: ['a4', 'c5'] }],
        },
        {
          san: 'Qa3 Nxc3',
          di: 'La dama también apunta a e7. Las negras cambian su caballo por el de c3 y abren líneas hacia el rey blanco, que sigue en el centro.',
        },
        {
          san: 'bxc3 Nxe4',
          di: 'Las blancas recapturan. El caballo negro se come el peón e4: ahora ataca al alfil de g5 y al peón c3, y las piezas negras apuntan al rey blanco.',
        },
        {
          san: 'Bxe7 Qb6',
          di: 'El alfil blanco captura e7 y amenaza a la dama y a la torre negras a la vez. Una horquilla es un ataque doble. La dama escapa a b6.',
          hacer: [{ flecha: ['e7', 'd8'] }, { flecha: ['e7', 'f8'] }],
        },
        {
          san: 'Bc4 Nxc3',
          di: 'Las blancas amenazan llevarse la torre de f8. Pero el caballo negro toma c3 y ataca la torre de d1: las negras ya piensan solo en el rey blanco.',
        },
        {
          san: 'Bc5 Rfe8+',
          di: 'Bc5 ataca la dama negra. Rfe8+ es jaque por la columna e, que está abierta. El rey blanco se ve obligado a moverse.',
          hacer: [{ flecha: ['e8', 'e1'] }],
        },
        {
          san: 'Kf1 Be6',
          di: '¡La jugada genial! Be6 deja colgando la dama y ataca al alfil blanco. Si las blancas toman la dama, empieza una ola de jaques que no se detiene.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }, { flecha: ['e6', 'c4'] }],
        },
        {
          san: 'Bxb6 Bxc4+',
          di: 'Las blancas toman la dama. Pero Bxc4+ es jaque y se lleva el alfil blanco. Desde c4 el alfil negro apunta directo al rey en f1.',
          hacer: [{ flecha: ['c4', 'f1'] }],
        },
        {
          san: 'Kg1 Ne2+',
          di: 'El rey vuelve a g1 y el caballo negro da jaque desde e2. Al rey blanco le queda una sola casilla.',
          hacer: [{ flecha: ['e2', 'g1'] }],
        },
        {
          san: 'Kf1 Nxd4+',
          di: 'El caballo se come el peón de d4 y deja libre al alfil, que da jaque. Eso es un jaque descubierto: el que da jaque es la pieza que queda detrás.',
          hacer: [{ flecha: ['c4', 'f1'] }],
        },
        {
          san: 'Kg1 Ne2+',
          di: 'Otra vez Ne2+, y otra vez el rey tiene un solo paso. Las blancas no pueden hacer nada más que seguir a los jaques.',
        },
        {
          san: 'Kf1 Nc3+',
          di: 'El caballo salta a c3 y descubre al alfil otra vez. Además mira la torre de d1: es el golpe que viene.',
          hacer: [{ flecha: ['c3', 'd1'] }],
        },
        {
          san: 'Kg1 axb6',
          di: 'Por fin las negras recapturan el alfil que se había llevado la dama. El rey blanco sigue sin refugio y las negras tienen todas sus piezas en juego.',
        },
        {
          san: 'Qb4 Ra4',
          di: 'Ra4 ataca la dama de b4. Si la dama toma b6, el caballo negro se llevará la torre de d1: la dama no tiene escapatoria buena.',
          hacer: [{ flecha: ['a4', 'b4'] }],
        },
        {
          san: 'Qxb6 Nxd1',
          di: 'La dama come b6, pero el caballo negro captura la torre. Las negras tienen ahora más piezas, todas activas, y atacan a un rey blanco sin ayuda.',
          hacer: [{ marcar: ['d1'], tipo: 'zona' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c14-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '3r1k1r/p4ppp/q1N2n2/2bp2B1/2b5/1QP3P1/PP3PBP/R3R1K1 w - - 3 17',
        objetivo: 'llega', destino: 'e3', pieza: 'g5', solucion: ['g5e3'],
        enunciado: 'Colores cambiados: tú eres Fischer. Hay un golpe genial con el alfil de g5: ¡búscalo!',
        explicacion: 'Be3 (en la partida, Be6): deja la dama a tiro, pero ataca al alfil rival y prepara una ola de jaques.',
        pistas: { 'no-cumple-objetivo': 'Piensa en el alfil de g5: ¿qué casilla de la diagonal le da más veneno?' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c14-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '3r2kr/p4ppp/2N2n2/1qB5/8/1PP3P1/1P3PBP/R3R1K1 w - - 1 24',
        objetivo: 'llega', destino: 'a5', pieza: 'a1', solucion: ['a1a5'],
        enunciado: 'Colores cambiados: tú eres Fischer. Ataca la dama rival con una torre. ¡Mira lo que pasa si la toma!',
        explicacion: 'Ra5: si la dama come, tu caballo se lleva la torre de d8 y ganas mucho material.',
        pistas: { 'no-cumple-objetivo': 'La torre de a1 puede subir por la columna a hasta la dama rival.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la Partida del Siglo!' },
  ],
};
