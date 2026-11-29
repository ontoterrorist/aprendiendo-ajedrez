// El mapa de aventura: las unidades agrupadas en archipiélagos ("zonas"). El contenido de cada una vive
// en data/lecciones/<id>.js y solo se carga cuando el jugador entra.
// `icono`: id de icono SVG (js/ui/iconos.js) o código de pieza ('wr' = torre blanca).
// `disponible`: false mientras la lección no esté escrita (se muestra "Pronto").
// `numero`: puesto dentro de su zona (1, 2, 3...). `accesorio`: regalo para Pipo (solo la zona de aventura).

// `libre`: todas sus islas están abiertas desde el principio. `saludo`: lo que dice Pipo al llegar (la aventura usa el saludo normal del mapa).
export const ZONAS = [
  { id: 'aventura', nombre: 'Aventura', icono: 'cohete', libre: false, etiqueta: (n) => `Unidad ${n}` },
  { id: 'tacticas', nombre: 'Tácticas', icono: 'rayo', libre: true, etiqueta: (n) => `Táctica ${n}`, saludo: 'Aquí se afilan los ojos: cada isla es un truco. Elige la que quieras.' },
  { id: 'aperturas', nombre: 'Aperturas', icono: 'libro', libre: true, etiqueta: (n) => `Apertura ${n}`, saludo: 'Aperturas para empezar con buen pie. ¿Con cuál empezamos?' },
  { id: 'clasicas', nombre: 'Clásicas', icono: 'trofeo', libre: true, etiqueta: (n) => `Partida ${n}`, saludo: 'Veinte partidas famosas. Yo te las explico y tú las juegas de memoria.' },
];

const AVENTURA = [
  { id: 'u01', titulo: 'El tablero', icono: 'tablero', accesorio: { id: 'gorra', nombre: 'Gorra de explorador' } },
  { id: 'u02', titulo: 'La torre', icono: 'wr', accesorio: { id: 'sombrero', nombre: 'Sombrero de copa' } },
  { id: 'u03', titulo: 'El alfil', icono: 'wb', accesorio: { id: 'capa', nombre: 'Capa mágica' } },
  { id: 'u04', titulo: 'La dama', icono: 'wq', accesorio: { id: 'corona', nombre: 'Corona brillante' } },
  { id: 'u05', titulo: 'El rey', icono: 'wk', accesorio: { id: 'escudo', nombre: 'Escudo real' } },
  { id: 'u06', titulo: 'El caballo', icono: 'wn', accesorio: { id: 'casco', nombre: 'Casco de caballero' } },
  { id: 'u07', titulo: 'El peón', icono: 'wp', accesorio: { id: 'botas', nombre: 'Botas veloces' } },
  { id: 'u08', titulo: 'Capturar y valor', icono: 'balanza', accesorio: { id: 'gafas', nombre: 'Gafas de sabio' } },
  { id: 'u09', titulo: 'Jaque', icono: 'alerta', accesorio: { id: 'antorcha', nombre: 'Antorcha' } },
  { id: 'u10', titulo: 'Jaque mate', icono: 'mate', accesorio: { id: 'espada', nombre: 'Espada de madera' } },
  { id: 'u11', titulo: 'Ahogado y tablas', icono: 'tablas', accesorio: { id: 'banderin', nombre: 'Banderín' } },
  { id: 'u12', titulo: 'Jugadas especiales', icono: 'magia', accesorio: { id: 'varita', nombre: 'Varita de mago' } },
  { id: 'u13', titulo: 'Empezar la partida', icono: 'cohete', accesorio: { id: 'mochila', nombre: 'Mochila aventurera' } },
  { id: 'u14', titulo: 'Primeras tácticas', icono: 'rayo', accesorio: { id: 'antifaz', nombre: 'Antifaz de héroe' } },
  { id: 'u15', titulo: 'La gran partida', icono: 'trofeo', accesorio: { id: 'trono', nombre: 'Trono dorado' } },
].map((u) => ({ ...u, disponible: true }));

const TACTICAS = [
  { id: 't01', titulo: 'Clavadas', icono: 'wb' },
  { id: 't02', titulo: 'Horquillas', icono: 'wn' },
  { id: 't03', titulo: 'Enfilada y rayos X', icono: 'wr' },
  { id: 't04', titulo: 'Descubiertas', icono: 'magia' },
  { id: 't05', titulo: 'Mate del pasillo', icono: 'mate' },
  { id: 't06', titulo: 'Desviar y atraer', icono: 'balanza' },
];

const APERTURAS = [
  { id: 'a01', titulo: 'La Italiana', icono: 'wb' },
  { id: 'a02', titulo: 'Gambito Escocés', icono: 'wp' },
  { id: 'a03', titulo: 'Negras con 1…e5 (I)', icono: 'bp' },
  { id: 'a04', titulo: 'Negras con 1…e5 (II)', icono: 'bn' },
];

const CLASICAS = [
  { id: 'c01', titulo: 'Légal – Saint Brie' },
  { id: 'c02', titulo: 'La Ópera de Morphy' },
  { id: 'c03', titulo: 'La Inmortal' },
  { id: 'c04', titulo: 'La Siempreviva' },
  { id: 'c05', titulo: 'Lasker – Bauer' },
  { id: 'c06', titulo: 'Steinitz – von Bardeleben' },
  { id: 'c07', titulo: 'Rotlewi – Rubinstein' },
  { id: 'c08', titulo: 'Réti – Tartakower' },
  { id: 'c09', titulo: 'Lasker – Thomas' },
  { id: 'c10', titulo: 'Levitsky – Marshall' },
  { id: 'c11', titulo: 'Capablanca – Tartakower' },
  { id: 'c12', titulo: 'Alekhine – Nimzowitsch' },
  { id: 'c13', titulo: 'Botvinnik – Capablanca' },
  { id: 'c14', titulo: 'Byrne – Fischer' },
  { id: 'c15', titulo: 'Fischer – Spassky' },
  { id: 'c16', titulo: 'Spassky – Bronstein' },
  { id: 'c17', titulo: 'Kasparov – Topalov' },
  { id: 'c18', titulo: 'Kasparov – Deep Blue' },
  { id: 'c19', titulo: 'Short – Timman' },
  { id: 'c20', titulo: 'Carlsen – Anand' },
].map((u) => ({ ...u, icono: 'trofeo' }));

// Cada unidad tiene su archivo en data/lecciones/<id>.js. Una unidad a medias se marca con `disponible: false` y sale como "Pronto".
const numerar = (zona, lista) => lista.map((u, i) => ({ disponible: true, ...u, zona, numero: i + 1 }));

export const UNIDADES = [
  ...numerar('aventura', AVENTURA),
  ...numerar('tacticas', TACTICAS),
  ...numerar('aperturas', APERTURAS),
  ...numerar('clasicas', CLASICAS),
];

export const unidadPorId = (id) => UNIDADES.find((u) => u.id === id);
export const zonaPorId = (id) => ZONAS.find((z) => z.id === id);
export const unidadesDeZona = (zona) => UNIDADES.filter((u) => u.zona === zona);
