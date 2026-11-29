// Los textos que SesionPartida usa al jugar contra un primo: los generales de la partida (pistas, terminar...) con el final
// dicho por la voz del primo. SesionPartida los lee al usarlos, así que son getters: cada vez sale una frase distinta.
import { TEXTOS_PARTIDA } from '../textos/partida.js';

/** @param {import('./comentarista.js').Comentarista} comentarista */
export function textosDePrimo(comentarista) {
  const final = (resultado, motivo) => comentarista.alFinal(resultado, motivo).frase;
  return {
    ...TEXTOS_PARTIDA,
    // El jaque que da el primo al niño sigue siendo una ayuda ("mueve el rey, tapa el jaque..."): no es un momento del diálogo.
    get gana() { return final('gana'); },
    get ganaConPistas() { return final('gana'); },
    get pierde() { return final('pierde'); },
    get rendida() { return final('pierde', 'rendida'); },
    get tablas() { return final('tablas'); },
    get ahogado() { return final('tablas'); },
  };
}
