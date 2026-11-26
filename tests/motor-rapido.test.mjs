// El motor usa partes internas de chess.js por velocidad. Estas pruebas atan ese acceso a la API pública:
// si alguien actualiza chess.js y algo cambia por dentro, fallan aquí y no en una partida.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from '../js/vendor/chess.js';
import { aAlgebraica, aJugadaSimple, deshacer, hacer, jugadasLegales, recorrerPiezas } from '../js/motor/chess-rapido.js';

const POSICIONES = {
  inicial: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
  kiwipete: 'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', // enroques, capturas, al paso
  coronaciones: 'n1n5/PPPk4/8/8/8/8/4Kppp/5N1N b - - 0 1',
  'al paso': 'rnbqkbnr/ppp1pppp/8/8/3pP3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 3',
  jaque: 'rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3', // mate: sin jugadas
};

const uci = (m) => m.from + m.to + (m.promotion ?? '');
const ordenadas = (lista) => [...lista].sort();

/** Cuenta las posiciones a esa profundidad usando solo el adaptador. */
function perft(chess, profundidad) {
  if (profundidad === 0) return 1;
  let total = 0;
  for (const m of jugadasLegales(chess)) {
    hacer(chess, m);
    total += perft(chess, profundidad - 1);
    deshacer(chess);
  }
  return total;
}

test('las jugadas legales del adaptador son las mismas que da la API pública', () => {
  for (const [nombre, fen] of Object.entries(POSICIONES)) {
    const chess = new Chess(fen);
    const rapidas = jugadasLegales(chess).map((m) => uci(aJugadaSimple(m)));
    const publicas = chess.moves({ verbose: true }).map((m) => m.from + m.to + (m.promotion ?? ''));
    assert.deepEqual(ordenadas(rapidas), ordenadas(publicas), nombre);
  }
});

test('hacer y deshacer dejan el tablero exactamente como estaba', () => {
  for (const [nombre, fen] of Object.entries(POSICIONES)) {
    const chess = new Chess(fen);
    for (const m of jugadasLegales(chess)) {
      hacer(chess, m);
      deshacer(chess);
      assert.equal(chess.fen(), fen, `${nombre}: ${uci(aJugadaSimple(m))}`);
    }
  }
});

test('perft: el número de jugadas posibles coincide con los valores conocidos (enroque, al paso y coronación incluidos)', () => {
  assert.equal(perft(new Chess(POSICIONES.inicial), 3), 8902);
  assert.equal(perft(new Chess(POSICIONES.kiwipete), 2), 2039);
  assert.equal(perft(new Chess(POSICIONES.coronaciones), 1), 24);
  assert.equal(perft(new Chess(POSICIONES.coronaciones), 2), 496);
});

test('al hacer una jugada con el adaptador el turno cambia y la API pública lo ve', () => {
  const chess = new Chess();
  hacer(chess, jugadasLegales(chess)[0]);
  assert.equal(chess.turn(), 'b');
  assert.equal(chess.moves().length, 20);
});

test('recorrerPiezas ve las 32 piezas del inicio, con su columna y su fila', () => {
  const vistas = [];
  recorrerPiezas(new Chess(), (t, color, col, fila) => vistas.push(`${color}${t}${'abcdefgh'[col]}${fila + 1}`));
  assert.equal(vistas.length, 32);
  for (const esperada of ['wra1', 'wke1', 'bqd8', 'bpa7', 'wph2']) assert.ok(vistas.includes(esperada), esperada);
});

test('las casillas internas se convierten bien a algebraica', () => {
  assert.equal(aAlgebraica(0), 'a8');
  assert.equal(aAlgebraica(7), 'h8');
  assert.equal(aAlgebraica(112), 'a1');
  assert.equal(aAlgebraica(119), 'h1');
});

test('una posición de mate no tiene jugadas', () => {
  const chess = new Chess(POSICIONES.jaque);
  assert.equal(chess.isCheckmate(), true);
  assert.equal(jugadasLegales(chess).length, 0);
});
