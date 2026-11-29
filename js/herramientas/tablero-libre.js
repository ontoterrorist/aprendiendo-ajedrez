// Tablero libre: se juega por los dos bandos con las reglas completas, se deshace, se voltea,
// se carga un FEN o un PGN, se copia lo jugado y se abre la posición en el análisis de Lichess.
import { h } from '../ui/dom.js';
import { icono } from '../ui/iconos.js';
import { botonAccion as boton } from '../ui/botones.js';
import { copiarTexto } from '../ui/portapapeles.js';
import { PosicionAjedrez } from '../reglas/posicion.js';
import { FEN_INICIAL, textoNotacion } from '../reglas/linea.js';
import { crearCajaTablero } from '../presentacion/cajaTablero.js';
import { TEXTOS_HERRAMIENTAS as T } from '../textos/herramientas.js';

const lichessAnalisis = (fen) => `https://lichess.org/analysis/${fen.replaceAll(' ', '_')}`;

/** Frase de estado: de quién es el turno, o cómo terminó la partida. */
function estadoDe(pos) {
  if (pos.esMate()) return T.mate(pos.turno === 'w' ? 'negras' : 'blancas');
  if (pos.esAhogado()) return T.ahogado;
  if (pos.esTablas()) return T.tablas;
  const turno = pos.turno === 'w' ? T.turnoBlancas : T.turnoNegras;
  return pos.enJaque() ? `${turno} ${T.jaque}` : turno;
}

export function mostrar(app) {
  const { shell, avatar, sonido } = app;
  const { tablero, caja } = crearCajaTablero({ ...app, animar: app.animar() }, undefined);
  caja.classList.add('herr-tablero');

  let pos = PosicionAjedrez.desdeFen(FEN_INICIAL);
  let rehacerLista = []; // jugadas deshechas que se pueden volver a poner

  const estado = h('p', { class: 'herr-estado', 'aria-live': 'polite' });
  const notacion = h('p', { class: 'herr-notacion', 'aria-label': T.notacionAria });
  const cuadro = h('textarea', { rows: 4, placeholder: T.cargarPista, 'aria-label': T.cargarAria, spellcheck: 'false' });
  const panelCargar = h('div', { class: 'herr-cargar', hidden: true },
    cuadro,
    h('div', { class: 'herr-barra' },
      boton('check', T.cargarOk, cargar, { principal: true, etiqueta: T.cargarOk }),
      boton('cerrar', T.cerrar, () => { panelCargar.hidden = true; }, { etiqueta: T.cerrar })));
  const enlace = h('a', { class: 'boton boton-chico boton-accion', href: '#', target: '_blank', rel: 'noopener noreferrer', 'aria-label': T.lichess },
    icono('externo', 22), h('span', { class: 'boton-texto' }, T.lichess));

  const botones = {
    deshacer: boton('deshacer', T.deshacer, deshacer),
    rehacer: boton('rehacer', T.rehacer, rehacer),
    voltear: boton('voltear', T.voltear, () => { tablero.orientar(!tablero.voltea); marcarUltima(); }),
    reiniciar: boton('nuevo', T.reiniciar, () => cambiarPosicion(PosicionAjedrez.desdeFen(FEN_INICIAL))),
    cargar: boton('cargar', T.cargar, () => { panelCargar.hidden = !panelCargar.hidden; if (!panelCargar.hidden) cuadro.focus(); }),
    fen: boton('copiar', T.copiarFen, () => copiar(pos.fen(), T.copiadoFen), { etiqueta: T.etiquetaFen }),
    pgn: boton('copiar', T.copiarPgn, () => copiar(pos.pgn() || pos.fen(), T.copiadoPgn), { etiqueta: T.etiquetaPgn }),
  };
  const barra = h('div', { class: 'herr-barra' }, ...Object.values(botones), enlace);
  const el = h('div', { class: 'herr herr-con-tablero' }, estado, caja, notacion, barra, panelCargar);
  shell.escena.replaceChildren(el);

  // ---------- lo que se ve ----------
  function marcarUltima() {
    tablero.limpiar();
    const ultima = pos.chess.history({ verbose: true }).at(-1);
    if (ultima) tablero.marcar([ultima.from, ultima.to], 'ultima');
  }

  function pintar() {
    estado.textContent = estadoDe(pos);
    const jugadas = pos.jugadasHechas();
    notacion.textContent = jugadas.length ? textoNotacion(jugadas) : T.sinJugadas;
    notacion.scrollTop = notacion.scrollHeight;
    enlace.href = lichessAnalisis(pos.fen());
    botones.deshacer.disabled = !jugadas.length;
    botones.rehacer.disabled = !rehacerLista.length;
    tablero.el.dataset.fen = pos.fen(); // sirve para depurar y para las pruebas
  }

  function cambiarPosicion(nueva) {
    pos = nueva;
    rehacerLista = [];
    tablero.poner(pos.piezas);
    marcarUltima();
    pintar();
  }

  // ---------- jugar ----------
  tablero.modoToque = false;
  tablero.puedeSeleccionar = (sq) => pos.piezas.get(sq)?.c === pos.turno;
  tablero.onSeleccion = (sq) => tablero.seleccionar(sq, pos.movimientosDe(sq));
  tablero.onIntento = (from, to) => {
    const mov = pos.movimientos().find((m) => m.from === from && m.to === to);
    if (!mov) { sonido.reproducir('error'); tablero.sacudir(from); return false; }
    const desc = pos.mover(mov);
    rehacerLista = [];
    sonido.reproducir(desc.captured ? 'capturar' : 'mover');
    tablero.aplicar(desc);
    pintar();
    return true;
  };
  tablero.poner(pos.piezas);
  pintar();

  // ---------- botones ----------
  function deshacer() {
    const m = pos.deshacer();
    if (!m) return;
    rehacerLista.push(m.san);
    tablero.poner(pos.piezas);
    marcarUltima();
    pintar();
  }

  function rehacer() {
    const san = rehacerLista.pop();
    if (!san) return;
    const desc = pos.moverSan(san);
    sonido.reproducir(desc.captured ? 'capturar' : 'mover');
    tablero.aplicar(desc);
    pintar();
  }

  function cargar() {
    try {
      cambiarPosicion(PosicionAjedrez.desdeTexto(cuadro.value));
    } catch {
      avatar.decir(T.cargarNo, { estado: 'atento' });
      return;
    }
    panelCargar.hidden = true;
    cuadro.value = '';
    avatar.decir(T.cargado, { estado: 'contento' });
  }

  async function copiar(texto, dicho) {
    avatar.decir(await copiarTexto(texto) ? dicho : T.copiarNo, { estado: 'contento' });
  }

  avatar.temaFrases = [T.saludoTablero];
  avatar.decir(T.saludoTablero, { estado: 'contento' });
  return { destruir() { el.remove(); } };
}
