// Arranque: crea los servicios (guardado, sonido, Capi) y cambia de pantalla según la dirección (sin nada = portada, #/ = mapa, #/leccion/u02).
import { Almacen } from './estado/almacen.js';
import { Sonido } from './audio/sonido.js';
import { Avatar } from './avatar/avatar.js';
import { instalarPiezas } from './tablero/piezas.js';
import { crearShell } from './ui/shell.js';
import { mostrarMapa } from './pantallas/mapa.js';
import { mostrarInicio } from './pantallas/inicio.js';
import { herramientaPorId } from './herramientas/registro.js';
import { registrarServiceWorker } from './pwa.js';

// Solo la portada y el mapa viajan con el arranque. Las demás pantallas (lección con su motor de ajedrez, primos, perfiles...)
// se bajan al abrirlas: así la portada no espera módulos que nadie ha pedido.
const diferida = (cargar, nombre) => async (...args) => (await cargar())[nombre](...args);
const mostrarLeccion = diferida(() => import('./pantallas/leccion.js'), 'mostrarLeccion');
const mostrarRepaso = diferida(() => import('./pantallas/leccion.js'), 'mostrarRepaso');
const mostrarColeccion = diferida(() => import('./pantallas/coleccion.js'), 'mostrarColeccion');
const mostrarPerfiles = diferida(() => import('./pantallas/perfiles.js'), 'mostrarPerfiles');
const mostrarAdultos = diferida(() => import('./pantallas/adultos.js'), 'mostrarAdultos');
const mostrarPrimos = diferida(() => import('./pantallas/primos.js'), 'mostrarPrimos');

const almacen = new Almacen();
const sonido = new Sonido(() => almacen.ajustes);
instalarPiezas();

const avatar = new Avatar({ sonido });
avatar.ponerAccesorio(almacen.perfil.accesorio); // Capi recuerda lo que llevaba puesto
const ayudaPorDefecto = () => avatar.decirDeBanco('animando');
avatar.onAyuda = ayudaPorDefecto;

const irAlMapa = () => { location.hash = '#/'; };
const shell = crearShell({ almacen, sonido, avatar, alInicio: irAlMapa });
document.getElementById('app').replaceChildren(shell.el);

const reducido = matchMedia('(prefers-reduced-motion: reduce)');
const animar = () => almacen.ajustes.animaciones && !reducido.matches;
const app = { shell, almacen, sonido, avatar, animar, ayudaPorDefecto, aviso: null, primosAnunciados: new Set() };

// Los navegadores solo dejan sonar el audio después de un toque del niño.
const despertarAudio = () => { sonido.desbloquear(); sonido.actualizarMusica(); };
document.addEventListener('pointerdown', despertarAudio, { capture: true });
document.addEventListener('keydown', despertarAudio, { capture: true });

/** Una herramienta de la barra de arriba (se carga al abrirla). Si no existe, vuelve al mapa. */
async function abrirHerramienta(id) {
  const herramienta = herramientaPorId(id);
  if (!herramienta) return mostrarMapa(app);
  app.shell.pantalla('herramienta', id);
  const modulo = await herramienta.cargar();
  return modulo.mostrar(app);
}

/** Abre la pantalla que pide la dirección. Si la lección no existe o no está lista, vuelve al mapa. */
async function abrirPantalla() {
  if (location.hash === '' || location.hash === '#/inicio') return mostrarInicio(app); // sin dirección = la portada; el mapa es #/
  if (location.hash === '#/coleccion') return mostrarColeccion(app);
  if (location.hash === '#/perfiles') return mostrarPerfiles(app);
  if (location.hash === '#/adultos') return mostrarAdultos(app);
  if (location.hash === '#/primos') return mostrarPrimos(app);
  if (location.hash === '#/repaso') {
    const repaso = await mostrarRepaso(app);
    if (!repaso) irAlMapa();
    return repaso;
  }
  const herramienta = location.hash.match(/^#\/herramienta\/([a-z]+)$/);
  if (herramienta) return abrirHerramienta(herramienta[1]);
  const zona = location.hash.match(/^#\/mapa\/([a-z]+)$/);
  if (zona) return mostrarMapa(app, zona[1]);
  const pedida = location.hash.match(/^#\/leccion\/([a-z]\d\d)$/);
  if (!pedida) return mostrarMapa(app);
  const leccion = await mostrarLeccion(app, pedida[1]);
  if (!leccion) irAlMapa();
  return leccion;
}

let pantalla = null;
let turno = 0;
let cola = Promise.resolve();

async function cambiarPantalla(mio) {
  if (mio !== turno) return; // el niño ya pidió otra cosa: esta ni siquiera empieza
  pantalla?.destruir();
  pantalla = null;
  avatar.quitarAcciones();
  shell.el.classList.toggle('sin-animacion', !animar());

  const nueva = await abrirPantalla();
  if (mio !== turno) nueva?.destruir(); // el niño ya fue a otra parte mientras cargaba
  else pantalla = nueva;
}

// Las pantallas se pintan de a una: si no, una que tarda en cargar (el mapa, un módulo) pisaba a la que el niño
// abrió después, y al destruirse dejaba la escena vacía.
function mostrar() {
  const mio = ++turno;
  cola = cola.then(() => cambiarPantalla(mio));
  return cola;
}

window.addEventListener('hashchange', mostrar);
mostrar();
registrarServiceWorker();
