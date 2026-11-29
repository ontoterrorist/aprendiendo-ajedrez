// La diapositiva `linea`: compilar los pasos, numerar jugadas y jugar de memoria (con tablero, avatar y sonido de mentira).
import test from 'node:test';
import assert from 'node:assert/strict';
import { compilarLinea, textoNotacion, sanesDe, ladoDe, FEN_INICIAL } from '../js/reglas/linea.js';
import { SesionLinea } from '../js/sesion/linea.js';

const ITALIANA = {
  tipo: 'linea', id: 't-italiana', titulo: 'Italiana', intro: 'x',
  pasos: [
    { san: 'e4 e5', di: 'Centro.' },
    { san: 'Nf3 Nc6', di: 'Caballos.', variantes: [{ nombre: 'Otra', san: 'Bb5' }] },
    { san: 'Bc4', di: 'Alfil.' },
  ],
};

test('sanesDe tolera numeros de jugada de un PGN pegado', () => {
  assert.deepEqual(sanesDe('1.e4 e5 2.Nf3 Nc6 3...Bc5'), ['e4', 'e5', 'Nf3', 'Nc6', 'Bc5']);
  assert.deepEqual(sanesDe(undefined), []);
});

test('compilarLinea numera las jugadas y reparte cada paso', () => {
  const { jugadas, pasos, fenInicial } = compilarLinea(ITALIANA);
  assert.equal(fenInicial, FEN_INICIAL);
  assert.deepEqual(jugadas.map((j) => j.san), ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4']);
  assert.deepEqual(jugadas.map((j) => j.numero), [1, 1, 2, 2, 3]);
  assert.deepEqual(pasos.map((p) => [p.desde, p.hasta]), [[0, 2], [2, 4], [4, 5]]);
});

test('una variante sale de la posicion al final de su paso', () => {
  const { pasos, jugadas } = compilarLinea(ITALIANA);
  const [variante] = pasos[1].variantes;
  assert.equal(variante.jugadas[0].fenAntes, jugadas[3].fenDespues); // despues de 2...Nc6
  assert.equal(variante.jugadas[0].san, 'Bb5');
  assert.equal(jugadas.length, 5); // la variante no toca la linea principal
});

test('una jugada ilegal dice en que paso esta', () => {
  const mala = { ...ITALIANA, pasos: [{ san: 'e4 e5' }, { san: 'Qh5 Qxh2' }] }; // la dama negra no llega a h2
  assert.throws(() => compilarLinea(mala), /paso 2.*Qxh2/);
});

test('textoNotacion: con blancas y empezando por negras', () => {
  const { jugadas } = compilarLinea(ITALIANA);
  assert.equal(textoNotacion(jugadas), '1.e4 e5 2.Nf3 Nc6 3.Bc4');
  assert.equal(textoNotacion(jugadas.slice(1)), '1…e5 2.Nf3 Nc6 3.Bc4');
});

test('ladoDe: blancas por defecto', () => {
  assert.equal(ladoDe({}), 'w');
  assert.equal(ladoDe({ lado: 'b' }), 'b');
});

// ---------- jugar de memoria ----------
function tableroFalso() {
  const t = { marcas: [], flechas: [], sacudidas: [] };
  return Object.assign(t, {
    poner() {}, limpiar() {}, seleccionar() {}, quitarMarcas() { t.marcas = []; }, quitarFlechas() { t.flechas = []; },
    marcar(sq) { t.marcas.push(sq); }, flecha(a, b) { t.flechas.push([a, b]); }, sacudir(sq) { t.sacudidas.push(sq); },
    async aplicar() {},
  });
}

function crearSesion(lado = 'w') {
  const tablero = tableroFalso();
  const dichos = [];
  const sonidos = [];
  const resultado = {};
  const sesion = new SesionLinea({
    linea: compilarLinea(ITALIANA), lado, id: 't-italiana', tablero,
    avatar: { decir: (texto) => dichos.push(texto) },
    sonido: { reproducir: (s) => sonidos.push(s) },
    alTerminar: (r) => Object.assign(resultado, r),
    pausaRival: 0, pausaFinal: 0,
  });
  sesion.iniciar();
  return { sesion, tablero, dichos, sonidos, resultado };
}

const quieto = () => new Promise((r) => setTimeout(r, 20)); // deja correr las pausas (0 ms) del rival

test('memoria: el rival responde solo y el jugador completa la linea con 3 estrellas', async () => {
  const { sesion, resultado } = crearSesion('w');
  assert.equal(sesion.ocupado, false);
  assert.ok(sesion.tablero.onIntento('e2', 'e4'));
  await quieto(); // contesta e5 y vuelve a tocar al jugador
  assert.equal(sesion.hechas, 2);
  assert.ok(sesion.tablero.onIntento('g1', 'f3'));
  await quieto();
  assert.ok(sesion.tablero.onIntento('f1', 'c4'));
  await quieto();
  assert.equal(sesion.terminada, true);
  assert.equal(resultado.estrellas, 3);
  assert.equal(resultado.errores, 0);
});

test('memoria: una jugada legal pero distinta cuenta como tropiezo, sin castigo', async () => {
  const { sesion, tablero, dichos } = crearSesion('w');
  assert.equal(sesion.tablero.onIntento('d2', 'd4'), false);
  assert.equal(sesion.errores, 1);
  assert.deepEqual(tablero.sacudidas, ['d2']);
  assert.ok(dichos.at(-1));
  assert.ok(!/\b(mal|incorrecto)\b/i.test(dichos.at(-1)));
  assert.equal(sesion.hechas, 0);
});

test('memoria: al segundo tropiezo marca la pieza y al tercero muestra la flecha', () => {
  const { sesion, tablero } = crearSesion('w');
  sesion.tablero.onIntento('d2', 'd4');
  assert.deepEqual(tablero.marcas, []);
  sesion.tablero.onIntento('d2', 'd4');
  assert.deepEqual(tablero.marcas, ['e2']);
  sesion.tablero.onIntento('d2', 'd4');
  assert.deepEqual(tablero.flechas, [['e2', 'e4']]);
  assert.equal(sesion.ayuda, true);
});

test('memoria: una jugada ilegal no cuenta como error', () => {
  const { sesion } = crearSesion('w');
  assert.equal(sesion.tablero.onIntento('e2', 'e5'), false);
  assert.equal(sesion.errores, 0);
});

test('memoria con negras: el rival (blancas) abre solo', async () => {
  const { sesion } = crearSesion('b');
  assert.equal(sesion.ocupado, true);
  await quieto();
  assert.equal(sesion.hechas, 1); // salio e4
  assert.equal(sesion.ocupado, false);
  assert.ok(sesion.tablero.onIntento('e7', 'e5'));
});

test('memoria: "muestrame" juega la jugada y deja una sola estrella', async () => {
  const { sesion, resultado } = crearSesion('w');
  await sesion.mostrar();
  await quieto();
  assert.equal(sesion.hechas, 2);
  sesion.tablero.onIntento('g1', 'f3');
  await quieto();
  sesion.tablero.onIntento('f1', 'c4');
  await quieto();
  assert.equal(resultado.estrellas, 1);
  assert.equal(resultado.ayuda, true);
});

test('destruir una sesion detiene al rival y bloquea el tablero', async () => {
  const { sesion } = crearSesion('b');
  sesion.destruir();
  await quieto();
  assert.equal(sesion.hechas, 0);
  assert.equal(sesion.tablero.onIntento('e7', 'e5'), false);
});
