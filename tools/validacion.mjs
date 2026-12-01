// Lógica del validador (pura, sin leer archivos): devuelve listas de problemas.
import { crearPosicion, PosicionAjedrez } from '../js/reglas/posicion.js';
import { esCasilla, leerFen } from '../js/reglas/casillas.js';
import { expandir } from '../js/reglas/selectores.js';
import { casillasAceptadas, jugadasQueCumplen, minimoRecoge } from '../js/reglas/objetivos.js';
import { TIPOS_ERROR } from '../js/reglas/diagnostico.js';
import { efectosDeMover } from '../js/reglas/movimiento-libre.js';
import { NIVELES } from '../js/motor/niveles.js';
import { ejerciciosDe, idsDeDiapositiva } from '../js/lecciones.js';
import { zonaPorId } from '../data/unidades.js';
import { compilarLinea, sanesDe } from '../js/reglas/linea.js';

const OBJETIVOS = ['llega', 'captura', 'mate1', 'corona', 'salJaque', 'recoge', 'toca'];
const ACCIONES = ['marcar', 'flecha', 'mover', 'limpiar', 'reiniciar', 'coordenadas'];
const TIPOS_MARCA = ['luz', 'sol', 'luna', 'x', 'objetivo', 'pista', 'zona', 'v1', 'v3', 'v5', 'v9'];
const MAX_TEXTO = 110;
const MAX_TEXTO_LINEA = 260; // lo que Capi explica en una línea (apertura o partida clásica): más largo que en las lecciones infantiles
const MAX_NOMBRE_VARIANTE = 40;
const FINALES = ['mate', 'tablas', 'abandono'];

const conjunto = (a) => new Set(a);
const resta = (a, b) => [...a].filter((x) => !b.has(x));

export function validarEjercicio(ej) {
  const errores = [];
  const mal = (m) => errores.push(`${ej.id ?? '(sin id)'}: ${m}`);

  for (const campo of ['id', 'tipo', 'objetivo', 'enunciado', 'explicacion', 'solucion']) {
    if (!ej[campo] || (Array.isArray(ej[campo]) && !ej[campo].length)) mal(`falta "${campo}"`);
  }
  if (!['mueve', 'toca'].includes(ej.tipo)) mal(`tipo desconocido "${ej.tipo}"`);
  if (!['suelta', 'ajedrez'].includes(ej.modo)) mal('"modo" debe ser "suelta" o "ajedrez"');
  if (!OBJETIVOS.includes(ej.objetivo)) mal(`objetivo desconocido "${ej.objetivo}"`);
  for (const k of Object.keys(ej.pistas ?? {})) if (!TIPOS_ERROR.includes(k)) mal(`pista para tipo de error desconocido "${k}"`);
  for (const campo of ['enunciado', 'explicacion']) if (ej[campo]?.length > MAX_TEXTO) mal(`"${campo}" muy largo (frases cortas, por favor)`);
  for (const sel of [].concat(ej.zona ?? [])) {
    try { expandir(sel); } catch (e) { mal(`zona: ${e.message}`); }
  }
  for (const s of ej.estrellas ?? []) if (!esCasilla(s)) mal(`estrella en casilla rara "${s}"`);
  if (errores.length) return errores; // sin lo básico no tiene sentido seguir

  if (ej.tipo === 'toca') return errores.concat(validarToca(ej, mal));
  return errores.concat(validarMueve(ej, mal));
}

function validarToca(ej, mal) {
  const errores = [];
  if (ej.objetivo !== 'toca') mal('un ejercicio "toca" debe tener objetivo "toca"');
  if (!ej.acepta) { mal('falta "acepta"'); return errores; }
  let aceptadas;
  try { aceptadas = casillasAceptadas(ej.acepta); } catch (e) { mal(e.message); return errores; }
  if (!aceptadas.size) mal('"acepta" no deja ninguna casilla');
  for (const s of ej.solucion) if (!aceptadas.has(s)) mal(`la solución ${s} no está entre las casillas aceptadas`);
  return errores;
}

function validarMueve(ej, mal) {
  let pos;
  try { pos = crearPosicion(ej); } catch (e) { mal(`FEN inválido (${e.message})`); return []; }
  if (pos.turno !== 'w') mal('el niño siempre juega con blancas: el FEN debe decir "w"');
  if (ej.objetivo === 'llega' && !esCasilla(ej.destino)) mal('"llega" necesita "destino"');
  if (ej.objetivo === 'recoge') return validarRecoge(ej, pos, mal);

  const validas = conjunto(jugadasQueCumplen(ej, pos).map((m) => m.uci));
  const declaradas = conjunto(ej.solucion);
  if (!validas.size) mal('ninguna jugada legal cumple el objetivo');
  for (const u of resta(declaradas, validas)) mal(`la solución ${u} no es legal o no cumple el objetivo`);
  for (const u of resta(validas, declaradas)) mal(`hay una solución que el ejercicio no declara: ${u}`);
  if (ej.objetivo === 'mate1') {
    for (const u of declaradas) {
      const m = pos.movimientos().find((x) => x.uci === u);
      if (!m) continue;
      const despues = pos.clon();
      despues.mover(m);
      if (!despues.esMate()) mal(`${u} no termina en jaque mate`);
    }
  }
  return [];
}

function validarRecoge(ej, pos, mal) {
  if (!ej.estrellas?.length) mal('"recoge" necesita "estrellas"');
  if (!Number.isInteger(ej.maxJugadas)) mal('"recoge" necesita "maxJugadas"');
  if (ej.estrellas?.some((s) => pos.piezas.has(s))) mal('una estrella está encima de una pieza');
  const minimo = minimoRecoge(ej, pos);
  if (minimo === null) mal('no se pueden recoger todas las estrellas');
  else if (minimo > ej.maxJugadas) mal(`maxJugadas=${ej.maxJugadas} pero el mínimo es ${minimo}`);
  // El camino de ejemplo debe ser legal y recogerlo todo.
  const faltan = conjunto(ej.estrellas);
  let actual = pos;
  for (const u of ej.solucion) {
    const m = actual.movimientos().find((x) => x.uci === u);
    if (!m) { mal(`el camino de ejemplo tiene una jugada ilegal: ${u}`); return []; }
    actual = actual.clon();
    actual.mover(m);
    faltan.delete(m.to);
  }
  if (faltan.size) mal(`el camino de ejemplo no recoge: ${[...faltan].join(', ')}`);
  if (ej.solucion.length > ej.maxJugadas) mal('el camino de ejemplo se pasa de maxJugadas');
  return [];
}

function validarPasos(d, idx) {
  const errores = [];
  const mal = (m) => errores.push(`diapositiva ${idx + 1}: ${m}`);
  if (!d.pasos?.length) { mal('explicación sin pasos'); return errores; }
  let inicial;
  try { inicial = leerFen(d.fen).piezas; } catch (e) { mal(`FEN: ${e.message}`); return errores; }
  let piezas = new Map(inicial);
  d.pasos.forEach((p, i) => {
    if (!p.di || p.di.length > MAX_TEXTO) mal(`paso ${i + 1}: "di" falta o es muy largo`);
    if (!Array.isArray(p.hacer)) { mal(`paso ${i + 1}: "hacer" debe ser una lista`); return; }
    for (const a of p.hacer) {
      const clave = Object.keys(a).find((k) => ACCIONES.includes(k));
      if (!clave) { mal(`paso ${i + 1}: acción desconocida ${JSON.stringify(a)}`); continue; }
      try {
        if (clave === 'marcar') {
          expandir(a.marcar);
          if (!TIPOS_MARCA.includes(a.tipo)) mal(`paso ${i + 1}: tipo de marca "${a.tipo}"`);
        } else if (clave === 'flecha' || clave === 'mover') {
          if (!a[clave].every(esCasilla)) mal(`paso ${i + 1}: casillas raras en ${clave}`);
        }
        if (clave === 'mover') {
          const [de, a2] = a.mover;
          if (!piezas.has(de)) mal(`paso ${i + 1}: no hay pieza en ${de} para mover`);
          else {
            const { capturadaEn, enroque } = efectosDeMover(piezas, de, a2); // igual que el animador
            if (capturadaEn) piezas.delete(capturadaEn);
            piezas.set(a2, piezas.get(de));
            piezas.delete(de);
            if (enroque) { piezas.set(enroque.to, piezas.get(enroque.from)); piezas.delete(enroque.from); }
          }
        }
        if (clave === 'reiniciar') piezas = new Map(inicial);
      } catch (e) { mal(`paso ${i + 1}: ${e.message}`); }
    }
  });
  return errores;
}

/** Valida una diapositiva `linea`: jugadas legales, textos, variantes que de verdad se salen de la línea y final declarado. */
export function validarLinea(d, idx) {
  const errores = [];
  const mal = (m) => errores.push(`diapositiva ${idx + 1}: ${m}`);
  if (!d.id || !d.titulo) mal('línea sin id o título');
  if (d.lado !== undefined && !['w', 'b'].includes(d.lado)) mal('"lado" debe ser "w" o "b"');
  if (!Array.isArray(d.pasos) || d.pasos.length < 2) { mal('una línea necesita al menos 2 pasos'); return errores; }
  if (d.intro && d.intro.length > MAX_TEXTO_LINEA) mal('"intro" muy larga');
  if (d.final !== undefined && !FINALES.includes(d.final)) mal(`"final" debe ser uno de ${FINALES.join(', ')}`);

  d.pasos.forEach((p, i) => {
    if (!sanesDe(p.san).length) mal(`paso ${i + 1}: sin jugadas`);
    if (!p.di) mal(`paso ${i + 1}: Capi no dice nada ("di")`);
    else if (p.di.length > MAX_TEXTO_LINEA) mal(`paso ${i + 1}: "di" de ${p.di.length} letras (máximo ${MAX_TEXTO_LINEA})`);
    for (const a of p.hacer ?? []) {
      try {
        if (a.marcar !== undefined) { expandir(a.marcar); if (!TIPOS_MARCA.includes(a.tipo)) mal(`paso ${i + 1}: tipo de marca "${a.tipo}"`); }
        else if (a.flecha) { if (!a.flecha.every(esCasilla)) mal(`paso ${i + 1}: casillas raras en flecha`); }
        else mal(`paso ${i + 1}: en una línea "hacer" solo admite marcar y flecha`);
      } catch (e) { mal(`paso ${i + 1}: ${e.message}`); }
    }
    for (const [k, v] of (p.variantes ?? []).entries()) {
      if (!v.nombre || v.nombre.length > MAX_NOMBRE_VARIANTE) mal(`paso ${i + 1}, variante ${k + 1}: "nombre" falta o es muy largo`);
      if (!v.di) mal(`paso ${i + 1}, variante ${k + 1}: Capi no dice nada ("di")`);
      else if (v.di.length > MAX_TEXTO_LINEA) mal(`paso ${i + 1}, variante ${k + 1}: "di" muy largo`);
      const siguiente = d.pasos[i + 1] && sanesDe(d.pasos[i + 1].san)[0];
      if (siguiente && sanesDe(v.san)[0] === siguiente) mal(`paso ${i + 1}, variante ${k + 1}: empieza igual que la línea principal`);
    }
  });
  if (errores.length) return errores;

  let compilada;
  try { compilada = compilarLinea(d); } catch (e) { return [`diapositiva ${idx + 1}: ${e.message}`]; }
  const todas = [...compilada.jugadas, ...compilada.pasos.flatMap((p) => p.variantes.flatMap((v) => v.jugadas))];
  for (const j of todas) if (j.desc.promotion && j.desc.promotion !== 'q') mal(`${j.san}: solo se admite coronar en dama`);
  if (compilada.jugadas.length < 4) mal('la línea es muy corta (mínimo 4 jugadas)');
  const ultima = compilada.jugadas.at(-1);
  const hayMate = ultima && PosicionAjedrez.desdeFen(ultima.fenDespues).esMate();
  if (d.final === 'mate' && !hayMate) mal('declara "final: mate" pero la última jugada no da mate');
  if (d.final !== 'mate' && hayMate) mal('la última jugada da mate: declara "final: \'mate\'"');
  return errores;
}

/** Valida una lección entera (ya pasada por `preparar`). */
export function validarLeccion(leccion, meta) {
  const errores = [];
  const mal = (m) => errores.push(`${leccion.id}: ${m}`);
  const ds = leccion.diapositivas ?? [];
  if (leccion.id !== meta.id || leccion.numero !== meta.numero) mal('no coincide con data/unidades.js');
  if (ds[0]?.tipo !== 'portada') mal('la primera diapositiva debe ser la portada');
  if (ds.at(-1)?.tipo !== 'premio') mal('la última diapositiva debe ser el premio');

  ds.forEach((d, i) => {
    switch (d.tipo) {
      case 'portada': if (!d.titulo || !d.texto) mal(`diapositiva ${i + 1}: portada sin título o texto`); break;
      case 'premio': if (!d.texto) mal(`diapositiva ${i + 1}: premio sin texto`); break;
      case 'explicacion': errores.push(...validarPasos(d, i).map((m) => `${leccion.id}: ${m}`)); break;
      case 'tuTurno': if (!d.ejercicio) mal(`diapositiva ${i + 1}: tuTurno sin ejercicio`); break;
      case 'desafio':
        if (!(d.ejercicios?.length >= 3 && d.ejercicios.length <= 5)) mal(`diapositiva ${i + 1}: un desafío lleva de 3 a 5 ejercicios`);
        break;
      case 'partida':
        if (!d.id || !d.texto) mal(`diapositiva ${i + 1}: partida sin id o texto`);
        if (!d.niveles?.length || d.niveles.some((n) => !NIVELES[n])) mal(`diapositiva ${i + 1}: partida con niveles desconocidos`);
        break;
      case 'linea': errores.push(...validarLinea(d, i).map((m) => `${leccion.id}: ${m}`)); break;
      default: mal(`diapositiva ${i + 1}: tipo desconocido "${d.tipo}"`);
    }
  });

  const ejercicios = ds.flatMap(ejerciciosDe);
  const rango = zonaPorId(meta.zona).rangoEjercicios;
  if (rango) {
    if (ejercicios.length < rango[0] || ejercicios.length > rango[1]) mal(`tiene ${ejercicios.length} ejercicios (deben ser de ${rango[0]} a ${rango[1]})`);
  } else if (!ds.some((d) => idsDeDiapositiva(d).length)) {
    mal('no da ninguna estrella: agrega ejercicios o una línea');
  }
  for (const ej of ejercicios) errores.push(...validarEjercicio(ej));
  return errores;
}

export function idsRepetidos(lecciones) {
  const vistos = new Set();
  const repetidos = [];
  for (const l of lecciones) {
    for (const id of l.diapositivas.flatMap(idsDeDiapositiva)) {
      if (vistos.has(id)) repetidos.push(`id de ejercicio repetido: ${id}`);
      vistos.add(id);
    }
  }
  return repetidos;
}
