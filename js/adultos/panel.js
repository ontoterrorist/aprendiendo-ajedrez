// Panel de la zona de adultos: avance por unidad, errores más frecuentes, ajustes, copia del progreso y borrados.
// Se construye de nuevo (`alCambiar`) cuando algo cambia, así lo que se ve siempre es lo que hay guardado.
import { h } from '../ui/dom.js';
import { icono } from '../ui/iconos.js';
import { ZONAS, unidadesDeZona } from '../../data/unidades.js';
import { TEXTOS_ADULTOS as T } from '../textos/adultos.js';
import { erroresFrecuentes } from './panel-datos.js';

const ARCHIVO_COPIA = 'aprendiendo-ajedrez-copia.json';

const seccion = (titulo, ...contenido) => h('section', { class: 'adultos-seccion tarjeta' }, h('h3', { class: 'adultos-titulo' }, titulo), contenido);

function filaUnidad(u, datos, completa) {
  const d = datos.get(u.id);
  const pronto = d.estado === 'pronto';
  const porcentaje = d.total ? Math.round((d.suma / d.total) * 100) : 0;
  return h('li', { class: `unidad-fila${pronto ? ' pronto' : ''}`, 'data-unidad': u.id },
    h('span', { class: 'unidad-fila-nombre' }, `${u.numero}. ${u.titulo}`),
    pronto
      ? h('span', { class: 'unidad-fila-dato' }, T.pronto)
      : [
        h('span', { class: 'barra-avance', 'aria-hidden': 'true' }, h('span', { class: 'barra-avance-relleno', style: { width: `${porcentaje}%` } })),
        h('span', { class: 'unidad-fila-dato' }, completa ? [icono('check', 18), ` ${T.completa}`] : T.estrellas(d.suma, d.total)),
      ]);
}

/** Interruptor con texto (Sí/No) y forma (check o cruz): no depende solo del color. */
function interruptor(texto, valor, alCambiar, rol) { // `alCambiar` es el manejador del toque
  return h('button', { class: 'interruptor', type: 'button', role: 'switch', 'data-ajuste': rol, 'aria-checked': String(valor), onClick: alCambiar },
    h('span', { class: 'interruptor-texto' }, texto),
    h('span', { class: 'interruptor-estado' }, icono(valor ? 'check' : 'cerrar', 20), valor ? T.si : T.no));
}

/** Un botón que pide confirmación: el primer toque pregunta, el segundo hace la acción. Si nadie toca, se arrepiente solo. */
function botonConConfirmacion(texto, accion, rol) {
  let esperando = null;
  const boton = h('button', { class: 'boton boton-suave boton-peligro', type: 'button', 'data-rol': rol, onClick: () => {
    if (esperando) { clearTimeout(esperando); esperando = null; accion(); return; }
    boton.textContent = T.seguro;
    boton.classList.add('confirmando');
    esperando = setTimeout(() => { esperando = null; boton.textContent = texto; boton.classList.remove('confirmando'); }, 4000);
  } }, texto);
  return boton;
}

function descargar(nombre, texto) {
  const url = URL.createObjectURL(new Blob([texto], { type: 'application/json' }));
  const enlace = h('a', { href: url, download: nombre });
  document.body.append(enlace);
  enlace.click();
  enlace.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * @param {object} app servicios de la app (almacen, sonido, avatar)
 * @param {Map} datos estado de cada unidad (de `estadoUnidades`)
 * @param {{alCambiar:Function}} opciones `alCambiar` vuelve a dibujar el panel
 */
export function crearPanel(app, datos, { alCambiar }) {
  const { almacen, sonido, avatar } = app;
  const perfil = almacen.perfil;
  const estado = h('p', { class: 'adultos-estado', role: 'status' });

  // Se alterna desde lo guardado (no desde lo dibujado): el panel se redibuja de forma asíncrona.
  const ajuste = (clave, texto) => interruptor(texto, almacen.ajustes[clave], () => {
    almacen.cambiarAjuste(clave, !almacen.ajustes[clave]);
    sonido.actualizarMusica();
    alCambiar();
  }, clave);

  const errores = erroresFrecuentes(perfil.errores);
  const entrada = h('input', { type: 'file', accept: 'application/json,.json', hidden: true, 'data-rol': 'archivo' });
  entrada.addEventListener('change', async () => {
    const archivo = entrada.files?.[0];
    if (!archivo) return;
    const resultado = almacen.importar(await archivo.text());
    if (!resultado.ok) { estado.textContent = T.importFallo; return; }
    avatar.ponerAccesorio(almacen.perfil.accesorio);
    alCambiar(T.importado);
  });

  const reiniciar = () => { almacen.reiniciarPerfil(); avatar.ponerAccesorio(null); alCambiar(T.reiniciado); };
  const borrar = () => { almacen.eliminarPerfil(almacen.datos.activo); avatar.ponerAccesorio(almacen.perfil.accesorio); alCambiar(); };

  return h('div', { class: 'adultos-panel' },
    estado,
    seccion(T.progresoDe(perfil.nombre), ZONAS.map((z) => [
      h('h4', { class: 'adultos-zona' }, z.nombre),
      h('ul', { class: 'unidades-lista' }, unidadesDeZona(z.id).map((u) => filaUnidad(u, datos, almacen.unidadCompleta(u.id)))),
    ])),
    seccion(T.erroresTitulo, errores.length
      ? h('ol', { class: 'errores-lista' }, errores.map((e) => h('li', { 'data-error': e.tipo }, h('span', {}, e.nombre), h('b', {}, T.veces(e.veces)))))
      : h('p', { class: 'adultos-vacio' }, T.sinErrores)),
    seccion(T.ajustesTitulo,
      ajuste('sonido', T.sonido), ajuste('musica', T.musica), ajuste('animaciones', T.animaciones),
      ajuste('coordenadas', T.coordenadas), ajuste('profesor', T.profesor)),
    seccion(T.respaldoTitulo,
      h('p', { class: 'adultos-ayuda' }, T.respaldoAyuda),
      h('div', { class: 'adultos-acciones' },
        h('button', { class: 'boton boton-verde', type: 'button', 'data-rol': 'exportar', onClick: () => descargar(ARCHIVO_COPIA, almacen.exportar()) }, T.exportar),
        h('button', { class: 'boton boton-suave', type: 'button', 'data-rol': 'importar', onClick: () => entrada.click() }, T.importar),
        entrada)),
    seccion(T.peligroTitulo,
      h('div', { class: 'adultos-acciones' },
        botonConConfirmacion(T.reiniciar(perfil.nombre), reiniciar, 'reiniciar'),
        almacen.perfiles.length > 1 ? botonConConfirmacion(T.borrar(perfil.nombre), borrar, 'borrar-perfil') : null)),
    h('a', { class: 'boton boton-principal enlace-salir', href: '#/', 'data-rol': 'salir' }, T.salir));
}
