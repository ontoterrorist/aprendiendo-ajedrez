// Pantalla de una lección: arma el mazo de diapositivas de la unidad (o del Repaso con Capi).
import { Mazo } from '../presentacion/mazo.js';
import { crearPortada } from '../presentacion/diapositivas/portada.js';
import { crearExplicacion } from '../presentacion/diapositivas/explicacion.js';
import { crearEjercicios } from '../presentacion/diapositivas/ejercicios.js';
import { crearPartida } from '../presentacion/diapositivas/partida.js';
import { crearLinea } from '../presentacion/diapositivas/linea.js';
import { crearPremio } from '../presentacion/diapositivas/premio.js';
import { cargarLeccion, catalogoEjercicios } from '../lecciones.js';
import { unidadPorId } from '../../data/unidades.js';
import { estadoUnidades } from '../gamificacion/progreso.js';
import { medallasNuevas } from '../gamificacion/medallas.js';
import { accesorioDeUnidad } from '../gamificacion/coleccion.js';
import { ejerciciosParaRepasar, leccionDeRepaso } from '../gamificacion/repaso.js';
import { rutaDeZona } from '../ui/rutas.js';
import { TEXTOS } from '../textos/interfaz.js';

const AVISO_DE = { cerrada: TEXTOS.unidadCerrada };

const FABRICAS = {
  portada: crearPortada,
  explicacion: crearExplicacion,
  tuTurno: crearEjercicios,
  desafio: crearEjercicios,
  partida: crearPartida,
  linea: crearLinea,
  premio: crearPremio,
};

const META_REPASO = { id: 'repaso', numero: 0, titulo: 'Repaso con Capi', icono: 'repetir' };

/**
 * @returns {Promise<{destruir:Function}|null>} null si la unidad no existe, está cerrada o aún no está lista.
 * En ese caso deja en app.aviso lo que Capi dirá en el mapa (así escribir la dirección a mano no salta el candado).
 */
export async function mostrarLeccion(app, id) {
  const estado = estadoUnidades(app.almacen).get(id)?.estado;
  if (estado !== 'abierta') {
    app.aviso = AVISO_DE[estado] ?? TEXTOS.unidadProximamente;
    return null;
  }
  const meta = unidadPorId(id);
  const { almacen } = app;
  return montarMazo(app, await cargarLeccion(id), meta, (catalogo) => {
    const primeraVez = !almacen.unidadCompleta(meta.id);
    almacen.marcarUnidadCompleta(meta.id);
    return { primeraVez, accesorio: primeraVez ? accesorioDeUnidad(meta.id) : null, medallas: ganarMedallas(almacen, catalogo) };
  });
}

/** Repaso con Capi: los ejercicios que quedaron difíciles. Si no hay ninguno, vuelve al mapa con un aviso amable. */
export async function mostrarRepaso(app) {
  const catalogo = await catalogoEjercicios(app.almacen.perfil);
  const lista = ejerciciosParaRepasar(app.almacen.perfil, catalogo);
  if (!lista.length) {
    app.aviso = TEXTOS.repasoVacio;
    return null;
  }
  return montarMazo(app, leccionDeRepaso(lista), META_REPASO, (cat) => {
    app.almacen.registrarRepaso();
    return { primeraVez: false, accesorio: null, medallas: ganarMedallas(app.almacen, cat) };
  });
}

/** Anota las medallas que se cumplen ahora y devuelve solo las nuevas (para celebrarlas). */
function ganarMedallas(almacen, catalogo) {
  const nuevas = medallasNuevas(almacen.perfil, catalogo);
  almacen.ganarMedallas(nuevas.map((m) => m.id));
  return nuevas;
}

async function montarMazo(app, leccion, meta, alCompletar) {
  const { shell, almacen, avatar, sonido } = app;
  const catalogo = await catalogoEjercicios(almacen.perfil, meta.id);

  shell.pantalla('leccion');
  shell.escena.replaceChildren();
  const resueltos = new Map();
  let logro = null; // se calcula una sola vez: si el niño vuelve al premio, ve lo mismo
  const ctx = {
    avatar, sonido, almacen, leccion, resueltos, meta,
    animar: app.animar(),
    ayudaPorDefecto: app.ayudaPorDefecto,
    refrescar: () => mazo.refrescar(),
    /** Se llama al llegar al premio: guarda el logro y devuelve lo que hay que celebrar. */
    completar: () => (logro ??= alCompletar(catalogo)),
  };

  const crearVista = (d) => {
    const fabrica = FABRICAS[d.tipo];
    if (!fabrica) throw new Error(`Tipo de diapositiva desconocido: ${d.tipo}`);
    shell.diapositiva(d.tipo);
    return fabrica(d, ctx);
  };

  // Botón de letras y números: sigue la preferencia, salvo en ejercicios que las fijan a propósito.
  const alternarCoordenadas = () => {
    const { vista } = mazo;
    if (!vista?.tablero) return;
    if (vista.coordenadasFijas) {
      avatar.decir(TEXTOS.coordenadasFijas, { estado: 'atento' });
      return;
    }
    const nuevo = !almacen.ajustes.coordenadas;
    almacen.cambiarAjuste('coordenadas', nuevo);
    vista.tablero.coordenadas(nuevo);
    mazo.refrescar();
  };
  shell.botonCoord.addEventListener('click', alternarCoordenadas);

  const mazo = new Mazo({
    diapositivas: leccion.diapositivas,
    crearVista,
    resueltos,
    servicios: { avatar, sonido, animar: ctx.animar },
    alTerminar: () => { location.hash = meta.zona ? rutaDeZona(meta.zona) : '#/'; }, // vuelve al mapa de su archipiélago
    alRefrescar: (vista) => shell.pintarCoordenadas({
      visible: !!vista.tablero, fijas: !!vista.coordenadasFijas, mostrando: !!vista.tablero?.verCoordenadas,
    }),
    ui: { escena: shell.escena, puntos: shell.puntos, atras: shell.atras, siguiente: shell.siguiente, centro: shell.centro, zona: shell.zona },
  });
  mazo.iniciar(0);

  return {
    mazo,
    destruir() {
      shell.botonCoord.removeEventListener('click', alternarCoordenadas);
      shell.pintarCoordenadas();
      mazo.destruir();
    },
  };
}
