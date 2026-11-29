import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from '../js/vendor/chess.js';
import { elegirConEstilo, muestrear, pesarCandidatas, plausibles, rasgosDeJugada } from '../js/motor/estilos.js';

const INICIAL = new Chess().fen();
// Italiana: las blancas pueden enrocar, desarrollar, capturar...
const ITALIANA = 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4';
// Tras 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Bxc6 dxc6: una captura clara y un jaque disponibles
const CAPTURA = 'r1bqkbnr/1pp2ppp/p1p5/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 5';

const secuencia = (...xs) => { let i = 0; return () => xs[i++ % xs.length]; };

test('rasgosDeJugada reconoce enroque, desarrollo, centro, captura y jaque', () => {
  assert.equal(rasgosDeJugada(ITALIANA, 'e1g1').enroque, true);
  assert.equal(rasgosDeJugada(ITALIANA, 'b1c3').desarrollo, true);
  assert.equal(rasgosDeJugada(INICIAL, 'e2e4').centro, true);
  assert.equal(rasgosDeJugada(INICIAL, 'a2a3').centro, false);
  assert.equal(rasgosDeJugada(ITALIANA, 'c4f7').jaque, true);
  assert.equal(rasgosDeJugada(ITALIANA, 'c4f7').captura, true);
  assert.equal(rasgosDeJugada(INICIAL, 'e2e4').captura, false);
});

test('rasgosDeJugada: acerca el rey, caballo al borde y jugada ilegal', () => {
  assert.equal(rasgosDeJugada(INICIAL, 'g1h3').caballoAlBorde, true);
  assert.equal(rasgosDeJugada(INICIAL, 'g1f3').caballoAlBorde, false);
  assert.equal(rasgosDeJugada(ITALIANA, 'f3g5').acercaRey, true);
  assert.equal(rasgosDeJugada(ITALIANA, 'f3g1').acercaRey, false); // retrocede: se aleja del rey de e8
  assert.equal(rasgosDeJugada(INICIAL, 'e2e5'), null);
});

test('rasgosDeJugada: peón doblado, columna abierta y cambio de damas', () => {
  // c2xd3 con otro peón blanco en d2: quedan dos peones en la columna d
  assert.equal(rasgosDeJugada('4k3/8/8/8/8/3p4/2PP4/4K3 w - - 0 1', 'c2d3').peonDoblado, true);
  assert.equal(rasgosDeJugada('4k3/8/8/8/8/3p4/2P5/4K3 w - - 0 1', 'c2d3').peonDoblado, false);
  assert.equal(rasgosDeJugada('4k3/8/8/8/8/8/PPP1PPP1/R3K3 w - - 0 1', 'a1d1').columnaAbierta, true); // d sin peones
  assert.equal(rasgosDeJugada('4k3/8/8/8/8/8/PPPPPPP1/R3K3 w - - 0 1', 'a1b1').columnaAbierta, false); // b tiene peón
  assert.equal(rasgosDeJugada('3qk3/8/8/8/8/8/8/3QK3 w - - 0 1', 'd1d8').cambioDeDamas, true);
});

test('plausibles toma las más probables hasta cubrir la probabilidad y nunca más del máximo', () => {
  const politica = [{ uci: 'a', p: 0.5 }, { uci: 'b', p: 0.3 }, { uci: 'c', p: 0.15 }, { uci: 'd', p: 0.05 }];
  assert.deepEqual(plausibles(politica, { cobertura: 0.8 }).map((c) => c.uci), ['a', 'b']);
  assert.deepEqual(plausibles(politica, { cobertura: 0.99, maximo: 3 }).map((c) => c.uci), ['a', 'b', 'c']);
  assert.deepEqual(plausibles([{ uci: 'x', p: 0.99 }, { uci: 'y', p: 0.01 }]).map((c) => c.uci), ['x']); // la mejor sola ya cubre
});

test('muestrear respeta los pesos y no se sale de rango', () => {
  assert.equal(muestrear([1, 1, 2], () => 0), 0);
  assert.equal(muestrear([1, 1, 2], () => 0.49), 1);
  assert.equal(muestrear([1, 1, 2], () => 0.99), 2);
  assert.equal(muestrear([0, 0, 5], () => 0), 2);
});

test('con estilo natural los pesos son la probabilidad de Maia, y la temperatura la afila o la afloja', () => {
  const c = [{ uci: 'e2e4', p: 0.6 }, { uci: 'd2d4', p: 0.4 }];
  const base = pesarCandidatas(c, INICIAL, { estilo: 'natural' }).map((x) => x.peso);
  assert.deepEqual(base, [0.6, 0.4]);
  const fria = pesarCandidatas(c, INICIAL, { temperatura: 0.5 }).map((x) => x.peso);
  const caliente = pesarCandidatas(c, INICIAL, { temperatura: 2 }).map((x) => x.peso);
  assert.ok(fria[0] / fria[1] > base[0] / base[1]);
  assert.ok(caliente[0] / caliente[1] < base[0] / base[1]);
});

test('el estilo dinámico prefiere la captura con jaque y el posicional el enroque, a igual probabilidad', () => {
  const c = [{ uci: 'e1g1', p: 0.5 }, { uci: 'c4f7', p: 0.5 }];
  const peso = (estilo, uci) => pesarCandidatas(c, ITALIANA, { estilo }).find((x) => x.uci === uci).peso;
  assert.ok(peso('dinamico', 'c4f7') > peso('dinamico', 'e1g1'));
  assert.ok(peso('posicional', 'e1g1') > peso('posicional', 'c4f7'));
});

test('el estilo solo reordena: jamás elige una jugada fuera de las candidatas', () => {
  const politica = [{ uci: 'e1g1', p: 0.7 }, { uci: 'c4f7', p: 0.2 }, { uci: 'b1c3', p: 0.1 }];
  const permitidas = new Set(politica.map((c) => c.uci));
  for (const estilo of ['natural', 'dinamico', 'posicional']) {
    for (let i = 0; i < 50; i += 1) assert.ok(permitidas.has(elegirConEstilo(politica, ITALIANA, { estilo, azar: () => (i * 0.137) % 1 })));
  }
});

test('un estilo fuerte puede cambiar la jugada elegida frente al natural, con el mismo azar', () => {
  const politica = [{ uci: 'e1g1', p: 0.55 }, { uci: 'c4f7', p: 0.45 }];
  const azar = () => 0.6; // cae en la segunda jugada si pesa más de lo que le toca
  assert.equal(elegirConEstilo(politica, ITALIANA, { estilo: 'natural', azar }), 'c4f7');
  assert.equal(elegirConEstilo(politica, ITALIANA, { estilo: 'posicional', azar }), 'e1g1');
  assert.equal(elegirConEstilo(politica, ITALIANA, { estilo: 'dinamico', azar: secuencia(0.99) }), 'c4f7');
});
