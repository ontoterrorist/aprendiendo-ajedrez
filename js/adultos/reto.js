// La puerta de la zona de adultos: una suma sencilla (un niño de 7 años todavía no la resuelve de memoria
// con confianza, y si la acierta no pasa nada grave: la zona no tiene datos sensibles).

/** Suma de dos números entre 3 y 9. `azar` devuelve un número en [0, 1) (se puede inyectar para probar). */
export function crearReto(azar = Math.random) {
  const numero = () => 3 + Math.floor(azar() * 7);
  const a = numero();
  const b = numero();
  return { a, b, respuesta: a + b };
}

export const textoReto = ({ a, b }) => `${a} + ${b}`;

/** `escrito` es lo que tecleó la persona (texto). Acepta espacios; rechaza vacío y letras. */
export function esRespuesta(reto, escrito) {
  const limpio = String(escrito ?? '').trim();
  return /^\d{1,3}$/.test(limpio) && Number(limpio) === reto.respuesta;
}
