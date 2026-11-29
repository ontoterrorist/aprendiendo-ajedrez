// Botón de acción con icono y texto. En pantallas angostas el texto se esconde y queda el icono (el aria-label lo dice igual).
import { h } from './dom.js';
import { icono } from './iconos.js';

/**
 * @param {string} id  icono (js/ui/iconos.js)
 * @param {string} texto
 * @param {()=>void} onClick
 * @param {{principal?:boolean, habilitado?:boolean, rol?:string, etiqueta?:string}} [opciones]
 *   `etiqueta`: texto corto que se ve siempre, también en pantallas angostas (por ejemplo "FEN")
 */
export function botonAccion(id, texto, onClick, { principal = false, habilitado = true, rol, etiqueta } = {}) {
  return h('button', {
    class: `boton boton-chico boton-accion${principal ? ' boton-principal' : ''}${etiqueta ? ' boton-con-etiqueta' : ''}`, type: 'button',
    'aria-label': texto, 'data-rol': rol, disabled: !habilitado, onClick,
  }, icono(id, 22), h('span', { class: 'boton-texto' }, etiqueta ?? texto));
}
