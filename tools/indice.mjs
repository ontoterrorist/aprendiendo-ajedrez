// Genera data/indice.js: por cada unidad disponible, los ids de lo que da estrellas y de sus ejercicios.
// La portada, el mapa y el panel de adultos solo cuentan estrellas: con este índice (unos KB) no hace falta bajar
// las 45 lecciones completas (cientos de KB) para pintarlos. Uso: node tools/indice.mjs
// La prueba tests/indice.test.mjs avisa si quedó desactualizado.
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { UNIDADES } from '../data/unidades.js';
import { ejerciciosDe, idsDeEjercicios } from '../js/lecciones.js';

export const RUTA_INDICE = fileURLToPath(new URL('../data/indice.js', import.meta.url));

/** { u01: { estrellas: [ids], ejercicios: [ids] } } leyendo cada lección tal cual está en data/lecciones. */
export async function calcularIndice() {
  const indice = {};
  for (const u of UNIDADES.filter((x) => x.disponible)) {
    const { default: leccion } = await import(`../data/lecciones/${u.id}.js`);
    indice[u.id] = {
      estrellas: idsDeEjercicios(leccion), // ejercicios + niveles de partida + líneas de memoria
      ejercicios: leccion.diapositivas.flatMap(ejerciciosDe).map((e) => e.id), // los que entran al repaso
    };
  }
  return indice;
}

export const aCodigo = (indice) => `// GENERADO por tools/indice.mjs a partir de data/lecciones/*.js: no editar a mano.
// Qué da estrellas en cada unidad, para contarlas sin bajar la lección entera.
export const INDICE = ${JSON.stringify(indice, null, 2)};
`;

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) { // solo al ejecutarlo, no al importarlo
  const indice = await calcularIndice();
  await writeFile(RUTA_INDICE, aCodigo(indice));
  console.log(`data/indice.js: ${Object.keys(indice).length} unidades`);
}
