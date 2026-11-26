// Voz de Pipo con speechSynthesis. Si el equipo no tiene voz en español, la app sigue igual:
// `hablar` simplemente espera lo que se tardaría en leer, para que el ritmo no cambie.

const PREFERENCIA = ['es-CL', 'es-ES'];

export class Voz {
  /** @param {() => {voz:boolean, vozPref:string, silencio:boolean}} leerAjustes */
  constructor(leerAjustes) {
    this.ajustes = leerAjustes;
    this.soportada = typeof window !== 'undefined' && 'speechSynthesis' in window;
    this.pendiente = null; // { terminar }
  }

  /** Voces en español que hay en este equipo. */
  voces() {
    if (!this.soportada) return [];
    return speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('es'));
  }

  /** ¿Hay voz de es-CL / es-ES? Sirve para ofrecer la elección en ajustes. */
  regionesDisponibles() {
    const langs = new Set(this.voces().map((v) => v.lang.replace('_', '-')));
    return PREFERENCIA.filter((r) => langs.has(r));
  }

  #elegirVoz() {
    const todas = this.voces();
    const { vozPref } = this.ajustes();
    const orden = vozPref && vozPref !== 'auto' ? [vozPref, ...PREFERENCIA] : PREFERENCIA;
    for (const region of orden) {
      const v = todas.find((x) => x.lang.replace('_', '-') === region);
      if (v) return v;
    }
    return todas[0] ?? null;
  }

  /** ¿Va a sonar de verdad? */
  get activa() {
    const a = this.ajustes();
    return this.soportada && a.voz && !a.silencio && this.voces().length > 0;
  }

  /** Dice el texto. La promesa se cumple al terminar (o tras un tiempo estimado si no hay voz). */
  hablar(texto) {
    this.callar();
    const estimado = 900 + texto.length * 55;
    return new Promise((resolve) => {
      let hecho = false;
      const terminar = () => {
        if (hecho) return;
        hecho = true;
        clearTimeout(temporizador);
        this.pendiente = null;
        resolve();
      };
      const temporizador = setTimeout(terminar, this.activa ? estimado * 3 : estimado);
      this.pendiente = { terminar };
      if (!this.activa) return;
      const u = new SpeechSynthesisUtterance(texto);
      const v = this.#elegirVoz();
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'es-ES';
      u.rate = 0.92;
      u.pitch = 1.15;
      u.onend = terminar;
      u.onerror = terminar;
      speechSynthesis.speak(u);
    });
  }

  callar() {
    if (this.soportada) speechSynthesis.cancel();
    this.pendiente?.terminar();
  }
}
