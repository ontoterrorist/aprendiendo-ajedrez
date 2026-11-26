// Guardado en localStorage. Todo queda en este dispositivo: cero cuentas, cero envíos.
// La forma de los datos ya es "por perfil" para que los perfiles múltiples (fase 3) no obliguen a migrar.
// Si localStorage no está disponible (modo privado), la app sigue funcionando en memoria.

const CLAVE = 'de-peon-a-rey:v1';

export const AJUSTES_INICIALES = {
  sonido: true,
  musica: false, // la música empieza apagada
  voz: true,
  vozPref: 'auto', // 'auto' | 'es-CL' | 'es-ES'
  silencio: false, // el botón de silencio siempre visible: apaga voz, efectos y música
  animaciones: true,
  coordenadas: true,
  profesor: false, // desbloquear todo (zona de adultos)
};

const perfilNuevo = (id, nombre) => ({ id, nombre, avatar: 'pipo', ejercicios: {}, errores: {}, unidadesCompletas: [] });

export class Almacen {
  /** @param {{getItem:Function,setItem:Function}|null} storage */
  constructor(storage = typeof localStorage !== 'undefined' ? localStorage : null) {
    this.storage = storage;
    this.datos = this.#cargar();
  }

  #cargar() {
    try {
      const crudo = this.storage?.getItem(CLAVE);
      if (crudo) {
        const d = JSON.parse(crudo);
        if (d && d.version === 1 && d.perfiles && d.perfiles[d.activo]) {
          d.ajustes = { ...AJUSTES_INICIALES, ...d.ajustes };
          return d;
        }
      }
    } catch { /* datos dañados: se empieza de cero sin romper nada */ }
    return { version: 1, activo: 'p1', perfiles: { p1: perfilNuevo('p1', 'Peque') }, ajustes: { ...AJUSTES_INICIALES } };
  }

  #guardar() {
    try { this.storage?.setItem(CLAVE, JSON.stringify(this.datos)); } catch { /* sin espacio o bloqueado */ }
  }

  get ajustes() { return this.datos.ajustes; }
  get perfil() { return this.datos.perfiles[this.datos.activo]; }

  cambiarAjuste(clave, valor) {
    this.datos.ajustes[clave] = valor;
    this.#guardar();
  }

  /** Guarda el resultado de un ejercicio. Solo se conserva la mejor puntuación. */
  guardarEjercicio(id, { estrellas }) {
    const previo = this.perfil.ejercicios[id];
    this.perfil.ejercicios[id] = {
      estrellas: Math.max(previo?.estrellas ?? 0, estrellas),
      intentos: (previo?.intentos ?? 0) + 1,
    };
    this.#guardar();
  }

  registrarError(tipo) {
    this.perfil.errores[tipo] = (this.perfil.errores[tipo] ?? 0) + 1;
    this.#guardar();
  }

  estrellasDe(idEjercicio) { return this.perfil.ejercicios[idEjercicio]?.estrellas ?? 0; }

  /** Suma de las mejores estrellas de una lista de ejercicios. */
  estrellasDeLista(ids) { return ids.reduce((suma, id) => suma + this.estrellasDe(id), 0); }

  marcarUnidadCompleta(id) {
    if (!this.perfil.unidadesCompletas.includes(id)) this.perfil.unidadesCompletas.push(id);
    this.#guardar();
  }

  unidadCompleta(id) { return this.perfil.unidadesCompletas.includes(id); }
}
