import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizar, leerRespaldo, perfilNuevo, datosIniciales, idLibre, limpiarNombre, MAX_PERFILES, AVATARES_PERFIL } from '../js/estado/modelo.js';
import { crearReto, esRespuesta, textoReto } from '../js/adultos/reto.js';
import { Almacen } from '../js/estado/almacen.js';
import { erroresFrecuentes } from '../js/adultos/panel-datos.js';
import { NOMBRES_ERROR } from '../js/textos/adultos.js';
import { TIPOS_ERROR } from '../js/reglas/diagnostico.js';

const memoria = () => {
  const datos = new Map();
  return { getItem: (k) => datos.get(k) ?? null, setItem: (k, v) => datos.set(k, v) };
};

test('un nombre vacío, largo o con espacios raros queda limpio', () => {
  assert.equal(limpiarNombre('   '), 'Peque');
  assert.equal(limpiarNombre(undefined), 'Peque');
  assert.equal(limpiarNombre('  Ana   Luz  '), 'Ana Luz');
  assert.equal(limpiarNombre('A'.repeat(40)).length, 14);
});

test('un avatar desconocido vuelve al primero de la lista', () => {
  assert.equal(perfilNuevo('p1', 'Ana', 'pipo').avatar, AVATARES_PERFIL[0]);
  assert.equal(perfilNuevo('p1', 'Ana', 'wq').avatar, 'wq');
});

test('idLibre rellena huecos', () => {
  assert.equal(idLibre({ p1: {}, p2: {}, p4: {} }), 'p3');
  assert.equal(idLibre({}), 'p1');
});

test('los datos iniciales son válidos', () => {
  const r = normalizar(datosIniciales());
  assert.ok(r.ok);
  assert.equal(r.datos.activo, 'p1');
});

test('un perfil de una versión anterior recibe los campos nuevos y un avatar válido', () => {
  const viejo = { version: 1, activo: 'p1', perfiles: { p1: { id: 'p1', nombre: 'Leo', avatar: 'pipo', ejercicios: { 'u01-e1': { estrellas: 3, intentos: 1 } }, errores: {} } } };
  const r = normalizar(viejo);
  assert.ok(r.ok);
  const p = r.datos.perfiles.p1;
  assert.equal(p.avatar, 'wn');
  assert.deepEqual(p.medallas, []);
  assert.equal(p.ejercicios['u01-e1'].estrellas, 3);
  assert.equal(r.datos.ajustes.musica, false);
});

test('si el perfil activo no existe se usa el primero', () => {
  const r = normalizar({ version: 1, activo: 'zzz', perfiles: { p7: perfilNuevo('p7', 'Ana') } });
  assert.equal(r.datos.activo, 'p7');
});

test('se rechaza lo que no es un respaldo', () => {
  assert.equal(leerRespaldo('esto no es json').motivo, 'json');
  assert.equal(leerRespaldo('[]').ok, false);
  assert.equal(leerRespaldo('{"version":2,"perfiles":{}}').motivo, 'version');
  assert.equal(leerRespaldo('{"version":1,"perfiles":{}}').motivo, 'perfiles');
  assert.equal(leerRespaldo('{"version":1,"perfiles":{"p1":5}}').motivo, 'perfil');
});

test('se rechazan demasiados perfiles', () => {
  const perfiles = {};
  for (let i = 1; i <= MAX_PERFILES + 1; i++) perfiles[`p${i}`] = perfilNuevo(`p${i}`);
  assert.equal(normalizar({ version: 1, activo: 'p1', perfiles }).ok, false);
});

test('un respaldo exportado se vuelve a leer igual', () => {
  const datos = datosIniciales();
  datos.perfiles.p1.ejercicios['u02-e1'] = { estrellas: 2, intentos: 3 };
  datos.perfiles.p1.errores = { bloqueada: 4 };
  const r = leerRespaldo(JSON.stringify(datos));
  assert.ok(r.ok);
  assert.deepEqual(r.datos, datos);
});

test('el reto de la suma: números pequeños y respuesta exacta', () => {
  for (const azar of [() => 0, () => 0.999, () => 0.5]) {
    const reto = crearReto(azar);
    assert.ok(reto.a >= 3 && reto.a <= 9 && reto.b >= 3 && reto.b <= 9);
    assert.equal(reto.respuesta, reto.a + reto.b);
  }
  assert.equal(textoReto({ a: 7, b: 5 }), '7 + 5');
});

test('almacén: crear perfiles, cambiar, borrar y que sobrevivan a recargar', () => {
  const m = memoria();
  const a = new Almacen(m);
  const id = a.crearPerfil('  Ana  ', 'wq');
  assert.equal(id, 'p2');
  assert.equal(a.perfil.nombre, 'Ana');
  assert.equal(a.perfil.avatar, 'wq');
  a.guardarEjercicio('u01-e1', { estrellas: 3 });
  a.cambiarPerfil('p1');
  assert.equal(a.estrellasDe('u01-e1'), 0); // el avance es de cada perfil
  assert.equal(new Almacen(m).perfiles.length, 2);
  assert.equal(a.cambiarPerfil('nadie'), false);
  assert.ok(a.eliminarPerfil('p2'));
  assert.equal(a.eliminarPerfil('p1'), false); // el último se queda
  assert.equal(a.perfiles.length, 1);
});

test('almacén: no se pasa del máximo de perfiles', () => {
  const a = new Almacen(memoria());
  while (a.crearPerfil('X', 'wn') !== null);
  assert.equal(a.perfiles.length, MAX_PERFILES);
});

test('almacén: borrar el perfil activo deja otro activo', () => {
  const a = new Almacen(memoria());
  a.crearPerfil('Ana', 'wp');
  a.eliminarPerfil(a.datos.activo);
  assert.equal(a.perfil.id, 'p1');
});

test('almacén: reiniciar deja el perfil como nuevo, con su nombre y su ficha', () => {
  const a = new Almacen(memoria());
  a.crearPerfil('Ana', 'wb');
  a.guardarEjercicio('u01-e1', { estrellas: 2 });
  a.registrarError('bloqueada');
  a.ponerAccesorio('capa');
  a.reiniciarPerfil();
  assert.deepEqual([a.perfil.nombre, a.perfil.avatar, a.perfil.accesorio, a.perfil.errores, a.perfil.ejercicios], ['Ana', 'wb', null, {}, {}]);
});

test('almacén: exportar e importar lleva todo a otro dispositivo; un archivo malo no cambia nada', () => {
  const a = new Almacen(memoria());
  a.crearPerfil('Ana', 'wr');
  a.guardarEjercicio('u02-e1', { estrellas: 3 });
  a.cambiarAjuste('profesor', true);
  const texto = a.exportar();

  const otro = new Almacen(memoria());
  assert.ok(otro.importar(texto).ok);
  assert.equal(otro.perfil.nombre, 'Ana');
  assert.equal(otro.estrellasDe('u02-e1'), 3);
  assert.equal(otro.ajustes.profesor, true);

  const antes = otro.exportar();
  assert.equal(otro.importar('{"version":9}').ok, false);
  assert.equal(otro.importar('basura').ok, false);
  assert.equal(otro.exportar(), antes);
});

test('errores frecuentes: de más a menos, con nombre legible, sin ceros', () => {
  const lista = erroresFrecuentes({ bloqueada: 2, 'come-propia': 5, 'toca-otra': 0, 'tipo-raro': 1 });
  assert.deepEqual(lista.map((e) => e.tipo), ['come-propia', 'bloqueada', 'tipo-raro']);
  assert.equal(lista[0].nombre, NOMBRES_ERROR['come-propia']);
  assert.equal(lista[2].nombre, 'tipo-raro'); // un tipo sin nombre se muestra tal cual, no se rompe
  assert.deepEqual(erroresFrecuentes(undefined), []);
  assert.equal(erroresFrecuentes({ a: 1, b: 2, c: 3 }, 2).length, 2);
});

test('cada tipo de error tiene un nombre legible en la zona de adultos', () => {
  for (const tipo of TIPOS_ERROR) assert.ok(NOMBRES_ERROR[tipo], `falta el nombre de ${tipo}`);
});

test('la respuesta se acepta con espacios y se rechaza vacía, con letras o equivocada', () => {
  const reto = { a: 7, b: 5, respuesta: 12 };
  assert.ok(esRespuesta(reto, '12'));
  assert.ok(esRespuesta(reto, ' 12 '));
  assert.equal(esRespuesta(reto, ''), false);
  assert.equal(esRespuesta(reto, 'doce'), false);
  assert.equal(esRespuesta(reto, '13'), false);
  assert.equal(esRespuesta(reto, '012'), true);
  assert.equal(esRespuesta(reto, undefined), false);
});
