// Racha, medallas, colección y repaso: reglas puras de la gamificación.
import test from 'node:test';
import assert from 'node:assert/strict';
import { actualizarRacha, rachaMostrada, fechaLocal, diasEntre } from '../js/gamificacion/racha.js';
import { medallasNuevas, MEDALLAS } from '../js/gamificacion/medallas.js';
import { ejerciciosParaRepasar, cuantosParaRepasar, leccionDeRepaso, MAX_REPASO } from '../js/gamificacion/repaso.js';
import { ACCESORIOS, accesoriosDesbloqueados, accesorioDeUnidad } from '../js/gamificacion/coleccion.js';
import { ACCESORIO_IDS } from '../js/avatar/accesorios.js';
import { ICONOS_DISPONIBLES } from '../js/ui/iconos.js';
import { Almacen } from '../js/estado/almacen.js';
import { unidadesDeZona } from '../data/unidades.js';

const perfil = (extra = {}) => ({ ejercicios: {}, errores: {}, unidadesCompletas: [], medallas: [], repasos: 0, racha: null, ...extra });
const res = (estrellas, intentos = 1) => ({ estrellas, intentos });
const ids = (lista) => lista.map((m) => m.id);

// ---------- racha ----------
test('racha: jugar el mismo día no la cambia, y al día siguiente suma uno', () => {
  const lunes = actualizarRacha(null, '2026-03-02');
  assert.deepEqual(lunes, { actual: 1, mejor: 1, ultimoDia: '2026-03-02' });
  assert.deepEqual(actualizarRacha(lunes, '2026-03-02'), lunes);
  assert.deepEqual(actualizarRacha(lunes, '2026-03-03'), { actual: 2, mejor: 2, ultimoDia: '2026-03-03' });
});

test('racha: perderla no castiga, vuelve a empezar en 1 y se recuerda la mejor', () => {
  let r = null;
  for (const dia of ['2026-03-02', '2026-03-03', '2026-03-04']) r = actualizarRacha(r, dia);
  assert.equal(r.actual, 3);
  const despues = actualizarRacha(r, '2026-03-09');
  assert.deepEqual(despues, { actual: 1, mejor: 3, ultimoDia: '2026-03-09' });
});

test('racha: cruza el fin de mes y el cambio de año sin romperse', () => {
  assert.equal(diasEntre('2026-02-28', '2026-03-01'), 1);
  assert.equal(diasEntre('2025-12-31', '2026-01-01'), 1);
  assert.equal(actualizarRacha({ actual: 4, mejor: 4, ultimoDia: '2025-12-31' }, '2026-01-01').actual, 5);
});

test('racha: si el reloj retrocede no se rompe ni se pierde nada', () => {
  const r = { actual: 5, mejor: 5, ultimoDia: '2026-03-10' };
  assert.deepEqual(actualizarRacha(r, '2026-03-08'), r);
});

test('racha mostrada: hoy o ayer cuenta; si pasaron más días se muestra 0, sin mensajes tristes', () => {
  const r = { actual: 4, mejor: 4, ultimoDia: '2026-03-10' };
  assert.equal(rachaMostrada(r, '2026-03-10'), 4);
  assert.equal(rachaMostrada(r, '2026-03-11'), 4);
  assert.equal(rachaMostrada(r, '2026-03-12'), 0);
  assert.equal(rachaMostrada(null, '2026-03-12'), 0);
});

test('fechaLocal da AAAA-MM-DD con ceros', () => {
  assert.equal(fechaLocal(new Date(2026, 0, 5)), '2026-01-05');
});

// ---------- medallas ----------
const catalogo = [
  { unidad: 'u01', ej: { id: 'a1', objetivo: 'llega' } },
  { unidad: 'u01', ej: { id: 'a2', objetivo: 'llega' } },
  { unidad: 'u10', ej: { id: 'm1', objetivo: 'mate1' } },
];

test('medallas: una unidad completa da la medalla de esa unidad, una sola vez', () => {
  const p = perfil({ unidadesCompletas: ['u01', 'u06'] });
  assert.deepEqual(ids(medallasNuevas(p, catalogo)), ['primera-isla', 'domador-caballo']);
  assert.deepEqual(ids(medallasNuevas({ ...p, medallas: ['primera-isla', 'domador-caballo'] }, catalogo)), []);
});

test('medallas: terminar todas las unidades disponibles de una zona de aperturas da su medalla (y con una menos, no)', () => {
  const MEDALLA_DE_ZONA = { aperturas: 'aperturista', intermedias: 'estratega', avanzadas: 'teorico', trampas: 'cazatrampas' };
  for (const [zona, medalla] of Object.entries(MEDALLA_DE_ZONA)) {
    const disponibles = unidadesDeZona(zona).filter((u) => u.disponible).map((u) => u.id);
    assert.ok(disponibles.length > 0, zona);
    assert.ok(ids(medallasNuevas(perfil({ unidadesCompletas: disponibles }), [])).includes(medalla), `${zona}: completa`);
    assert.ok(!ids(medallasNuevas(perfil({ unidadesCompletas: disponibles.slice(1) }), [])).includes(medalla), `${zona}: le falta una`);
  }
});

test('medallas: "Sin pistas" pide 3 estrellas en cada ejercicio de una unidad', () => {
  const casi = perfil({ ejercicios: { a1: res(3), a2: res(2) } });
  assert.ok(!ids(medallasNuevas(casi, catalogo)).includes('sin-pistas'));
  const perfecta = perfil({ ejercicios: { a1: res(3), a2: res(3) } });
  assert.ok(ids(medallasNuevas(perfecta, catalogo)).includes('sin-pistas'));
});

test('medallas: "Primer jaque mate" no se regala si Capi mostró la jugada (1 estrella)', () => {
  assert.ok(!ids(medallasNuevas(perfil({ ejercicios: { m1: res(1) } }), catalogo)).includes('primer-mate'));
  assert.ok(ids(medallasNuevas(perfil({ ejercicios: { m1: res(2) } }), catalogo)).includes('primer-mate'));
});

test('medallas: las rachas usan la mejor racha, y las estrellas se suman', () => {
  const p = perfil({ racha: { actual: 1, mejor: 10, ultimoDia: '2026-03-10' }, ejercicios: { x: res(3), y: res(3), z: res(3), w: res(3), v: res(3), u: res(3), t: res(3), s: res(3), r: res(1) } });
  const ganadas = ids(medallasNuevas(p, catalogo));
  assert.ok(ganadas.includes('racha-3') && ganadas.includes('racha-10') && ganadas.includes('estrellas-25'));
});

test('medallas: cada una tiene nombre, descripción, un ícono que existe y ningún texto de castigo', () => {
  const piezas = /^[wb][pnbrqk]$/;
  for (const m of MEDALLAS) {
    assert.ok(m.nombre && m.descripcion, m.id);
    assert.ok(piezas.test(m.icono) || ICONOS_DISPONIBLES.includes(m.icono), `${m.id}: ícono ${m.icono}`);
    assert.doesNotMatch(`${m.nombre} ${m.descripcion}`, /\b(mal|incorrecto)\b/i);
  }
  assert.equal(new Set(MEDALLAS.map((m) => m.id)).size, MEDALLAS.length);
});

// ---------- repaso ----------
const cat = (n, unidad = 'u02') => Array.from({ length: n }, (_, i) => ({ unidad, ej: { id: `${unidad}-${i}` } }));

test('repaso: solo vuelven los de menos de 3 estrellas y de unidades terminadas', () => {
  const catalogoRepaso = [...cat(3, 'u02'), ...cat(2, 'u03')];
  const p = perfil({
    unidadesCompletas: ['u02'],
    ejercicios: { 'u02-0': res(3), 'u02-1': res(2), 'u02-2': res(1), 'u03-0': res(1) },
  });
  assert.deepEqual(ejerciciosParaRepasar(p, catalogoRepaso).map((e) => e.id), ['u02-2', 'u02-1']); // el de 1 estrella primero
  assert.equal(cuantosParaRepasar(p, catalogoRepaso), 2);
});

test('repaso: una sesión corta (máximo 5) y se rota entre los menos intentados', () => {
  const catalogoRepaso = cat(8);
  const ejercicios = Object.fromEntries(catalogoRepaso.map((c, i) => [c.ej.id, res(1, i < 4 ? 5 : 1)]));
  const lista = ejerciciosParaRepasar(perfil({ unidadesCompletas: ['u02'], ejercicios }), catalogoRepaso);
  assert.equal(lista.length, MAX_REPASO);
  assert.deepEqual(lista.map((e) => e.id), ['u02-4', 'u02-5', 'u02-6', 'u02-7', 'u02-0']);
});

test('repaso: sin pendientes no hay nada que mostrar', () => {
  const p = perfil({ unidadesCompletas: ['u02'], ejercicios: { 'u02-0': res(3) } });
  assert.equal(cuantosParaRepasar(p, cat(2)), 0);
  assert.deepEqual(ejerciciosParaRepasar(p, cat(2)), []);
});

test('repaso: la lección armada empieza con portada, termina con premio y no es una unidad', () => {
  const l = leccionDeRepaso([{ id: 'x' }]);
  assert.equal(l.diapositivas[0].tipo, 'portada');
  assert.equal(l.diapositivas.at(-1).tipo, 'premio');
  assert.equal(l.esRepaso, true);
});

// ---------- colección ----------
test('colección: los 15 accesorios de las unidades coinciden con los 15 que están dibujados', () => {
  assert.deepEqual(ACCESORIOS.map((a) => a.id), ACCESORIO_IDS);
});

test('colección: terminar una unidad desbloquea su accesorio; el modo profesor abre todos', () => {
  assert.deepEqual([...accesoriosDesbloqueados(perfil({ unidadesCompletas: ['u01', 'u03'] }))], ['gorra', 'capa']);
  assert.equal(accesoriosDesbloqueados(perfil(), true).size, 15);
  assert.equal(accesorioDeUnidad('u02').id, 'sombrero');
  assert.equal(accesorioDeUnidad('u99'), null);
});

// ---------- almacén ----------
const memoria = () => {
  const datos = new Map();
  return { getItem: (k) => datos.get(k) ?? null, setItem: (k, v) => datos.set(k, v), datos };
};

test('almacén: racha, accesorio, medallas y repasos se guardan y sobreviven a recargar', () => {
  const m = memoria();
  const a = new Almacen(m);
  a.registrarJuego('2026-03-02');
  a.registrarJuego('2026-03-03');
  a.ponerAccesorio('capa');
  a.ganarMedallas(['primera-isla', 'primera-isla', 'repaso']); // sin repetir
  a.registrarRepaso();
  const b = new Almacen(m);
  assert.deepEqual(b.perfil.racha, { actual: 2, mejor: 2, ultimoDia: '2026-03-03' });
  assert.equal(b.perfil.accesorio, 'capa');
  assert.deepEqual(b.perfil.medallas, ['primera-isla', 'repaso']);
  assert.equal(b.perfil.repasos, 1);
});

test('almacén: un perfil guardado antes de existir estos campos los recibe vacíos, sin perder nada', () => {
  const m = memoria();
  m.setItem('de-peon-a-rey:v1', JSON.stringify({
    version: 1, activo: 'p1', ajustes: {},
    perfiles: { p1: { id: 'p1', nombre: 'Lucía', avatar: 'pipo', ejercicios: { 'u01-e1': { estrellas: 3, intentos: 1 } }, errores: {}, unidadesCompletas: ['u01'] } },
  }));
  const a = new Almacen(m);
  assert.equal(a.perfil.nombre, 'Lucía');
  assert.equal(a.estrellasDe('u01-e1'), 3);
  assert.deepEqual([a.perfil.racha, a.perfil.accesorio, a.perfil.medallas, a.perfil.repasos], [null, null, [], 0]);
  assert.doesNotThrow(() => a.ganarMedallas(['primera-isla']));
});
