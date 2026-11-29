// Las herramientas de la barra de arriba. Cada una es una pantalla propia (#/herramienta/<id>) que se carga al abrirla.
// `cargar` devuelve un módulo con `mostrar(app)` → { destruir() }.

export const HERRAMIENTAS = [
  { id: 'tablero', nombre: 'Tablero', icono: 'tablero', cargar: () => import('./tablero-libre.js') },
  { id: 'reloj', nombre: 'Reloj', icono: 'reloj', cargar: () => import('./reloj.js') },
  { id: 'chuleta', nombre: 'Chuleta', icono: 'libro', cargar: () => import('./chuleta.js') },
  { id: 'lichess', nombre: 'Lichess', icono: 'externo', cargar: () => import('./lichess.js') },
];

export const herramientaPorId = (id) => HERRAMIENTAS.find((x) => x.id === id) ?? null;
export const rutaDeHerramienta = (id) => `#/herramienta/${id}`;
