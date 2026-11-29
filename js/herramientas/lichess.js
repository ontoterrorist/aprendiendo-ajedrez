// Atajos a Lichess (gratis, sin anuncios). Son enlaces normales a otra pestaña: la app no carga nada de afuera.
import { h } from '../ui/dom.js';
import { icono } from '../ui/iconos.js';
import { TEXTOS_HERRAMIENTAS as T } from '../textos/herramientas.js';

const ENLACES = [
  { nombre: 'Jugar una partida', texto: 'Contra personas o contra la máquina.', url: 'https://lichess.org/' },
  { nombre: 'Problemas', texto: 'Tácticas para resolver, de menos a más difíciles.', url: 'https://lichess.org/training' },
  { nombre: 'Problemas por tema', texto: 'Solo horquillas, solo clavadas, solo mates…', url: 'https://lichess.org/training/themes' },
  { nombre: 'Aprender ajedrez', texto: 'Las lecciones básicas de Lichess.', url: 'https://lichess.org/learn' },
  { nombre: 'Explorador de aperturas', texto: 'Qué se juega de verdad en cada posición.', url: 'https://lichess.org/opening' },
  { nombre: 'Tablero de análisis', texto: 'Análisis con motor de cualquier posición.', url: 'https://lichess.org/analysis' },
  { nombre: 'Importar un PGN', texto: 'Pega una partida y analízala.', url: 'https://lichess.org/paste' },
  { nombre: 'Editor de posiciones', texto: 'Arma una posición pieza por pieza.', url: 'https://lichess.org/editor' },
];

export function mostrar(app) {
  const { shell, avatar } = app;
  const el = h('div', { class: 'herr' },
    h('div', { class: 'herr-tarjetas' }, ENLACES.map((e) => h('a', {
      class: 'tarjeta herr-enlace', href: e.url, target: '_blank', rel: 'noopener noreferrer',
    }, h('b', {}, e.nombre, icono('externo', 20)), h('span', {}, e.texto)))));
  shell.escena.replaceChildren(el);
  avatar.temaFrases = [T.saludoLichess];
  avatar.decir(T.saludoLichess, { estado: 'contento' });
  return { destruir() { el.remove(); } };
}
