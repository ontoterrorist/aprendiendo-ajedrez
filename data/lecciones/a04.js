// Apertura 4: Negras con 1…e5 (II). Las otras jugadas que pueden probar las blancas después de 1.e4 e5:
// el Gambito de Rey (2.f4), la Apertura Vienesa (2.Nc3), el Alfil del rey (2.Bc4), el Centro y el Gambito Danés (2.d4)
// y los Cuatro caballos (3.Nc3). Las líneas se comprobaron con el explorador de maestros de Lichess
// (https://explorer.lichess.ovh/masters). Las explicaciones son de Capi (originales, CC BY 4.0).
// El niño lleva las negras (lado 'b'): repite sus jugadas y el rival (las blancas) contesta solo.

// Trampa de la Vienesa (1.e4 e5 2.Nc3 Nf6 3.f4 d5 4.fxe5 Nxe4 5.d3 Qh4+ 6.g3), con los colores volteados para que el niño
// mueva con blancas: allí las negras juegan Nxg3 (horquilla a torre y alfil), aquí Nxg6.
const ESPEJO_TRAMPA_VIENESA = 'r1bqkbnr/ppp4p/2np2p1/4N2Q/3Pp3/8/PPP2PPP/RNB1KB1R w KQkq - 0 6';

export default {
  id: 'a04',
  numero: 4,
  titulo: 'Negras con 1…e5 (II)',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Negras con 1…e5 (II)',
      texto: 'Las blancas no siempre juegan lo mismo. Hoy: una respuesta clara para cada idea.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a04-gambito-rey',
      titulo: 'Contra 2.f4: Gambito de Rey',
      cabecera: 'Gambito de Rey aceptado · Negras',
      lado: 'b',
      intro: 'Un gambito es regalar un peón para jugar más rápido. Si te lo ofrecen, puedes comerlo y devolver el golpe en el centro. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Centro contra centro, como siempre.',
        },
        {
          san: 'f4 exf4',
          di: 'Las blancas ofrecen su peón de f: es el Gambito de Rey. Tú lo aceptas con exf4. Ahora tienes un peón de más, pero ellas tendrán piezas muy activas.',
          hacer: [{ flecha: ['e5', 'f4'] }],
          variantes: [
            {
              nombre: '¿Y si 3.Bc4?',
              san: 'Bc4 Nf6 Nc3 c6',
              di: 'El alfil blanco apunta a f7. Tú sacas el caballo a f6 y, después de Nc3, juegas c6: así prepararás d5 con firmeza.',
            },
          ],
        },
        {
          san: 'Nf3 d5',
          di: 'El caballo blanco cuida f4. Tú respondes con d5: contra un gambito, lo mejor es pelear de inmediato por el centro.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'exd5 Nf6',
          di: 'Las blancas capturan tu peón de d5 y tú sacas el caballo a f6. Ese peón blanco de d5 queda bajo ataque.',
          hacer: [{ flecha: ['f6', 'd5'] }],
          variantes: [
            {
              nombre: '¿Y si 5.Bc4?',
              san: 'Bc4 Nxd5 O-O Be7',
              di: 'Recuperas el peón con el caballo, que queda muy bien en el centro. Después Be7 prepara tu enroque. Sencillo y sólido.',
            },
          ],
        },
        {
          san: 'Bb5+ c6',
          di: 'El alfil blanco da jaque. Tú tapas con c6, y de paso atacas el alfil con un peón. Es la forma más barata de salir de un jaque.',
          hacer: [{ flecha: ['c6', 'b5'] }],
        },
        {
          san: 'dxc6 Nxc6',
          di: 'Las blancas toman el peón de c6 y tú lo recuperas con el caballo. Cuenta los peones: has cambiado dos por dos, ¡el material está igualado!',
          hacer: [{ marcar: ['c6'], tipo: 'sol' }],
        },
        {
          san: 'd4 Bd6',
          di: 'Las blancas toman el centro con d4. Tú pones el alfil en d6, apuntando hacia el flanco del rey blanco. Tus piezas están activas y listas para enrocar.',
          hacer: [{ flecha: ['d6', 'h2'] }],
        },
        {
          san: 'O-O O-O',
          di: 'Los dos reyes enrocan. Tu rey queda a salvo y todas tus piezas están activas. Buen resultado para aceptar un gambito.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'a04-viena',
      titulo: 'Contra 2.Nc3: Apertura Vienesa',
      cabecera: 'Gambito de Viena · Negras',
      lado: 'b',
      intro: 'Con 2.Nc3 las blancas sacan un caballo antes de mover f4. Tú sacas otro caballo y, si empujan f4, vuelves a golpear en el centro. ¡Vamos!',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Centro contra centro.',
        },
        {
          san: 'Nc3 Nf6',
          di: 'Las blancas sacan un caballo y tú también. Nf6 ataca el peón de e4 y se prepara para un buen centro. Sin miedo: es una jugada natural.',
          hacer: [{ flecha: ['f6', 'e4'] }],
          variantes: [
            {
              nombre: '¿Y si 3.Nf3?',
              san: 'Nf3 Nc6',
              di: 'Si sacan el otro caballo, tú juegas Nc6. Quedan cuatro caballos en juego: es la apertura de los Cuatro caballos, que viene en esta misma lección.',
            },
            {
              nombre: '¿Y si 3.Bc4?',
              san: 'Bc4 Nc6 d3 Bb4',
              di: 'El alfil blanco apunta a f7. Tú sacas Nc6 y, después de d3, clavas el caballo de c3 con Bb4. Piezas fuera y juego tranquilo.',
            },
            {
              nombre: '¿Y si 3.g3?',
              san: 'g3 d5 exd5 Nxd5 Bg2 Nxc3 bxc3 Bd6',
              di: 'Las blancas preparan su alfil por g2. Tú contestas con el centro: d5, y cambias caballos. Su estructura de peones queda rota; la tuya, sana.',
            },
          ],
        },
        {
          san: 'f4 d5',
          di: 'Es el Gambito de Viena: f4 ataca el centro. Tú no comes el peón: contestas con d5, un golpe al centro. Regla de oro: contra un gambito, ataca el centro.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'fxe5 Nxe4',
          di: 'Las blancas capturan e5 y tu caballo salta a e4, a una casilla central. Un caballo en el centro vale mucho. El peón de e5 de ellas será débil.',
          hacer: [{ flecha: ['f6', 'e4'] }],
          variantes: [
            {
              nombre: 'Trampa: 5.d3 Qh4+',
              san: 'd3 Qh4+ g3 Nxg3 hxg3 Qxh1+',
              di: 'Si empujan d3, Qh4+ es jaque. Con g3, Nxg3 ataca torre y alfil. Si capturan con hxg3, Qxh1+ se lleva la torre: ganas torre por caballo.',
            },
            {
              nombre: '¿Y si 5.Qf3?',
              san: 'Qf3 Nc6',
              di: 'La dama ataca tu caballo y a f7. Pero el peón de d5 protege tu caballo de e4. Sigues con Nc6 y desarrollas otra pieza: no hay prisa.',
            },
          ],
        },
        {
          san: 'Nf3 Be7',
          di: 'El caballo blanco sale a f3. Tú sacas el alfil a e7 y preparas el enroque. Así tu rey estará a salvo en cuanto quieras.',
          hacer: [{ marcar: ['e7'], tipo: 'sol' }],
        },
        {
          san: 'd4 O-O',
          di: 'Las blancas ponen un peón fuerte en d4. Tú enrocas: rey en la esquina y torre al centro. ¡Primero la seguridad!',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'Bd3 f5',
          di: 'Con f5 apoyas a tu caballo de e4. Un caballo bien apoyado en el centro es muy fuerte, y los peones blancos no pueden echarlo con facilidad.',
          hacer: [{ flecha: ['f5', 'e4'] }, { marcar: ['e4'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'a04-alfil-rey',
      titulo: 'Contra 2.Bc4: Alfil del rey',
      cabecera: 'Apertura del Alfil del rey · Negras',
      lado: 'b',
      intro: 'Con 2.Bc4 las blancas sacan el alfil antes que el caballo. Tú respondes con Nf6 y construyes un centro sólido con c6 y d5. ¡Vamos!',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Centro contra centro.',
        },
        {
          san: 'Bc4 Nf6',
          di: 'El alfil blanco apunta a f7, pero tú sacas el caballo a f6: ataca e4 y vigila las casillas de tu rey.',
          hacer: [{ flecha: ['c4', 'f7'] }, { flecha: ['f6', 'e4'] }],
          variantes: [
            {
              nombre: '¿Y si 3.d4?',
              san: 'd4 exd4 Nf3 Nc6',
              di: 'Quieren abrir el centro. Tú comes en d4 y sacas el caballo a c6 para defenderte. Cuida a tu rey y saca las piezas rápido.',
            },
            {
              nombre: '¿Y si 3.Nc3?',
              san: 'Nc3 Nc6 d3 Bb4',
              di: 'Es la Vienesa con el alfil en c4. Tú sacas Nc6 y clavas el caballo de c3 con Bb4. Tres piezas fuera: bien desarrollado.',
            },
          ],
        },
        {
          san: 'd3 c6',
          di: 'd3 protege e4 con calma. Tú juegas c6: preparas el golpe d5, que tomará el centro y cerrará el camino del alfil de c4.',
          hacer: [{ marcar: ['c6'], tipo: 'sol' }],
        },
        {
          san: 'Nf3 d5',
          di: 'Cuando las blancas sacan el caballo, tú juegas d5. Tienes peones en e5 y d5, un centro gigante. Y tu caballo de f6 lo apoya.',
          hacer: [{ marcar: ['d5', 'e5'], tipo: 'zona' }],
        },
        {
          san: 'Bb3 Bd6',
          di: 'El alfil blanco se retira a b3 y tú sacas el tuyo a d6, protegiendo e5 y mirando hacia el flanco del rey rival. Dos piezas fuera.',
          hacer: [{ flecha: ['d6', 'e5'] }],
        },
        {
          san: 'Nc3 O-O',
          di: 'Las blancas sacan su otro caballo. Tú enrocas: rey seguro y centro firme. Con el rey a salvo, ya puedes pensar en jugar con tus peones.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'a04-centro-danes',
      titulo: 'Contra 2.d4: Centro y Gambito Danés',
      cabecera: 'Partida del Centro / Gambito Danés · Negras',
      lado: 'b',
      intro: 'Con 2.d4 las blancas abren el centro enseguida. Tú comes el peón y, si te ofrecen más, contestas con el golpe de d5. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Centro contra centro.',
        },
        {
          san: 'd4 exd4',
          di: 'Las blancas atacan tu peón de e5 con d4. Tú lo cambias con exd4: abres el centro en vez de tenerle miedo.',
          hacer: [{ flecha: ['e5', 'd4'] }],
          variantes: [
            {
              nombre: '¿Y si 3.Qxd4? (Partida del Centro)',
              san: 'Qxd4 Nc6 Qe3 Nf6',
              di: 'La dama sale demasiado pronto. Tú atacas con Nc6 y, tras Qe3, sacas Nf6: ganas jugadas porque la dama blanca no tiene un buen lugar.',
            },
            {
              nombre: '¿Y si 3.Nf3?',
              san: 'Nf3 Nc6',
              di: 'Si sacan el caballo, tú juegas Nc6. Es la misma posición de la Partida Escocesa de la lección anterior: ¡ya sabes qué hacer!',
            },
          ],
        },
        {
          san: 'c3',
          di: 'Es el Gambito Danés: las blancas quieren dar peones a cambio de ataque. Lo más fácil es no comerlos: contesta con d5.',
          hacer: [{ marcar: ['c3'], tipo: 'zona' }],
          variantes: [
            {
              nombre: 'Aceptar: 3…dxc3 4.Bc4 cxb2',
              san: 'dxc3 Bc4 cxb2 Bxb2 d5 Bxd5 Nf6',
              di: 'Si aceptas, ganas dos peones, pero las blancas atacan con muchas piezas. Devuelves material con d5 y Nf6. Es más difícil: ¡mejor declinar!',
            },
          ],
        },
        {
          san: 'd5 exd5',
          di: 'd5 golpea el centro. Las blancas capturan, pero tú tienes una respuesta tranquila: la dama recupera el peón sin riesgo.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'Qxd5 cxd4',
          di: 'Tu dama recupera el peón y las blancas toman el peón de d4. Fíjate: ya cambiaste peones y no tienes problemas de material.',
          hacer: [{ flecha: ['d8', 'd5'] }],
        },
        {
          san: 'Nc6 Nf3',
          di: 'Nc6 saca otra pieza y ataca el peón de d4. Las blancas lo defienden sacando el caballo a f3.',
          hacer: [{ flecha: ['c6', 'd4'] }],
        },
        {
          san: 'Bg4 Be2',
          di: 'Bg4 clava el caballo de f3 contra su dama: si se mueve, el alfil se come la dama. Las blancas se defienden con Be2.',
          hacer: [{ flecha: ['g4', 'f3'] }, { flecha: ['f3', 'd1'] }],
        },
        {
          san: 'Bb4+',
          di: 'Bb4+ es jaque y las blancas deben protegerse. Tu partida va bien: piezas activas, rey a salvo y nada de riesgos innecesarios.',
          hacer: [{ flecha: ['b4', 'e1'] }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'a04-cuatro-caballos',
      titulo: 'Contra 3.Nc3: Cuatro caballos',
      cabecera: 'Partida de los Cuatro caballos · Negras',
      lado: 'b',
      intro: 'Cuando las blancas sacan el segundo caballo, hay cuatro caballos en el tablero. Tú te quedas con una respuesta simétrica y sólida. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Centro contra centro.',
        },
        {
          san: 'Nf3 Nc6',
          di: 'El caballo blanco ataca e5 y tu caballo lo defiende.',
        },
        {
          san: 'Nc3 Nf6',
          di: 'Las blancas sacan su segundo caballo y tú también. Cuatro caballos fuera, ¡cada bando se desarrolla bien! Es una apertura muy segura.',
          hacer: [{ marcar: ['c3', 'f6'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '¿Y si 4.d4?',
              san: 'd4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 cxd5 O-O O-O',
              di: 'Cambian en el centro. Tú clavas con Bb4 y, tras los cambios, juegas d5. Resultado: centro igualado y los dos reyes enrocados.',
            },
            {
              nombre: '¿Y si 4.g3?',
              san: 'g3 d5 exd5 Nxd5 Bg2 Nxc3 bxc3 Bd6',
              di: 'Las blancas preparan g3. Tú contestas con el golpe d5 y cambias caballos. Sus peones quedan duplicados; tú juegas Bd6 con calma.',
            },
            {
              nombre: '¿Y si 4.Bc4?',
              san: 'Bc4 Nxe4 Nxe4 d5 Bd3 dxe4 Bxe4 Bd6',
              di: 'Aquí puedes comer e4: tras Nxe4, d5 ataca alfil y caballo a la vez. Recuperas la pieza y el juego queda igualado y sencillo.',
            },
          ],
        },
        {
          san: 'Bb5',
          di: 'El alfil blanco clava tu caballo de c6, igual que en la Ruy López. Tú tienes dos buenas respuestas: Bb4, simétrica, o Nd4.',
          hacer: [{ flecha: ['b5', 'c6'] }],
          variantes: [
            {
              nombre: '¿Y si 4…Nd4?',
              san: 'Nd4 Ba4 Bc5 Nxe5 O-O Nd3 Bb6',
              di: 'Nd4 ataca el alfil de b5. Es otra defensa famosa, pero más difícil de aprender. Con Bb4, la que verás aquí, juegas igual que las blancas.',
            },
          ],
        },
        {
          san: 'Bb4 O-O',
          di: 'Bb4 es lo mismo que hicieron las blancas: clava el caballo de c3. Ellas enrocan primero. Tú copias esa buena idea y también enrocarás.',
          hacer: [{ flecha: ['b4', 'c3'] }],
        },
        {
          san: 'O-O d3',
          di: 'Tú enrocas: rey seguro. Las blancas refuerzan e4 con d3. Los dos bandos están muy parejos, así que piensa antes de cada jugada.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'd6 Bg5',
          di: 'd6 protege e5 y libera a tu alfil de c8. Las blancas clavan tu caballo de f6 contra la dama con Bg5. Ten cuidado con esa clavada.',
          hacer: [{ flecha: ['g5', 'f6'] }],
        },
        {
          san: 'Bxc3 bxc3',
          di: 'Cambias tu alfil por el caballo de c3. Las blancas recapturan y quedan con peones doblados en la columna c. Eso es una pequeña debilidad.',
          hacer: [{ marcar: ['c3', 'c2'], tipo: 'x' }],
        },
        {
          san: 'Qe7 Re1',
          di: 'Qe7 protege e5 una vez más. Tu caballo de f6 queda clavado contra la dama, pero está bien protegido. Re1 presiona la columna e.',
          hacer: [{ flecha: ['e7', 'e5'] }],
        },
        {
          san: 'Nd8',
          di: 'El caballo retrocede a d8 para ir a e6, de donde apoyará tu centro. Parece raro, pero es un plan clásico: un caballo que da un rodeo para llegar a un lugar mejor.',
          hacer: [{ flecha: ['c6', 'd8'] }, { flecha: ['d8', 'e6'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a04-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: ESPEJO_TRAMPA_VIENESA,
        objetivo: 'llega', pieza: 'e5', destino: 'g6', solucion: ['e5g6'],
        enunciado: 'La trampa de la Vienesa, al revés. ¡Salta con el caballo y ataca dos piezas a la vez!',
        explicacion: 'Nxg6 ataca torre y alfil. Si hxg6, Qxh8+ gana la torre.',
        pistas: { 'no-cumple-objetivo': 'Tu caballo de e5 puede comer un peón y atacar la torre y el alfil.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya tienes una respuesta clara para cada idea de las blancas después de 1.e4 e5!' },
  ],
};
