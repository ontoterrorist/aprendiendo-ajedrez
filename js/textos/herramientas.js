// Textos de la barra de herramientas (tablero libre, reloj, chuleta y enlaces a Lichess).

export const TEXTOS_HERRAMIENTAS = {
  // tablero libre
  saludoTablero: 'Este tablero es todo tuyo: mueve los dos colores, deshaz, carga un FEN o un PGN.',
  turnoBlancas: 'Mueven las blancas.',
  turnoNegras: 'Mueven las negras.',
  jaque: '¡Jaque!',
  mate: (ganan) => `Jaque mate: ganan las ${ganan}.`,
  ahogado: 'Rey ahogado: tablas.',
  tablas: 'Tablas.',
  notacionAria: 'Jugadas de la partida',
  sinJugadas: 'Todavía no hay jugadas.',
  deshacer: 'Deshacer',
  rehacer: 'Rehacer',
  voltear: 'Voltear',
  reiniciar: 'Reiniciar',
  cargar: 'Cargar',
  cargarPista: 'Pega aquí un FEN o un PGN',
  cargarAria: 'Texto de un FEN o un PGN',
  cargarOk: 'Cargar',
  cargarNo: 'No pude leer eso. Prueba con un FEN o un PGN completo (con los números de jugada).',
  cargado: '¡Listo! Ya está en el tablero.',
  cerrar: 'Cerrar',
  copiarFen: 'Copiar FEN',
  copiarPgn: 'Copiar PGN',
  etiquetaFen: 'FEN',
  etiquetaPgn: 'PGN',
  copiadoFen: 'FEN copiado.',
  copiadoPgn: 'PGN copiado.',
  copiarNo: 'Tu navegador no me dejó copiar. Prueba de nuevo.',
  lichess: 'Analizar en Lichess',

  // reloj
  saludoReloj: 'Elige el ritmo y toca tu lado para pasar el turno.',
  ritmo: 'Ritmo de juego',
  pausar: 'Pausa',
  seguir: 'Seguir',
  reiniciarReloj: 'Reiniciar',
  girar: 'Girar',
  blancas: 'Blancas',
  negras: 'Negras',
  sinTiempo: (color) => `Se acabó el tiempo de las ${color}.`,

  // chuleta
  saludoChuleta: 'Mi chuleta de bolsillo. Mírala antes de jugar.',

  // lichess
  saludoLichess: 'Lichess es gratis y no tiene anuncios. Estos enlaces se abren en otra pestaña.',
};
