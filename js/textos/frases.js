// Frases de Capi. Cortas, cálidas y sin castigo: nunca "mal" ni "incorrecto".
// Cada estado del avatar tiene al menos 15 frases para no repetirse.

export const FRASES = {
  reposo: [
    'Aquí estoy, listo para jugar.', '¡Qué buen día para el ajedrez!', 'Soy Capi, el caballito saltarín.',
    '¿Sabías que el caballo salta en L?', 'Tómate tu tiempo, sin apuro.', 'Estoy contigo.',
    '¡Me encanta mi bufanda roja!', '¿Jugamos un ratito?', 'Respira y mira bien el tablero.',
    'Toca el tablero cuando quieras.', 'Aprender es como jugar.', '¡Hoy aprenderás algo nuevo!',
    'Yo te espero.', 'Las piezas están felices de verte.', 'Tócame si quieres cosquillas.',
    'Mantén presionado y te ayudo.',
  ],
  atento: [
    'Mira bien el tablero.', 'Fíjate en esto.', 'Ahora te toca a ti.', 'Atento, atento.',
    'Mira con cuidado.', 'Observa lo que pasa.', '¿Ves esa pieza? Mírala bien.', 'Primero mira, después juegas.',
    'Abre bien los ojos.', 'Aquí viene algo bueno.', 'Presta atención al tablero.', 'Mira cómo se mueve.',
    'Ojo con las casillas.', 'Esto es importante.', 'Mira despacito.', 'Vamos a ver.',
  ],
  contento: [
    '¡Muy bien!', '¡Eso es!', '¡Qué buena jugada!', '¡Lo lograste!', '¡Perfecto!', '¡Bravo!',
    '¡Así se hace!', '¡Justo eso!', '¡Genial!', '¡Qué inteligente!', '¡Sí, sí, sí!',
    '¡Me encanta cómo juegas!', '¡Excelente!', '¡Acertaste!', '¡Esa es!', '¡Fantástico!',
  ],
  celebrando: [
    '¡Lo hiciste, campeón!', '¡Hurra! ¡Qué gran trabajo!', '¡Fiesta de estrellas!', '¡Eres increíble!',
    '¡Mira cuántas estrellas!', '¡Saltito de alegría!', '¡Ganaste una medalla!', '¡Relincho de alegría!',
    '¡Esto hay que celebrarlo!', '¡Qué día tan genial!', '¡Qué orgullo!', '¡Eres un gran jugador!',
    '¡Aplausos para ti!', '¡Qué rápido aprendes!', '¡Misión cumplida!', '¡Vamos por la siguiente!',
  ],
  pensando: [
    'Mmm, déjame pensar...', 'A ver, a ver...', 'Mira esto con calma.', 'Pensemos juntos.',
    'Hmm, ¿y si probamos otra cosa?', 'Veamos qué pasa aquí.', 'Dame un segundito.', 'Estoy pensando...',
    'Esto es interesante.', '¿Qué piezas ves aquí?', 'Mmm, ¿dónde estará la pista?', 'Pensar es parte del juego.',
    'Vamos paso a paso.', 'Hay una buena jugada por aquí.', 'Miremos las casillas una por una.', 'Un momento, pensemos.',
  ],
  sorprendido: [
    '¡Oh!', '¡Uy, qué sorpresa!', '¡Guau!', '¡No me lo esperaba!', '¡Mira eso!', '¡Qué cosquillas!',
    '¡Me asusté!', '¡Wow!', '¡Vaya, vaya!', '¡Eso fue rápido!', '¡Me hiciste saltar!', '¡Increíble!',
    '¡Qué divertido!', '¡Cuántas estrellas!', '¡Qué sorpresa!', '¡Oooh!',
  ],
  animando: [
    '¡Tú puedes!', '¡Casi lo tienes!', '¡Sigue intentando!', 'Sin apuro, tú puedes.', '¡Vamos, campeón!',
    'Cada intento te enseña algo.', '¡No te rindas, vas muy bien!', 'Estoy aquí para ayudarte.',
    'Mira bien y prueba otra vez.', 'Lo estás haciendo genial.', 'Un intento más, ¡ánimo!',
    'Practicar nos hace más fuertes.', '¡Confío en ti!', 'Piensa con calma, sin prisa.',
    '¡Ánimo, ánimo, ánimo!', '¡Eres valiente por intentarlo!',
  ],
  // Entradas suaves para las pistas: nunca dicen que algo está mal.
  casi: ['¡Casi!', 'Mira esto.', 'Probemos de nuevo.', 'Mmm, fíjate.', '¡Ya casi!', 'Mira bien.'],
  ofrecerDemo: ['¿Te muestro?', '¿Quieres que te lo muestre?', '¿Te enseño cómo se hace?'],
  intentaOtraVez: ['Ahora hazlo tú.', 'Ahora inténtalo tú.', 'Tu turno: ¡hazlo igual!'],
  pistaVisual: ['Mira esta pieza.', 'Fíjate en esta casilla.', 'Mira dónde brilla.'],
};

const ultimo = new Map();

/** Elige una frase al azar sin repetir la anterior del mismo banco. */
export function elegir(clave, azar = Math.random) {
  const banco = FRASES[clave];
  if (!banco) throw new Error('Banco de frases desconocido: ' + clave);
  let i;
  do i = Math.floor(azar() * banco.length);
  while (banco.length > 1 && i === ultimo.get(clave));
  ultimo.set(clave, i);
  return banco[i];
}
