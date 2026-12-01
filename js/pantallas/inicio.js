// La portada: Capi grande con los primos que ya conoce, dos botones enormes (Aprender y Jugar) y un mosaico con cada zona y su avance.
// La idea de jerarquía (un héroe, dos acciones claras, el resto debajo) viene del estudio de ChessKid; el dibujo y los textos son propios.
import { h } from '../ui/dom.js';
import { icono } from '../ui/iconos.js';
import { RUTA_MAPA, RUTA_PRIMOS, rutaDeZona } from '../ui/rutas.js';
import { ZONAS, unidadesDeZona } from '../../data/unidades.js';
import { PRIMOS, rutaDeCara } from '../../data/primos.js';
import { estadoUnidades } from '../gamificacion/progreso.js';
import { progresoDePrimos } from '../primos/progreso-primos.js';
import { TEXTOS_INICIO as T } from '../textos/inicio.js';
import { TEXTOS } from '../textos/interfaz.js';

const MAX_PRIMOS_EN_PORTADA = 4;
const rutaDeCapi = new URL('../../assets/pipo/contento.png', import.meta.url).href;

const imagen = (clase, src, ancho, alto) => h('img', { class: clase, src, alt: '', width: ancho, height: alto, draggable: 'false' });

/** Los primos ya desbloqueados, de menor a mayor nivel, repartidos a los lados de Capi (los bloqueados son sorpresa). */
function elenco(desbloqueados) {
  const conocidos = PRIMOS.filter((p) => desbloqueados.includes(p.id)).slice(0, MAX_PRIMOS_EN_PORTADA);
  const lado = (primos, clase) => h('div', { class: `inicio-primos ${clase}` },
    primos.map((p) => imagen('inicio-primo', rutaDeCara(p.id, 'contento'), 120, 144)));
  const mitad = Math.ceil(conocidos.length / 2);
  return h('div', { class: 'inicio-elenco', role: 'img', 'aria-label': T.elenco },
    lado(conocidos.slice(0, mitad), 'izq'), imagen('inicio-capi', rutaDeCapi, 200, 240), lado(conocidos.slice(mitad), 'der'));
}

const irA = (ruta) => () => { location.hash = ruta; };

const botonGrande = (texto, iconoId, ruta, rol) => h('button', {
  class: 'boton boton-principal boton-grande', type: 'button', 'data-rol': rol, onClick: irA(ruta),
}, icono(iconoId, 30), texto);

/** Para quien ya conoce las piezas: se salta la aventura y va directo a la superaventura (que le abre su primera isla). */
const botonYaSe = (almacen) => h('button', {
  class: 'boton boton-suave inicio-ya-se', type: 'button', 'data-rol': 'ya-se-jugar',
  onClick: () => { almacen.marcarYaSabeJugar(); location.hash = rutaDeZona('superaventura'); },
}, icono('estrella', 26), T.yaSe);

function mosaico(z, datos) {
  const islas = unidadesDeZona(z.id);
  const hechas = islas.filter((u) => datos.get(u.id).nota > 0).length;
  return h('li', {}, h('button', { class: 'inicio-zona', type: 'button', 'data-zona': z.id, onClick: irA(rutaDeZona(z.id)) },
    h('span', { class: 'inicio-zona-chip' }, icono(z.icono, 34)),
    h('span', { class: 'inicio-zona-nombre' }, z.nombre),
    h('span', { class: 'inicio-zona-avance' }, T.progreso(hechas, islas.length)),
    h('span', { class: 'inicio-zona-barra', 'aria-hidden': 'true' }, h('span', { style: { width: `${Math.round((hechas / islas.length) * 100)}%` } }))));
}

export async function mostrarInicio({ shell, almacen }) {
  shell.pantalla('inicio', 'inicio');
  const datos = estadoUnidades(almacen);
  const { desbloqueados } = await progresoDePrimos(almacen, datos);

  const el = h('div', { class: 'inicio' },
    h('section', { class: 'inicio-heroe' },
      h('div', { class: 'inicio-suelo', 'aria-hidden': 'true' }),
      h('h2', { class: 'inicio-titulo' }, TEXTOS.titulo),
      h('p', { class: 'inicio-lema' }, T.lema),
      elenco(desbloqueados),
      h('p', { class: 'inicio-saludo' }, T.saludo),
      h('div', { class: 'inicio-botones' }, botonGrande(T.aprender, 'cohete', RUTA_MAPA, 'aprender'), botonGrande(T.jugar, 'primos', RUTA_PRIMOS, 'jugar')),
      botonYaSe(almacen)),
    h('section', { class: 'inicio-zonas', 'aria-labelledby': 'inicio-zonas-titulo' },
      h('h3', { id: 'inicio-zonas-titulo', class: 'inicio-zonas-titulo' }, T.tituloZonas),
      h('ul', { class: 'inicio-zonas-lista' }, ZONAS.map((z) => mosaico(z, datos)))));
  shell.escena.replaceChildren(el);
  return { destruir() { el.remove(); } };
}
