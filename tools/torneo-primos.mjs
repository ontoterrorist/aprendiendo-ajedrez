// Calibracion de los Primos de Capi: juegan entre si con los motores de verdad (Maia-3 y, para los de estilo, el guardian de
// Stockfish) en Chrome, y de los resultados se ajusta un Elo observado para cada uno. Sirve para comprobar que la escala es
// coherente (que Talito le gane mas veces a Henri que al reves), no para certificar un Elo.
// Uso: node tools/torneo-primos.mjs [--partidas=2] [--pestanas=4] [--saltos=1,3] [--plies=140] [--guardar=ruta.md]
//   --saltos: a cuantos puestos de distancia se enfrentan (1 = vecinos). Cada pareja juega --partidas partidas, alternando colores.
import { writeFile } from 'node:fs/promises';
import { PRIMOS } from '../data/primos.js';
import { abrir } from './navegador.mjs';

const arg = (nombre, defecto) => process.argv.find((a) => a.startsWith(`--${nombre}=`))?.split('=')[1] ?? defecto;
const PARTIDAS = Number(arg('partidas', 2));
const PESTANAS = Number(arg('pestanas', 4));
const SALTOS = arg('saltos', '1,3').split(',').map(Number);
const PLIES = Number(arg('plies', 140));
const GUARDAR = arg('guardar', '');
const AISLADA = { 'Cross-Origin-Opener-Policy': 'same-origin', 'Cross-Origin-Embedder-Policy': 'require-corp' };

/** Corre dentro de la pagina: una partida completa entre dos primos. Devuelve 1 (blancas), 0 (negras) o 0.5. */
async function jugarEnPagina({ blancas, negras, maxPlies }) {
  const { PRIMOS: lista, primoPorId } = await import('./data/primos.js');
  const { Chess } = await import('./js/vendor/chess.js');
  const { GestorMotores } = await import('./js/primos/motores.js');
  const { crearRival } = await import('./js/primos/rival.js');
  window.gestorTorneo ??= new GestorMotores();
  const g = window.gestorTorneo;
  window.rivalTorneo ??= crearRival({ maia: await g.maia(), stockfish: await g.stockfish() });
  const rival = window.rivalTorneo;
  void lista;
  const jugadores = { w: primoPorId(blancas), b: primoPorId(negras) };
  const juego = new Chess();
  const VALOR = { p: 1, n: 3, b: 3, r: 5, q: 9 };
  const material = () => juego.board().flat().filter(Boolean).reduce((s, p) => s + (VALOR[p.type] ?? 0) * (p.color === 'w' ? 1 : -1), 0);
  let plies = 0;
  while (!juego.isGameOver() && plies < maxPlies) {
    const yo = jugadores[juego.turn()];
    const otro = jugadores[juego.turn() === 'w' ? 'b' : 'w'];
    const uci = await rival.elegirJugada({ fen: juego.fen(), elo: yo.elo, estilo: yo.estilo, eloOppo: otro.elo, temperatura: yo.temperatura });
    juego.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    plies++;
  }
  if (juego.isCheckmate()) return { r: juego.turn() === 'w' ? 0 : 1, plies, como: 'mate' };
  if (!juego.isGameOver()) { // se acabo el tiempo: gana quien va claramente arriba en material
    const m = material();
    return { r: m >= 3 ? 1 : m <= -3 ? 0 : 0.5, plies, como: 'material' };
  }
  return { r: 0.5, plies, como: 'tablas' };
}

function emparejamientos() {
  const lista = [];
  for (const salto of SALTOS) {
    for (let i = 0; i + salto < PRIMOS.length; i++) {
      for (let k = 0; k < PARTIDAS; k++) {
        const [a, b] = [PRIMOS[i].id, PRIMOS[i + salto].id];
        lista.push(k % 2 === 0 ? { blancas: a, negras: b } : { blancas: b, negras: a });
      }
    }
  }
  return lista;
}

/** Ajuste de maxima verosimilitud (descenso de gradiente) con ancla: el promedio observado = el promedio nominal. */
function ajustarElo(resultados) {
  const elo = Object.fromEntries(PRIMOS.map((p) => [p.id, p.elo]));
  const media = PRIMOS.reduce((s, p) => s + p.elo, 0) / PRIMOS.length;
  const esperado = (a, b) => 1 / (1 + 10 ** ((b - a) / 400));
  for (let it = 0; it < 4000; it++) {
    const grad = Object.fromEntries(PRIMOS.map((p) => [p.id, 0]));
    for (const { blancas, negras, r } of resultados) {
      const e = esperado(elo[blancas], elo[negras]);
      grad[blancas] += r - e;
      grad[negras] -= r - e;
    }
    for (const p of PRIMOS) elo[p.id] += 40 * grad[p.id];
    const desvio = media - PRIMOS.reduce((s, p) => s + elo[p.id], 0) / PRIMOS.length;
    for (const p of PRIMOS) elo[p.id] += desvio;
  }
  return elo;
}

async function main() {
  const { pagina, contexto, url, cerrar } = await abrir({ ancho: 800, alto: 600, tactil: false, quieto: true, cabeceras: AISLADA });
  await pagina.goto(`${url}/#/`);
  await pagina.evaluate(async () => { // baja Maia una sola vez; las demas pestanas la leen de la cache compartida
    const { GestorMotores } = await import('./js/primos/motores.js');
    await new GestorMotores().descargarMaia(() => {});
  });
  const paginas = [pagina];
  for (let i = 1; i < PESTANAS; i++) { const p = await contexto.newPage(); await p.goto(`${url}/#/`); paginas.push(p); }

  const cola = emparejamientos();
  const resultados = [];
  const total = cola.length;
  const t0 = Date.now();
  console.log(`${total} partidas en ${PESTANAS} pestanas (${PARTIDAS} por pareja, saltos ${SALTOS.join(',')}, tope ${PLIES} jugadas)`);
  await Promise.all(paginas.map(async (p) => {
    while (cola.length) {
      const par = cola.shift();
      const { r, plies, como } = await p.evaluate(jugarEnPagina, { ...par, maxPlies: PLIES });
      resultados.push({ ...par, r, plies, como });
      console.log(`  ${resultados.length}/${total} ${par.blancas} - ${par.negras}: ${r === 1 ? '1-0' : r === 0 ? '0-1' : '1/2'} (${como}, ${plies} jugadas) [${Math.round((Date.now() - t0) / 60000)} min]`);
    }
  }));
  await cerrar();

  const observado = ajustarElo(resultados);
  const filas = PRIMOS.map((p) => {
    const mias = resultados.filter((x) => x.blancas === p.id || x.negras === p.id);
    const puntos = mias.reduce((s, x) => s + (x.blancas === p.id ? x.r : 1 - x.r), 0);
    return `| ${p.nombre} | ${p.elo} | ${p.estilo} | ${mias.length} | ${puntos} | ${Math.round(observado[p.id])} |`;
  });
  const tabla = ['| Primo | Elo del primo | Estilo | Partidas | Puntos | Elo observado |', '| --- | --- | --- | --- | --- | --- |', ...filas].join('\n');
  const terminadas = resultados.filter((x) => x.como === 'material').length;
  const nota = `${total} partidas entre primos, motores reales, tope de ${PLIES} jugadas (${terminadas} se resolvieron por material). El \"Elo observado\" es un ajuste de maxima verosimilitud anclado al promedio nominal: con tan pocas partidas el ruido es de decenas de puntos, vale mirar el orden y no el numero exacto.`;
  console.log(`\n${tabla}\n\n${nota}`);
  if (GUARDAR) await writeFile(GUARDAR, `${tabla}\n\n${nota}\n`);
}

await main();
