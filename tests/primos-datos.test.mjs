import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { HOMENAJE_GUIA, PRIMOS, cargarDialogos, primoPorId, rutaDeCara } from '../data/primos.js';
import { UNIDADES } from '../data/unidades.js';
import { estaDesbloqueado, estadoDeDesbloqueo, primosDesbloqueados, primosSinAvisar } from '../js/primos/desbloqueo.js';
import { ELO_INICIAL_NINO, ELO_MAX, ELO_MIN, esperado, nuevoElo } from '../js/primos/elo.js';
import { Almacen } from '../js/estado/almacen.js';
import { leerRespaldo, limpiarPrimos, normalizar, perfilNuevo } from '../js/estado/modelo.js';

const MOMENTOS = ['saludo', 'desbloqueo', 'jaque', 'capturaDama', 'muyBuena', 'muyMala', 'protector', 'gana', 'pierde', 'tablas', 'rendida', 'revancha'];
const PROHIBIDAS = /\b(mal|malo|mala|incorrecto|error|equivocado|tonto|bobo|torpe|fatal|horrible|terrible|rid[ií]culo)\b|perder el tiempo/i;
const almacenVacio = () => new Almacen({ getItem: () => null, setItem: () => {} });

test('hay 13 primos de 800 a 2000 de Elo en pasos de 100, con ids únicos', () => {
  assert.equal(PRIMOS.length, 13);
  assert.deepEqual(PRIMOS.map((p) => p.elo), Array.from({ length: 13 }, (_, i) => 800 + i * 100));
  assert.equal(new Set(PRIMOS.map((p) => p.id)).size, 13);
  assert.equal(new Set(PRIMOS.map((p) => p.nombre)).size, 13);
});

const sinTildes = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const empiezaComo = (nombre, apellido) => sinTildes(nombre).startsWith(sinTildes(apellido).slice(0, 3));

test('cada nombre es una variación amistosa (más corta o con diminutivo, nunca igual) del apellido de un jugador real, y se explica', () => {
  for (const p of [...PRIMOS, HOMENAJE_GUIA]) {
    const { apellido, quien } = p.homenaje ?? p;
    assert.ok(empiezaComo(p.nombre, apellido), `${p.nombre} no viene de ${apellido}`);
    assert.notEqual(sinTildes(p.nombre), sinTildes(apellido), `${p.nombre} es el apellido tal cual: falta la variación amistosa`);
    assert.ok(p.nombre.length <= 8, `${p.nombre} es largo para una tarjeta`);
    assert.ok(quien.includes(apellido), `la frase de ${p.nombre} debe nombrar a ${apellido}`);
  }
  assert.ok(PRIMOS.filter((p) => /Chile/.test(p.homenaje.quien)).length >= 5, 'faltan jugadores chilenos');
  assert.ok(PRIMOS.filter((p) => !/Chile/.test(p.homenaje.quien)).length >= 5, 'faltan jugadores del mundo');
});

test('hay chicos y chicas, y desde 1600 alternan estilo dinámico y posicional', () => {
  assert.ok(PRIMOS.some((p) => p.genero === 'f') && PRIMOS.some((p) => p.genero === 'm'));
  assert.ok(PRIMOS.filter((p) => p.elo < 1600).every((p) => p.estilo === 'natural'));
  assert.deepEqual(PRIMOS.filter((p) => p.elo >= 1600).map((p) => p.estilo), ['dinamico', 'posicional', 'dinamico', 'posicional', 'dinamico']);
});

test('cada primo tiene ficha completa y sus 4 caras existen', () => {
  for (const p of PRIMOS) {
    for (const campo of ['id', 'nombre', 'genero', 'elo', 'estilo', 'temperatura', 'personalidad', 'paleta', 'rasgos', 'homenaje', 'desbloqueo']) assert.ok(p[campo] !== undefined, `${p.id}.${campo}`);
    assert.match(p.paleta.acento, /^#[0-9a-f]{6}$/i);
    for (const cara of ['reposo', 'contento', 'sorprendido', 'pensando']) assert.ok(existsSync(fileURLToPath(rutaDeCara(p.id, cara))), `${p.id}-${cara}.png`);
  }
});

test('los diálogos de los 13 primos cumplen la guía: 12 momentos, 4+ frases distintas de 90 letras o menos, sin palabras prohibidas', async () => {
  for (const p of PRIMOS) {
    const d = await cargarDialogos(p.id);
    assert.deepEqual(Object.keys(d).sort(), [...MOMENTOS].sort(), p.id);
    for (const m of MOMENTOS) {
      assert.ok(d[m].length >= 4, `${p.id}.${m} tiene ${d[m].length} frases`);
      assert.equal(new Set(d[m]).size, d[m].length, `${p.id}.${m} repite frases`);
      for (const f of d[m]) {
        assert.ok(f.length <= 90, `${p.id}.${m}: "${f}" (${f.length})`);
        assert.ok(!PROHIBIDAS.test(f), `${p.id}.${m}: "${f}"`);
        assert.ok(!/\\u[0-9a-f]{4}/i.test(f) && !/\p{Extended_Pictographic}/u.test(f), `${p.id}.${m}: carácter raro`);
      }
    }
  }
});

test('ninguna frase nombra casillas concretas (el sistema no sabe qué jugada fue)', async () => {
  for (const p of PRIMOS) {
    const d = await cargarDialogos(p.id);
    for (const m of MOMENTOS) for (const f of d[m]) assert.ok(!/\b[a-h][1-8]\b/.test(f), `${p.id}.${m}: "${f}"`);
  }
});

test('cargarDialogos rechaza un primo que no existe', async () => {
  await assert.rejects(cargarDialogos('../x'), /desconocido/);
  assert.equal(primoPorId('nadie'), null);
});

test('los archivos de datos de los primos y sus reglas de desbloqueo apuntan a unidades reales', () => {
  const ids = new Set(UNIDADES.map((u) => u.id));
  for (const p of PRIMOS) if (p.desbloqueo.unidad) assert.ok(ids.has(p.desbloqueo.unidad), `${p.id} -> ${p.desbloqueo.unidad}`);
  const victorias = PRIMOS.filter((p) => p.desbloqueo.victoriaSobre);
  assert.deepEqual(victorias.map((p) => p.desbloqueo.victoriaSobre), ['pipin']);
});

// ---------- desbloqueo ----------

const perfilCon = (completas = [], record = {}) => ({ ...perfilNuevo('p1'), unidadesCompletas: completas, primos: { ...limpiarPrimos(null), record } });
const ids = (estado) => primosDesbloqueados(estado);

test('sin haber jugado nada no hay ningún primo desbloqueado', () => {
  assert.deepEqual(ids(estadoDeDesbloqueo(perfilCon())), []);
});

test('Gomi se desbloquea al completar la unidad 10 y Morovi la 14', () => {
  assert.deepEqual(ids(estadoDeDesbloqueo(perfilCon(['u10']))), ['pupi']);
  assert.deepEqual(ids(estadoDeDesbloqueo(perfilCon(['u10', 'u14']))), ['pupi', 'pepo']);
  assert.deepEqual(ids(estadoDeDesbloqueo(perfilCon(['u14']))), ['pepo']); // cada uno por su cuenta
});

test('de Menchi a Talito se desbloquean con las tácticas 1 a 6, en orden', () => {
  const orden = ['pipa', 'pipon', 'pipina', 'popo', 'pepa', 'pipolo'];
  orden.forEach((id, i) => {
    assert.equal(primoPorId(id).desbloqueo.unidad, `t0${i + 1}`);
    assert.deepEqual(ids(estadoDeDesbloqueo(perfilCon([`t0${i + 1}`]))), [id]);
  });
});

test('de 1600 a 1900 se desbloquean con 12, 14, 16 y 18 estrellas de Tácticas', () => {
  const con = (notasTacticas) => ids(estadoDeDesbloqueo(perfilCon(), { notasTacticas }));
  assert.deepEqual(con(11), []);
  assert.deepEqual(con(12), ['pipita']);
  assert.deepEqual(con(14), ['pipita', 'pipote']);
  assert.deepEqual(con(16), ['pipita', 'pipote', 'pipeta']);
  assert.deepEqual(con(18), ['pipita', 'pipote', 'pipeta', 'pipin']); // Gapri pide además ganarle a Vasqui
});

test('Gapri pide 18 estrellas y haberle ganado a Vasqui', () => {
  const pipolina = primoPorId('pipolina');
  const estado = (notasTacticas, record) => estadoDeDesbloqueo(perfilCon([], record), { notasTacticas });
  assert.equal(estaDesbloqueado(pipolina, estado(18, {})), false);
  assert.equal(estaDesbloqueado(pipolina, estado(18, { pipin: { ganadas: 0, tablas: 3, perdidas: 5 } })), false);
  assert.equal(estaDesbloqueado(pipolina, estado(17, { pipin: { ganadas: 1, tablas: 0, perdidas: 0 } })), false);
  assert.equal(estaDesbloqueado(pipolina, estado(18, { pipin: { ganadas: 1, tablas: 0, perdidas: 0 } })), true);
});

test('el modo profesor desbloquea todos los primos', () => {
  assert.equal(ids(estadoDeDesbloqueo(perfilCon(), { profesor: true })).length, 13);
});

test('primosSinAvisar devuelve solo los que no se celebraron todavía', () => {
  const estado = estadoDeDesbloqueo(perfilCon(['u10', 'u14']));
  assert.deepEqual(primosSinAvisar(estado, []), ['pupi', 'pepo']);
  assert.deepEqual(primosSinAvisar(estado, ['pupi']), ['pepo']);
  assert.deepEqual(primosSinAvisar(estado, ['pupi', 'pepo']), []);
});

// ---------- Elo del niño ----------

test('el Elo del niño empieza en 800 y sube o baja según el resultado y el rival', () => {
  assert.equal(ELO_INICIAL_NINO, 800);
  assert.ok(Math.abs(esperado(1000, 1000) - 0.5) < 1e-12);
  assert.equal(nuevoElo(800, 800, 'gana'), 820);
  assert.equal(nuevoElo(800, 800, 'pierde'), 780);
  assert.equal(nuevoElo(800, 800, 'tablas'), 800);
  assert.ok(nuevoElo(800, 1400, 'gana') > 830, 'ganarle a alguien mucho más fuerte da más');
  assert.ok(nuevoElo(800, 400, 'pierde') < 770, 'perder con alguien mucho más débil quita más');
  assert.equal(nuevoElo(800, 800, 'rendida'), 800); // rendirse no mueve el Elo
});

test('el Elo del niño nunca sale del rango que Maia entiende', () => {
  assert.equal(nuevoElo(ELO_MIN, 400, 'pierde'), ELO_MIN);
  assert.equal(nuevoElo(ELO_MAX, 2500, 'gana'), ELO_MAX);
});

// ---------- persistencia ----------

test('un perfil nuevo trae los datos de los primos', () => {
  assert.deepEqual(perfilNuevo('p1').primos, { avisados: [], record: {}, eloNino: 800 });
});

test('un perfil guardado antes de los primos los recibe con su valor inicial', () => {
  const viejo = { version: 1, activo: 'p1', perfiles: { p1: { id: 'p1', nombre: 'Ana', avatar: 'wn', ejercicios: {}, errores: {}, unidadesCompletas: ['u01'] } } };
  const r = normalizar(viejo);
  assert.equal(r.ok, true);
  assert.deepEqual(r.datos.perfiles.p1.primos, { avisados: [], record: {}, eloNino: 800 });
  assert.deepEqual(r.datos.perfiles.p1.unidadesCompletas, ['u01']);
});

test('limpiarPrimos descarta lo que no sirve y acota el Elo', () => {
  assert.deepEqual(limpiarPrimos('hola'), { avisados: [], record: {}, eloNino: 800 });
  const limpio = limpiarPrimos({ avisados: ['pupi', 7, 'pupi'], record: { pupi: { ganadas: 2, tablas: -1, perdidas: 'x' }, raro: 5 }, eloNino: 99999 });
  assert.deepEqual(limpio, { avisados: ['pupi'], record: { pupi: { ganadas: 2, tablas: 0, perdidas: 0 } }, eloNino: ELO_MAX });
  assert.equal(limpiarPrimos({ eloNino: 'abc' }).eloNino, 800);
});

test('el almacén anota partidas contra primos, mueve el Elo y no cuenta las rendidas', () => {
  const a = almacenVacio();
  a.registrarPartidaPrimo('pupi', 'gana', 800);
  a.registrarPartidaPrimo('pupi', 'pierde', 800);
  a.registrarPartidaPrimo('pepo', 'tablas', 900);
  a.registrarPartidaPrimo('pepo', 'rendida', 900);
  assert.deepEqual(a.perfil.primos.record, { pupi: { ganadas: 1, tablas: 0, perdidas: 1 }, pepo: { ganadas: 0, tablas: 1, perdidas: 0 } });
  assert.ok(Number.isInteger(a.eloNino) && a.eloNino > 700 && a.eloNino < 900);
});

test('avisarPrimos no repite ids, y todo entra en exportar e importar', () => {
  const a = almacenVacio();
  a.avisarPrimos(['pupi']);
  a.avisarPrimos(['pupi', 'pepo']);
  a.registrarPartidaPrimo('pupi', 'gana', 800);
  assert.deepEqual(a.perfil.primos.avisados, ['pupi', 'pepo']);
  const copia = almacenVacio();
  assert.equal(copia.importar(a.exportar()).ok, true);
  assert.deepEqual(copia.perfil.primos, a.perfil.primos);
});

test('un respaldo con datos de primos corruptos se importa limpio en vez de fallar', () => {
  const base = JSON.parse(almacenVacio().exportar());
  base.perfiles.p1.primos = { avisados: 'nada', record: [], eloNino: null };
  const r = leerRespaldo(JSON.stringify(base));
  assert.equal(r.ok, true);
  assert.deepEqual(r.datos.perfiles.p1.primos, { avisados: [], record: {}, eloNino: 800 });
});
