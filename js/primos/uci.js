// Lectura del protocolo UCI: puro, sin worker ni DOM.

/** Una línea "info ... score cp 34 ... multipv 2 ... pv e2e4 e7e5" como objeto, o null si no trae jugada principal. */
export function parsearInfo(linea) {
  if (!linea.startsWith('info ') || !/ pv /.test(linea)) return null;
  const t = linea.split(/\s+/);
  const tras = (clave) => t[t.indexOf(clave) + 1];
  const i = t.indexOf('score');
  if (i < 0) return null;
  const tipo = t[i + 1]; // 'cp' | 'mate'
  const valor = Number(t[i + 2]);
  if (!Number.isFinite(valor) || (tipo !== 'cp' && tipo !== 'mate')) return null;
  const pv = t.slice(t.indexOf('pv') + 1);
  return {
    profundidad: Number(tras('depth')) || 0,
    multipv: Number(tras('multipv')) || 1,
    cp: tipo === 'cp' ? valor : null,
    mate: tipo === 'mate' ? valor : null,
    cota: t.includes('lowerbound') ? 'baja' : t.includes('upperbound') ? 'alta' : null,
    pv,
    uci: pv[0],
  };
}

export const CP_MATE = 10000;
/** Puntaje en centésimas de peón del lado que mueve; un mate vale casi CP_MATE (más cuanto antes llegue). */
export const puntaje = ({ cp, mate }) => (mate !== null ? Math.sign(mate) * (CP_MATE - Math.min(Math.abs(mate), 99)) : cp);

/** "bestmove e2e4 ponder e7e5" -> 'e2e4' (o null si el motor no encontró jugada: "bestmove (none)"). */
export function parsearMejorJugada(linea) {
  const m = /^bestmove (\S+)/.exec(linea);
  return m && m[1] !== '(none)' && m[1] !== '0000' ? m[1] : null;
}
