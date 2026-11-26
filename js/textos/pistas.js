// Pistas por tipo de error. Cada ejercicio puede traer las suyas (ej.pistas[tipo])
// y esas reemplazan a estas genéricas.
import { elegir } from './frases.js';

const NOMBRES = {
  p: { art: 'el', nombre: 'peón' },
  n: { art: 'el', nombre: 'caballo' },
  b: { art: 'el', nombre: 'alfil' },
  r: { art: 'la', nombre: 'torre' },
  q: { art: 'la', nombre: 'dama' },
  k: { art: 'el', nombre: 'rey' },
};

const COMO_SE_MUEVE = {
  r: 'solo camina recto',
  b: 'solo camina en diagonal',
  q: 'camina recto o en diagonal',
  k: 'camina un solo paso',
  n: 'salta en forma de L',
  p: 'camina hacia adelante',
};

const cap = (s) => s[0].toUpperCase() + s.slice(1);
export const nombrePieza = (t) => NOMBRES[t].nombre;
export const conArticulo = (t) => `${NOMBRES[t].art} ${NOMBRES[t].nombre}`;

const OBJETIVO = {
  llega: 'Esa jugada es válida, pero busca la estrella.',
  captura: 'Esa jugada es válida, pero ahora hay que comer una pieza.',
  mate1: 'Busca una jugada que deje al rey sin escape.',
  corona: 'Lleva el peón hasta el final del tablero.',
  salJaque: 'Hay que salvar al rey del jaque.',
  recoge: 'Busca el camino hacia las estrellas.',
};

/** Texto del empujoncito (sin el "¡Casi!" de entrada). */
export function textoPista(diag, ej) {
  const propia = ej?.pistas?.[diag.tipo];
  if (propia) return propia;
  const t = diag.pieza?.t;
  switch (diag.tipo) {
    case 'pieza-no-corresponde':
      return `Recuerda: ${conArticulo(t)} ${COMO_SE_MUEVE[t]}.`;
    case 'bloqueada':
      return `Hay una pieza en el camino. ${cap(conArticulo(t))} no puede saltar.`;
    case 'come-propia':
      return 'Esa pieza es tuya. ¡A los amigos no se los come!';
    case 'deja-rey-en-jaque':
      return diag.detalle === 'casilla-atacada'
        ? 'El rey no puede ir a una casilla que atacan. Busca otra.'
        : 'Cuidado: tu rey quedaría en peligro. Busca otra jugada.';
    case 'no-responde-jaque':
      return 'Tu rey está en jaque. ¡Hay que protegerlo primero!';
    case 'peon-frente':
      return diag.detalle === 'come-de-frente'
        ? 'El peón no come de frente. ¡Come en diagonal!'
        : 'Hay una pieza delante. El peón no puede saltar.';
    case 'peon-diagonal':
      return 'El peón solo va en diagonal cuando come una pieza.';
    case 'no-cumple-objetivo':
      return OBJETIVO[diag.objetivo] ?? 'Esa jugada es válida, pero busca otra.';
    case 'pieza-sin-defensa':
      return 'Esa pieza se quedaría solita. ¿Quién la cuida?';
    case 'ahogado-pedia-mate':
      return 'El rey no puede moverse, pero tampoco está en jaque. ¡Eso es ahogado! Busca el jaque mate.';
    case 'pieza-rival':
      return 'Esa pieza es del otro equipo. Mueve una de las tuyas.';
    case 'toca-letra-ok':
      return `La letra va bien. Mira el número: ${diag.meta[1]}.`;
    case 'toca-numero-ok':
      return `El número va bien. Mira la letra: ${diag.meta[0]}.`;
    case 'toca-otra':
      return ej?.enunciado ? `Busca de nuevo: ${ej.enunciado}` : 'Prueba con otra casilla.';
    case 'demasiadas-jugadas':
      return 'Se puede con menos jugadas. ¡Piensa un camino más corto!';
    default:
      return 'Probemos otra cosa.';
  }
}

/** Frase completa: entrada suave + pista. */
export const empujoncito = (diag, ej) => `${elegir('casi')} ${textoPista(diag, ej)}`;
