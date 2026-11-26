// Arranque: crea los servicios (guardado, sonido, voz, Pipo) y cambia de pantalla según la dirección (#/ o #/leccion/u02).
import { Almacen } from './estado/almacen.js';
import { Sonido } from './audio/sonido.js';
import { Voz } from './audio/voz.js';
import { Avatar } from './avatar/avatar.js';
import { instalarPiezas } from './tablero/piezas.js';
import { crearShell } from './ui/shell.js';
import { mostrarMapa } from './pantallas/mapa.js';
import { mostrarLeccion } from './pantallas/leccion.js';

const almacen = new Almacen();
const sonido = new Sonido(() => almacen.ajustes);
const voz = new Voz(() => almacen.ajustes);
instalarPiezas();

const avatar = new Avatar({ voz, sonido });
const ayudaPorDefecto = () => avatar.decirDeBanco('animando');
avatar.onAyuda = ayudaPorDefecto;

const irAlMapa = () => { location.hash = '#/'; };
const shell = crearShell({ almacen, voz, sonido, avatar, alInicio: irAlMapa });
document.getElementById('app').replaceChildren(shell.el);

const reducido = matchMedia('(prefers-reduced-motion: reduce)');
const animar = () => almacen.ajustes.animaciones && !reducido.matches;
const app = { shell, almacen, sonido, voz, avatar, animar, ayudaPorDefecto, aviso: null };

// Los navegadores solo dejan sonar el audio después de un toque del niño.
const despertarAudio = () => { sonido.desbloquear(); sonido.actualizarMusica(); };
document.addEventListener('pointerdown', despertarAudio, { capture: true });
document.addEventListener('keydown', despertarAudio, { capture: true });

/** Abre la pantalla que pide la dirección. Si la lección no existe o no está lista, vuelve al mapa. */
async function abrirPantalla() {
  const pedida = location.hash.match(/^#\/leccion\/(u\d\d)$/);
  if (!pedida) return mostrarMapa(app);
  const leccion = await mostrarLeccion(app, pedida[1]);
  if (!leccion) irAlMapa();
  return leccion;
}

let pantalla = null;
let turno = 0;
async function mostrar() {
  const mio = ++turno;
  pantalla?.destruir();
  pantalla = null;
  voz.callar();
  avatar.quitarAcciones();
  shell.el.classList.toggle('sin-animacion', !animar());

  const nueva = await abrirPantalla();
  if (mio !== turno) nueva?.destruir(); // el niño ya fue a otra parte mientras cargaba
  else pantalla = nueva;
}

window.addEventListener('hashchange', mostrar);
mostrar();
