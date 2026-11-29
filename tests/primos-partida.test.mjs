import test, { afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { Comentarista, ESTADO_DE, SEGUIDAS_FLOJAS, describirJugada } from '../js/primos/comentarista.js';
import { crearSesionPrimo, registrarFinal } from '../js/primos/partida-primo.js';
import { textosDePrimo } from '../js/primos/textos-partida.js';
import { primoPorId, cargarDialogos } from '../data/primos.js';
import { Almacen } from '../js/estado/almacen.js';

const INICIAL = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const MOMENTOS = ['saludo', 'desbloqueo', 'jaque', 'capturaDama', 'muyBuena', 'muyMala', 'protector', 'gana', 'pierde', 'tablas', 'rendida', 'revancha'];
const dialogosFalsos = () => Object.fromEntries(MOMENTOS.map((m) => [m, [`${m}-1`, `${m}-2`, `${m}-3`, `${m}-4`]]));
const comentarista = () => new Comentarista({ dialogos: dialogosFalsos(), azar: () => 0 });

// ---------- Comentarista ----------

test('describirJugada: ve el jaque que da el niño y la dama que le captura al primo', () => {
  const jaque = describirJugada({ fenAntes: '4k3/8/8/8/8/8/8/R3K3 w - - 0 1', fenDespues: '4k3/8/8/8/8/8/8/4K2R b - - 0 1', colorNino: 'w' });
  assert.equal(jaque.jaque, false);
  const dalejaque = describirJugada({ fenAntes: '4k3/8/8/8/8/8/8/R3K3 w - - 0 1', fenDespues: 'R3k3/8/8/8/8/8/8/4K3 b - - 0 1', colorNino: 'w' });
  assert.equal(dalejaque.jaque, true);
  const dama = describirJugada({ fenAntes: '3qk3/8/8/8/8/8/8/3RK3 w - - 0 1', fenDespues: '3Rk3/8/8/8/8/8/8/4K3 b - - 0 1', colorNino: 'w' });
  assert.equal(dama.capturaDama, true);
  const damaNegra = describirJugada({ fenAntes: '4k3/8/8/8/8/8/8/3QK3 b - - 0 1', fenDespues: '4k3/8/8/8/8/8/8/4K3 w - - 0 1', colorNino: 'b' });
  assert.equal(damaNegra.capturaDama, true, 'el niño con negras le captura la dama blanca');
  assert.equal(describirJugada({ fenAntes: INICIAL, fenDespues: INICIAL.replace('w KQkq', 'b KQkq'), colorNino: 'w' }).capturaDama, false);
});

test('comenta una vez cada 3 jugadas como máximo, aunque todas sean muy buenas', () => {
  const c = comentarista();
  const dicho = [1, 2, 3, 4, 5, 6, 7].map(() => c.tras({ tipo: 'muyBuena' })?.momento ?? null);
  assert.deepEqual(dicho, ['muyBuena', null, null, 'muyBuena', null, null, 'muyBuena']); // la primera jugada que lo merece ya puede comentarse
});

test('el jaque y capturar la dama se comentan, y la dama gana al jaque en prioridad solo si no hay jaque', () => {
  const c = comentarista();
  assert.equal(c.tras({ jaque: true, capturaDama: true, tipo: 'muyBuena' }).momento, 'jaque');
  c.tras({}); c.tras({});
  assert.equal(c.tras({ capturaDama: true }).momento, 'capturaDama');
});

test('una jugada muy floja recibe una pista amable, no más rápido que cada 3 jugadas', () => {
  const c = comentarista();
  assert.equal(c.tras({ tipo: 'muyMala' }).momento, 'muyMala');
  assert.equal(c.tras({ tipo: 'muyMala' }), null, 'la siguiente es muy pronto');
});

test(`tras ${SEGUIDAS_FLOJAS} jugadas flojas seguidas el tono se vuelve protector, y se avisa una sola vez`, () => {
  const c = comentarista();
  c.jugadasSinHablar = 0; // como si acabara de hablar: lo del protector también respeta el ritmo
  c.tras({ tipo: 'floja' }); c.tras({ tipo: 'floja' });
  assert.equal(c.tras({ tipo: 'floja' }).momento, 'protector');
  assert.equal(c.flojasSeguidas, 0);
  c.tras({ tipo: 'normal' });
  assert.equal(c.tras({ tipo: 'floja' }), null);
});

test('una jugada normal rompe la racha de flojas; sin juez (tipo indefinido) la racha no cambia', () => {
  const c = comentarista();
  c.tras({ tipo: 'floja' }); c.tras({ tipo: 'floja' });
  c.tras({});
  assert.equal(c.flojasSeguidas, 2);
  c.tras({ tipo: 'normal' });
  assert.equal(c.flojasSeguidas, 0);
});

test('si el comentario llegaría viejo (partida terminada o el niño ya movió), calla pero lleva la cuenta', () => {
  const c = comentarista();
  assert.equal(c.tras({ tipo: 'muyBuena' }, { puedeHablar: false }), null);
  assert.equal(c.tras({ tipo: 'muyBuena' })?.momento, 'muyBuena', 'sigue disponible: no gastó su turno');
});

test('el final siempre habla: si el niño gana el primo "pierde", y rendirse no reprocha', () => {
  const c = comentarista();
  assert.equal(c.alFinal('gana').momento, 'pierde');
  assert.equal(c.alFinal('pierde').momento, 'gana');
  assert.equal(c.alFinal('tablas').momento, 'tablas');
  assert.equal(c.alFinal('pierde', 'rendida').momento, 'rendida');
  for (const m of MOMENTOS) assert.ok(ESTADO_DE[m], `falta el estado de ${m}`);
});

test('las frases no se repiten dos veces seguidas', () => {
  let n = 0;
  const c = new Comentarista({ dialogos: dialogosFalsos(), azar: () => ((n++ % 2) ? 0.9 : 0) });
  const a = c.frase('saludo');
  assert.notEqual(c.frase('saludo'), a);
});

test('los textos de la partida usan la voz del primo y conservan lo demás', async () => {
  const t = textosDePrimo(comentarista());
  assert.equal(t.gana, 'pierde-1');
  assert.equal(t.pierde, 'gana-1');
  assert.equal(t.rendida, 'rendida-1');
  assert.equal(t.ahogado, 'tablas-1');
  assert.ok(t.terminarPregunta && t.pistaPieza, 'las pistas siguen siendo las generales');
});

// ---------- la partida entera, con motores y tablero falsos ----------

const abiertas = [];
afterEach(() => { while (abiertas.length) abiertas.pop().destruir(); });

const esperarHasta = async (condicion, ms = 3000) => {
  const t0 = Date.now();
  while (!condicion()) {
    if (Date.now() - t0 > ms) throw new Error('la condición no se cumplió a tiempo');
    await new Promise((r) => setTimeout(r, 5));
  }
};

function montar({ maia = null, stockfish = null, colorNino = 'w', fen = INICIAL, primoId = 'pupi' } = {}) {
  const frases = [];
  const tablero = {
    el: { dataset: {} }, seleccion: null,
    poner() {}, limpiar() {}, seleccionar() {}, quitarMarcas() {}, quitarFlechas() {}, sacudir() {}, marcar() {}, flecha() {},
    aplicar: async () => ({}),
  };
  const avatar = { callar() {}, estado() {}, quitarAcciones() {}, decirDeBanco() {}, decir: (texto, o) => { frases.push({ texto, ...o }); return Promise.resolve(); } };
  const comentarios = [];
  const resultado = { final: null };
  const { sesion, comentarista: c } = crearSesionPrimo({
    primo: primoPorId(primoId), dialogos: dialogosFalsos(), colorNino, tablero, avatar, sonido: { reproducir() {} },
    maia, stockfish, eloNino: () => 800, azar: () => 0, pausaRival: 0, tiempoInactividad: 1e9, fen,
    alTerminar: (r) => { resultado.final = r; }, alError() {}, alCambiar() {}, alComentar: (texto, momento) => comentarios.push({ texto, momento }),
  });
  sesion.iniciar();
  abiertas.push(sesion);
  return { sesion, tablero, frases, comentarios, resultado, comentarista: c };
}

/** Una Maia falsa: siempre prefiere la misma jugada (si es legal) o la primera de la lista. */
const maiaFalsa = (...preferidas) => ({
  llamadas: [],
  async consultar(p) {
    this.llamadas.push(p);
    return { politica: preferidas.map((uci, i) => ({ uci, p: 1 / (i + 1) })), valor: {} };
  },
});

/** Un Stockfish falso: siempre cree que e2e4 es lo mejor y todo lo demás pierde `perdida` centipeones. */
const stockfishFalso = ({ perdida = 0 } = {}) => ({
  puestas: [],
  async opciones(v) { this.puestas.push(v); },
  async buscar({ fen, multipv }) {
    const lineas = [{ multipv: 1, uci: 'e2e4', cp: 30, mate: null, profundidad: 8, pv: ['e2e4'] }, { multipv: 2, uci: 'd2d4', cp: 30 - perdida, mate: null, profundidad: 8, pv: ['d2d4'] }].slice(0, multipv ?? 1);
    return { mejor: 'e2e4', lineas, fen };
  },
});

test('Maia elige la jugada del primo y se le dice el Elo del niño', async () => {
  const maia = maiaFalsa('e7e5');
  const { tablero, sesion } = montar({ maia });
  assert.equal(tablero.onIntento('e2', 'e4'), true);
  await esperarHasta(() => sesion.pos.turno === 'w' && !sesion.ocupado);
  assert.equal(sesion.pos.fen().split(' ')[0], 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR');
  assert.equal(maia.llamadas.length, 1);
  assert.equal(maia.llamadas[0].eloSelf, 800);
  assert.equal(maia.llamadas[0].eloOppo, 800);
});

test('si el niño lleva las negras, el primo abre la partida', async () => {
  const maia = maiaFalsa('d2d4');
  const { sesion } = montar({ maia, colorNino: 'b' });
  await esperarHasta(() => sesion.pos.turno === 'b' && !sesion.ocupado);
  assert.ok(sesion.pos.fen().startsWith('rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR'));
});

test('si Maia falla, el primo juega con el minimax y la partida no se traba', async () => {
  const maia = { consultar: async () => { throw new Error('el modelo se cayó'); } };
  const { tablero, sesion } = montar({ maia });
  tablero.onIntento('e2', 'e4');
  await esperarHasta(() => sesion.pos.turno === 'w' && !sesion.ocupado);
  assert.equal(sesion.pos.fen().split(' ')[5], '2');
});

test('sin ningún motor, el primo también juega (minimax)', async () => {
  const { tablero, sesion } = montar();
  tablero.onIntento('e2', 'e4');
  await esperarHasta(() => sesion.pos.turno === 'w' && !sesion.ocupado);
  assert.equal(sesion.pos.fen().split(' ')[5], '2');
});

test('con Stockfish, una jugada flojísima recibe la pista amable del primo (la primera que cumple el ritmo)', async () => {
  const stockfish = stockfishFalso({ perdida: 400 });
  const { tablero, sesion, comentarios, comentarista } = montar({ maia: maiaFalsa('e7e5', 'd7d5'), stockfish });
  comentarista.jugadasSinHablar = 5; // como si ya hubieran pasado varias jugadas
  tablero.onIntento('d2', 'd4'); // Stockfish falso: es 400 peor que e2e4
  await esperarHasta(() => comentarios.length > 0);
  assert.equal(comentarios[0].momento, 'muyMala');
  assert.match(comentarios[0].texto, /^muyMala-/);
  await esperarHasta(() => sesion.pos.turno === 'w' && !sesion.ocupado);
});

test('registrarFinal anota la partida y el Elo; abandonar solo cuenta para la racha', () => {
  const a = new Almacen({ getItem: () => null, setItem: () => {} });
  const pupi = primoPorId('pupi');
  assert.equal(registrarFinal(a, pupi, { resultado: 'gana', motivo: 'mate' }), true);
  assert.equal(a.perfil.primos.record.pupi.ganadas, 1);
  assert.ok(a.eloNino > 800);
  const antes = a.eloNino;
  assert.equal(registrarFinal(a, pupi, { resultado: 'pierde', motivo: 'rendida' }), false);
  assert.equal(a.eloNino, antes);
  assert.equal(a.perfil.primos.record.pupi.perdidas, 0);
});

test('los diálogos reales de un primo llegan a la partida', async () => {
  const dialogos = await cargarDialogos('pipolina');
  const c = new Comentarista({ dialogos, azar: () => 0 });
  assert.ok(c.decir('saludo').frase.length > 0);
});
