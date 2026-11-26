// El mapa de aventura: las 15 unidades en orden. El contenido de cada una vive
// en data/lecciones/uNN.js y solo se carga cuando el niño entra.
// `icono`: id de icono SVG (js/ui/iconos.js) o código de pieza ('wr' = torre blanca).
// `disponible`: false mientras la lección no esté escrita (se muestra "Pronto").

export const UNIDADES = [
  { numero: 1, id: 'u01', titulo: 'El tablero', icono: 'tablero', accesorio: { id: 'gorra', nombre: 'Gorra de explorador' }, disponible: true },
  { numero: 2, id: 'u02', titulo: 'La torre', icono: 'wr', accesorio: { id: 'sombrero', nombre: 'Sombrero de copa' }, disponible: true },
  { numero: 3, id: 'u03', titulo: 'El alfil', icono: 'wb', accesorio: { id: 'capa', nombre: 'Capa mágica' }, disponible: false },
  { numero: 4, id: 'u04', titulo: 'La dama', icono: 'wq', accesorio: { id: 'corona', nombre: 'Corona brillante' }, disponible: false },
  { numero: 5, id: 'u05', titulo: 'El rey', icono: 'wk', accesorio: { id: 'escudo', nombre: 'Escudo real' }, disponible: false },
  { numero: 6, id: 'u06', titulo: 'El caballo', icono: 'wn', accesorio: { id: 'casco', nombre: 'Casco de caballero' }, disponible: false },
  { numero: 7, id: 'u07', titulo: 'El peón', icono: 'wp', accesorio: { id: 'botas', nombre: 'Botas veloces' }, disponible: false },
  { numero: 8, id: 'u08', titulo: 'Capturar y valor', icono: 'balanza', accesorio: { id: 'gafas', nombre: 'Gafas de sabio' }, disponible: false },
  { numero: 9, id: 'u09', titulo: 'Jaque', icono: 'alerta', accesorio: { id: 'antorcha', nombre: 'Antorcha' }, disponible: false },
  { numero: 10, id: 'u10', titulo: 'Jaque mate', icono: 'mate', accesorio: { id: 'espada', nombre: 'Espada de madera' }, disponible: false },
  { numero: 11, id: 'u11', titulo: 'Ahogado y tablas', icono: 'tablas', accesorio: { id: 'banderin', nombre: 'Banderín' }, disponible: false },
  { numero: 12, id: 'u12', titulo: 'Jugadas especiales', icono: 'magia', accesorio: { id: 'varita', nombre: 'Varita de mago' }, disponible: false },
  { numero: 13, id: 'u13', titulo: 'Empezar la partida', icono: 'cohete', accesorio: { id: 'mochila', nombre: 'Mochila aventurera' }, disponible: false },
  { numero: 14, id: 'u14', titulo: 'Primeras tácticas', icono: 'rayo', accesorio: { id: 'antifaz', nombre: 'Antifaz de héroe' }, disponible: false },
  { numero: 15, id: 'u15', titulo: 'La gran partida', icono: 'trofeo', accesorio: { id: 'trono', nombre: 'Trono dorado' }, disponible: false },
];

export const unidadPorId = (id) => UNIDADES.find((u) => u.id === id);
