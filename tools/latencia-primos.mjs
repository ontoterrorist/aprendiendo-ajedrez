// Cuanto tarda un primo en contestar (Maia-3) y el juez en valorar la jugada del nino (Stockfish). Uso: node tools/latencia-primos.mjs [--frenos=1,4]
// OJO: Emulation.setCPUThrottlingRate frena solo el hilo principal; Maia y Stockfish corren en workers y NO se frenan, asi que
// con freno > 1 las cifras no se parecen a las de un celular (se comprobo: salen igual que sin freno). Solo vale la medicion de
// escritorio (freno 1). Para un celular de verdad hay que abrir la app en el aparato (ver README, "Rendimiento").
import { abrir } from './navegador.mjs';

const FRENOS = (process.argv.find((a) => a.startsWith('--frenos='))?.split('=')[1] ?? '1,4').split(',').map(Number);
const AISLADA = { 'Cross-Origin-Opener-Policy': 'same-origin', 'Cross-Origin-Embedder-Policy': 'require-corp' };
const POSICIONES = [
  'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
  'rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
  'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
  'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7',
  'r2q1rk1/pp2bppp/2n1pn2/3p1b2/3P1B2/2NBPN1P/PP3PP1/R2Q1RK1 w - - 3 10',
  'r4rk1/1bq1bppp/p2ppn2/1p4B1/3NP3/2N2P2/PPPQ2PP/2KR1B1R w - - 0 13',
];
const mediana = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

const { pagina, contexto, url, cerrar } = await abrir({ ancho: 390, alto: 800, cabeceras: AISLADA });
await pagina.goto(`${url}/#/`);
await pagina.waitForSelector('.isla');
const cdp = await contexto.newCDPSession(pagina);
await pagina.evaluate(async () => {
  const { GestorMotores } = await import('./js/primos/motores.js');
  window.g = new GestorMotores();
  await window.g.descargarMaia(() => {});
});

for (const freno of FRENOS) {
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: freno });
  const r = await pagina.evaluate(async (posiciones) => {
    const { juzgarJugada } = await import('./js/primos/juez.js');
    const t = async (f) => { const t0 = performance.now(); await f(); return Math.round(performance.now() - t0); };
    const maiaCargaMs = await t(async () => { await window.g.maia(); });
    const sfCargaMs = await t(async () => { await window.g.stockfish(); });
    const maia = await window.g.maia();
    const sf = await window.g.stockfish();
    const memoria = performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null;
    const maiaMs = [], juezMs = [];
    for (const fen of posiciones) {
      maiaMs.push(await t(() => maia.consultar({ fen, eloSelf: 1200, eloOppo: 800 })));
      const { politica } = await maia.consultar({ fen, eloSelf: 1200, eloOppo: 800 });
      if (sf) juezMs.push(await t(() => juzgarJugada(sf, { fenAntes: fen, jugada: politica[0].uci })));
    }
    return { maiaCargaMs, sfCargaMs, maiaMs, juezMs, memoria, sf: !!sf };
  }, POSICIONES);
  console.log(`freno x${freno}: Maia carga ${r.maiaCargaMs} ms, Stockfish carga ${r.sfCargaMs} ms (${r.sf ? 'ok' : 'NO disponible'}), heap JS ${r.memoria} MB`);
  console.log(`  jugada del primo (Maia): mediana ${mediana(r.maiaMs)} ms, maxima ${Math.max(...r.maiaMs)} ms  [${r.maiaMs.join(', ')}]`);
  if (r.juezMs.length) console.log(`  juicio de la jugada del nino (Stockfish): mediana ${mediana(r.juezMs)} ms, maxima ${Math.max(...r.juezMs)} ms (tope de la app: 3000)  [${r.juezMs.join(', ')}]`);
}
await cerrar();
