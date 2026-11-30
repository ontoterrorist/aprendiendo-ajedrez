// Prueba de humo en navegador: abre la app, juega de verdad todas las unidades listas (clics sobre el tablero)
// y comprueba que todo se guarda, que el candado y la puerta de los ejercicios funcionan y que la consola queda limpia.
// Uso: node tools/humo.mjs [--solo=movil] [--capturas]
//   --capturas  guarda una foto de cada diapositiva en capturas/humo-<tamaño>-<unidad>-<n>-<tipo>.png
//   --perfiles  solo perfiles y zona de adultos, con un avance sembrado (rápido: unos segundos en vez de minutos)
import { mkdir } from 'node:fs/promises';
import { abrir } from './navegador.mjs';
import { cargarLeccion, ejerciciosDe, idsDePartida } from '../js/lecciones.js';
import { UNIDADES } from '../data/unidades.js';
import { comprobarRachaYRepaso, comprobarTesoros } from './humo-tesoros.mjs';
import { comprobarPerfiles, comprobarAdultos } from './humo-adultos.mjs';

// Se juegan todas las unidades listas, en orden: el humo crece solo con cada unidad nueva.
// Solo la aventura: las islas nuevas (tácticas, aperturas, clásicas) las recorre tools/humo-islas.mjs.
const AVENTURA = UNIDADES.filter((u) => u.zona === 'aventura');
const LISTAS = AVENTURA.filter((u) => u.disponible).map((u) => u.id);
const PRIMERA_PENDIENTE = AVENTURA.find((u) => !u.disponible)?.id;

const CLAVE = 'de-peon-a-rey:v1';
const CAPTURAR = process.argv.includes('--capturas');
const SOLO = process.argv.find((a) => a.startsWith('--solo='))?.slice(7);
const SOLO_PERFILES = process.argv.includes('--perfiles');
const VISIBLE = '.diapositiva:not([class*="sale-"])';
const EJERCICIO_CON_ERROR = 'u02-e1'; // se equivoca a propósito una vez: debe dar 2 estrellas y una pista
const TAMANOS = [
  { nombre: 'movil', ancho: 390, alto: 800, tactil: true, gesto: 'deslizar' },
  { nombre: 'minimo', ancho: 360, alto: 640, tactil: true },
  { nombre: 'horizontal', ancho: 740, alto: 360, tactil: true, quieto: true },
  { nombre: 'escritorio', ancho: 1280, alto: 800, tactil: false, teclado: true },
];

// ---------- ayudantes ----------
class Humo {
  constructor(tam, pagina) {
    Object.assign(this, { tam, pagina, fallos: [], fotos: 0, ultimoAccesorio: null, accesoriosGanados: 0 });
  }

  verificar(condicion, mensaje) {
    if (!condicion) this.fallos.push(`[${this.tam.nombre}] ${mensaje}`);
  }

  leer() { return this.pagina.evaluate((k) => JSON.parse(localStorage.getItem(k)), CLAVE); }
  indice() { return this.pagina.evaluate(() => Number(document.querySelector('.puntos')?.getAttribute('aria-valuenow'))); }
  globo() { return this.pagina.locator('.globo-texto').innerText(); }
  contar(selector) { return this.pagina.locator(selector).count(); }

  /**
   * Pulsa un botón sin esperar a que esté "habilitado" ni "quieto". Hace falta porque la app usa aria-disabled
   * (el niño puede tocar lo cerrado y Capi le explica por qué) y porque "Siguiente" late cuando está listo:
   * Playwright esperaría para siempre en los dos casos, y un dedo real no espera nada.
   */
  pulsar(selector) { return this.pagina.locator(selector).click({ force: true }); }

  async foto(etiqueta) {
    if (!CAPTURAR) return;
    await this.pagina.waitForTimeout(700);
    await mkdir('capturas', { recursive: true });
    await this.pagina.screenshot({ path: `capturas/humo-${this.tam.nombre}-${etiqueta}.png` });
  }

  /** Todo botón visible debe medir al menos 48 px (los dedos de 6 años no son precisos). */
  async comprobarTactil(donde) {
    const chicos = await this.pagina.evaluate(() => [...document.querySelectorAll('button')]
      .filter((b) => b.offsetParent !== null && !b.closest('.sale-izq, .sale-der'))
      // Tamaño de diseño (offsetWidth/Height): no cambia con transform, así que un globo que aún aparece con scale(0.82) no da falsos avisos.
      .map((b) => ({ ancho: b.offsetWidth, alto: b.offsetHeight, n: b.getAttribute('aria-label') || b.textContent.trim() }))
      .filter(({ ancho, alto }) => ancho > 0 && Math.min(ancho, alto) < 48)
      .map(({ ancho, alto, n }) => `${n} (${ancho}x${alto})`));
    this.verificar(!chicos.length, `botones menores de 48 px en ${donde}: ${chicos.join(', ')}`);
    const montados = await this.pagina.evaluate(() => {
      const caja = (e) => e.getBoundingClientRect();
      // Lo que de verdad se ve: un botón dentro de una lista con scroll queda recortado por ella.
      const visible = (b) => {
        let r = caja(b);
        for (let p = b.parentElement; p; p = p.parentElement) {
          const o = getComputedStyle(p).overflowY;
          if (o !== 'auto' && o !== 'scroll') continue;
          const c = caja(p);
          r = { left: Math.max(r.left, c.left), right: Math.min(r.right, c.right), top: Math.max(r.top, c.top), bottom: Math.min(r.bottom, c.bottom) };
        }
        return r;
      };
      const choca = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2;
      const nombre = (b) => b.getAttribute('aria-label') || b.textContent.trim() || b.className;
      const botones = [...document.querySelectorAll('button')].filter((b) => b.offsetParent !== null && !b.closest('.sale-izq, .sale-der'));
      const fallos = [];
      botones.forEach((a, i) => botones.slice(i + 1).forEach((b) => {
        if (choca(visible(a), visible(b))) fallos.push(`${nombre(a)} con ${nombre(b)}`);
      }));
      // La barra de progreso tiene que caber entera en su caja (con 14 o más diapositivas se desbordaba por los dos lados).
      const barra = document.querySelector('.puntos');
      if (barra && barra.offsetParent !== null) {
        const marco = caja(barra);
        const fuera = [...barra.children].filter((p) => caja(p).left < marco.left - 1 || caja(p).right > marco.right + 1).length;
        if (fuera) fallos.push(`${fuera} puntos de la barra de progreso se salen de su caja`);
      }
      const guia = document.querySelector('.guia');
      if (guia && guia.scrollHeight > guia.clientHeight + 1) fallos.push(`el globo de Capi no cabe y queda cortado (${guia.scrollHeight} > ${guia.clientHeight})`);
      return fallos;
    });
    this.verificar(!montados.length, `elementos montados en ${donde}: ${montados.join('; ')}`);
    const desborda = await this.pagina.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    this.verificar(!desborda, `la página se desborda a lo ancho en ${donde}`);
  }

  // ---------- el tablero ----------
  async tocar(sq) {
    const caja = await this.pagina.locator(`${VISIBLE} rect.casilla[data-sq="${sq}"]`).boundingBox();
    await this.pagina.mouse.click(caja.x + caja.width / 2, caja.y + caja.height / 2);
    await this.pagina.waitForTimeout(120);
  }

  async jugar(jugada) {
    await this.tocar(jugada.slice(0, 2));
    await this.tocar(jugada.slice(2, 4));
    await this.pagina.waitForTimeout(550);
  }

  async resolver(ej) {
    if (ej.objetivo === 'toca') return this.tocar(ej.solucion[0]);
    const jugadas = ej.objetivo === 'recoge' ? ej.solucion : [ej.solucion[0]]; // "recoge" es un camino; lo demás, una jugada
    for (const j of jugadas) await this.jugar(j);
  }

  // ---------- navegación ----------
  async avanzar() {
    if (this.tam.teclado) await this.pagina.keyboard.press('ArrowRight');
    else await this.pulsar('.nav .boton-principal');
    await this.pagina.waitForTimeout(350);
  }

  async deslizar() {
    const { ancho, alto } = this.tam;
    const y = alto * 0.3;
    await this.pagina.mouse.move(ancho * 0.8, y);
    await this.pagina.mouse.down();
    await this.pagina.mouse.move(ancho * 0.3, y, { steps: 6 });
    await this.pagina.mouse.up();
    await this.pagina.waitForTimeout(350);
  }

  async esperarDiapositiva(n) {
    await this.pagina.waitForFunction((v) => document.querySelector('.puntos')?.getAttribute('aria-valuenow') === String(v), n);
  }

  // ---------- comprobaciones de una lección ----------
  async comprobarPuerta(frase = 'Primero haz este ejercicio') {
    const antes = await this.indice();
    await this.pulsar('.nav .boton-principal'); // sin resolver: no debe dejar pasar
    await this.pagina.waitForTimeout(300);
    this.verificar((await this.indice()) === antes, 'la puerta dejó avanzar un "Tu turno" sin resolverlo');
    this.verificar(new RegExp(frase).test(await this.globo()), `Capi no explicó por qué no se puede avanzar (dijo "${await this.globo()}")`);
  }

  async equivocarseUnaVez() {
    await this.jugar('a1b2'); // la torre en diagonal
    const texto = await this.globo();
    this.verificar(texto.length > 0 && !/\b(mal|incorrecto)\b/i.test(texto), `pista vacía o con palabra de castigo: "${texto}"`);
    this.verificar((await this.contar(`${VISIBLE} g.pieza[data-sq="a1"]`)) === 1, 'la torre no volvió a su casilla tras el error');
    await this.comprobarTactil('la pista tras un error'); // la frase de la pista es la más larga: también debe caber
    await this.foto('error-con-pista');
  }

  /** El botón de letras y números debe decir la verdad: si el ejercicio las fija, está apagado y refleja lo que se ve. */
  async comprobarCoordenadas(ej) {
    if (ej.coordenadas === undefined) return;
    const boton = this.pagina.locator('button[aria-label$="letras y números"]');
    this.verificar((await boton.getAttribute('aria-disabled')) === 'true', `${ej.id}: las coordenadas están fijas y el botón no lo muestra`);
    this.verificar((await boton.getAttribute('aria-pressed')) === String(ej.coordenadas), `${ej.id}: el botón no coincide con las coordenadas visibles`);
    const visibles = await this.pagina.locator(`${VISIBLE} .coord`).first().isVisible();
    this.verificar(visibles === ej.coordenadas, `${ej.id}: las coordenadas ${visibles ? 'se ven' : 'no se ven'} y el ejercicio pide ${ej.coordenadas}`);
  }

  async resolverConChequeo(ej) {
    await this.comprobarCoordenadas(ej);
    const conError = ej.id === EJERCICIO_CON_ERROR;
    if (conError) await this.equivocarseUnaVez();
    await this.resolver(ej);
    await this.pagina.waitForSelector('.nav .boton-principal.listo', { timeout: 5000 });
    const llenas = await this.contar(`${VISIBLE} .ganadas .llena`);
    this.verificar(llenas === (conError ? 2 : 3), `${ej.id}: se esperaban ${conError ? 2 : 3} estrellas en pantalla y hay ${llenas}`);
  }

  async jugarLeccion(id) {
    const leccion = await cargarLeccion(id);
    await this.pulsar(`.isla[data-unidad="${id}"]`);
    for (const [i, d] of leccion.diapositivas.entries()) {
      await this.esperarDiapositiva(i + 1);
      await this.foto(`${id}-${String(i + 1).padStart(2, '0')}-${d.tipo}`);
      await this.comprobarTactil(`${id} diapositiva ${i + 1} (${d.tipo})`);
      if (d.tipo === 'portada' && this.tam.gesto === 'deslizar') await this.deslizar();
      else if (d.tipo === 'explicacion') for (let k = 0; k < d.pasos.length; k++) await this.avanzar();
      else if (d.tipo === 'tuTurno' || d.tipo === 'desafio') await this.practica(d);
      else if (d.tipo === 'partida') await this.partida(d);
      else if (d.tipo === 'premio') await this.premio(id);
      else await this.avanzar();
    }
    await this.pagina.waitForFunction(() => location.hash === '#/');
  }

  async practica(d) {
    for (const [k, ej] of ejerciciosDe(d).entries()) {
      if (d.tipo === 'tuTurno') await this.comprobarPuerta();
      await this.resolverConChequeo(ej);
      if (k === 0) await this.foto(`${ej.id}-resuelto`);
      await this.avanzar();
      if (d.tipo === 'desafio') await this.pagina.waitForTimeout(150);
    }
  }

  /** La gran partida: elegir nivel, no poder avanzar, jugar dos jugadas, pedir pista y terminar. */
  async partida(d) {
    await this.comprobarPuerta('Primero juega una partida');
    await this.pulsar(`${VISIBLE} .nivel-boton[data-nivel="facil"]`);
    await this.pagina.waitForSelector(`${VISIBLE} g.pieza[data-sq="e2"]`);
    await this.comprobarTactil('la partida');
    await this.foto('partida-inicio');
    const fen = () => this.pagina.locator(`${VISIBLE} [data-fen]`).getAttribute('data-fen');
    const jugadaDelNino = async (uci, numero) => {
      await this.jugar(uci);
      await this.pagina.waitForFunction((n) => {
        const f = document.querySelector('[data-fen]')?.getAttribute('data-fen') ?? '';
        return f.split(' ')[1] === 'w' && f.split(' ')[5] === String(n);
      }, numero, { timeout: 8000 }); // Capi contesta
    };
    await jugadaDelNino('e2e4', 2);
    await jugadaDelNino('d2d4', 3);
    this.verificar((await fen()).split(' ')[1] === 'w', 'tras la respuesta de Capi no es el turno del niño');

    await this.pulsar('button:has-text("Pista")');
    await this.pagina.waitForSelector(`${VISIBLE} .m-pista`, { timeout: 3000 }).catch(() => this.verificar(false, 'la pista de la partida no marcó nada'));
    await this.foto('partida-con-pista');

    await this.comprobarPuerta('Primero juega una partida'); // a mitad de partida tampoco deja pasar
    await this.pulsar('button:has-text("Terminar")');
    await this.pulsar('.globo-acciones button.boton-principal');
    await this.pagina.waitForSelector(`${VISIBLE} .ganadas .llena`, { timeout: 4000 });
    const llenas = await this.contar(`${VISIBLE} .ganadas .llena`);
    this.verificar(llenas === 1, `terminar la partida debía dar 1 estrella y hay ${llenas}`);
    this.verificar(!/\b(mal|incorrecto|perdiste)\b/i.test(await this.globo()), 'Capi usó una palabra de castigo al terminar');
    await this.pagina.waitForSelector('.nav .boton-principal.listo', { timeout: 4000 });
    await this.foto('partida-terminada');
    await this.avanzar();
  }

  async premio(idUnidad) {
    // Cada unidad es nueva para este perfil: el premio trae un accesorio que se puede probar en Capi.
    await this.pagina.waitForSelector(`${VISIBLE} .premio-accesorio`, { timeout: 5000 });
    await this.pagina.waitForTimeout(900); // que termine la transición: medir en pleno movimiento da choques falsos
    await this.comprobarTactil(`el premio de ${idUnidad}`);
    const acc = await this.pagina.locator(`${VISIBLE} .premio-accesorio`).getAttribute('data-accesorio');
    await this.pulsar(`${VISIBLE} .premio-accesorio button`);
    this.verificar((await this.contar(`.avatar .accesorio-${acc}`)) >= 1, `${idUnidad}: Capi no se puso ${acc} al tocar "Ponérselo"`);
    this.ultimoAccesorio = acc;
    this.accesoriosGanados++;
    this.verificar((await this.contar(`${VISIBLE} .premio-estrella.ganada`)) >= 1, 'el premio no muestra ninguna estrella ganada');
    if (!this.tam.quieto) { // con movimiento reducido el confeti se oculta a propósito
      const color = await this.pagina.locator(`${VISIBLE} .confeti`).first().evaluate((e) => getComputedStyle(e).backgroundColor);
      this.verificar(color !== 'rgba(0, 0, 0, 0)', 'el confeti del premio es transparente (variables CSS sin asignar)');
    }
    await this.foto(`premio-${idUnidad}`);
    await this.avanzar(); // "Al mapa"
  }
}

/** Un poco de avance (estrellas, un error y la racha) usando el propio Almacén de la app, para probar sin jugar todo. */
async function sembrarAvance(pagina) {
  await pagina.evaluate(async () => {
    const { Almacen } = await import('./js/estado/almacen.js');
    const a = new Almacen(localStorage);
    for (const id of ['u01-e1', 'u01-e2', 'u01-e3']) a.guardarEjercicio(id, { estrellas: 3 });
    a.registrarError('bloqueada');
    a.registrarJuego();
    a.marcarUnidadCompleta('u01');
  });
  await pagina.reload();
  await pagina.waitForSelector('[data-total-estrellas]');
}

// ---------- el recorrido ----------
async function recorrer(tam) {
  const { pagina, url, consola, cerrar } = await abrir({ ancho: tam.ancho, alto: tam.alto, tactil: tam.tactil, quieto: !!tam.quieto });
  const c = new Humo(tam, pagina);
  try {
    await pagina.goto(`${url}/#/`); // sin dirección abre la portada; el mapa es #/
    await pagina.waitForSelector('.isla.abierta');
    if (SOLO_PERFILES) {
      await sembrarAvance(pagina);
      await comprobarPerfiles(c, pagina);
      await comprobarAdultos(c, pagina);
      c.fallos.push(...consola.map((l) => `[${tam.nombre}] consola: ${l}`));
      await cerrar();
      return c.fallos;
    }
    await c.comprobarTactil('el mapa');
    await c.foto('mapa-inicial');

    // El candado: ni tocando la isla ni escribiendo la dirección a mano.
    c.verificar(await pagina.locator('.isla[data-unidad="u02"]').evaluate((e) => e.classList.contains('cerrada')), 'u02 debería empezar cerrada');
    await c.pulsar('.isla[data-unidad="u02"]');
    c.verificar((await pagina.evaluate(() => location.hash)) !== '#/leccion/u02', 'tocar una isla cerrada abrió la lección');
    c.verificar(/Gana una estrella/.test(await c.globo()), 'Capi no explicó por qué la isla está cerrada');
    await pagina.goto(`${url}/#/leccion/u02`);
    await pagina.waitForTimeout(500);
    c.verificar((await pagina.evaluate(() => location.hash)) === '#/', 'escribir la dirección de una isla cerrada se saltó el candado');

    for (const [i, id] of LISTAS.entries()) {
      await c.jugarLeccion(id);
      const siguiente = LISTAS[i + 1] ?? PRIMERA_PENDIENTE;
      if (LISTAS[i + 1]) {
        await pagina.waitForSelector(`.isla[data-unidad="${siguiente}"].abierta`);
        await c.foto(`mapa-${siguiente}-abierta`);
      }
    }

    // Lo guardado.
    const datos = await c.leer();
    const perfil = datos.perfiles[datos.activo];
    let esperadas = 0;
    for (const id of LISTAS) {
      for (const d of (await cargarLeccion(id)).diapositivas) {
        for (const ej of ejerciciosDe(d)) {
          const quiere = ej.id === EJERCICIO_CON_ERROR ? 2 : 3;
          esperadas += quiere;
          c.verificar(perfil.ejercicios[ej.id]?.estrellas === quiere, `${ej.id}: guardó ${perfil.ejercicios[ej.id]?.estrellas} estrellas y se esperaban ${quiere}`);
        }
        if (d.tipo === 'partida') { // la partida se dejó con "Terminar" en el nivel fácil: 1 estrella
          const id = `${d.id}-facil`;
          esperadas += 1;
          c.verificar(idsDePartida(d).includes(id) && perfil.ejercicios[id]?.estrellas === 1, `${id}: guardó ${perfil.ejercicios[id]?.estrellas} estrellas y se esperaba 1`);
        }
      }
      c.verificar(perfil.unidadesCompletas.includes(id), `${id} no quedó marcada como completa`);
    }
    c.verificar(Object.keys(perfil.errores).length > 0, 'el error de a propósito no quedó registrado');

    // Sobrevive a recargar la página.
    await pagina.reload();
    await pagina.waitForSelector('[data-total-estrellas]');
    const total = Number(await pagina.locator('[data-total-estrellas]').innerText());
    c.verificar(total === esperadas, `tras recargar el mapa muestra ${total} estrellas y se esperaban ${esperadas}`);
    if (PRIMERA_PENDIENTE) {
      c.verificar(await pagina.locator(`.isla[data-unidad="${PRIMERA_PENDIENTE}"]`).evaluate((e) => e.classList.contains('pronto')), `${PRIMERA_PENDIENTE} debería decir Pronto`);
    }
    await c.foto('mapa-final');

    // Gamificación: racha, repaso (el ejercicio con error deliberado vuelve) y tesoros.
    await comprobarRachaYRepaso(c, pagina, { idConError: EJERCICIO_CON_ERROR, idUnidadConError: EJERCICIO_CON_ERROR.slice(0, 3) });
    await comprobarTesoros(c, pagina, { accesoriosGanados: c.accesoriosGanados, ultimoAccesorio: c.ultimoAccesorio });
    await comprobarPerfiles(c, pagina);
    await comprobarAdultos(c, pagina);
  } catch (e) {
    c.fallos.push(`[${tam.nombre}] excepción: ${e.message.split('\n')[0]}`);
    await pagina.screenshot({ path: `capturas/humo-${tam.nombre}-fallo.png` }).catch(() => {});
  }
  c.fallos.push(...consola.map((l) => `[${tam.nombre}] consola: ${l}`));
  await cerrar();
  return c.fallos;
}

const fallos = [];
for (const tam of TAMANOS.filter((t) => !SOLO || t.nombre === SOLO)) {
  const inicio = Date.now();
  const f = await recorrer(tam);
  console.log(`${f.length ? 'FALLA' : 'ok   '} ${tam.nombre} (${tam.ancho}x${tam.alto}) en ${((Date.now() - inicio) / 1000).toFixed(1)} s`);
  fallos.push(...f);
}
if (fallos.length) {
  console.log(`\n${fallos.length} problema(s):\n- ${fallos.join('\n- ')}`);
  process.exit(1);
}
console.log('\nPrueba de humo superada, consola limpia.');
