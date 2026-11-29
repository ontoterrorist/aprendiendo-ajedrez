// Reloj de ajedrez para jugar con tablero de verdad: cada jugador toca su lado al terminar su jugada.
import { h } from '../ui/dom.js';
import { botonAccion } from '../ui/botones.js';
import { Reloj, RITMOS, RITMO_INICIAL, formatear } from './reloj-logica.js';
import { TEXTOS_HERRAMIENTAS as T } from '../textos/herramientas.js';

const NOMBRE = { w: T.blancas, b: T.negras };

export function mostrar(app) {
  const { shell, avatar, sonido } = app;
  const reloj = new Reloj(RITMOS.find((r) => r.id === RITMO_INICIAL));

  const lado = (color) => h('button', {
    class: 'reloj-lado', type: 'button', 'data-color': color,
    // pointerdown y no click: en un reloj cada milisegundo cuenta
    onPointerdown: (ev) => { ev.preventDefault(); tocar(color); },
    onKeydown: (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); tocar(color); } },
  });
  const ladoNegras = lado('b');
  const ladoBlancas = lado('w');

  const selector = h('select', { 'aria-label': T.ritmo, onChange: () => { reloj.reiniciar(RITMOS.find((r) => r.id === selector.value)); pintar(); } },
    RITMOS.map((r) => h('option', { value: r.id, selected: r.id === RITMO_INICIAL }, r.nombre)));
  const botonPausa = botonAccion('pausa', T.pausar, () => { if (reloj.estado === 'pausa') reloj.seguir(); else reloj.pausar(); pintar(); });
  const botonGirar = botonAccion('voltear', T.girar, () => el.classList.toggle('girado'));
  const botonReiniciar = botonAccion('repetir', T.reiniciarReloj, () => { reloj.reiniciar(); pintar(); });
  const centro = h('div', { class: 'reloj-centro' }, selector, botonPausa, botonReiniciar, botonGirar);
  const el = h('div', { class: 'reloj' }, ladoNegras, centro, ladoBlancas);
  shell.escena.replaceChildren(el);

  function tocar(color) {
    if (reloj.tocar(color)) sonido.reproducir('mover');
    pintar();
  }

  let avisado = false; // el aviso de "se acabó el tiempo" suena una sola vez por partida

  function pintar() {
    if (reloj.estado !== 'fin') avisado = false;
    for (const [color, boton] of [['b', ladoNegras], ['w', ladoBlancas]]) {
      const activo = reloj.estado === 'corriendo' && reloj.turno === color;
      boton.classList.toggle('activo', activo);
      boton.classList.toggle('sin-tiempo', reloj.sinTiempo === color);
      boton.replaceChildren(formatear(reloj.restante[color]), h('small', {}, NOMBRE[color]));
      boton.setAttribute('aria-label', `${NOMBRE[color]}: ${formatear(reloj.restante[color])}`);
    }
    botonPausa.disabled = reloj.estado === 'quieto' || reloj.estado === 'fin';
    const enPausa = reloj.estado === 'pausa';
    botonPausa.querySelector('.boton-texto').textContent = enPausa ? T.seguir : T.pausar;
    botonPausa.setAttribute('aria-label', enPausa ? T.seguir : T.pausar);
  }

  const intervalo = setInterval(() => {
    if (!reloj.actualizar()) return;
    pintar();
    if (reloj.estado === 'fin' && !avisado) {
      avisado = true;
      sonido.reproducir('error');
      avatar.decir(T.sinTiempo(NOMBRE[reloj.sinTiempo].toLowerCase()), { estado: 'sorprendido' });
    }
  }, 100);

  pintar();
  avatar.temaFrases = [T.saludoReloj];
  avatar.decir(T.saludoReloj, { estado: 'contento' });
  return { destruir() { clearInterval(intervalo); el.remove(); } };
}
