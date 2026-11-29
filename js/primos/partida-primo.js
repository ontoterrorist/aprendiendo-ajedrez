// Una partida contra un primo de Pipo: arma la SesionPartida con el rival (Maia-3, o Stockfish limitado en "modo ahorro"),
// la voz del primo y el juez que comenta las jugadas del niño. Sin DOM propio: el tablero y el avatar llegan de afuera.
import { SesionPartida } from '../sesion/partida.js';
import { NIVELES } from '../motor/niveles.js';
import { elegirJugada as jugadaDeMinimax } from '../motor/motor.js';
import { Comentarista, describirJugada } from './comentarista.js';
import { juzgarJugada } from './juez.js';
import { crearRival } from './rival.js';
import { textosDePrimo } from './textos-partida.js';

export const TIEMPO_MAXIMO_JUEZ_MS = 3000;
const PROFUNDIDAD_JUEZ = 8;
const TIEMPO_JUEZ_MS = 350;

const comoMovimiento = (uci) => ({ from: uci.slice(0, 2), to: uci.slice(2, 4) });
const aUci = (mov) => `${mov.from}${mov.to}${mov.promotion ?? ''}`;

/** Ejecuta las tareas de a una, en el orden en que llegan (un error de una no frena a las siguientes). */
function crearFila() {
  let cola = Promise.resolve();
  return (tarea) => {
    const hecha = cola.then(tarea, tarea);
    cola = hecha.catch(() => {});
    return hecha;
  };
}

/**
 * La función que elige la jugada del primo: `fen -> {from, to}`. Si el motor falla, juega el minimax de siempre:
 * la partida nunca se queda esperando.
 */
export function crearJugadorDelPrimo({ primo, maia, stockfish, eloNino, azar = Math.random, enFila = (tarea) => tarea() }) {
  let motor = null;
  try { motor = crearRival({ maia, stockfish, azar }); } catch { /* sin motores: solo el minimax */ }
  return async (fen) => {
    if (motor) {
      try {
        const uci = await enFila(() => motor.elegirJugada({ fen, elo: primo.elo, estilo: primo.estilo, eloOppo: eloNino(), temperatura: primo.temperatura }));
        if (uci) return comoMovimiento(uci);
      } catch { /* cae al minimax */ }
    }
    return jugadaDeMinimax(fen, NIVELES.medio);
  };
}

/** El tipo de una jugada del niño ('muyBuena', 'normal', 'floja', 'muyMala'), o undefined si no hay juez o tarda demasiado. */
async function juzgar({ stockfish, fenAntes, mov, enFila, limitado }) {
  if (!stockfish) return undefined;
  const tarea = () => enFila(async () => {
    if (limitado) await stockfish.opciones({ UCI_LimitStrength: false }); // el juez va a fuerza completa aunque el primo juegue limitado
    return (await juzgarJugada(stockfish, { fenAntes, jugada: aUci(mov), profundidad: PROFUNDIDAD_JUEZ, tiempoMs: TIEMPO_JUEZ_MS })).tipo;
  });
  let reloj;
  const limite = new Promise((resolver) => { reloj = setTimeout(resolver, TIEMPO_MAXIMO_JUEZ_MS, undefined); });
  try { return await Promise.race([tarea(), limite]); } catch { return undefined; } finally { clearTimeout(reloj); }
}

/**
 * @param {object} o
 * @param {object} o.primo  ficha de data/primos.js
 * @param {Record<string,string[]>} o.dialogos  los diálogos del primo
 * @param {'w'|'b'} o.colorNino
 * @param {{consultar:Function}|null} o.maia  null en "modo ahorro"
 * @param {{buscar:Function, opciones:Function}|null} o.stockfish  null si el aparato no puede (sin él no hay comentarios de jugadas)
 * @param {()=>number} o.eloNino  el Elo estimado del niño, leído al jugar cada jugada
 * @param {(res:object)=>void} o.alTerminar
 * @param {(texto:string, estado:string)=>void} [o.alComentar]  se avisa de cada comentario que el primo dice (para pruebas)
 * @returns {{sesion:SesionPartida, comentarista:Comentarista}}
 */
export function crearSesionPrimo({
  primo, dialogos, colorNino, tablero, avatar, sonido, maia, stockfish, eloNino, alTerminar,
  alError, alCambiar, azar = Math.random, pausaRival, tiempoInactividad, fen, alComentar = () => {},
}) {
  const comentarista = new Comentarista({ dialogos, azar });
  const limitado = !maia && !!stockfish;
  const enFila = limitado ? crearFila() : undefined; // con un solo Stockfish haciendo de primo y de juez, hay que turnarse
  let jugadasDelNino = 0;
  let sesion = null;

  async function alMovimientoNino({ fenAntes, fenDespues, mov }) {
    const mia = ++jugadasDelNino;
    const evento = describirJugada({ fenAntes, fenDespues, colorNino });
    const tipo = await juzgar({ stockfish, fenAntes, mov, enFila: enFila ?? ((tarea) => tarea()), limitado });
    const puedeHablar = !sesion.terminada && !sesion.destruida && mia === jugadasDelNino;
    const dicho = comentarista.tras({ ...evento, tipo }, { puedeHablar });
    if (!dicho?.frase) return;
    avatar.decir(dicho.frase, { estado: dicho.estado });
    alComentar(dicho.frase, dicho.momento);
  }

  sesion = new SesionPartida({
    nivel: NIVELES.medio, id: `primo-${primo.id}`, tablero, avatar, sonido, colorNino, alTerminar, alError, alCambiar,
    rival: crearJugadorDelPrimo({ primo, maia, stockfish, eloNino, azar, enFila }),
    alMovimientoNino, textos: textosDePrimo(comentarista), pausaRival, tiempoInactividad, fen,
  });
  return { sesion, comentarista };
}

/**
 * Anota el final de una partida contra un primo: el récord y el Elo del niño. Abandonar no cuenta (no castiga).
 * @returns {boolean} si se anotó
 */
export function registrarFinal(almacen, primo, resultado) {
  almacen.registrarJuego(); // la racha diaria cuenta aunque se haya abandonado
  if (resultado.motivo === 'rendida') return false;
  almacen.registrarPartidaPrimo(primo.id, resultado.resultado, primo.elo);
  return true;
}
