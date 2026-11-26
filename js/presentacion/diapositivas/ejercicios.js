// "Tu turno" (un ejercicio guiado) y "Desafío" (3 a 5 ejercicios, sin marcar las jugadas posibles).
// Para avanzar hay que resolver el ejercicio o pedirle a Pipo que lo muestre.
import { h } from '../../ui/dom.js';
import { icono } from '../../ui/iconos.js';
import { ejerciciosDe } from '../../lecciones.js';
import { SesionEjercicio } from '../../sesion/ejercicio.js';
import { TEXTOS } from '../../textos/interfaz.js';
import { crearCajaTablero, coordenadasPara } from '../cajaTablero.js';

const MAX = 3;

export function crearEjercicios(slide, ctx) {
  const lista = ejerciciosDe(slide);
  const guiado = slide.tipo === 'tuTurno';
  const { tablero, caja } = crearCajaTablero(ctx, undefined);

  const texto = h('p', { class: 'consigna-texto' });
  const botonVoz = h('button', { class: 'boton-icono boton-chico', type: 'button', 'aria-label': 'Escuchar la consigna', onClick: () => ctx.voz.hablar(texto.textContent) }, icono('altavoz', 22));
  const ganadas = h('div', { class: 'ganadas', 'aria-live': 'polite' });
  const pips = lista.map(() => h('span', { class: 'pip-ejercicio' }, icono('estrella-vacia', 18)));
  const consigna = h('div', { class: 'consigna' },
    botonVoz, texto, ganadas);
  const el = h('div', { class: 'ejercicios' }, consigna,
    guiado ? null : h('div', { class: 'pips-ejercicios', 'aria-hidden': 'true' }, pips), caja);

  let sesion = null;
  let indice = 0;
  const resuelto = () => ctx.resueltos.has(lista[indice].id);

  function pintarEstrellas(n) {
    ganadas.replaceChildren(...Array.from({ length: MAX }, (_, i) =>
      h('span', { class: `ganada${i < n ? ' llena' : ''}`, style: { animationDelay: `${i * 0.15}s` } }, icono(i < n ? 'estrella' : 'estrella-vacia', 26))));
  }

  function alResolver(res) {
    ctx.resueltos.set(res.id, res);
    ctx.almacen.guardarEjercicio(res.id, res);
    pintarEstrellas(res.estrellas);
    const pip = pips[lista.findIndex((e) => e.id === res.id)];
    if (pip) {
      pip.replaceChildren(icono('estrella', 18));
      pip.classList.add('hecho');
    }
    ctx.sonido.reproducir('estrella');
    ctx.refrescar();
  }

  function empezar(i) {
    sesion?.destruir();
    indice = i;
    const ej = lista[i];
    texto.textContent = ej.enunciado;
    ganadas.replaceChildren();
    pips.forEach((p, k) => p.classList.toggle('actual', k === i));
    tablero.coordenadas(coordenadasPara(ctx, ej.coordenadas));
    sesion = new SesionEjercicio({
      ej, tablero, avatar: ctx.avatar, sonido: ctx.sonido, guiado,
      alResolver, alError: (tipo) => ctx.almacen.registrarError(tipo),
    });
    ctx.avatar.temaFrases = [ej.enunciado, ej.explicacion];
    sesion.iniciar();
    const previo = ctx.resueltos.get(ej.id);
    if (previo) pintarEstrellas(previo.estrellas);
    ctx.refrescar();
  }

  const ofrecerAyuda = () => ctx.avatar.decir(TEXTOS.ayudaOfrecida, {
    estado: 'atento',
    acciones: [
      { texto: TEXTOS.pista, icono: 'pista', onClick: () => sesion.pedirPista() },
      { texto: TEXTOS.muestrame, icono: 'ojo', principal: true, onClick: () => sesion.mostrar() },
    ],
  });

  return {
    el,
    tablero,
    interactiva: true,
    get coordenadasFijas() { return lista[indice].coordenadas !== undefined; },
    acciones: [
      { icono: 'pista', texto: TEXTOS.pista, onClick: () => sesion.pedirPista(), habilitada: () => !sesion.terminado },
      { icono: 'ojo', texto: TEXTOS.muestrame, onClick: () => sesion.mostrar(), habilitada: () => !sesion.terminado },
    ],
    activar() {
      ctx.avatar.onAyuda = ofrecerAyuda;
      const primero = lista.findIndex((e) => !ctx.resueltos.has(e.id));
      empezar(primero === -1 ? 0 : primero);
    },
    puedeAvanzar: resuelto,
    avanzar() {
      if (guiado || indice >= lista.length - 1) return false;
      empezar(indice + 1);
      return true;
    },
    retroceder() {
      if (guiado || indice === 0) return false;
      empezar(indice - 1);
      return true;
    },
    destruir() {
      sesion?.destruir();
      ctx.avatar.onAyuda = ctx.ayudaPorDefecto;
    },
  };
}
