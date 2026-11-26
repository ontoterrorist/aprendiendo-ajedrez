import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from '../js/vendor/chess.js';
import { elegirJugada } from '../js/motor/motor.js';
import { evaluar } from '../js/motor/evaluacion.js';
import { NIVELES, ORDEN_NIVELES, NIVEL_PISTA } from '../js/motor/niveles.js';

const INICIAL = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const MATE_EN_1 = '6k1/5ppp/8/8/8/8/8/R3K3 w - - 0 1'; // Ta8 es mate
const DAMA_REGALADA = '4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1'; // Txd5 gana la dama gratis
const DAMA_ENVENENADA = '4k3/8/4p3/3p4/8/8/8/3QK3 w - - 0 1'; // Dxd5 pierde la dama por exd5
const MEDIO_JUEGO = 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 6 5';

/** Un azar con semilla: las pruebas de probabilidad no pueden ser caprichosas. */
const semilla = (s) => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const sinDescuido = () => 0.999;
const uci = (m) => m.from + m.to + (m.promotion ?? '');

test('los tres niveles juegan siempre una jugada legal', () => {
  for (const id of ORDEN_NIVELES) {
    for (const fen of [INICIAL, MEDIO_JUEGO]) {
      const m = elegirJugada(fen, NIVELES[id], semilla(7));
      const legales = new Chess(fen).moves({ verbose: true }).map(uci);
      assert.ok(legales.includes(uci(m)), `${id}: ${uci(m)} no es legal en ${fen}`);
    }
  }
});

test('con mate en una jugada, todos los niveles que no se descuidan lo dan', () => {
  for (const id of ORDEN_NIVELES) {
    assert.equal(uci(elegirJugada(MATE_EN_1, NIVELES[id], sinDescuido)), 'a1a8', id);
  }
});

test('una dama regalada se come en todos los niveles', () => {
  for (const id of ORDEN_NIVELES) {
    assert.equal(uci(elegirJugada(DAMA_REGALADA, NIVELES[id], sinDescuido)), 'd1d5', id);
  }
});

test('el nivel fácil cae en la trampa; los demás miran la recaptura', () => {
  assert.equal(uci(elegirJugada(DAMA_ENVENENADA, NIVELES.facil, sinDescuido)), 'd1d5');
  assert.notEqual(uci(elegirJugada(DAMA_ENVENENADA, NIVELES.medio, sinDescuido)), 'd1d5');
  assert.notEqual(uci(elegirJugada(DAMA_ENVENENADA, NIVELES.dificil, sinDescuido)), 'd1d5');
  assert.notEqual(uci(elegirJugada(DAMA_ENVENENADA, NIVEL_PISTA, sinDescuido)), 'd1d5');
});

test('sin jugadas (mate o ahogado) devuelve null', () => {
  assert.equal(elegirJugada('R5k1/5ppp/8/8/8/8/8/4K3 b - - 0 1', NIVELES.dificil), null);
  assert.equal(elegirJugada('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1', NIVELES.dificil), null);
});

test('coronar es siempre en dama', () => {
  for (let i = 1; i <= 40; i++) {
    const m = elegirJugada('8/P6k/8/8/8/8/8/K7 w - - 0 1', NIVELES.facil, semilla(i));
    if (m.from === 'a7') assert.equal(m.promotion, 'q');
    else assert.equal(m.promotion, undefined);
  }
});

test('el nivel fácil a veces juega una jugada floja a propósito, el difícil nunca', () => {
  let flojas = 0;
  for (let i = 1; i <= 300; i++) if (uci(elegirJugada(MATE_EN_1, NIVELES.facil, semilla(i))) !== 'a1a8') flojas++;
  assert.ok(flojas > 40 && flojas < 160, `se esperaban unas 100 jugadas flojas de 300 y hubo ${flojas}`);
  for (let i = 1; i <= 30; i++) assert.equal(uci(elegirJugada(MATE_EN_1, NIVELES.dificil, semilla(i))), 'a1a8');
});

test('con jugadas casi iguales, dos partidas no empiezan siempre igual', () => {
  const primeras = new Set();
  for (let i = 1; i <= 25; i++) primeras.add(uci(elegirJugada(INICIAL, NIVELES.medio, semilla(i))));
  assert.ok(primeras.size > 1, 'el nivel medio jugó siempre lo mismo');
});

test('la evaluación ve el material y es simétrica', () => {
  assert.equal(evaluar(new Chess(INICIAL)), 0);
  assert.ok(evaluar(new Chess('4k3/8/8/8/8/8/8/3QK3 w - - 0 1')) > 800);
  assert.ok(evaluar(new Chess('3qk3/8/8/8/8/8/8/4K3 w - - 0 1')) < -800);
});

test('el nivel difícil responde rápido (menos de 4 segundos incluso en un equipo lento)', () => {
  for (const fen of [INICIAL, MEDIO_JUEGO]) {
    const t0 = performance.now();
    elegirJugada(fen, NIVELES.dificil, sinDescuido);
    const ms = performance.now() - t0;
    assert.ok(ms < 4000, `tardó ${Math.round(ms)} ms en ${fen}`);
  }
});

test('una partida entera entre dos niveles solo usa jugadas legales y termina o se corta bien', () => {
  const chess = new Chess();
  const azar = semilla(11);
  for (let ply = 0; ply < 60 && !chess.isGameOver(); ply++) {
    const nivel = chess.turn() === 'w' ? NIVELES.medio : NIVELES.facil;
    const m = elegirJugada(chess.fen(), nivel, azar);
    assert.ok(m, 'el motor no encontró jugada en una posición con jugadas');
    assert.doesNotThrow(() => chess.move(m));
  }
});
