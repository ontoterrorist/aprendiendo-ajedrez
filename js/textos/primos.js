// Textos de la pantalla de los primos de Capi. Cálidos y sin castigo: nunca "perdiste", nunca "mal".
// Los diálogos de cada primo (lo que dice en la partida) están aparte, en data/primos/<id>.js.

const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

export const TEXTOS_PRIMOS = {
  nav: 'Primos',
  titulo: 'Los primos de Capi',
  saludoPipo: 'Mis primos quieren jugar contigo. Cada uno juega a su manera. ¡Elige uno!',
  saludoVacio: 'Mis primos están esperando. Se desbloquean al terminar islas. ¡Tú puedes!',
  tarjetaAria: (nombre, elo, record) => `${nombre}, nivel ${elo}. ${record}`,
  tarjetaBloqueadaAria: (condicion) => `Primo bloqueado. ${condicion}`,
  bloqueado: 'Bloqueado',
  elo: (elo) => `Nivel ${elo}`,
  record: ({ ganadas = 0, tablas = 0, perdidas = 0 } = {}) =>
    (ganadas + tablas + perdidas === 0 ? 'Aún no han jugado' : `${plural(ganadas, 'victoria', 'victorias')} · ${plural(tablas, 'empate', 'empates')}`),
  estilo: { natural: 'Juega natural', dinamico: 'Le gusta atacar', posicional: 'Construye con calma' },

  // por qué sigue bloqueado: se ve en la tarjeta, así el niño sabe qué hacer
  desbloqueoUnidad: (etiqueta, titulo) => `Termina ${etiqueta}: ${titulo}`,
  desbloqueoTacticas: (n) => `Junta ${plural(n, 'estrella', 'estrellas')} en Tácticas`,
  desbloqueoVictoria: (nombre) => `Y gánale a ${nombre}`,
  unidadGenerica: 'una isla',

  // celebración al desbloquear
  quiereJugar: (nombre) => `¡${nombre} quiere jugar contigo!`,
  nuevoPrimo: 'Primo nuevo',
  homenaje: (nombre, quien) => `${nombre} se llama así por ${quien}.`,
  avisoMapa: (nombres) => (nombres.length === 1 ? `¡${nombres[0]} quiere jugar contigo! Búscalo en Primos.` : `¡${nombres.length} primos quieren jugar contigo! Búscalos en Primos.`),
  verPrimos: 'Ver primos',
  seguir: 'Seguir',

  // antes de la partida
  elegirColor: (nombre) => `¿Con qué color juegas contra ${nombre}?`,
  blancas: 'Blancas',
  negras: 'Negras',
  blancasAria: 'Jugar con las blancas, empiezas tú',
  negrasAria: 'Jugar con las negras, empieza tu primo',
  volver: 'Volver',
  jugando: (nombre, color) => `Juegas con ${color === 'w' ? 'las blancas' : 'las negras'} contra ${nombre}.`,

  // descarga de Maia
  descargaTitulo: 'Un archivo grande, una sola vez',
  descargaAviso: (mb) => `Para jugar con tus primos hay que bajar unos ${mb} MB. Es mejor hacerlo con wifi. Después ya no hace falta internet.`,
  descargar: 'Descargar',
  modoAhorro: 'Jugar en modo ahorro',
  ahoraNo: 'Ahora no',
  descargando: 'Descargando a tus primos...',
  progreso: (pct) => `${pct} %`,
  progresoAria: (pct) => `Descargado ${pct} por ciento`,
  descargaFallo: 'No se pudo descargar. ¿Hay internet? Pídele ayuda a un adulto. También puedes jugar en modo ahorro.',
  pensandoMotor: 'Despertando a tu primo...',
  motorFallo: 'No pude despertar a tu primo. Prueba otra vez, o juega en modo ahorro.',
  sinModoAhorro: 'El modo ahorro todavía no está listo en este aparato. Cuando tengas wifi puedes descargar a tus primos.',
  preparando: 'Un momentito, estoy despertando a mis primos...',
  recargando: 'Voy a recargar un momento para que mis primos puedan jugar. ¡Ya vuelvo!',

  // en la partida
  pista: 'Pista',
  terminar: 'Terminar',
  otraVez: (nombre) => `Revancha con ${nombre}`,
  otroPrimo: 'Otro primo',
  juezNo: 'Sin comentarios de jugadas en este aparato.',
  modoAhorroEnCurso: 'Modo ahorro: tu primo juega con menos fuerza.',
};
