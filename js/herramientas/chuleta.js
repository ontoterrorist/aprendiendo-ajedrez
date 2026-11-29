// Chuleta de bolsillo: lo que se olvida justo cuando hace falta. Solo datos y una función que los dibuja.
import { h } from '../ui/dom.js';
import { TEXTOS_HERRAMIENTAS as T } from '../textos/herramientas.js';

const tabla = (cabecera, filas) => h('table', {},
  h('thead', {}, h('tr', {}, cabecera.map((c) => h('th', { scope: 'col' }, c)))),
  h('tbody', {}, filas.map((f) => h('tr', {}, f.map((celda) => h('td', {}, celda))))));
const lista = (items, ordenada = false) => h(ordenada ? 'ol' : 'ul', {}, items.map((i) => h('li', {}, i)));

const TARJETAS = [
  {
    titulo: 'Valor de las piezas',
    cuerpo: () => [
      tabla(['Pieza', 'Puntos'], [['Peón', '1'], ['Caballo', '3'], ['Alfil', '3'], ['Torre', '5'], ['Dama', '9'], ['Rey', 'No se cambia: ¡se protege!']]),
      h('p', {}, 'Los dos alfiles juntos valen un poquito más que dos caballos. Una torre por un caballo y un peón es un cambio parejo.'),
    ],
  },
  {
    titulo: 'Leer la notación',
    cuerpo: () => [
      tabla(['Pieza', 'Inglés (la app, Lichess)', 'Español en papel'], [
        ['Rey', 'K', 'R'], ['Dama', 'Q', 'D'], ['Torre', 'R', 'T'], ['Alfil', 'B', 'A'], ['Caballo', 'N', 'C'], ['Peón', '(nada)', '(nada)'],
      ]),
      lista([
        'x = captura (Nxe5)', '+ = jaque, # = jaque mate', 'O-O = enroque corto, O-O-O = enroque largo', '= = corona (e8=Q)',
        '! buena jugada, !! brillante, ? dudosa, ?? grave, !? interesante',
      ]),
    ],
  },
  {
    titulo: 'Antes de mover',
    cuerpo: () => [lista([
      '¿Qué quiere hacer mi rival con su última jugada?',
      'Busco primero jaques, luego capturas, luego amenazas, tanto mías como suyas.',
      '¿La casilla a la que voy está protegida? ¿Dejo algo sin defensa?',
      'Si no hay táctica: mejoro mi peor pieza.',
      'Respiro. Miro el tablero entero una vez más y recién ahí muevo.',
    ], true)],
  },
  {
    titulo: 'La apertura en cinco ideas',
    cuerpo: () => [lista([
      'Ocupa el centro con peones (e4, d4).',
      'Saca caballos y alfiles hacia el centro.',
      'Enroca pronto: rey a salvo, torre al juego.',
      'No muevas la misma pieza dos veces sin una razón.',
      'La dama espera; que no salga antes de tiempo.',
    ], true)],
  },
  {
    titulo: 'Las tácticas en una línea',
    cuerpo: () => [lista([
      'Horquilla: una pieza ataca a dos a la vez.',
      'Clavada: una pieza no se puede mover porque detrás hay otra más valiosa.',
      'Enfilada: la pieza valiosa está delante y, al moverse, deja caer la de atrás.',
      'Descubierta: muevo una pieza y destapo el ataque de otra. Si la que se mueve da jaque, mejor.',
      'Desvío y atracción: obligo a una pieza a dejar su puesto.',
      'Mate del pasillo: el rey sin casillas por culpa de sus propios peones.',
    ])],
  },
  {
    titulo: 'Finales que hay que saber',
    cuerpo: () => [lista([
      'Rey y dama contra rey: se acorrala sin dar ahogado.',
      'Rey y torre contra rey: se empuja al borde, de a una fila.',
      'Rey y peón: el rey va por delante del peón; la oposición decide.',
      'Torre activa: mejor atacar que defender.',
      'Con dudas: ¡activa al rey en el final!',
    ])],
  },
];

export function mostrar(app) {
  const { shell, avatar } = app;
  const el = h('div', { class: 'herr' },
    h('div', { class: 'herr-tarjetas' },
      TARJETAS.map((t) => h('section', { class: 'tarjeta' }, h('h3', {}, t.titulo), ...t.cuerpo()))));
  shell.escena.replaceChildren(el);
  avatar.temaFrases = [T.saludoChuleta];
  avatar.decir(T.saludoChuleta, { estado: 'contento' });
  return { destruir() { el.remove(); } };
}
