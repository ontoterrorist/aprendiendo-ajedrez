// Qué hay en el menú principal: tres grupos (Aprender, Jugar, Herramientas) y el Inicio suelto. Datos puros.
// El `id` de cada entrada es el que usa `data-herramienta` y `shell.pantalla(...)` para marcar la que está abierta.
import { ZONAS } from '../../data/unidades.js';
import { HERRAMIENTAS, rutaDeHerramienta } from '../herramientas/registro.js';
import { TEXTOS_MENU as M } from '../textos/menu.js';
import { TEXTOS_PRIMOS } from '../textos/primos.js';
import { RUTA_INICIO, RUTA_PRIMOS, rutaDeZona } from './rutas.js';

const entrada = (id, nombre, icono, ruta) => ({ id, nombre, icono, ruta });
const deHerramienta = (id) => {
  const x = HERRAMIENTAS.find((e) => e.id === id);
  return entrada(x.id, x.nombre, x.icono, rutaDeHerramienta(x.id));
};

export const INICIO = entrada('inicio', M.inicio, 'casa', RUTA_INICIO);

export const GRUPOS = [
  {
    id: 'aprender', nombre: M.aprender,
    // la aventura se llama 'mapa' desde siempre (la barra y las pruebas la buscan así)
    entradas: ZONAS.map((z) => entrada(z.id === 'aventura' ? 'mapa' : z.id, z.nombre, z.icono, rutaDeZona(z.id))),
  },
  { id: 'jugar', nombre: M.jugar, destacado: true, entradas: [entrada('primos', TEXTOS_PRIMOS.nav, 'primos', RUTA_PRIMOS), deHerramienta('tablero')] },
  { id: 'herramientas', nombre: M.herramientas, entradas: ['reloj', 'chuleta', 'lichess'].map(deHerramienta) },
];

export const TODAS = [INICIO, ...GRUPOS.flatMap((g) => g.entradas)];
