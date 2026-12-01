// Guardado en localStorage. Todo queda en este dispositivo: cero cuentas, cero envíos.
// Varios perfiles (hermanos o alumnos de una clase); los datos y su revisión viven en modelo.js.
// Si localStorage no está disponible (modo privado), la app sigue funcionando en memoria.

import { actualizarRacha, fechaLocal } from '../gamificacion/racha.js';
import { MAX_PERFILES, datosIniciales, idLibre, leerRespaldo, perfilNuevo } from './modelo.js';
import { nuevoElo } from '../primos/elo.js';

const CLAVE = 'de-peon-a-rey:v1';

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
        const r = leerRespaldo(crudo); // un perfil de antes recibe los campos nuevos con su valor inicial
        if (r.ok) return r.datos;
      }
    } catch { /* datos dañados: se empieza de cero sin romper nada */ }
    return datosIniciales();
  }

  #guardar() {
    try { this.storage?.setItem(CLAVE, JSON.stringify(this.datos)); } catch { /* sin espacio o bloqueado */ }
  }

  get ajustes() { return this.datos.ajustes; }
  get perfil() { return this.datos.perfiles[this.datos.activo]; }
  get perfiles() { return Object.values(this.datos.perfiles); }

  /** Crea un perfil, lo deja activo y devuelve su id (o null si ya hay el máximo). */
  crearPerfil(nombre, avatar) {
    if (this.perfiles.length >= MAX_PERFILES) return null;
    const id = idLibre(this.datos.perfiles);
    this.datos.perfiles[id] = perfilNuevo(id, nombre, avatar);
    this.datos.activo = id;
    this.#guardar();
    return id;
  }

  cambiarPerfil(id) {
    if (!this.datos.perfiles[id]) return false;
    this.datos.activo = id;
    this.#guardar();
    return true;
  }

  /** Borra un perfil. El último no se puede borrar: siempre hay alguien jugando. */
  eliminarPerfil(id) {
    if (!this.datos.perfiles[id] || this.perfiles.length <= 1) return false;
    delete this.datos.perfiles[id];
    if (this.datos.activo === id) this.datos.activo = Object.keys(this.datos.perfiles)[0];
    this.#guardar();
    return true;
  }

  /** Deja el perfil como nuevo (conserva su nombre y su ficha). */
  reiniciarPerfil(id = this.datos.activo) {
    const p = this.datos.perfiles[id];
    if (!p) return false;
    this.datos.perfiles[id] = perfilNuevo(id, p.nombre, p.avatar);
    this.#guardar();
    return true;
  }

  /** Todo el avance en un texto, para guardarlo como archivo. */
  exportar() { return JSON.stringify(this.datos, null, 2); }

  /** Reemplaza todo con el contenido de un archivo exportado. Si el archivo no sirve, no cambia nada. */
  importar(texto) {
    const r = leerRespaldo(texto);
    if (r.ok) {
      this.datos = r.datos;
      this.#guardar();
    }
    return r;
  }

  /** El niño (o su adulto) avisa de que ya sabe jugar: la superaventura abre su primera isla sin exigir la aventura. */
  marcarYaSabeJugar() {
    if (this.perfil.yaSabeJugar) return;
    this.perfil.yaSabeJugar = true;
    this.#guardar();
  }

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

  /** Anota que hoy se jugó (racha diaria). `hoy` se puede pasar para probar. */
  registrarJuego(hoy = fechaLocal()) {
    this.perfil.racha = actualizarRacha(this.perfil.racha, hoy);
    this.#guardar();
  }

  /** Accesorio que Capi lleva puesto (null = ninguno). */
  ponerAccesorio(id) {
    this.perfil.accesorio = id;
    this.#guardar();
  }

  ganarMedallas(ids) {
    for (const id of ids) if (!this.perfil.medallas.includes(id)) this.perfil.medallas.push(id);
    this.#guardar();
  }

  registrarRepaso() {
    this.perfil.repasos += 1;
    this.#guardar();
  }

  // ---------- primos de Capi ----------

  /** El Elo estimado del niño: es lo que Maia cree del rival. */
  get eloNino() { return this.perfil.primos.eloNino; }

  /** Primos a los que ya se les celebró el desbloqueo (para celebrarlo una sola vez). */
  avisarPrimos(ids) {
    for (const id of ids) if (!this.perfil.primos.avisados.includes(id)) this.perfil.primos.avisados.push(id);
    this.#guardar();
  }

  /**
   * Anota una partida contra un primo y actualiza el Elo estimado. Rendirse no cuenta: abandonar no castiga.
   * @param {'gana'|'tablas'|'pierde'} resultado  desde el punto de vista del niño
   */
  registrarPartidaPrimo(id, resultado, eloPrimo) {
    const campo = { gana: 'ganadas', tablas: 'tablas', pierde: 'perdidas' }[resultado];
    if (!campo) return;
    const { primos } = this.perfil;
    (primos.record[id] ??= { ganadas: 0, tablas: 0, perdidas: 0 })[campo] += 1;
    primos.eloNino = nuevoElo(primos.eloNino, eloPrimo, resultado);
    this.#guardar();
  }
}
