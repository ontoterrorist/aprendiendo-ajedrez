// Táctica 4: Descubiertas.
// Jaque descubierto (la pieza que se aparta destapa un jaque), ataque descubierto (lo que se destapa ataca algo valioso)
// y doble jaque (dos jaques a la vez: solo se sale moviendo el rey).
// La línea final es Nimzowitsch – Ryckhoff, 1910 (PGN de la carpeta de Eric: "My System", comprobada con el validador).
// Las explicaciones de Capi son originales (CC BY 4.0).

const JAQUE_DESC = '4k3/ppp2ppp/8/8/4B3/8/PPP2PPP/4R1K1 w - - 0 1';
const ATAQUE_DESC = '6k1/ppp1q1pp/8/8/8/8/PPP1BPPP/4R1K1 w - - 0 1';
const DOBLE = '3qkr2/pp1p1ppp/8/8/4N3/8/PPP2PPP/4R1K1 w - - 0 1';

/** Ejercicio de una jugada en modo ajedrez; `extra` trae objetivo, solucion, textos y pistas. */
const mueve = (id, fen, extra) => ({ id, tipo: 'mueve', modo: 'ajedrez', fen, ...extra });

export default {
  id: 't04',
  numero: 4,
  titulo: 'Descubiertas',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Descubiertas',
      texto: 'Una pieza se aparta y deja ver a otra que estaba escondida detrás. ¡Sorpresa para el rival!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: JAQUE_DESC,
      modo: 'suelta',
      pasos: [
        { di: 'Mira tu torre y tu alfil. Están en la misma columna y el alfil tapa a la torre.', hacer: [{ marcar: 'e1', tipo: 'sol' }, { marcar: 'e4', tipo: 'luz' }] },
        { di: 'Más arriba, en esa misma columna, está el rey negro.', hacer: [{ limpiar: true }, { marcar: 'linea:e1-e8', tipo: 'pista' }, { marcar: 'e8', tipo: 'objetivo' }] },
        { di: 'Si el alfil se aparta, ¡la torre da jaque sin moverse!', hacer: [{ limpiar: true }, { mover: ['e4', 'd3'] }, { flecha: ['e1', 'e8'] }] },
        { di: 'Eso es un jaque descubierto: el jaque lo da la pieza que se quedó quieta.', hacer: [{ reiniciar: true }, { marcar: 'e1', tipo: 'sol' }] },
        { di: 'Lo mejor: el alfil es libre de hacer otra cosa, como comerse algo. Y el rival solo puede pensar en su rey.', hacer: [{ limpiar: true }, { mover: ['e4', 'h7'] }, { marcar: 'e8', tipo: 'x' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't04-e1', tipo: 'toca', modo: 'ajedrez', fen: JAQUE_DESC,
        objetivo: 'toca', acepta: { lista: ['e4'] }, solucion: ['e4'],
        enunciado: 'Toca la pieza que tapa a tu torre. Si se mueve, habrá jaque descubierto.',
        explicacion: 'El alfil de e4 estorba. Cuando se aparta, la torre ve al rey.',
        pistas: { 'toca-otra': 'Sube con la mirada por la columna e, desde tu torre. ¿Qué pieza encuentras primero?' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: mueve('t04-e2', '4k3/ppp2ppp/2q5/4N3/8/8/PPP2PPP/4R1K1 w - - 0 1', {
        objetivo: 'captura', destino: 'c6', solucion: ['e5c6'],
        enunciado: 'Come la dama con tu caballo. ¡Y la torre da jaque a la vez!',
        explicacion: 'El caballo se come la dama y destapa la torre. El rey tiene que huir y la dama ya es tuya.',
        pistas: {
          'pieza-no-corresponde': 'Busca la pieza tuya que puede comerse la dama negra.',
          'no-cumple-objetivo': 'Tu caballo ataca a la dama. Cómela y la torre dará jaque.',
        },
      }),
    },
    {
      tipo: 'explicacion',
      fen: ATAQUE_DESC,
      modo: 'suelta',
      pasos: [
        { di: 'Ahora detrás del alfil no está el rey, ¡está la dama negra!', hacer: [{ marcar: 'linea:e1-e7', tipo: 'pista' }, { marcar: 'e7', tipo: 'v9' }] },
        { di: 'El alfil salta a c4 y da jaque al rey.', hacer: [{ limpiar: true }, { mover: ['e2', 'c4'] }, { flecha: ['c4', 'g8'] }] },
        { di: 'Pero al irse, la torre quedó mirando a la dama. ¡Dos amenazas con una sola jugada!', hacer: [{ marcar: 'linea:e1-e7', tipo: 'pista' }] },
        { di: 'El rival debe salvar a su rey. No le queda tiempo para la dama.', hacer: [{ limpiar: true }, { mover: ['g8', 'h8'] }] },
        { di: 'Eso es un ataque descubierto. La torre se come la dama.', hacer: [{ mover: ['e1', 'e7'] }, { marcar: 'e7', tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: mueve('t04-e3', ATAQUE_DESC, {
        objetivo: 'llega', pieza: 'e2', destino: 'c4', solucion: ['e2c4'],
        enunciado: 'Da jaque con el alfil y deja a tu torre atacando la dama.',
        explicacion: 'Con el alfil en c4, el rey está en jaque y la dama cuelga de la torre.',
        pistas: {
          'pieza-no-corresponde': 'El alfil va en diagonal. Busca la diagonal que llega al rey.',
          'no-cumple-objetivo': 'Hay una casilla donde el alfil da jaque. Desde ahí la torre ve a la dama.',
        },
      }),
    },
    {
      tipo: 'explicacion',
      fen: DOBLE,
      modo: 'suelta',
      pasos: [
        { di: 'Otra vez la torre está tapada, ahora por un caballo. El rey negro está encerrado entre sus piezas.', hacer: [{ marcar: 'linea:e1-e8', tipo: 'pista' }] },
        { di: 'El caballo salta a d6. Da jaque él mismo y además destapa la torre.', hacer: [{ limpiar: true }, { mover: ['e4', 'd6'] }, { flecha: ['d6', 'e8'] }, { flecha: ['e1', 'e8'] }] },
        { di: 'Dos jaques a la vez. Se llama doble jaque.', hacer: [{ marcar: 'e8', tipo: 'x' }] },
        { di: 'Ante un jaque se puede tapar o comer a quien lo da. Con dos a la vez, eso no sirve: solo el rey puede moverse.', hacer: [{ limpiar: true }] },
        { di: 'Aquí el rey no tiene casillas libres. ¡Jaque mate!', hacer: [{ marcar: 'e8', tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'Descubre y gana',
      ejercicios: [
        mueve('t04-e4', '3rkr2/pppp1ppp/8/4N3/8/8/PPP2PPP/4R1K1 w - - 0 1', {
          objetivo: 'mate1', solucion: ['e5c4', 'e5c6', 'e5d3', 'e5f3', 'e5g4', 'e5g6'],
          enunciado: 'Da jaque mate descubriendo la torre. ¡Cuidado con d7 y f7!',
          explicacion: 'Casi cualquier salto del caballo es mate. Pero en d7 o f7 el rey se lo comería.',
          pistas: { 'no-cumple-objetivo': 'Mueve el caballo y deja la columna libre. Si lo pones junto al rey, él se lo come.' },
        }),
        mueve('t04-e5', '2rkq3/ppp1p1pp/8/8/3N4/8/PPP2PPP/1K1R4 w - - 0 1', {
          objetivo: 'mate1', solucion: ['d4c6', 'd4e6'],
          enunciado: 'Da jaque mate con un doble jaque.',
          explicacion: 'El caballo da jaque y destapa la torre. Con dos jaques, la dama no puede taparlos.',
          pistas: { 'no-cumple-objetivo': 'Un salto sin jaque propio permite tapar con la dama. Busca el caballo que también da jaque.' },
        }),
        mueve('t04-e6', '3q1rk1/pp4pp/8/3R4/8/1B6/PPP2PPP/6K1 w - - 0 1', {
          objetivo: 'captura', destino: 'd8', solucion: ['d5d8'],
          enunciado: 'Come la dama con la torre. ¡Tu alfil da jaque desde atrás!',
          explicacion: 'La torre come la dama y el alfil da jaque. La de f8 no puede recapturar: el rey está en jaque.',
          pistas: {
            'pieza-no-corresponde': 'Busca la pieza tuya que llega a la dama negra.',
            'no-cumple-objetivo': 'Tu alfil mira al rey, pero la torre lo tapa. Si la torre come algo, hay jaque descubierto.',
          },
        }),
        mueve('t04-e7', '2bkr3/ppp2ppp/8/8/8/8/PPPB1PPP/3R2K1 w - - 0 1', {
          objetivo: 'mate1', solucion: ['d2g5'],
          enunciado: 'Da jaque mate en una jugada con el alfil. ¡Es un doble jaque!',
          explicacion: 'Bg5 da jaque con el alfil y destapa la torre de d1. El rey no tiene casillas y no puede capturar nada.',
          pistas: { 'no-cumple-objetivo': 'Mueve el alfil a una casilla donde también dé jaque. Así hay dos jaques a la vez.' },
        }),
      ],
    },
    {
      tipo: 'linea',
      id: 't04-linea',
      titulo: 'Doble jaque en la columna e',
      cabecera: 'Nimzowitsch – Ryckhoff · 1910',
      lado: 'w',
      final: 'mate',
      intro: 'Una partida corta de 1910 del gran maestro Aaron Nimzowitsch. Dura 12 jugadas y termina con un doble jaque mate. Sigue de cerca tu torre y tu alfil. ¡Dale a Siguiente!',
      pasos: [
        { san: 'e4 e5', di: 'Las dos partes abren con el peón del rey. Así empiezan muchísimas partidas.' },
        { san: 'Nf3 Nc6', di: 'Tu caballo ataca el peón de e5 y las negras lo defienden con su caballo.' },
        { san: 'Bb5 Nf6', di: 'Tu alfil sale a b5 y apunta hacia el rey negro. Las negras sacan su otro caballo.', hacer: [{ marcar: 'b5', tipo: 'sol' }] },
        { san: 'O-O d6', di: 'Enroque corto: tu rey se pone a salvo y la torre queda en f1. Las negras defienden el centro con d6.' },
        { san: 'd4 Nxe4', di: 'Abres el centro con d4, pero las negras se comen el peón de e4 con su caballo.' },
        { san: 'd5 a6', di: 'Tu peón llega a d5 y ataca al caballo de c6. Las negras responden atacando tu alfil con a6.', hacer: [{ flecha: ['d5', 'c6'] }, { flecha: ['a6', 'b5'] }] },
        { san: 'Bd3 Nf6', di: 'Tu alfil se retira a d3 y ataca al caballo de e4, que huye a f6.' },
        { san: 'dxc6 e4', di: 'Tu peón se come el caballo de c6. Las negras empujan e4 y atacan a tu caballo de f3 y a tu alfil.', hacer: [{ flecha: ['e4', 'f3'] }, { flecha: ['e4', 'd3'] }] },
        { san: 'Re1 d5', di: 'Tu torre se pone en e1, frente al peón de e4. Las negras lo protegen con d5.', hacer: [{ marcar: 'e1', tipo: 'sol' }] },
        {
          san: 'Be2 exf3',
          di: 'Tu alfil se aparta a e2. Las negras comen el caballo y, al irse, el peón de e4 deja libre la columna e. ¡Tu alfil tapa a tu torre! Más allá espera el rey negro.',
          hacer: [{ marcar: 'linea:e1-e8', tipo: 'pista' }, { marcar: 'e2', tipo: 'luz' }],
        },
        { san: 'cxb7 Bxb7', di: 'Tu peón come en b7 y amenaza coronar. Las negras lo recapturan con el alfil, sin ver el peligro en la columna e.' },
        {
          san: 'Bb5#',
          di: 'Doble jaque: el alfil da jaque por la diagonal b5–e8 y, al irse de e2, destapa la torre, que da jaque por la columna e. No se puede tapar ni comer los dos: jaque mate.',
          hacer: [{ flecha: ['b5', 'e8'] }, { flecha: ['e1', 'e8'] }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes hacer descubiertas y dobles jaques!' },
  ],
};
