// El comentarista de un primo: decide cuándo habla y qué dice, según lo que hizo el niño. Lógica pura (sin DOM ni motores).
//   - Como máximo un comentario cada CADA_CUANTAS jugadas del niño; solo el final de la partida habla siempre.
//   - Una jugada muy buena, muy floja, un jaque o capturarle la dama son los motivos para hablar.
//   - Tras SEGUIDAS_FLOJAS jugadas flojas seguidas el tono se vuelve más protector (nunca más burlón).
// Los errores no castigan: el primo da una idea, no un reproche.
import { PosicionAjedrez } from '../reglas/posicion.js';

export const CADA_CUANTAS = 3;
export const SEGUIDAS_FLOJAS = 3;

/** Cómo se pone la cara del primo en cada momento (estados de css/avatar.css). */
export const ESTADO_DE = {
  saludo: 'contento', desbloqueo: 'celebrando', jaque: 'sorprendido', capturaDama: 'sorprendido', muyBuena: 'contento',
  muyMala: 'animando', protector: 'animando', gana: 'celebrando', pierde: 'contento', tablas: 'contento', rendida: 'animando', revancha: 'contento',
};

/** Cuando Pipo diría una frase de sus bancos (al tocarlo, o tras 20 s sin jugar), el primo dice una de las suyas. */
export const MOMENTO_DE_BANCO = { animando: 'protector', sorprendido: 'muyBuena', contento: 'saludo' };

const cuentaDama = (fen, letra) => [...fen.split(' ')[0]].filter((c) => c === letra).length;

/** Lo que se nota de una jugada del niño sin necesidad de un motor: ¿dio jaque? ¿le capturó la dama al primo? */
export function describirJugada({ fenAntes, fenDespues, colorNino }) {
  const damaDelRival = colorNino === 'w' ? 'q' : 'Q';
  return {
    jaque: PosicionAjedrez.desdeFen(fenDespues).enJaque(),
    capturaDama: cuentaDama(fenDespues, damaDelRival) < cuentaDama(fenAntes, damaDelRival),
  };
}

export class Comentarista {
  /** @param {{dialogos:Record<string,string[]>, azar?:()=>number, cada?:number}} o */
  constructor({ dialogos, azar = Math.random, cada = CADA_CUANTAS }) {
    Object.assign(this, { dialogos, azar, cada });
    this.jugadasSinHablar = cada - 1; // la primera jugada que lo merezca ya puede comentarse
    this.flojasSeguidas = 0;
    this.ultima = new Map(); // momento -> índice de la última frase, para no repetirla
  }

  /** Una frase del momento, sin repetir la anterior. */
  frase(momento) {
    const banco = this.dialogos[momento];
    if (!banco?.length) return '';
    const anterior = this.ultima.get(momento);
    // se sortea entre las demás y se salta la anterior: nunca se repite y nunca se queda dando vueltas
    let i = Math.floor(this.azar() * (anterior === undefined || banco.length < 2 ? banco.length : banco.length - 1));
    if (anterior !== undefined && banco.length > 1 && i >= anterior) i += 1;
    this.ultima.set(momento, i);
    return banco[i];
  }

  /** `{ momento, frase, estado }` listo para decir, para momentos fuera de la partida (saludo, final...). */
  decir(momento) {
    return { momento, frase: this.frase(momento), estado: ESTADO_DE[momento] };
  }

  /** Lo que diría ante una frase de banco de Pipo (tocarlo, 20 s sin jugar). */
  deBanco(banco) {
    return this.frase(MOMENTO_DE_BANCO[banco] ?? 'saludo');
  }

  /**
   * Tras una jugada del niño. Devuelve qué decir, o null si calla.
   * @param {{jaque?:boolean, capturaDama?:boolean, tipo?:'muyBuena'|'normal'|'floja'|'muyMala'}} jugada  `tipo` falta si no hay quien juzgue
   * @param {{puedeHablar?:boolean}} [o]  falso si la partida ya terminó o el niño ya movió otra vez (el comentario llegaría viejo)
   */
  tras({ jaque = false, capturaDama = false, tipo } = {}, { puedeHablar = true } = {}) {
    this.jugadasSinHablar += 1;
    if (tipo === 'floja' || tipo === 'muyMala') this.flojasSeguidas += 1;
    else if (tipo) this.flojasSeguidas = 0;

    const protector = this.flojasSeguidas >= SEGUIDAS_FLOJAS;
    const momento = jaque ? 'jaque' : capturaDama ? 'capturaDama' : protector ? 'protector' : tipo === 'muyMala' ? 'muyMala' : tipo === 'muyBuena' ? 'muyBuena' : null;
    if (protector) this.flojasSeguidas = 0; // el aliento se da una vez, no en cada jugada
    if (!momento || !puedeHablar || this.jugadasSinHablar < this.cada) return null;
    this.jugadasSinHablar = 0;
    return this.decir(momento);
  }

  /** Al terminar la partida (siempre habla). `resultado` es el del niño: 'gana' | 'pierde' | 'tablas'. */
  alFinal(resultado, motivo) {
    if (motivo === 'rendida') return this.decir('rendida');
    return this.decir({ gana: 'pierde', pierde: 'gana', tablas: 'tablas' }[resultado] ?? 'tablas'); // si el niño gana, el primo "pierde"
  }
}
