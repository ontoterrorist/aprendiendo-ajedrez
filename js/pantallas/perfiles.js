// Quién juega: una tarjeta por perfil (hermanos o alumnos de una clase) y una para crear otro.
import { h } from '../ui/dom.js';
import { icono } from '../ui/iconos.js';
import { AVATARES_PERFIL, MAX_PERFILES, MAX_NOMBRE } from '../estado/modelo.js';
import { TEXTOS_PERFILES as T } from '../textos/adultos.js';

/** Un botón con una ficha de ajedrez y un texto debajo (se usa para elegir perfil y para elegir ficha). */
function fichaConTexto(codigo, texto, atributos) {
  return h('button', { type: 'button', ...atributos },
    h('span', { class: 'ficha-disco' }, icono(codigo, 44)),
    h('span', { class: 'ficha-nombre' }, texto));
}

export async function mostrarPerfiles(app) {
  const { shell, almacen, avatar } = app;
  shell.pantalla('perfiles');

  const elegir = (id) => {
    almacen.cambiarPerfil(id);
    avatar.ponerAccesorio(almacen.perfil.accesorio);
    app.aviso = T.saludo(almacen.perfil.nombre);
    location.hash = '#/';
  };

  const tarjeta = (p) => fichaConTexto(p.avatar, p.nombre, {
    class: `perfil${p.id === almacen.datos.activo ? ' activo' : ''}`, 'data-perfil': p.id,
    'aria-pressed': String(p.id === almacen.datos.activo), onClick: () => elegir(p.id),
  });

  // ---------- formulario de perfil nuevo ----------
  let ficha = AVATARES_PERFIL[0];
  const campo = h('input', { class: 'campo', type: 'text', maxlength: String(MAX_NOMBRE), autocomplete: 'off', 'aria-label': T.nombre, placeholder: T.nombreAyuda, enterkeyhint: 'done' });
  const botonesFicha = AVATARES_PERFIL.map((codigo) => fichaConTexto(codigo, T.fichas[codigo], {
    class: 'ficha-opcion', 'data-ficha': codigo, 'aria-pressed': String(codigo === ficha),
    onClick: () => { ficha = codigo; botonesFicha.forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.ficha === ficha))); },
  }));
  const crear = () => elegir(almacen.crearPerfil(campo.value, ficha));
  campo.addEventListener('keydown', (e) => { if (e.key === 'Enter') crear(); });
  const formulario = h('form', { class: 'perfil-nuevo tarjeta', hidden: true, onSubmit: (e) => e.preventDefault() },
    h('label', { class: 'campo-etiqueta' }, T.nombre, campo),
    h('p', { class: 'perfil-pregunta' }, T.elegirFicha),
    h('div', { class: 'fichas-opciones' }, botonesFicha),
    h('div', { class: 'perfil-acciones' },
      h('button', { class: 'boton boton-suave', type: 'button', 'data-rol': 'cancelar', onClick: () => cerrarFormulario() }, T.cancelar),
      h('button', { class: 'boton boton-principal', type: 'button', 'data-rol': 'crear', onClick: crear }, T.crear)));

  const lleno = almacen.perfiles.length >= MAX_PERFILES;
  const botonNuevo = h('button', { class: 'boton boton-verde', type: 'button', 'data-rol': 'nuevo-perfil', onClick: () => abrirFormulario() }, icono('perfil', 24), T.nuevo);
  function abrirFormulario() { formulario.hidden = false; botonNuevo.hidden = true; campo.focus(); }
  function cerrarFormulario() { formulario.hidden = true; botonNuevo.hidden = false; }

  const el = h('div', { class: 'perfiles' },
    h('h2', { class: 'tesoros-titulo' }, T.titulo),
    h('div', { class: 'rejilla-perfiles' }, almacen.perfiles.map(tarjeta)),
    lleno ? h('p', { class: 'perfil-aviso' }, T.lleno) : [botonNuevo, formulario],
    h('a', { class: 'boton boton-suave boton-chico enlace-adultos', href: '#/adultos', 'data-ir': 'adultos' }, icono('ajustes', 22), T.adultos));
  shell.escena.replaceChildren(el);

  avatar.temaFrases = [T.saludoLista];
  avatar.decir(T.saludoLista, { estado: 'contento' });
  return { destruir() { el.remove(); } };
}
