// La gran partida: el niño elige cómo juega Capi (tres niveles) y juega una partida completa con las blancas.
// Para avanzar hay que terminar al menos una partida (ganar, hacer tablas o dejarla). Siempre se gana 1 estrella o más.
import { h } from '../../ui/dom.js';
import { icono } from '../../ui/iconos.js';
import { idsDePartida } from '../../lecciones.js';
import { NIVELES } from '../../motor/niveles.js';
import { SesionPartida } from '../../sesion/partida.js';
import { MAX_ESTRELLAS } from '../../gamificacion/estrellas.js';
import { TEXTOS } from '../../textos/interfaz.js';
import { TEXTOS_PARTIDA as T } from '../../textos/partida.js';
import { crearCajaTablero } from '../cajaTablero.js';

const FICHA_DE_NIVEL = { facil: 'wp', medio: 'wn', dificil: 'wq' }; // una forma distinta por nivel, además del nombre

const estrellasEn = (n, tam = 22) => Array.from({ length: MAX_ESTRELLAS }, (_, i) =>
  h('span', { class: i < n ? 'llena' : 'vacia' }, icono(i < n ? 'estrella' : 'estrella-vacia', tam)));

export function crearPartida(slide, ctx) {
  const ids = idsDePartida(slide);
  const { tablero, caja } = crearCajaTablero(ctx, undefined);

  const consigna = h('p', { class: 'consigna-texto' });
  const ganadas = h('div', { class: 'ganadas', 'aria-live': 'polite' });
  const otra = h('button', { class: 'boton boton-chico boton-principal', type: 'button', hidden: true, 'data-rol': 'otra-partida', onClick: () => elegirNivel() }, icono('repetir', 22), T.otraPartida);
  const juego = h('div', { class: 'ejercicios partida-juego', hidden: true }, h('div', { class: 'consigna' }, consigna, ganadas, otra), caja);
  const niveles = h('div', { class: 'partida-niveles' });
  const el = h('div', { class: 'partida' }, niveles, juego);

  let sesion = null;
  const terminoAlguna = () => ids.some((id) => ctx.resueltos.has(id));

  function tarjetaNivel(n) {
    const id = `${slide.id}-${n}`;
    const nivel = NIVELES[n];
    const mejor = ctx.almacen.estrellasDe(id);
    return h('button', { class: 'nivel-boton', type: 'button', 'data-nivel': n, 'aria-label': T.nivelAria(nivel.nombre, mejor), onClick: () => empezar(n) },
      h('span', { class: 'nivel-ficha' }, icono(FICHA_DE_NIVEL[n], 40)),
      h('span', { class: 'nivel-nombre' }, nivel.nombre),
      h('span', { class: 'nivel-estrellas', 'aria-hidden': 'true' }, estrellasEn(mejor)));
  }

  function elegirNivel() {
    sesion?.destruir();
    sesion = null;
    juego.hidden = true;
    niveles.hidden = false;
    niveles.replaceChildren(h('p', { class: 'partida-elige' }, T.elige), ...slide.niveles.map(tarjetaNivel));
    ctx.avatar.temaFrases = [slide.texto];
    ctx.avatar.decir(slide.texto, { estado: 'contento' });
    ctx.refrescar();
  }

  function alTerminar(res) {
    ctx.resueltos.set(res.id, res);
    ctx.almacen.guardarEjercicio(res.id, res);
    ctx.almacen.registrarJuego(); // racha diaria
    ganadas.replaceChildren(...estrellasEn(res.estrellas, 26));
    otra.hidden = false;
    ctx.sonido.reproducir('estrella');
  }

  function empezar(n) {
    const nivel = NIVELES[n];
    niveles.hidden = true;
    juego.hidden = false;
    otra.hidden = true;
    ganadas.replaceChildren();
    consigna.textContent = T.jugando(nivel.nombre);
    tablero.coordenadas(ctx.almacen.ajustes.coordenadas);
    sesion = new SesionPartida({
      nivel, id: `${slide.id}-${n}`, tablero, avatar: ctx.avatar, sonido: ctx.sonido,
      alTerminar, alError: (tipo) => ctx.almacen.registrarError(tipo), alCambiar: () => ctx.refrescar(),
    });
    ctx.avatar.temaFrases = [T.jugando(nivel.nombre)];
    sesion.iniciar();
    ctx.refrescar();
  }

  const enCurso = () => !!sesion && !sesion.terminada;
  const ofrecerAyuda = () => ctx.avatar.decir(enCurso() ? T.ayudaOfrecida : TEXTOS.ayudaOfrecida, {
    estado: 'atento',
    acciones: enCurso() ? [
      { texto: TEXTOS.pista, icono: 'pista', principal: true, onClick: () => sesion.pedirPista() },
      { texto: T.terminar, icono: 'cerrar', onClick: () => sesion.preguntarTerminar() },
    ] : [],
  });

  return {
    el,
    tablero,
    interactiva: true,
    coordenadasFijas: false,
    mensajeBloqueado: T.bloqueado,
    acciones: [
      { icono: 'pista', texto: TEXTOS.pista, onClick: () => sesion?.pedirPista(), habilitada: () => enCurso() && !sesion.ocupado },
      { icono: 'cerrar', texto: T.terminar, onClick: () => sesion?.preguntarTerminar(), habilitada: enCurso },
    ],
    activar() {
      ctx.avatar.onAyuda = ofrecerAyuda;
      elegirNivel();
    },
    puedeAvanzar: terminoAlguna,
    destruir() {
      sesion?.destruir();
      ctx.avatar.onAyuda = ctx.ayudaPorDefecto;
    },
  };
}
