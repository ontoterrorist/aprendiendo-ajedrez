// Sprite stacking: pixel art "3D" que gira. Cada figura es una tira de capas (assets/apilados/<nombre>.png,
// hecha con tools/arte/apilados.py); se dibujan una sobre otra, giradas, y parecen un objeto con volumen.
// Un solo bucle de animación para todos los canvas, y solo anima los que se ven en pantalla.
import { APILADOS } from '../../data/apilados.js';
import { TEXTOS } from '../textos/interfaz.js';

const SQUASH = 0.7;            // cuánto se "aplasta" la vista por defecto (más bajo = cámara más a ras)
const SQUASH_PIPO = 0.45; // Pipo es alto y tiene cara: se ve mejor con la cámara casi a su altura
const VUELTA_MS = 14000;       // una vuelta completa: despacito
const MS_POR_CUADRO = 1000 / 30; // pixel art a 30 cuadros por segundo: suave y gasta menos batería
const POSE_QUIETA = 0.15;      // radianes: la figura quieta (o bloqueada) mira de frente, apenas girada para que se note el volumen

const hojas = new Map(); // nombre -> Promise<HTMLImageElement>
const vistos = new Set(); // los que se están viendo ahora
let bucle = 0;

const cargar = (nombre) => {
  if (!hojas.has(nombre)) {
    hojas.set(nombre, new Promise((ok, mal) => {
      const img = new Image();
      img.onload = () => ok(img);
      img.onerror = mal;
      img.src = new URL(`../../assets/apilados/${nombre}.png`, import.meta.url).href;
    }));
  }
  return hojas.get(nombre);
};

/** Pinta las capas de abajo hacia arriba, cada una girada `giro` radianes sobre su centro. */
function pintar(ctx, hoja, { ancho, alto, capas }, giro, squash) {
  const { width, height } = ctx.canvas;
  ctx.clearRect(0, 0, width, height);
  ctx.imageSmoothingEnabled = false;
  const ox = -(ancho - 1) / 2;
  const oy = -(alto - 1) / 2;
  const baseY = height - Math.ceil(Math.hypot(ancho, alto) * squash) / 2 - 1;
  for (let z = 0; z < capas; z++) {
    ctx.save();
    ctx.translate(Math.round(width / 2), Math.round(baseY - z));
    ctx.scale(1, squash);
    ctx.rotate(giro);
    ctx.drawImage(hoja, z * ancho, 0, ancho, alto, ox, oy, ancho, alto);
    ctx.restore();
  }
}

function cuadro(t) {
  bucle = 0;
  for (const f of vistos) {
    if (!f.canvas.isConnected) { quitar(f); continue; } // la pantalla cambió: se limpia solo
    if (t - f.ultimo < MS_POR_CUADRO) continue;
    f.ultimo = t;
    pintar(f.ctx, f.hoja, f.medidas, f.fase + (t * 2 * Math.PI) / VUELTA_MS, f.squash);
  }
  if (vistos.size) bucle = requestAnimationFrame(cuadro);
}

function quitar(f) {
  vistos.delete(f);
  f.observador.disconnect();
}

/**
 * Canvas con la figura apilada. `gira: false` la deja quieta (ajuste de animaciones o movimiento reducido).
 * @param {string} nombre  'pipo' o 'medalla-<id>'
 * @param {{escala?: number, gira?: boolean, etiqueta?: string, squash?: number}} opciones
 */
export function apilado(nombre, { escala = 2, gira = true, etiqueta = '', squash = SQUASH } = {}) {
  const medidas = APILADOS[nombre];
  const lado = Math.ceil(Math.hypot(medidas.ancho, medidas.alto));
  const canvas = document.createElement('canvas');
  canvas.width = lado + 2;
  canvas.height = Math.ceil(lado * squash) + medidas.capas + 2;
  canvas.className = 'apilado';
  canvas.style.width = `${canvas.width * escala}px`;
  canvas.style.height = `${canvas.height * escala}px`;
  if (etiqueta) {
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', etiqueta);
  } else {
    canvas.setAttribute('aria-hidden', 'true');
  }

  const ctx = canvas.getContext('2d');
  const f = { canvas, ctx, medidas, squash, hoja: null, ultimo: 0, fase: POSE_QUIETA, observador: null };
  cargar(nombre).then((hoja) => {
    f.hoja = hoja;
    pintar(ctx, hoja, medidas, f.fase, squash);
    if (!gira) return;
    f.observador = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) { vistos.delete(f); return; }
      vistos.add(f);
      if (!bucle) bucle = requestAnimationFrame(cuadro);
    });
    f.observador.observe(canvas);
  }, () => canvas.classList.add('sin-imagen'));
  return canvas;
}
  
/** Pipo dando vueltas (siempre contento: el apilado no guarda expresiones ni accesorios). */  
export const pipoGiratorio = (gira) => apilado('pipo', { escala: 2, squash: SQUASH_PIPO, gira, etiqueta: TEXTOS.pipoGira });  
