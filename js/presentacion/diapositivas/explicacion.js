// Explicación: un tablero animado va mostrando el concepto, paso a paso.
// "Siguiente" avanza un paso; al llegar al último, pasa a la diapositiva que sigue.
import { h } from '../../ui/dom.js';
import { Animador } from '../animador.js';
import { crearCajaTablero } from '../cajaTablero.js';

export function crearExplicacion(slide, ctx) {
  const { tablero, caja } = crearCajaTablero(ctx, slide.coordenadas);
  const animador = new Animador(tablero, slide, { sonido: ctx.sonido, animar: ctx.animar });
  const pips = slide.pasos.map(() => h('span', { class: 'pip' }));
  const el = h('div', { class: 'explicacion' }, caja, h('div', { class: 'pips', 'aria-hidden': 'true' }, pips));
  let paso = 0;

  const mostrar = async (k) => {
    paso = k;
    pips.forEach((p, i) => p.classList.toggle('activo', i <= k));
    ctx.avatar.decir(slide.pasos[k].di, { estado: 'atento' });
    await animador.irA(k);
    ctx.refrescar(); // un paso puede mostrar u ocultar las coordenadas: el botón debe enterarse
  };

  return {
    el,
    tablero,
    interactiva: false,
    coordenadasFijas: slide.coordenadas !== undefined,
    activar() {
      ctx.avatar.temaFrases = slide.pasos.map((p) => p.di);
      mostrar(0);
    },
    avanzar() {
      if (paso >= slide.pasos.length - 1) return false;
      mostrar(paso + 1);
      return true;
    },
    retroceder() {
      if (paso <= 0) return false;
      mostrar(paso - 1);
      return true;
    },
    destruir() { animador.detener(); },
  };
}
