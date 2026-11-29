import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CP_MATE, parsearInfo, parsearMejorJugada, puntaje } from '../js/primos/uci.js';
import { MotorUci } from '../js/primos/stockfish.js';
import { UMBRALES, juzgarJugada } from '../js/primos/juez.js';
import { Chess } from '../js/vendor/chess.js';

const INICIAL = new Chess().fen();
const tras = (...ucis) => { const c = new Chess(); for (const u of ucis) c.move({ from: u.slice(0, 2), to: u.slice(2, 4) }); return c.fen(); };
const linea = (uci, cp, extra = {}) => ({ uci, cp, mate: null, profundidad: 10, multipv: 1, pv: [uci], ...extra });

test('parsearInfo lee puntaje, profundidad, multipv y jugada principal', () => {
  const i = parsearInfo('info depth 12 seldepth 18 multipv 2 score cp -34 nodes 1000 nps 50000 time 20 pv e7e5 g1f3 b8c6');
  assert.deepEqual([i.profundidad, i.multipv, i.cp, i.mate, i.uci], [12, 2, -34, null, 'e7e5']);
  assert.deepEqual(i.pv, ['e7e5', 'g1f3', 'b8c6']);
  assert.equal(parsearInfo('info depth 5 score mate 3 pv d1h5').mate, 3);
  assert.equal(parsearInfo('info depth 5 score cp 10 lowerbound pv e2e4').cota, 'baja');
});

test('parsearInfo ignora lo que no es una línea de análisis', () => {
  for (const l of ['info string Using 1 thread', 'readyok', 'info depth 1 currmove e2e4 currmovenumber 1', 'bestmove e2e4']) assert.equal(parsearInfo(l), null);
});

test('puntaje convierte mates en valores enormes, y cuanto antes mejor', () => {
  assert.equal(puntaje({ cp: 50, mate: null }), 50);
  assert.equal(puntaje({ cp: null, mate: 1 }), CP_MATE - 1);
  assert.ok(puntaje({ cp: null, mate: 1 }) > puntaje({ cp: null, mate: 5 }));
  assert.equal(puntaje({ cp: null, mate: -2 }), -(CP_MATE - 2));
});

test('parsearMejorJugada', () => {
  assert.equal(parsearMejorJugada('bestmove e2e4 ponder e7e5'), 'e2e4');
  assert.equal(parsearMejorJugada('bestmove (none)'), null);
  assert.equal(parsearMejorJugada('info depth 1'), null);
});

// Un Stockfish de mentira: contesta lo justo del protocolo, con un guion de líneas por posición.
function motorFalso(guion = {}) {
  const enviados = [];
  let oyente = () => {};
  const tr = {
    enviar: (linea) => {
      enviados.push(linea);
      queueMicrotask(() => {
        if (linea === 'uci') oyente('uciok');
        else if (linea === 'isready') oyente('readyok');
        else if (linea.startsWith('go')) {
          const fen = enviados.findLast((l) => l.startsWith('position fen ')).slice(13);
          const { info = [], mejor = 'e2e4' } = guion[fen] ?? {};
          for (const l of info) oyente(l);
          oyente(`bestmove ${mejor}`);
        }
      });
    },
    escuchar: (fn) => { oyente = fn; },
    cerrar: () => {},
  };
  return { motor: new MotorUci(tr), enviados };
}

test('MotorUci: inicia, busca con MultiPV y devuelve la última línea de cada una', async () => {
  const { motor, enviados } = motorFalso({
    [INICIAL]: {
      info: [
        'info depth 9 multipv 1 score cp 20 pv e2e4', 'info depth 10 multipv 1 score cp 28 pv e2e4 e7e5',
        'info depth 10 multipv 2 score cp 21 pv d2d4', 'info depth 10 multipv 2 score cp 99 lowerbound pv c2c4',
      ],
    },
  });
  await motor.iniciar();
  const r = await motor.buscar({ fen: INICIAL, multipv: 2 });
  assert.equal(r.mejor, 'e2e4');
  assert.deepEqual(r.lineas.map((l) => [l.uci, l.cp]), [['e2e4', 28], ['d2d4', 21]]); // la cota no pisa a la línea buena
  assert.ok(enviados.includes('setoption name MultiPV value 2'));
  assert.ok(enviados.some((l) => /^go depth 10 movetime \d+$/.test(l)));
});

test('MotorUci: las búsquedas se hacen una a la vez y en orden', async () => {
  const { motor } = motorFalso({ [INICIAL]: { mejor: 'd2d4' } });
  await motor.iniciar();
  const todas = await Promise.all([1, 2, 3].map(() => motor.buscar({ fen: INICIAL })));
  assert.deepEqual(todas.map((r) => r.mejor), ['d2d4', 'd2d4', 'd2d4']);
});

test('MotorUci.opciones manda cada setoption', async () => {
  const { motor, enviados } = motorFalso();
  await motor.iniciar();
  await motor.opciones({ UCI_LimitStrength: true, UCI_Elo: 1400 });
  assert.ok(enviados.includes('setoption name UCI_LimitStrength value true'));
  assert.ok(enviados.includes('setoption name UCI_Elo value 1400'));
});

// El juez, con un motor que sabe lo que vale cada posición.
function juezFalso({ antes, despues = {} }) {
  const llamadas = [];
  return {
    llamadas,
    buscar: async ({ fen, multipv }) => {
      llamadas.push({ fen, multipv });
      return { lineas: fen === antes.fen ? antes.lineas : (despues[fen] ?? []) };
    },
  };
}

test('juez: jugar la mejor jugada no pierde nada y no hace una segunda búsqueda', async () => {
  const motor = juezFalso({ antes: { fen: INICIAL, lineas: [linea('e2e4', 30), linea('d2d4', 25, { multipv: 2 })] } });
  const r = await juzgarJugada(motor, { fenAntes: INICIAL, jugada: 'e2e4' });
  assert.deepEqual([r.perdida, r.tipo, r.mejor], [0, 'normal', 'e2e4']);
  assert.equal(motor.llamadas.length, 1);
});

test('juez: encontrar la única buena jugada es "muyBuena"', async () => {
  const motor = juezFalso({ antes: { fen: INICIAL, lineas: [linea('e2e4', 400), linea('d2d4', 100, { multipv: 2 })] } });
  assert.equal((await juzgarJugada(motor, { fenAntes: INICIAL, jugada: 'e2e4' })).tipo, 'muyBuena');
});

test('juez: una jugada que regala una ventaja enorme es "muyMala"', async () => {
  const fenTras = tras('g2g4');
  const motor = juezFalso({
    antes: { fen: INICIAL, lineas: [linea('e2e4', 30), linea('d2d4', 25, { multipv: 2 })] },
    despues: { [fenTras]: [linea('e7e5', 320)] }, // ahora las negras (a mover) tienen +3,2: a las blancas les queda -3,2
  });
  const r = await juzgarJugada(motor, { fenAntes: INICIAL, jugada: 'g2g4' });
  assert.equal(r.tipo, 'muyMala');
  assert.equal(r.perdida, 350);
  assert.equal(r.mejor, 'e2e4');
});

test('juez: una jugada algo peor es "floja", y una casi igual es "normal"', async () => {
  const motor = juezFalso({
    antes: { fen: INICIAL, lineas: [linea('e2e4', 30), linea('d2d4', 25, { multipv: 2 })] },
    despues: { [tras('a2a3')]: [linea('e7e5', 140)], [tras('b2b3')]: [linea('e7e5', 20)] },
  });
  assert.equal((await juzgarJugada(motor, { fenAntes: INICIAL, jugada: 'a2a3' })).tipo, 'floja');
  assert.equal((await juzgarJugada(motor, { fenAntes: INICIAL, jugada: 'b2b3' })).tipo, 'normal');
});

test('juez: si la partida ya estaba perdida, perder más no cuenta como error grave', async () => {
  const motor = juezFalso({
    antes: { fen: INICIAL, lineas: [linea('e2e4', -900), linea('d2d4', -950, { multipv: 2 })] },
    despues: { [tras('a2a3')]: [linea('e7e5', 4000)] },
  });
  const r = await juzgarJugada(motor, { fenAntes: INICIAL, jugada: 'a2a3' });
  assert.ok(r.perdida <= 100 + UMBRALES.casiMejor, `perdida ${r.perdida}`);
  assert.notEqual(r.tipo, 'muyMala');
});

test('juez: dar jaque mate es "muyBuena" aunque Stockfish viera otra cosa', async () => {
  const mate = 'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2'; // 1.f3 e5 2.g4: la dama negra da mate en una
  const motor = juezFalso({ antes: { fen: mate, lineas: [linea('d8h4', 99999, { mate: 1, cp: null }), linea('a7a6', 0, { multipv: 2 })] } });
  const r = await juzgarJugada(motor, { fenAntes: mate, jugada: 'd8h4' });
  assert.equal(r.tipo, 'muyBuena');
});

test('juez: una jugada ilegal o un motor mudo no rompen nada', async () => {
  const motor = juezFalso({ antes: { fen: INICIAL, lineas: [linea('e2e4', 30)] } });
  assert.equal((await juzgarJugada(motor, { fenAntes: INICIAL, jugada: 'e2e5' })).tipo, 'normal');
  assert.equal((await juzgarJugada(juezFalso({ antes: { fen: INICIAL, lineas: [] } }), { fenAntes: INICIAL, jugada: 'e2e4' })).tipo, 'normal');
});
