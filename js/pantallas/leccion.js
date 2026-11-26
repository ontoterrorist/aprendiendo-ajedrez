// Pantalla de una lección: arma el mazo de diapositivas de la unidad.
import { Mazo } from '../presentacion/mazo.js';
import { crearPortada } from '../presentacion/diapositivas/portada.js';
import { crearExplicacion } from '../presentacion/diapositivas/explicacion.js';
import { crearEjercicios } from '../presentacion/diapositivas/ejercicios.js';
import { crearPremio } from '../presentacion/diapositivas/premio.js';
import { cargarLeccion } from '../lecciones.js';
import { unidadPorId } from '../../data/unidades.js';
import { estadoUnidades } from '../gamificacion/progreso.js';
import { TEXTOS } from '../textos/interfaz.js';

const AVISO_DE = { cerrada: TEXTOS.unidadCerrada };

const FABRICAS = {
  portada: crearPortada,
  explicacion: crearExplicacion,
  tuTurno: crearEjercicios,
  desafio: crearEjercicios,
  premio: crearPremio,
};

/**
 * @returns {Promise<{destruir:Function}|null>} null si la unidad no existe, está cerrada o aún no está lista.
 * En ese caso deja en app.aviso lo que Pipo dirá en el mapa (así escribir la dirección a mano no salta el candado).
 */
export async function mostrarLeccion(app, id) {
  const { shell, almacen, avatar, sonido, voz } = app;
  const estado = (await estadoUnidades(almacen)).get(id)?.estado;
  if (estado !== 'abierta') {
    app.aviso = AVISO_DE[estado] ?? TEXTOS.unidadProximamente;
    return null;
  }
  const leccion = await cargarLeccion(id);

  shell.pantalla('leccion');
  shell.escena.replaceChildren();
  const resueltos = new Map();
  const ctx = {
    avatar, sonido, voz, almacen, leccion, resueltos,
    meta: unidadPorId(id),
    animar: app.animar(),
    ayudaPorDefecto: app.ayudaPorDefecto,
    refrescar: () => mazo.refrescar(),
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
    alTerminar: () => { location.hash = '#/'; },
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
