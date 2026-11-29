// Parte de la prueba de humo que cubre la gamificación: racha, Repaso con Pipo, tesoros (accesorios y medallas).
// Se ejecuta al final de cada recorrido, con todas las unidades ya jugadas.
import { cargarLeccion, ejerciciosDe } from '../js/lecciones.js';
import { UNIDADES } from '../data/unidades.js';

const VISIBLE = '.diapositiva:not([class*="sale-"])';
const CLAVE = 'de-peon-a-rey:v1';

/** Encuentra un ejercicio por id en una lección. */
async function ejercicioDe(idUnidad, idEjercicio) {
  return (await cargarLeccion(idUnidad)).diapositivas.flatMap(ejerciciosDe).find((e) => e.id === idEjercicio);
}

/** Estando en la pantalla de lección: pasa la portada (deslizando o con el botón, como en cada tamaño). */
async function pasarPortada(c) {
  await c.esperarDiapositiva(1);
  if (c.tam.gesto === 'deslizar') await c.deslizar();
  else await c.avanzar();
}

export async function comprobarRachaYRepaso(c, pagina, { idConError, idUnidadConError }) {
  const racha = Number(await pagina.locator('[data-racha]').getAttribute('data-racha').catch(() => 0));
  c.verificar(racha === 1, `la racha debería mostrar 1 día (jugó hoy) y muestra ${racha}`);

  c.verificar((await c.contar('[data-ir="repaso"]')) === 1, `falta el botón de Repaso: ${idConError} quedó con 2 estrellas`);
  await c.comprobarTactil('el mapa con el botón de repaso');
  await c.foto('mapa-con-repaso');

  await c.pulsar('[data-ir="repaso"]');
  await pagina.waitForFunction(() => location.hash === '#/repaso');
  await pasarPortada(c);
  await c.esperarDiapositiva(2);
  await c.comprobarTactil('el repaso');
  const ej = await ejercicioDe(idUnidadConError, idConError);
  await c.resolver(ej); // esta vez sin equivocarse: debe subir a 3 estrellas
  await pagina.waitForSelector('.nav .boton-principal.listo', { timeout: 5000 });
  await c.avanzar();
  await c.esperarDiapositiva(3);
  await c.foto('repaso-premio');
  await c.avanzar(); // "Al mapa"
  await pagina.waitForFunction(() => location.hash === '#/');
  await pagina.waitForSelector('[data-total-estrellas]');

  const datos = await c.leer();
  const perfil = datos.perfiles[datos.activo];
  c.verificar(perfil.ejercicios[idConError].estrellas === 3, `${idConError}: el repaso no subió las estrellas a 3 (tiene ${perfil.ejercicios[idConError].estrellas})`);
  c.verificar(perfil.repasos === 1, `el repaso debería contar 1 y cuenta ${perfil.repasos}`);
  c.verificar(perfil.medallas.includes('repaso'), 'terminar un repaso no dio la medalla "Repaso valiente"');
  c.verificar((await c.contar('[data-ir="repaso"]')) === 0, 'el botón de Repaso sigue en el mapa aunque ya no queda nada por repasar');
}

export async function comprobarTesoros(c, pagina, { accesoriosGanados, ultimoAccesorio }) {
  await c.pulsar('[data-ir="tesoros"]');
  await pagina.waitForSelector('.tesoros');
  const total = UNIDADES.filter((u) => u.accesorio).length + 1; // los accesorios de la aventura y "sin nada"
  c.verificar((await c.contar('.tesoro[data-accesorio]')) === total, `la colección debería tener ${total} tarjetas de accesorio`);
  const abiertas = await c.contar('.tesoro[data-accesorio]:not(.cerrado)');
  c.verificar(abiertas === accesoriosGanados + 1, `hay ${abiertas} accesorios abiertos y se esperaban ${accesoriosGanados + 1}`);
  c.verificar((await c.contar('.medalla-tarjeta.ganada')) >= 3, 'deberían verse al menos 3 medallas ganadas');
  c.verificar((await c.contar('.medalla-tarjeta[data-medalla="primera-isla"].ganada')) === 1, 'falta la medalla "Primera isla"');
  await c.comprobarTactil('los tesoros');
  await c.foto('tesoros');

  // Uno cerrado: Pipo explica qué falta, sin castigo. (Si ya se ganaron todos, no queda ninguno cerrado.)
  if (await c.contar('.tesoro.cerrado')) {
    await c.pulsar('.tesoro.cerrado >> nth=0');
    c.verificar(/Termina la isla/.test(await c.globo()), 'Pipo no explicó qué falta para ganar el accesorio cerrado');
  }

  // Elegir uno abierto: queda puesto en Pipo, marcado, y se guarda.
  const elegido = ultimoAccesorio ?? 'gorra';
  await c.pulsar(`.tesoro[data-accesorio="${elegido}"]`);
  c.verificar((await pagina.locator(`.tesoro[data-accesorio="${elegido}"]`).getAttribute('aria-pressed')) === 'true', 'el accesorio elegido no quedó marcado');
  c.verificar((await c.contar(`.avatar .accesorio-${elegido}`)) >= 1, `Pipo no se puso ${elegido}`);
  const piezasDelAccesorio = await c.contar('.avatar .accesorio'); // lo que mide un accesorio puesto, para comparar después
  await c.foto('tesoros-puesto');

  // Quitarlo y volver a ponerlo: nunca se acumulan dos.
  await c.pulsar('.tesoro[data-accesorio="ninguno"]');
  c.verificar((await c.contar('.avatar .accesorio')) === 0, 'Pipo siguió con accesorio después de elegir "Sin nada"');
  await c.pulsar(`.tesoro[data-accesorio="${elegido}"]`);
  const ahora = await c.contar('.avatar .accesorio');
  c.verificar(ahora === piezasDelAccesorio, `se acumularon accesorios en Pipo: ${ahora} partes y eran ${piezasDelAccesorio}`);

  // Sobrevive a recargar la página.
  await pagina.reload();
  await pagina.waitForSelector('.tesoros');
  c.verificar((await c.contar(`.avatar .accesorio-${elegido}`)) >= 1, `tras recargar Pipo ya no lleva ${elegido}`);
  const datos = await c.leer();
  c.verificar(datos.perfiles[datos.activo].accesorio === elegido, 'el accesorio puesto no quedó guardado');

  await c.pulsar('[aria-label="Ir al mapa"]');
  await pagina.waitForSelector('.isla.abierta');
}
