// Diagnóstico del error: no basta con saber que la jugada no sirvió,
// hay que saber POR QUÉ, para que Capi responda a lo que de verdad pasó.
// Todo es lógica pura (sin DOM) para poder probarla con Node.
import { colDe, filaDe } from './casillas.js';
import { geometria, camino, filaInicialPeon } from './patron.js';
import { cumpleObjetivo, casillasAceptadas } from './objetivos.js';

export const TIPOS_ERROR = [
  'pieza-no-corresponde', // el alfil en línea recta, etc.
  'bloqueada',            // intentó saltar y no es caballo
  'come-propia',          // quiso comerse una pieza propia
  'deja-rey-en-jaque',    // deja o pone a su rey en jaque
  'no-responde-jaque',    // estaba en jaque y no lo resolvió
  'peon-frente',          // peón que come de frente o choca con algo
  'peon-diagonal',        // peón en diagonal sin captura
  'no-cumple-objetivo',   // jugada legal pero no es lo que se pedía
  'pieza-sin-defensa',    // jugada legal que deja una pieza sola (unidad 8 en adelante)
  'ahogado-pedia-mate',   // dejó ahogado cuando se pedía mate
  'pieza-rival',          // tocó una pieza del otro equipo
  'toca-otra',            // ejercicios de tocar casillas
  'toca-letra-ok',
  'toca-numero-ok',
  'demasiadas-jugadas',   // minijuego de estrellas: se pasó de jugadas
];

/** Casillas con piezas propias que quedarían atacadas y sin defensa tras la jugada. */
function piezasSinDefensa(antes, despues, color) {
  const rival = color === 'w' ? 'b' : 'w';
  const colgando = (pos, sq) => pos.atacada(sq, rival) && !pos.atacada(sq, color);
  const out = [];
  for (const [sq, p] of despues.piezas) {
    if (p.c !== color || p.t === 'k') continue;
    if (colgando(despues, sq) && !(antes.piezas.get(sq) && colgando(antes, sq))) out.push(sq);
  }
  return out;
}

function diagnosticarLegal(ej, pos, mov) {
  const despues = pos.clon();
  despues.mover(mov);
  if (ej.objetivo === 'mate1' && despues.esAhogado()) return { tipo: 'ahogado-pedia-mate', pieza: mov.piece };
  const revisa = ej.revisaDefensa ?? (ej.unidad >= 8);
  if (revisa && pos.modo === 'ajedrez') {
    const solas = piezasSinDefensa(pos, despues, mov.piece.c);
    if (solas.length) return { tipo: 'pieza-sin-defensa', pieza: mov.piece, casillas: solas };
  }
  return { tipo: 'no-cumple-objetivo', objetivo: ej.objetivo, pieza: mov.piece };
}

function diagnosticarPeon(p, from, to, piezas) {
  const dx = colDe(to) - colDe(from);
  const avance = (filaDe(to) - filaDe(from)) * (p.c === 'w' ? 1 : -1);
  const dst = piezas.get(to);
  const recto = dx === 0 && (avance === 1 || (avance === 2 && filaDe(from) === filaInicialPeon(p.c)));
  if (recto) {
    const hayAlgo = dst || camino(from, to, p).some((s) => piezas.has(s));
    return hayAlgo
      ? { tipo: 'peon-frente', pieza: p, detalle: dst && dst.c !== p.c ? 'come-de-frente' : 'bloqueado' }
      : null;
  }
  if (Math.abs(dx) === 1 && avance === 1) {
    if (!dst) return { tipo: 'peon-diagonal', pieza: p };
    if (dst.c === p.c) return { tipo: 'come-propia', pieza: p };
    return null;
  }
  return { tipo: 'pieza-no-corresponde', pieza: p };
}

function diagnosticarIlegal(pos, from, to) {
  const piezas = pos.piezas;
  const p = piezas.get(from);
  if (!p) return { tipo: 'toca-otra' };
  if (p.c !== pos.turno) return { tipo: 'pieza-rival', pieza: p };
  const dst = piezas.get(to);

  if (p.t === 'p') {
    const d = diagnosticarPeon(p, from, to, piezas);
    if (d) return d;
  } else {
    if (!geometria(p, from, to)) return { tipo: 'pieza-no-corresponde', pieza: p };
    if (camino(from, to, p).some((s) => piezas.has(s))) return { tipo: 'bloqueada', pieza: p };
    if (dst && dst.c === p.c) return { tipo: 'come-propia', pieza: p };
  }
  // La geometría y el camino están bien, pero chess.js dice que no: es por el rey.
  if (pos.enJaque()) return { tipo: 'no-responde-jaque', pieza: p };
  return { tipo: 'deja-rey-en-jaque', pieza: p, detalle: p.t === 'k' ? 'casilla-atacada' : 'clavada' };
}

/**
 * Juzga un intento de mover from→to.
 * Devuelve { ok: true, mov } o { ok: false, diag, mov? } (mov solo si la jugada era legal).
 */
export function evaluarIntento(ej, pos, from, to) {
  const legal = pos.movimientos().find((m) => m.from === from && m.to === to);
  if (!legal) return { ok: false, diag: diagnosticarIlegal(pos, from, to) };
  if (cumpleObjetivo(ej, legal, pos)) return { ok: true, mov: legal };
  return { ok: false, mov: legal, diag: diagnosticarLegal(ej, pos, legal) };
}

/** Juzga un toque en una casilla (ejercicios de tipo "toca"). */
export function evaluarToque(ej, sq) {
  if (casillasAceptadas(ej.acepta).has(sq)) return { ok: true };
  const meta = ej.acepta.lista?.length === 1 ? ej.acepta.lista[0] : null;
  if (meta && sq[0] === meta[0]) return { ok: false, diag: { tipo: 'toca-letra-ok', meta } };
  if (meta && sq[1] === meta[1]) return { ok: false, diag: { tipo: 'toca-numero-ok', meta } };
  return { ok: false, diag: { tipo: 'toca-otra' } };
}
