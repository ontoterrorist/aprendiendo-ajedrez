// Uso: node tools/validar.mjs
// Revisa TODAS las lecciones disponibles. Sale con código 1 si hay algún problema.
import { UNIDADES } from '../data/unidades.js';
import { preparar, ejerciciosDe } from '../js/lecciones.js';
import { validarLeccion, idsRepetidos } from './validacion.mjs';

const lecciones = [];
const problemas = [];

for (const meta of UNIDADES.filter((u) => u.disponible)) {
  const leccion = preparar((await import(`../data/lecciones/${meta.id}.js`)).default);
  lecciones.push(leccion);
  const errores = validarLeccion(leccion, meta);
  const total = leccion.diapositivas.flatMap(ejerciciosDe).length;
  console.log(`${errores.length ? 'FALLA' : 'ok   '} ${meta.id} ${meta.titulo}: ${leccion.diapositivas.length} diapositivas, ${total} ejercicios`);
  problemas.push(...errores);
}
problemas.push(...idsRepetidos(lecciones));

if (problemas.length) {
  console.error('\nProblemas encontrados:');
  for (const p of problemas) console.error('  - ' + p);
  process.exit(1);
}
console.log('\nTodo en orden: cada posición es legal, cumple su objetivo y no tiene soluciones sin declarar.');
