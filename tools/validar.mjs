// Uso: node tools/validar.mjs            -> revisa TODAS las lecciones disponibles
//      node tools/validar.mjs u04 u05      -> revisa solo esas, aunque aún no estén marcadas como disponibles
// Sale con código 1 si hay algún problema.
import { UNIDADES } from '../data/unidades.js';
import { preparar, ejerciciosDe } from '../js/lecciones.js';
import { validarLeccion, idsRepetidos } from './validacion.mjs';

const lecciones = [];
const problemas = [];

const pedidas = process.argv.slice(2);
const aRevisar = pedidas.length ? UNIDADES.filter((u) => pedidas.includes(u.id)) : UNIDADES.filter((u) => u.disponible);
if (pedidas.length && aRevisar.length !== pedidas.length) {
  console.error(`Unidad desconocida en: ${pedidas.join(' ')}`);
  process.exit(1);
}

for (const meta of aRevisar) {
  const leccion = preparar((await import(`../data/lecciones/${meta.id}.js`)).default);
  lecciones.push(leccion);
  const errores = validarLeccion(leccion, meta);
  const total = leccion.diapositivas.flatMap(ejerciciosDe).length;
  const lineas = leccion.diapositivas.filter((d) => d.tipo === 'linea').length;
  console.log(`${errores.length ? 'FALLA' : 'ok   '} ${meta.id} ${meta.titulo}: ${leccion.diapositivas.length} diapositivas, ${total} ejercicios, ${lineas} líneas`);
  problemas.push(...errores);
}
problemas.push(...idsRepetidos(lecciones));

if (problemas.length) {
  console.error('\nProblemas encontrados:');
  for (const p of problemas) console.error('  - ' + p);
  process.exit(1);
}
console.log('\nTodo en orden: cada posición es legal, cumple su objetivo y no tiene soluciones sin declarar.');
