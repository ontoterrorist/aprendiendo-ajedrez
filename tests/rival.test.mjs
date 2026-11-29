import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Chess } from '../js/vendor/chess.js';
import { ELO_MAX, ELO_MIN, acotarElo } from '../js/primos/elo.js';
import { MaiaCliente } from '../js/primos/maia.js';
import { NUM_JUGADAS } from '../js/primos/maia-codec.js';
import { RivalMaia, RivalStockfish, crearRival } from '../js/primos/rival.js';

const tabla = JSON.parse(readFileSync(new URL('../vendor/maia3/all_moves_maia3.json', import.meta.url), 'utf8'));
const ITALIANA = 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4';
const INICIAL = new Chess().fen();
const linea = (uci, cp) => ({ uci, cp, mate: null, profundidad: 8, multipv: 1, pv: [uci] });

// Un Maia de mentira que devuelve la política que se le dé.
const maiaFalso = (politica) => ({ consultar: async (p) => { maiaFalso.ultimo = p; return { politica, valor: {} }; } });
const sfFalso = (lineas, mejor = lineas[0]?.uci) => ({ buscar: async (p) => { sfFalso.ultimo = p; return { mejor, lineas }; }, opciones: async (o) => { sfFalso.opciones = o; } });

test('MaiaCliente: manda la entrada al worker, lee los logits y devuelve la política ordenada', async () => {
  const mensajes = [];
  const oyentes = {};
  const worker = {
    addEventListener: (tipo, fn) => { oyentes[tipo] = fn; },
    terminate: () => {},
    postMessage: (m) => {
      mensajes.push(m);
      queueMicrotask(() => {
        if (m.tipo === 'iniciar') return oyentes.message({ data: { tipo: 'estado', estado: 'listo' } });
        const logits = new Float32Array(NUM_JUGADAS).fill(-20);
        logits[tabla.e2e4] = 5;
        return oyentes.message({ data: { tipo: 'resultado', id: m.id, logitsJugada: logits.buffer, logitsValor: Float32Array.of(0, 0, 3).buffer } });
      });
    },
  };
  const maia = new MaiaCliente({ crearWorker: () => worker, tabla, modeloUrl: 'x.onnx' });
  assert.equal(await maia.iniciar(), 'listo');
  const r = await maia.consultar({ fen: INICIAL, eloSelf: 100, eloOppo: 9000 });
  assert.equal(r.politica[0].uci, 'e2e4');
  assert.ok(r.valor.victoria > 0.9);
  const pedido = mensajes.find((m) => m.tipo === 'inferir');
  assert.deepEqual([pedido.eloSelf, pedido.eloOppo], [ELO_MIN, ELO_MAX]); // los Elo fuera de rango se acotan
  assert.equal(mensajes[0].modeloUrl, 'x.onnx');
});

test('MaiaCliente: un error del worker rechaza la consulta pendiente', async () => {
  const oyentes = {};
  const worker = {
    addEventListener: (t, f) => { oyentes[t] = f; }, terminate: () => {},
    postMessage: (m) => queueMicrotask(() => oyentes.message({ data: m.tipo === 'iniciar' ? { tipo: 'estado', estado: 'listo' } : { tipo: 'error', id: m.id, mensaje: 'se rompió' } })),
  };
  const maia = new MaiaCliente({ crearWorker: () => worker, tabla });
  await maia.iniciar();
  await assert.rejects(maia.consultar({ fen: INICIAL, eloSelf: 1500, eloOppo: 1500 }), /se rompió/);
});

test('acotarElo', () => {
  assert.deepEqual([acotarElo(100), acotarElo(1500), acotarElo(3000)], [400, 1500, 2500]);
});

test('RivalMaia natural: juega según la política, con el Elo del primo y el del niño', async () => {
  const rival = new RivalMaia({ maia: maiaFalso([{ uci: 'e1g1', p: 0.7 }, { uci: 'd2d3', p: 0.3 }]), azar: () => 0 });
  assert.equal(await rival.elegirJugada({ fen: ITALIANA, elo: 1300, eloOppo: 950 }), 'e1g1');
  assert.deepEqual([maiaFalso.ultimo.eloSelf, maiaFalso.ultimo.eloOppo], [1300, 950]);
  assert.equal(await new RivalMaia({ maia: maiaFalso([{ uci: 'e1g1', p: 0.7 }, { uci: 'd2d3', p: 0.3 }]), azar: () => 0.99 }).elegirJugada({ fen: ITALIANA, elo: 1300 }), 'd2d3');
});

test('RivalMaia natural no consulta a Stockfish', async () => {
  const sf = { buscar: async () => { throw new Error('no debía llamarse'); } };
  const rival = new RivalMaia({ maia: maiaFalso([{ uci: 'e1g1', p: 1 }]), stockfish: sf });
  assert.equal(await rival.elegirJugada({ fen: ITALIANA, elo: 1000, estilo: 'natural' }), 'e1g1');
});

test('RivalMaia con estilo: el guardián acepta la jugada de estilo si cuesta poco', async () => {
  const politica = [{ uci: 'e1g1', p: 0.5 }, { uci: 'c4f7', p: 0.5 }];
  const sf = sfFalso([linea('e1g1', 30), linea('c4f7', -20)]); // cuesta 50 cp: dentro del margen
  const rival = new RivalMaia({ maia: maiaFalso(politica), stockfish: sf, azar: () => 0.99 });
  assert.equal(await rival.elegirJugada({ fen: ITALIANA, elo: 1800, estilo: 'dinamico' }), 'c4f7');
  assert.equal(sfFalso.ultimo.multipv, 6);
});

test('RivalMaia con estilo: el guardián veta la jugada de estilo si cuesta más de 100 cp', async () => {
  const politica = [{ uci: 'e1g1', p: 0.5 }, { uci: 'c4f7', p: 0.5 }];
  const sf = sfFalso([linea('e1g1', 30), linea('c4f7', -400)]); // se pierde una pieza: se vuelve a la jugada de Maia
  const rival = new RivalMaia({ maia: maiaFalso(politica), stockfish: sf, azar: () => 0.99 });
  assert.equal(await rival.elegirJugada({ fen: ITALIANA, elo: 1800, estilo: 'dinamico' }), 'e1g1');
});

test('RivalMaia con estilo: si Stockfish ni la ve entre sus mejores, el guardián la veta', async () => {
  const politica = [{ uci: 'e1g1', p: 0.5 }, { uci: 'c4f7', p: 0.5 }];
  const rival = new RivalMaia({ maia: maiaFalso(politica), stockfish: sfFalso([linea('e1g1', 30), linea('d2d3', 25)]), azar: () => 0.99 });
  assert.equal(await rival.elegirJugada({ fen: ITALIANA, elo: 1800, estilo: 'dinamico' }), 'e1g1');
});

test('RivalMaia con estilo: si Stockfish falla, la jugada se acepta y la partida sigue', async () => {
  const sf = { buscar: async () => { throw new Error('caído'); } };
  const rival = new RivalMaia({ maia: maiaFalso([{ uci: 'e1g1', p: 0.5 }, { uci: 'c4f7', p: 0.5 }]), stockfish: sf, azar: () => 0.99 });
  assert.equal(await rival.elegirJugada({ fen: ITALIANA, elo: 1800, estilo: 'dinamico' }), 'c4f7');
});

test('RivalMaia sin Stockfish: el estilo se suaviza y solo entre pocas jugadas probables', async () => {
  const politica = [{ uci: 'e1g1', p: 0.6 }, { uci: 'd2d3', p: 0.2 }, { uci: 'b1c3', p: 0.1 }, { uci: 'a2a3', p: 0.05 }, { uci: 'h2h3', p: 0.05 }];
  const permitidas = new Set(['e1g1', 'd2d3', 'b1c3']);
  for (let i = 0; i < 40; i += 1) {
    const rival = new RivalMaia({ maia: maiaFalso(politica), azar: () => (i * 0.173) % 1 });
    assert.ok(permitidas.has(await rival.elegirJugada({ fen: ITALIANA, elo: 1900, estilo: 'posicional' })));
  }
});

test('RivalStockfish: con Elo alto limita la fuerza y juega la mejor; con Elo bajo sortea entre las mejores', async () => {
  const sf = sfFalso([linea('e2e4', 30), linea('d2d4', 25)], 'e2e4');
  assert.equal(await new RivalStockfish({ stockfish: sf }).elegirJugada({ fen: INICIAL, elo: 1800 }), 'e2e4');
  assert.deepEqual(sfFalso.opciones, { UCI_LimitStrength: true, UCI_Elo: 1800 });
  assert.equal(sfFalso.ultimo.multipv, 1);

  const sf2 = sfFalso([linea('e2e4', 30), linea('d2d4', 25), linea('a2a3', -50)], 'e2e4');
  assert.equal(await new RivalStockfish({ stockfish: sf2, azar: () => 0.999 }).elegirJugada({ fen: INICIAL, elo: 800 }), 'a2a3'); // flojo: a veces falla
  assert.deepEqual(sfFalso.opciones, { UCI_LimitStrength: true, UCI_Elo: 1320 });
  assert.equal(sfFalso.ultimo.multipv, 4);
});

test('crearRival prefiere Maia, cae a Stockfish y falla si no hay nada', () => {
  const maia = maiaFalso([]);
  const sf = sfFalso([]);
  assert.ok(crearRival({ maia, stockfish: sf }) instanceof RivalMaia);
  assert.ok(crearRival({ stockfish: sf }) instanceof RivalStockfish);
  assert.throws(() => crearRival({}), /ningún motor/);
});
