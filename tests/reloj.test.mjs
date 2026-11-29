// El reloj de ajedrez: lógica pura, con un "ahora" falso para no esperar de verdad.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Reloj, RITMOS, RITMO_INICIAL, formatear } from '../js/herramientas/reloj-logica.js';

const ritmo = (id) => RITMOS.find((r) => r.id === id);

function relojConTiempoFalso(id = '5+0') {
  const t = { ms: 1000 };
  const reloj = new Reloj(ritmo(id), () => t.ms);
  return { reloj, avanzar: (ms) => { t.ms += ms; reloj.actualizar(); } };
}

test('el ritmo inicial existe en la lista', () => {
  assert.ok(ritmo(RITMO_INICIAL));
});

test('empieza quieto y con todo el tiempo para los dos', () => {
  const { reloj } = relojConTiempoFalso('5+0');
  assert.equal(reloj.estado, 'quieto');
  assert.deepEqual(reloj.restante, { w: 300000, b: 300000 });
});

test('la primera vez, tocar un lado arranca el reloj del rival', () => {
  const { reloj, avanzar } = relojConTiempoFalso();
  assert.ok(reloj.tocar('w'));
  assert.equal(reloj.turno, 'b');
  avanzar(4000);
  assert.equal(reloj.restante.b, 296000);
  assert.equal(reloj.restante.w, 300000);
});

test('solo puede tocar quien tiene el turno; el otro no cambia nada', () => {
  const { reloj } = relojConTiempoFalso();
  reloj.tocar('w'); // corre b
  assert.equal(reloj.tocar('w'), false);
  assert.equal(reloj.turno, 'b');
  assert.ok(reloj.tocar('b'));
  assert.equal(reloj.turno, 'w');
});

test('el incremento se suma al que acaba de jugar', () => {
  const { reloj, avanzar } = relojConTiempoFalso('3+2');
  reloj.tocar('w');
  avanzar(10000);
  reloj.tocar('b');
  assert.equal(reloj.restante.b, 180000 - 10000 + 2000);
});

test('la pausa detiene el tiempo y seguir lo reanuda', () => {
  const { reloj, avanzar } = relojConTiempoFalso();
  reloj.tocar('w');
  avanzar(1000);
  reloj.pausar();
  assert.equal(reloj.estado, 'pausa');
  avanzar(60000);
  assert.equal(reloj.restante.b, 299000);
  assert.equal(reloj.tocar('b'), false); // en pausa nadie toca
  reloj.seguir();
  assert.equal(reloj.estado, 'corriendo');
});

test('si se acaba el tiempo, termina y dice a quién', () => {
  const { reloj, avanzar } = relojConTiempoFalso('1+0');
  reloj.tocar('w');
  avanzar(61000);
  assert.equal(reloj.estado, 'fin');
  assert.equal(reloj.sinTiempo, 'b');
  assert.equal(reloj.restante.b, 0);
});

test('reiniciar vuelve a empezar, también con otro ritmo', () => {
  const { reloj, avanzar } = relojConTiempoFalso();
  reloj.tocar('w');
  avanzar(5000);
  reloj.reiniciar(ritmo('10+5'));
  assert.equal(reloj.estado, 'quieto');
  assert.deepEqual(reloj.restante, { w: 600000, b: 600000 });
  assert.equal(reloj.sinTiempo, null);
});

test('formatear: minutos y segundos, y décimas cuando queda poco', () => {
  assert.equal(formatear(300000), '5:00');
  assert.equal(formatear(42000), '0:42');
  assert.equal(formatear(9400), '0:09.4');
  assert.equal(formatear(-50), '0:00.0');
});
