// Textos de las líneas (aperturas y partidas clásicas): ver la partida y jugarla de memoria.
// Cuando el jugador se sale de la línea, Capi no regaña: da un empujoncito y, si hace falta, enseña la jugada.

export const TEXTOS_LINEA = {
  ver: 'Mira',
  deMemoria: 'De memoria',
  deMemoriaAria: 'Jugar esta línea de memoria',
  voltear: 'Voltear',
  volverAVer: 'Salir',
  volverALaPartida: 'Volver a la línea',
  pista: 'Pista',
  muestrame: 'Muéstrame',
  notacionAria: 'Jugadas hasta ahora',
  sinJugadas: 'Aquí empieza todo.',
  empezarMemoria: (lado) => `Tú llevas las ${lado === 'w' ? 'blancas' : 'negras'}. Juega la línea de memoria.`,
  ilegal: 'Esa jugada no se puede. Prueba con otra.',
  otraJugada: [
    'Esa jugada es legal, pero no es la de la línea. Prueba otra.',
    'Casi. Esa no es la jugada que buscamos.',
    'Buena idea, pero la línea sigue otro camino.',
  ],
  pistaPieza: 'Mira esta pieza. Ella tiene la jugada.',
  pistaFlecha: 'Esta flecha muestra la jugada. Repítela tú.',
  terminada: (estrellas) => (estrellas === 3
    ? '¡Línea memorizada, sin una duda!'
    : estrellas === 2 ? '¡Línea completada! Con un poco de práctica sale perfecta.'
      : '¡Línea completada con ayuda! Repítela y verás cómo mejora.'),
  salirPregunta: '¿Salimos de la práctica? Puedes volver cuando quieras.',
  ayudaOfrecida: '¿Una pista o prefieres que te muestre la jugada?',
};
