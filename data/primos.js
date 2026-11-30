// Los primos de Capi: fichas (datos puros). Los diálogos de cada uno están en data/primos/<id>.js y se cargan al jugar.
//   elo:         el Elo de Maia-3 con el que juega.
//   estilo:      'natural' (como juega Maia) | 'dinamico' (ataca) | 'posicional' (construye). Ver js/motor/estilos.js.
//   temperatura: por debajo de 1 juega más seguro, por encima más suelto (un toque de carácter, no de fuerza).
//   paleta:      `acento` es el color de su tarjeta (se lee bien sobre el tema oscuro); la bufanda y el accesorio están en el arte.
//   homenaje:    de quién viene el nombre: `apellido` del jugador real (el nombre es una variación amistosa de él) y `quien`, la frase para niños.
//   desbloqueo:  { unidad } al completar esa unidad · { tacticas: n } al sumar n estrellas en Tácticas (cada isla da hasta 3, así que
//                el máximo es 18) · { victoriaSobre: id } además, haberle ganado a ese primo.

export const PRIMOS = [
  { id: 'pupi', nombre: 'Gomi', genero: 'f', elo: 800, estilo: 'natural', temperatura: 1.1, personalidad: 'Extrovertida y risueña: todo la entusiasma.',
    paleta: { acento: '#ffd23d' }, rasgos: ['extrovertida', 'coletas'], homenaje: { apellido: 'Gómez', quien: 'Javiera Gómez, ajedrecista de Chile' }, desbloqueo: { unidad: 'u10' } },
  { id: 'pepo', nombre: 'Morovi', genero: 'm', elo: 900, estilo: 'natural', temperatura: 1.1, personalidad: 'Dormilón y despistado: sueña con siestas.',
    paleta: { acento: '#7fa8e6' }, rasgos: ['dormilón', 'gorro de dormir'], homenaje: { apellido: 'Morovic', quien: 'Iván Morovic, gran maestro de Chile' }, desbloqueo: { unidad: 'u14' } },
  { id: 'pipa', nombre: 'Menchi', genero: 'f', elo: 1000, estilo: 'natural', temperatura: 1, personalidad: 'Artista soñadora: ve colores en el tablero.',
    paleta: { acento: '#35c9b5' }, rasgos: ['artista', 'boina'], homenaje: { apellido: 'Menchik', quien: 'Vera Menchik, la primera campeona mundial de ajedrez' }, desbloqueo: { unidad: 't01' } },
  { id: 'pipon', nombre: 'Fischi', genero: 'm', elo: 1100, estilo: 'natural', temperatura: 1, personalidad: 'Deportista musculoso: todo es entrenamiento.',
    paleta: { acento: '#ff8a2b' }, rasgos: ['deportista', 'cinta en la frente'], homenaje: { apellido: 'Fischer', quien: 'Bobby Fischer, campeón del mundo en 1972' }, desbloqueo: { unidad: 't02' } },
  { id: 'pipina', nombre: 'Muzi', genero: 'f', elo: 1200, estilo: 'natural', temperatura: 1, personalidad: 'Científica nerd: cada partida es un experimento.',
    paleta: { acento: '#5ed3b0' }, rasgos: ['nerd', 'lentes'], homenaje: { apellido: 'Muzychuk', quien: 'las hermanas Anna y Mariya Muzychuk, campeonas del mundo' }, desbloqueo: { unidad: 't03' } },
  { id: 'popo', nombre: 'Henri', genero: 'm', elo: 1300, estilo: 'natural', temperatura: 0.9, personalidad: 'Tímido y tierno: habla bajito y juega con calma.',
    paleta: { acento: '#9fb4c8' }, rasgos: ['introvertido', 'gorro de lana'], homenaje: { apellido: 'Henríquez', quien: 'Cristóbal Henríquez, ajedrecista de Chile' }, desbloqueo: { unidad: 't04' } },
  { id: 'pepa', nombre: 'Marinita', genero: 'f', elo: 1400, estilo: 'natural', temperatura: 1, personalidad: 'Capitana del equipo: juego limpio y buen partido.',
    paleta: { acento: '#7f9cf5' }, rasgos: ['capitana', 'gorra con escudo'], homenaje: { apellido: 'Marinello', quien: 'Beatriz Marinello, ajedrecista de Chile' }, desbloqueo: { unidad: 't05' } },
  { id: 'pipolo', nombre: 'Talito', genero: 'm', elo: 1500, estilo: 'natural', temperatura: 1.1, personalidad: 'Bromista: chistes, y se ríe de sí mismo.',
    paleta: { acento: '#ff5e6c' }, rasgos: ['bromista', 'gorro de bufón'], homenaje: { apellido: 'Tal', quien: 'Mijaíl Tal, el mago de Riga' }, desbloqueo: { unidad: 't06' } },
  { id: 'pipita', nombre: 'Polgi', genero: 'f', elo: 1600, estilo: 'dinamico', temperatura: 1, personalidad: 'Aventurera: cada partida es una expedición al ataque.',
    paleta: { acento: '#e0a526' }, rasgos: ['aventurera', 'sombrero de explorador'], homenaje: { apellido: 'Polgár', quien: 'Judit Polgár, la mejor ajedrecista de la historia' }, desbloqueo: { tacticas: 12 } },
  { id: 'pipote', nombre: 'Karpi', genero: 'm', elo: 1700, estilo: 'posicional', temperatura: 0.9, personalidad: 'Jardinero paciente: planta semillas y espera.',
    paleta: { acento: '#6fcf4a' }, rasgos: ['jardinero', 'sombrero de paja'], homenaje: { apellido: 'Karpov', quien: 'Anatoli Karpov, campeón del mundo' }, desbloqueo: { tacticas: 14 } },
  { id: 'pipeta', nombre: 'Arbuni', genero: 'f', elo: 1800, estilo: 'dinamico', temperatura: 1, personalidad: 'Piloto de carreras: velocidad y ataque.',
    paleta: { acento: '#cfe3f7' }, rasgos: ['piloto', 'gafas de aviadora'], homenaje: { apellido: 'Arbunic', quien: 'Giovanna Arbunic, ajedrecista de Chile' }, desbloqueo: { tacticas: 16 } },
  { id: 'pipin', nombre: 'Vasqui', genero: 'm', elo: 1900, estilo: 'posicional', temperatura: 0.9, personalidad: 'Arquitecto perfeccionista: planos y cimientos.',
    paleta: { acento: '#7fb0e8' }, rasgos: ['arquitecto', 'casco de obra'], homenaje: { apellido: 'Vásquez', quien: 'Rodrigo Vásquez, gran maestro de Chile' }, desbloqueo: { tacticas: 18 } },
  { id: 'pipolina', nombre: 'Gapri', genero: 'f', elo: 2000, estilo: 'dinamico', temperatura: 1, personalidad: 'Campeona teatral: cada partida es una gran obra.',
    paleta: { acento: '#b07af0' }, rasgos: ['campeona', 'corona y pluma'], homenaje: { apellido: 'Gaprindashvili', quien: 'Nona Gaprindashvili, la primera mujer gran maestra' }, desbloqueo: { tacticas: 18, victoriaSobre: 'pipin' } },
];

/** El nombre de la guía (Capi) viene de Capablanca. Su id interno sigue siendo 'pipo' (archivos de arte y claves guardadas). */
export const HOMENAJE_GUIA = { nombre: 'Capi', apellido: 'Capablanca', quien: 'José Raúl Capablanca, campeón del mundo de Cuba' };

export const primoPorId = (id) => PRIMOS.find((p) => p.id === id) ?? null;

/** Las cuatro caras de un primo, para el avatar (mismos estados que Capi: reposo, contento, sorprendido, pensando). */
export const rutaDeCara = (id, cara) => new URL(`../assets/primos/${id}-${cara}.png`, import.meta.url).href;

/** Los diálogos de un primo ({ saludo: [...], jaque: [...], ... }); se cargan solo al necesitarlos. */
export async function cargarDialogos(id) {
  if (!primoPorId(id)) throw new Error(`Primo desconocido: ${id}`);
  return (await import(`./primos/${id}.js`)).DIALOGOS;
}
