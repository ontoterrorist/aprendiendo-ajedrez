// Dos "posiciones" con la misma interfaz:
//  - PosicionSuelta: piezas sueltas, validador por patrón propio (sin jaques).
//  - PosicionAjedrez: reglas exactas con chess.js (jaque, mate, enroque, al paso...).
// Un movimiento se describe así:
//  { from, to, piece, captured, promotion, uci, capturadaEn?, enroque? }
import { Chess } from '../vendor/chess.js';
import { leerFen } from './casillas.js';
import { movimientosPatron } from './patron.js';

export class PosicionSuelta {
  constructor(piezas, turno = 'w') {
    this.piezas = piezas;
    this.turno = turno;
    this.modo = 'suelta';
  }

  static desdeFen(fen) {
    const { piezas, turno } = leerFen(fen);
    return new PosicionSuelta(piezas, turno);
  }

  movimientos() {
    const out = [];
    for (const [sq, p] of this.piezas) if (p.c === this.turno) out.push(...movimientosPatron(this.piezas, sq));
    return out;
  }

  movimientosDe(sq) {
    const p = this.piezas.get(sq);
    return p && p.c === this.turno ? movimientosPatron(this.piezas, sq) : [];
  }

  mover(m) {
    const desc = { ...m, capturadaEn: m.captured ? m.to : null };
    this.piezas.delete(m.from);
    this.piezas.set(m.to, m.promotion ? { c: m.piece.c, t: m.promotion } : m.piece);
    return desc; // en modo suelto el rival no juega: el turno no cambia
  }

  clon() {
    return new PosicionSuelta(new Map(this.piezas), this.turno);
  }

  enJaque() { return false; }
  esMate() { return false; }
  esAhogado() { return false; }
  esTablas() { return false; }
  atacada() { return false; }
}

const TORRES_ENROQUE = {
  wk: { from: 'h1', to: 'f1' }, wq: { from: 'a1', to: 'd1' },
  bk: { from: 'h8', to: 'f8' }, bq: { from: 'a8', to: 'd8' },
};

function describir(m) {
  const rival = m.color === 'w' ? 'b' : 'w';
  const enroque = m.flags.includes('k') ? 'k' : m.flags.includes('q') ? 'q' : null;
  return {
    from: m.from,
    to: m.to,
    piece: { c: m.color, t: m.piece },
    captured: m.captured ? { c: rival, t: m.captured } : null,
    promotion: m.promotion || null,
    uci: m.from + m.to + (m.promotion || ''),
    san: m.san,
    capturadaEn: m.flags.includes('e') ? m.to[0] + m.from[1] : m.captured ? m.to : null,
    enroque: enroque ? TORRES_ENROQUE[m.color + enroque] : null,
  };
}

export class PosicionAjedrez {
  constructor(chess) {
    this.chess = chess;
    this.modo = 'ajedrez';
  }

  static desdeFen(fen) {
    return new PosicionAjedrez(new Chess(fen)); // lanza error si el FEN no es válido
  }

  get turno() { return this.chess.turn(); }

  get piezas() {
    const mapa = new Map();
    for (const fila of this.chess.board()) {
      for (const p of fila) if (p) mapa.set(p.square, { c: p.color, t: p.type });
    }
    return mapa;
  }

  // Para niños, coronar siempre es en dama: ignoramos las otras 3 promociones.
  movimientos() {
    return this.chess.moves({ verbose: true }).filter((m) => !m.promotion || m.promotion === 'q').map(describir);
  }

  movimientosDe(sq) {
    return this.chess.moves({ square: sq, verbose: true })
      .filter((m) => !m.promotion || m.promotion === 'q').map(describir);
  }

  mover(m) {
    return describir(this.chess.move({ from: m.from, to: m.to, promotion: m.promotion || undefined }));
  }

  /** Juega una jugada en notación algebraica ("Nf3", "O-O", "exd5"). Lanza error si es ilegal. */
  moverSan(san) { return describir(this.chess.move(san)); }

  /** Las jugadas hechas hasta ahora: [{ san, color, numero }] (vacío si la posición viene de un FEN sin historial). */
  jugadasHechas() {
    return this.chess.history({ verbose: true }).map((m) => ({ san: m.san, color: m.color, numero: Number(m.before.split(' ')[5]) }));
  }

  /** Acepta un FEN o un PGN pegado (con o sin cabeceras). Lanza error si no es ninguno de los dos. */
  static desdeTexto(texto) {
    const limpio = String(texto ?? '').trim();
    if (!limpio) throw new Error('vacío');
    try { return PosicionAjedrez.desdeFen(limpio); } catch { /* no era un FEN: probamos como PGN */ }
    const chess = new Chess();
    chess.loadPgn(limpio);
    return new PosicionAjedrez(chess);
  }

  /** Deshace la última jugada y la devuelve (null si no hay). */
  deshacer() {
    const m = this.chess.undo();
    return m ? describir(m) : null;
  }

  /** PGN de lo jugado desde esta posición. */
  pgn() { return this.chess.pgn(); }

  clon() { return new PosicionAjedrez(new Chess(this.chess.fen())); }
  fen() { return this.chess.fen(); }
  enJaque() { return this.chess.isCheck(); }
  esMate() { return this.chess.isCheckmate(); }
  esAhogado() { return this.chess.isStalemate(); }
  /** Tablas por cualquier motivo: ahogado, falta de material, 50 jugadas sin avance o repetición. */
  esTablas() { return this.chess.isDraw(); }
  /** ¿Hay alguna pieza de `color` que ataque (o defienda) esa casilla? */
  atacada(sq, color) { return this.chess.isAttacked(sq, color); }
}

export function crearPosicion(ejercicio) {
  const fen = ejercicio.fen ?? '8/8/8/8/8/8/8/8 w - - 0 1';
  return (ejercicio.modo ?? 'ajedrez') === 'suelta' ? PosicionSuelta.desdeFen(fen) : PosicionAjedrez.desdeFen(fen);
}
