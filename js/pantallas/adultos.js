// Zona de adultos: primero una suma sencilla; si se acierta, el panel. La puerta no se recuerda: cada visita la pide.
import { h } from '../ui/dom.js';
import { crearReto, esRespuesta, textoReto } from '../adultos/reto.js';
import { crearPanel } from '../adultos/panel.js';
import { estadoUnidades } from '../gamificacion/progreso.js';
import { TEXTOS_ADULTOS as T } from '../textos/adultos.js';

export async function mostrarAdultos(app) {
  const { shell, avatar } = app;
  shell.pantalla('adultos');
  const el = h('div', { class: 'adultos' });
  shell.escena.replaceChildren(el);
  let vivo = true;

  function puerta(mensaje = T.puerta) {
    let reto = crearReto();
    const pregunta = h('p', { class: 'adultos-pregunta' }, T.pregunta(textoReto(reto)));
    const campo = h('input', { class: 'campo campo-suma', type: 'text', inputmode: 'numeric', pattern: '[0-9]*', maxlength: '3', autocomplete: 'off', 'aria-label': T.respuesta, 'data-rol': 'suma' });
    const texto = h('p', { class: 'adultos-ayuda', role: 'status' }, mensaje);
    const probar = () => {
      if (esRespuesta(reto, campo.value)) { panel(); return; }
      reto = crearReto();
      pregunta.textContent = T.pregunta(textoReto(reto));
      texto.textContent = T.otraVez;
      campo.value = '';
      campo.focus();
    };
    campo.addEventListener('keydown', (e) => { if (e.key === 'Enter') probar(); });
    el.replaceChildren(h('div', { class: 'adultos-puerta tarjeta' },
      h('h2', { class: 'adultos-titulo' }, T.titulo), texto, pregunta, campo,
      h('button', { class: 'boton boton-principal', type: 'button', 'data-rol': 'entrar', onClick: probar }, T.entrar)));
    avatar.decir(T.saludoPuerta, { estado: 'atento' });
  }

  async function panel(aviso = '') {
    const datos = await estadoUnidades(app.almacen);
    if (!vivo) return;
    const contenido = crearPanel(app, datos, { alCambiar: (frase) => panel(typeof frase === 'string' ? frase : '') });
    contenido.querySelector('.adultos-estado').textContent = aviso;
    const arriba = el.scrollTop;
    el.replaceChildren(h('h2', { class: 'adultos-titulo' }, T.titulo), contenido);
    el.scrollTop = arriba;
    if (!aviso) avatar.decir(T.saludoPanel, { estado: 'contento' });
  }

  puerta();
  return { destruir() { vivo = false; el.remove(); } };
}
