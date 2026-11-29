// Parte de la prueba de humo que cubre perfiles y zona de adultos.
// Se ejecuta al final del recorrido, desde el mapa, con todas las unidades ya jugadas en el perfil inicial.
import { writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { UNIDADES } from '../data/unidades.js';

const irA = (pagina, hash) => pagina.waitForFunction((h) => location.hash === h, hash);
const estrellasEnElMapa = async (pagina) => Number(await pagina.locator('[data-total-estrellas]').innerText());

async function abrirPerfiles(c, pagina) {
  await c.pulsar('[data-ir="perfiles"]');
  await irA(pagina, '#/perfiles');
  await pagina.waitForSelector('.perfiles');
}

/** Estando ante la puerta: lee la suma, la resuelve y espera el panel. */
async function resolverPuerta(c, pagina) {
  await pagina.waitForSelector('.adultos-puerta');
  const pregunta = await pagina.locator('.adultos-pregunta').innerText(); // "¿Cuánto es 7 + 5?"
  const [, a, b] = pregunta.match(/(\d+) \+ (\d+)/);
  await pagina.fill('[data-rol="suma"]', String(Number(a) + Number(b)));
  await c.pulsar('[data-rol="entrar"]');
  await pagina.waitForSelector('.adultos-panel');
}

/** Dos toques seguidos: el primero pide confirmar y el segundo ejecuta. */
async function confirmar(c, selector) {
  await c.pulsar(selector);
  await c.pulsar(selector);
}

export async function comprobarPerfiles(c, pagina) {
  const originales = await estrellasEnElMapa(pagina);
  c.verificar(originales > 0, 'el perfil inicial debería tener estrellas tras jugar');

  await abrirPerfiles(c, pagina);
  c.verificar((await c.contar('.perfil')) === 1, 'debería haber un solo perfil al empezar');
  await c.comprobarTactil('la lista de perfiles');
  await c.foto('perfiles');

  // Crear uno nuevo: empieza de cero y el mapa lo saluda por su nombre.
  await c.pulsar('[data-rol="nuevo-perfil"]');
  await pagina.fill('.perfil-nuevo .campo', 'Ana');
  await c.pulsar('.ficha-opcion[data-ficha="wq"]');
  await c.comprobarTactil('el formulario de perfil nuevo');
  await c.foto('perfil-nuevo');
  await c.pulsar('[data-rol="crear"]');
  await irA(pagina, '#/');
  await pagina.waitForSelector('[data-total-estrellas]');
  c.verificar((await estrellasEnElMapa(pagina)) === 0, 'el perfil nuevo no debería traer estrellas');
  c.verificar((await c.contar('[data-racha]')) === 0, 'el perfil nuevo no debería traer racha');
  c.verificar(/Ana/.test(await pagina.locator('[data-ir="perfiles"]').getAttribute('aria-label')), 'el botón de perfil no muestra a Ana');
  c.verificar(/Ana/.test(await c.globo()), 'Pipo no saludó a Ana por su nombre');
  const datos = await c.leer();
  c.verificar(Object.keys(datos.perfiles).length === 2 && datos.perfiles[datos.activo].avatar === 'wq', 'Ana no quedó guardada con su ficha');

  // Volver al primero: su avance sigue ahí.
  await abrirPerfiles(c, pagina);
  c.verificar((await c.contar('.perfil')) === 2, 'deberían verse dos perfiles');
  c.verificar((await pagina.locator('.perfil.activo').getAttribute('data-perfil')) === 'p2', 'el perfil activo debería ser el de Ana');
  await c.pulsar('.perfil[data-perfil="p1"]');
  await irA(pagina, '#/');
  await pagina.waitForSelector('[data-total-estrellas]');
  c.verificar((await estrellasEnElMapa(pagina)) === originales, 'al volver al primer perfil se perdieron sus estrellas');
}

export async function comprobarAdultos(c, pagina) {
  const originales = await estrellasEnElMapa(pagina);

  // La puerta: una respuesta equivocada no deja pasar y cambia la suma.
  await abrirPerfiles(c, pagina);
  await c.pulsar('[data-ir="adultos"]');
  await pagina.waitForSelector('.adultos-puerta');
  await c.comprobarTactil('la puerta de la zona de adultos');
  await c.foto('adultos-puerta');
  await pagina.fill('[data-rol="suma"]', '1');
  await c.pulsar('[data-rol="entrar"]');
  c.verificar((await c.contar('.adultos-panel')) === 0, 'la puerta dejó pasar con una suma equivocada');
  await resolverPuerta(c, pagina); // sigue en la puerta con otra suma

  c.verificar((await c.contar('.unidad-fila')) === UNIDADES.length, `el panel debería listar las ${UNIDADES.length} unidades`);
  c.verificar((await c.contar('.unidad-fila[data-unidad="u01"] .barra-avance')) === 1, 'falta la barra de avance de la unidad 1');
  c.verificar((await c.contar('.errores-lista li')) >= 1, 'los errores cometidos no aparecen en el panel');
  await c.comprobarTactil('el panel de adultos');
  await c.foto('adultos-panel');

  // Ajustes: se guardan y el interruptor lo muestra con texto, no solo con color.
  const interruptor = '[data-ajuste="animaciones"]';
  const esperarEstado = (valor) => pagina.waitForFunction(([s, v]) => document.querySelector(s)?.getAttribute('aria-checked') === v, [interruptor, valor], { timeout: 3000 }).then(() => true, () => false);
  await c.pulsar(interruptor);
  c.verificar(await esperarEstado('false'), 'el interruptor de animaciones no cambió');
  c.verificar((await c.leer()).ajustes.animaciones === false, 'apagar las animaciones no quedó guardado');
  await c.pulsar(interruptor);
  c.verificar(await esperarEstado('true'), 'el interruptor de animaciones no volvió a encenderse');
  c.verificar((await c.leer()).ajustes.animaciones === true, 'volver a encender las animaciones no quedó guardado');

  // Copia del progreso: guardar, reiniciar y recuperar.
  const [descarga] = await Promise.all([pagina.waitForEvent('download'), c.pulsar('[data-rol="exportar"]')]);
  const copia = join(tmpdir(), `humo-copia-${Date.now()}.json`);
  await descarga.saveAs(copia);
  c.verificar(descarga.suggestedFilename() === 'aprendiendo-ajedrez-copia.json', `el archivo se llama ${descarga.suggestedFilename()}`);

  await confirmar(c, '[data-rol="reiniciar"]');
  await pagina.waitForFunction(() => document.querySelector('.adultos-estado')?.textContent.includes('reiniciado'));
  let perfil = (await c.leer()).perfiles.p1;
  c.verificar(Object.keys(perfil.ejercicios).length === 0, 'reiniciar no borró el avance');
  c.verificar(!!perfil.nombre, 'reiniciar borró el nombre del perfil');

  await pagina.setInputFiles('[data-rol="archivo"]', copia);
  await pagina.waitForFunction(() => document.querySelector('.adultos-estado')?.textContent.includes('Copia cargada'));
  perfil = (await c.leer()).perfiles.p1;
  c.verificar(Object.keys(perfil.ejercicios).length > 0, 'cargar la copia no devolvió el avance');

  // Un archivo que no es una copia no cambia nada.
  const basura = join(tmpdir(), `humo-basura-${Date.now()}.json`);
  await writeFile(basura, '{"hola":1}');
  await pagina.setInputFiles('[data-rol="archivo"]', basura);
  await pagina.waitForFunction(() => document.querySelector('.adultos-estado')?.textContent.includes('no es una copia'));
  c.verificar(Object.keys((await c.leer()).perfiles.p1.ejercicios).length > 0, 'un archivo malo borró el avance');

  // Borrar el perfil activo (el primero): queda solo Ana.
  await confirmar(c, '[data-rol="borrar-perfil"]');
  await pagina.waitForFunction(() => !document.querySelector('[data-rol="borrar-perfil"]'));
  c.verificar(Object.keys((await c.leer()).perfiles).length === 1, 'borrar el perfil no lo quitó');

  await c.pulsar('[data-rol="salir"]');
  await irA(pagina, '#/');
  await pagina.waitForSelector('[data-total-estrellas]');
  c.verificar((await estrellasEnElMapa(pagina)) !== originales || originales === 0, 'tras borrar el perfil el mapa sigue mostrando su avance');
}
