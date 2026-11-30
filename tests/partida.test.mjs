// La sesión de partida con un tablero, un Capi y un sonido de mentira: así se prueba todo el flujo sin navegador.
import test, { afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { SesionPartida } from '../js/sesion/partida.js';
import { final, COLOR_NINO } from '../js/sesion/partida-reglas.js';
import { PosicionAjedrez } from '../js/reglas/posicion.js';
import { estrellasDePartida } from '../js/gamificacion/estrellas.js';
import { NIVELES } from '../js/motor/niveles.js';

const SIN_DESCUIDO = { ...NIVELES.dificil, descuido: 0, nodos: 3000 };
const MATE_PARA_BLANCAS = '6k1/5ppp/8/8/8/8/8/R3K3 w - - 0 1'; // Ta8 es mate
const MATE_PARA_NEGRAS = 'r6k/8/8/8/8/8/1P3PPP/6K1 w - - 0 1'; // si las blancas juegan b3, Ta1 es mate del pasillo
const AHOGADO_PARA_BLANCAS = '7k/8/6K1/8/8/8/8/5Q2 w - - 0 1'; // Df7 ahoga al rey negro

const abiertas = [];
// Pase lo que pase en una prueba, su temporizador de inactividad no debe dejar el proceso colgado.
afterEach(() => { while (abiertas.length) abiertas.pop().destruir(); });

function montar(fen, nivel = SIN_DESCUIDO) {
  const eventos = { frases: [], errores: [], sonidos: [], marcas: [], flechas: 0, terminada: null };
  const tablero = {
    el: { dataset: {} }, seleccion: null,
    poner() {}, limpiar() {}, seleccionar() {}, quitarMarcas() {}, quitarFlechas() {}, sacudir() {},
    marcar: (sq, tipo) => eventos.marcas.push([sq, tipo]),
    flecha: () => { eventos.flechas++; },
    aplicar: async () => ({}),
  };
  const avatar = {
    callar() {}, estado() {}, quitarAcciones() {}, decirDeBanco() {},
    decir: (texto, opciones) => { eventos.frases.push({ texto, ...opciones }); return Promise.resolve(); },
  };
  const sonido = { reproducir: (s) => eventos.sonidos.push(s) };
  const sesion = new SesionPartida({
    nivel, id: 'u15-partida-dificil', tablero, avatar, sonido, fen, pausaRival: 0, tiempoInactividad: 1e9,
    alTerminar: (r) => { eventos.terminada = r; }, alError: (t) => eventos.errores.push(t),
  });
  sesion.iniciar();
  abiertas.push(sesion);
  return { sesion, tablero, eventos };
}

async function hasta(condicion, ms = 3000) {
  const t0 = Date.now();
  while (!condicion()) {
    if (Date.now() - t0 > ms) throw new Error('la condición no se cumplió a tiempo');
    await new Promise((r) => setTimeout(r, 5));
  }
}

test('las estrellas de una partida: 3 ganando sin ayuda, 2 con pistas o tablas, 1 en los demás casos', () => {
  assert.equal(estrellasDePartida({ resultado: 'gana', pistas: 0 }), 3);
  assert.equal(estrellasDePartida({ resultado: 'gana', pistas: 2 }), 2);
  assert.equal(estrellasDePartida({ resultado: 'tablas' }), 2);
  assert.equal(estrellasDePartida({ resultado: 'pierde' }), 1);
});

test('final(): mate a favor, mate en contra, ahogado, material insuficiente y partida en curso', () => {
  const pos = (fen) => PosicionAjedrez.desdeFen(fen);
  assert.equal(final(pos('R5k1/5ppp/8/8/8/8/8/4K3 b - - 0 1')).resultado, 'gana');
  assert.equal(final(pos('rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3')).resultado, 'pierde');
  assert.deepEqual(final(pos('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1')), { resultado: 'tablas', motivo: 'ahogado' });
  assert.deepEqual(final(pos('8/8/8/4k3/8/8/3K4/8 w - - 0 1')), { resultado: 'tablas', motivo: 'tablas' });
  assert.equal(final(pos('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1')), null);
  assert.equal(COLOR_NINO, 'w');
});

test('ganar con jaque mate: 3 estrellas, celebración y el resultado queda anotado', async () => {
  const { sesion, tablero, eventos } = montar(MATE_PARA_BLANCAS);
  assert.equal(tablero.onIntento('a1', 'a8'), true);
  await hasta(() => eventos.terminada);
  assert.deepEqual([eventos.terminada.resultado, eventos.terminada.estrellas, eventos.terminada.pistas], ['gana', 3, 0]);
  assert.equal(eventos.terminada.id, 'u15-partida-dificil');
  assert.equal(sesion.terminada, true);
  assert.equal(eventos.frases.at(-1).estado, 'celebrando');
  assert.ok(!/\b(mal|incorrecto|perdiste)\b/i.test(eventos.frases.at(-1).texto));
  sesion.destruir();
});

test('ganar después de pedir una pista da 2 estrellas', async () => {
  const { sesion, tablero, eventos } = montar(MATE_PARA_BLANCAS);
  sesion.pedirPista();
  assert.ok(eventos.marcas.some(([sq, tipo]) => sq === 'a1' && tipo === 'pista'), 'la primera pista marca la pieza');
  assert.equal(eventos.flechas, 0, 'la primera pista no regala la flecha');
  tablero.onIntento('a1', 'a8');
  await hasta(() => eventos.terminada);
  assert.deepEqual([eventos.terminada.resultado, eventos.terminada.estrellas, eventos.terminada.pistas], ['gana', 2, 1]);
  sesion.destruir();
});

test('la segunda pista añade la flecha con la jugada', () => {
  const { sesion, eventos } = montar(MATE_PARA_BLANCAS);
  sesion.pedirPista();
  sesion.pedirPista();
  assert.equal(eventos.flechas, 1);
  sesion.destruir();
});

test('si Capi da mate, la partida termina con 1 estrella y un mensaje amable', async () => {
  const { sesion, tablero, eventos } = montar(MATE_PARA_NEGRAS);
  assert.equal(tablero.onIntento('b2', 'b3'), true); // el peón deja la primera fila sin vigilar
  await hasta(() => eventos.terminada);
  assert.deepEqual([eventos.terminada.resultado, eventos.terminada.estrellas], ['pierde', 1]);
  const ultima = eventos.frases.at(-1).texto;
  assert.ok(/Capi ganó esta vez/.test(ultima) && !/\b(mal|incorrecto|perdiste)\b/i.test(ultima), ultima);
  sesion.destruir();
});

test('ahogar a Capi son tablas, con 2 estrellas y la explicación del ahogado', async () => {
  const { sesion, tablero, eventos } = montar(AHOGADO_PARA_BLANCAS);
  tablero.onIntento('f1', 'f7');
  await hasta(() => eventos.terminada);
  assert.deepEqual([eventos.terminada.resultado, eventos.terminada.motivo, eventos.terminada.estrellas], ['tablas', 'ahogado', 2]);
  assert.ok(/ahogado/i.test(eventos.frases.at(-1).texto));
  sesion.destruir();
});

test('una jugada que no se puede hacer no cambia nada, y Capi explica por qué', () => {
  const { sesion, tablero, eventos } = montar('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
  assert.equal(tablero.onIntento('a1', 'a3'), false); // la torre tiene un peón delante
  assert.equal(tablero.onIntento('c1', 'c3'), false); // el alfil no va recto (y además hay un peón)
  assert.equal(tablero.onIntento('e2', 'e5'), false); // el peón no da tres pasos
  assert.deepEqual(eventos.errores.slice(0, 2), ['bloqueada', 'pieza-no-corresponde']);
  assert.equal(sesion.pos.fen().split(' ')[1], 'w', 'sigue siendo el turno del niño');
  for (const f of eventos.frases) assert.ok(!/\b(mal|incorrecto)\b/i.test(f.texto), f.texto);
  sesion.destruir();
});

test('"Terminar" primero pregunta; al confirmar termina con 1 estrella y sin culpas', () => {
  const { sesion, eventos } = montar(MATE_PARA_BLANCAS);
  sesion.preguntarTerminar();
  const pregunta = eventos.frases.at(-1);
  assert.equal(eventos.terminada, null, 'preguntar no termina nada');
  assert.equal(pregunta.acciones.length, 2);
  pregunta.acciones.find((a) => a.principal).onClick();
  assert.deepEqual([eventos.terminada.resultado, eventos.terminada.motivo, eventos.terminada.estrellas], ['pierde', 'rendida', 1]);
  assert.ok(/No pasa nada/.test(eventos.frases.at(-1).texto));
  sesion.destruir();
});

test('después de terminar no se puede seguir jugando ni pedir pistas', async () => {
  const { sesion, tablero, eventos } = montar(MATE_PARA_BLANCAS);
  tablero.onIntento('a1', 'a8');
  await hasta(() => eventos.terminada);
  assert.equal(tablero.onIntento('e1', 'e2'), false);
  sesion.pedirPista();
  assert.equal(sesion.pistas, 0);
  sesion.destruir();
});

test('una partida a mitad: el niño mueve y Capi contesta con una jugada legal', async () => {
  const { sesion, tablero, eventos } = montar('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', NIVELES.facil);
  assert.equal(tablero.onIntento('e2', 'e4'), true);
  await hasta(() => sesion.pos.turno === 'w' && !sesion.ocupado);
  assert.equal(eventos.terminada, null);
  assert.equal(sesion.pos.fen().split(' ')[5], '2', 'se jugó una jugada de cada lado');
  assert.ok(tablero.el.dataset.fen.includes(' w '), 'el FEN publicado se actualizó');
  sesion.destruir();
});
