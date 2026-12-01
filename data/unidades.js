// El mapa de aventura: las unidades agrupadas en archipiélagos ("zonas"). El contenido de cada una vive
// en data/lecciones/<id>.js y solo se carga cuando el jugador entra.
// `icono`: id de icono SVG (js/ui/iconos.js) o código de pieza ('wr' = torre blanca).
// `disponible`: false mientras la lección no esté escrita (se muestra "Pronto").
// `numero`: puesto dentro de su zona (1, 2, 3...). `accesorio`: regalo para Capi (solo la zona de aventura).

// `libre`: todas sus islas están abiertas desde el principio. `saludo`: lo que dice Capi al llegar (la aventura usa el saludo normal del mapa).
// `requiere`: unidad que debe tener al menos 1 estrella para abrir la primera isla de la zona. `rangoEjercicios`: [mínimo, máximo] que exige el validador.
export const ZONAS = [
  { id: 'aventura', nombre: 'Aventura', icono: 'cohete', libre: false, rangoEjercicios: [8, 15], etiqueta: (n) => `Unidad ${n}` },
  {
    id: 'superaventura', nombre: 'Superaventura', icono: 'estrella', libre: false, requiere: 'u15', rangoEjercicios: [5, 12], etiqueta: (n) => `Superaventura ${n}`,
    saludo: 'Aquí ya no basta con mover piezas: hay que hacer planes. ¡Vamos, que tú puedes!',
  },
  { id: 'tacticas', nombre: 'Tácticas', icono: 'rayo', libre: true, etiqueta: (n) => `Táctica ${n}`, saludo: 'Aquí se afilan los ojos: cada isla es un truco. Elige la que quieras.' },
  { id: 'aperturas', nombre: 'Aperturas', icono: 'libro', libre: true, etiqueta: (n) => `Apertura ${n}`, saludo: 'Aperturas para empezar con buen pie. ¿Con cuál empezamos?' },
  { id: 'clasicas', nombre: 'Clásicas', icono: 'trofeo', libre: true, etiqueta: (n) => `Partida ${n}`, saludo: 'Cien partidas famosas. Yo te las explico y tú las juegas de memoria.' },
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

// Cada isla: una idea de estrategia o táctica avanzada, explicada con un ejemplo de una partida real (ver tools/guia-autores.md).
const SUPERAVENTURA = [
  { id: 's01', titulo: 'Controla el centro', icono: 'tablero' },
  { id: 's02', titulo: 'Desarrolla rápido', icono: 'cohete' },
  { id: 's03', titulo: 'Rey a salvo', icono: 'wk' },
  { id: 's04', titulo: 'Casillas débiles', icono: 'alerta' },
  { id: 's05', titulo: 'Piezas activas', icono: 'rayo' },
  { id: 's06', titulo: 'Alfil bueno, alfil malo', icono: 'wb' },
  { id: 's07', titulo: 'El caballo avanzado', icono: 'wn' },
  { id: 's08', titulo: 'Caballo contra alfil', icono: 'balanza' },
  { id: 's09', titulo: 'El peón aislado', icono: 'wp' },
  { id: 's10', titulo: 'Peones doblados', icono: 'bp' },
  { id: 's11', titulo: 'El peón retrasado', icono: 'ojo' },
  { id: 's12', titulo: 'Peones colgantes', icono: 'bp' },
  { id: 's13', titulo: 'Cadenas de peones', icono: 'wp' },
  { id: 's14', titulo: 'Romper el centro', icono: 'magia' },
  { id: 's15', titulo: 'Ataque de minoría', icono: 'rayo' },
  { id: 's16', titulo: 'Mayoría de peones', icono: 'balanza' },
  { id: 's17', titulo: 'El peón pasado', icono: 'wp' },
  { id: 's18', titulo: 'Pasado y protegido', icono: 'check' },
  { id: 's19', titulo: 'Columna abierta', icono: 'wr' },
  { id: 's20', titulo: 'Torre en séptima', icono: 'wr' },
  { id: 's21', titulo: 'Torres unidas', icono: 'wr' },
  { id: 's22', titulo: 'La pareja de alfiles', icono: 'wb' },
  { id: 's23', titulo: 'Alfiles de otro color', icono: 'wb' },
  { id: 's24', titulo: 'Cuándo cambiar piezas', icono: 'voltear' },
  { id: 's25', titulo: 'Quita al defensor', icono: 'mate' },
  { id: 's26', titulo: 'Ventaja de espacio', icono: 'tablero' },
  { id: 's27', titulo: 'Dos debilidades', icono: 'alerta' },
  { id: 's28', titulo: 'Cambia de flanco', icono: 'flecha-der' },
  { id: 's29', titulo: 'Profilaxis', icono: 'ojo' },
  { id: 's30', titulo: 'Ataque al rey enrocado', icono: 'wq' },
  { id: 's31', titulo: 'Enroques opuestos', icono: 'fuego' },
  { id: 's32', titulo: 'Sacrificio posicional', icono: 'magia' },
  { id: 's33', titulo: 'La iniciativa', icono: 'rayo' },
  { id: 's34', titulo: 'Frena su ruptura', icono: 'candado' },
  { id: 's35', titulo: 'Rey activo', icono: 'wk' },
  { id: 's36', titulo: 'La oposición', icono: 'tablas' },
  { id: 's37', titulo: 'Torre tras el peón pasado', icono: 'wr' },
  { id: 's38', titulo: 'Torre activa', icono: 'wr' },
  { id: 's39', titulo: 'Convierte tu ventaja', icono: 'trofeo' },
  { id: 's40', titulo: 'La gran estrategia', icono: 'trofeo' },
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
  { id: 'c21', titulo: 'Bourdonnais – McDonnell' },
  { id: 'c22', titulo: 'Paulsen – Morphy' },
  { id: 'c23', titulo: 'Morphy – Anderssen' },
  { id: 'c24', titulo: 'Morphy – Harrwitz' },
  { id: 'c25', titulo: 'Steinitz – Anderssen' },
  { id: 'c26', titulo: 'Zukertort – Blackburne' },
  { id: 'c27', titulo: 'Steinitz – Blackburne' },
  { id: 'c28', titulo: 'Chigorin – Steinitz' },
  { id: 'c29', titulo: 'Steinitz – Chigorin' },
  { id: 'c30', titulo: 'Lasker – Steinitz' },
  { id: 'c31', titulo: 'Pillsbury – Tarrasch' },
  { id: 'c32', titulo: 'Pillsbury – Lasker' },
  { id: 'c33', titulo: 'Marshall – Lasker' },
  { id: 'c34', titulo: 'Rubinstein – Salwe' },
  { id: 'c35', titulo: 'Capablanca – Marshall (1909)' },
  { id: 'c36', titulo: 'Rubinstein – Lasker' },
  { id: 'c37', titulo: 'Schlechter – Lasker' },
  { id: 'c38', titulo: 'Capablanca – Janowski' },
  { id: 'c39', titulo: 'Lasker – Capablanca' },
  { id: 'c40', titulo: 'Alekhine – Tarrasch' },
  { id: 'c41', titulo: 'Capablanca – Marshall (1918)' },
  { id: 'c42', titulo: 'Capablanca – Lasker' },
  { id: 'c43', titulo: 'Alekhine – Yates' },
  { id: 'c44', titulo: 'Sämisch – Nimzowitsch' },
  { id: 'c45', titulo: 'Grünfeld – Alekhine' },
  { id: 'c46', titulo: 'Alekhine – Colle' },
  { id: 'c47', titulo: 'Réti – Alekhine' },
  { id: 'c48', titulo: 'Capablanca – Spielmann' },
  { id: 'c49', titulo: 'Capablanca – Alekhine' },
  { id: 'c50', titulo: 'Nimzowitsch – Marshall' },
  { id: 'c51', titulo: 'Nimzowitsch – Capablanca' },
  { id: 'c52', titulo: 'Alekhine – Bogoljubov' },
  { id: 'c53', titulo: 'Flohr – Botvinnik' },
  { id: 'c54', titulo: 'Euwe – Alekhine' },
  { id: 'c55', titulo: 'Alekhine – Marshall' },
  { id: 'c56', titulo: 'Botvinnik – Capablanca (1936)' },
  { id: 'c57', titulo: 'Alekhine – Euwe' },
  { id: 'c58', titulo: 'Keres – Alekhine' },
  { id: 'c59', titulo: 'Botvinnik – Keres' },
  { id: 'c60', titulo: 'Bronstein – Keres' },
  // TEMPORAL: c61 a c100 (se escriben por lotes; los títulos reales reemplazan estos y se marcan disponibles).
  ...Array.from({ length: 40 }, (_, i) => ({ id: `c${61 + i}`, titulo: `Clásica ${61 + i}`, disponible: false })),
].map((u) => ({ ...u, icono: 'trofeo' }));

// Cada unidad tiene su archivo en data/lecciones/<id>.js. Una unidad a medias se marca con `disponible: false` y sale como "Pronto".
const numerar = (zona, lista) => lista.map((u, i) => ({ disponible: true, ...u, zona, numero: i + 1 }));

export const UNIDADES = [
  ...numerar('aventura', AVENTURA),
  ...numerar('superaventura', SUPERAVENTURA),
  ...numerar('tacticas', TACTICAS),
  ...numerar('aperturas', APERTURAS),
  ...numerar('clasicas', CLASICAS),
];

export const unidadPorId = (id) => UNIDADES.find((u) => u.id === id);
export const zonaPorId = (id) => ZONAS.find((z) => z.id === id);
export const unidadesDeZona = (zona) => UNIDADES.filter((u) => u.zona === zona);
