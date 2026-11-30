// Textos de la gran partida. Cálidos y sin castigo: si gana Capi, "Capi ganó esta vez", nunca "perdiste".

export const TEXTOS_PARTIDA = {
  elige: 'Elige cómo juega Capi',
  nivelAria: (nombre, estrellas) => `${nombre}. ${estrellas === 0 ? 'Todavía sin estrellas' : estrellas === 1 ? '1 estrella' : `${estrellas} estrellas`}.`,
  jugando: (nombre) => `Tú llevas las blancas. Juegas contra ${nombre}.`,
  pistaPieza: 'Mira esta pieza. ¿A dónde la llevarás?',
  pistaFlecha: 'Mira la flecha. Es una idea, tú decides.',
  terminar: 'Terminar',
  terminarPregunta: '¿Terminamos la partida? No pasa nada, luego hacemos otra.',
  terminarSi: 'Sí, terminar',
  terminarNo: 'Seguir jugando',
  jaque: '¡Jaque! Mueve el rey, tapa el jaque o captura la pieza.',
  pensando: 'Capi piensa...',
  gana: '¡Jaque mate! ¡Le ganaste a Capi!',
  ganaConPistas: '¡Jaque mate! ¡Ganaste! Con una ayudita, pero ganaste.',
  pierde: 'Capi ganó esta vez. ¡Jugaste muy bien! ¿Revancha?',
  rendida: 'No pasa nada. Cuando quieras, hacemos otra partida.',
  tablas: 'Tablas: nadie ganó. ¡Buen trabajo!',
  ahogado: 'Es ahogado: el rey no puede moverse pero no hay jaque. Eso son tablas.',
  otraPartida: 'Otra partida',
  bloqueado: 'Primero juega una partida con Capi. Cuando acabe, seguimos.',
  ayudaOfrecida: '¿Quieres una pista o terminar la partida?',
};
