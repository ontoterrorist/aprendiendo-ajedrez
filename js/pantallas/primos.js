// Los primos de Capi: la sala (elegir primo), el color, la descarga de Maia-3 (una vez) y la partida con su voz.
// Los motores solo viven mientras esta pantalla está abierta; al salir se cierran (en un celular pesan).
import { h } from '../ui/dom.js';
import { icono } from '../ui/iconos.js';
import { botonAccion } from '../ui/botones.js';
import { Avatar } from '../avatar/avatar.js';
import { crearCajaTablero } from '../presentacion/cajaTablero.js';
import { cargarDialogos, primoPorId, rutaDeCara } from '../../data/primos.js';
import { esperarControlDelServiceWorker, estaAislada } from '../primos/capacidades.js';
import { registrarYa } from '../pwa.js';
import { GestorMotores, TOTAL_MAIA_MB } from '../primos/motores.js';
import { crearSesionPrimo, registrarFinal } from '../primos/partida-primo.js';
import { progresoDePrimos } from '../primos/progreso-primos.js';
import { condicionDe, crearCelebracion, crearSala } from './primos-lobby.js';
import { TEXTOS_PRIMOS as T } from '../textos/primos.js';

const CLAVE_RECARGA = 'primos-recarga'; // se recarga una sola vez por visita para que el service worker aísle la página

/**
 * Si el service worker manda (o va a mandar en unos segundos, en la primera visita) pero esta página se cargó antes que él,
 * una recarga basta para que Stockfish funcione. Las visitas siguientes ya llegan aisladas y no esperan nada.
 */
async function recargarSiHaceFalta(avatar) {
  if (estaAislada()) return false;
  await registrarYa(); // el registro normal espera a que la página esté libre; aquí hace falta ya, y es la misma promesa
  const esperando = esperarControlDelServiceWorker();
  if (!navigator.serviceWorker?.controller) avatar.decir(T.preparando, { estado: 'pensando' }); // solo se nota en la primera visita
  if (!(await esperando)) return false;
  try {
    if (sessionStorage.getItem(CLAVE_RECARGA)) return false;
    sessionStorage.setItem(CLAVE_RECARGA, '1');
  } catch { return false; }
  avatar.decir(T.recargando, { estado: 'contento' });
  setTimeout(() => location.reload(), 1200);
  return true;
}

export async function mostrarPrimos(app) {
  const { shell, almacen, sonido, avatar } = app;
  shell.pantalla('herramienta', 'primos');
  if (await recargarSiHaceFalta(avatar)) return { destruir() {} };
  if (location.hash !== '#/primos') return { destruir() {} }; // el niño se fue mientras esperábamos al service worker

  const motores = new GestorMotores();
  const el = h('div', { class: 'primos' });
  shell.escena.replaceChildren(el);
  let sesion = null;
  let restaurarGuia = null;
  let destruida = false;

  const volverAPipo = () => {
    shell.pantalla('herramienta', 'primos'); // quita la marca de "partida en curso": vuelve la barra de arriba
    sesion?.destruir();
    sesion = null;
    restaurarGuia?.();
    restaurarGuia = null;
  };
  const mostrarVista = (...hijos) => el.replaceChildren(...hijos);

  // ---------- la sala ----------
  async function sala() {
    volverAPipo();
    const progreso = await progresoDePrimos(almacen);
    if (destruida) return;
    if (progreso.sinAvisar.length) return celebrar(primoPorId(progreso.sinAvisar[0]));
    mostrarVista(crearSala(progreso, almacen.perfil.primos.record, (primo, abierto) => {
      if (abierto) return elegirColor(primo);
      avatar.decir(condicionDe(primo), { estado: 'animando' });
    }));
    const hay = progreso.desbloqueados.length > 0;
    avatar.temaFrases = [hay ? T.saludoPipo : T.saludoVacio];
    avatar.decir(hay ? T.saludoPipo : T.saludoVacio, { estado: 'contento' });
  }

  /** Un primo recién desbloqueado: se celebra y se anota que ya se avisó. Al seguir, la sala celebra al próximo, si lo hay. */
  async function celebrar(primo) {
    const celebracion = await crearCelebracion(primo, {
      sonido,
      animar: app.animar(),
      alSeguir: () => { almacen.avisarPrimos([primo.id]); sala(); },
    });
    if (destruida) return;
    mostrarVista(celebracion.el);
    avatar.decir(T.quiereJugar(primo.nombre), { estado: 'celebrando' });
    celebracion.boton.focus();
  }

  // ---------- antes de jugar ----------
  function elegirColor(primo) {
    const opcion = (color, texto, aria, pieza) => h('button', {
      class: 'primos-color', type: 'button', 'data-color': color, 'aria-label': aria, onClick: () => prepararPartida(primo, color),
    }, icono(pieza, 56), h('span', {}, texto));
    mostrarVista(h('div', { class: 'primos-eleccion', style: { '--acento-primo': primo.paleta.acento } },
      h('img', { class: 'primo-retrato', src: rutaDeCara(primo.id, 'reposo'), alt: '', width: 120, height: 144 }),
      h('h2', { class: 'primos-titulo' }, T.elegirColor(primo.nombre)),
      h('div', { class: 'primos-colores' }, opcion('w', T.blancas, T.blancasAria, 'wk'), opcion('b', T.negras, T.negrasAria, 'bk')),
      botonAccion('flecha-izq', T.volver, sala, { etiqueta: T.volver })));
    avatar.decir(T.elegirColor(primo.nombre), { estado: 'atento' });
  }

  async function prepararPartida(primo, color, { ahorro = false } = {}) {
    if (!ahorro && !(await motores.maiaDescargado())) return ofrecerDescarga(primo, color);
    mostrarVista(h('p', { class: 'primos-espera', role: 'status' }, T.pensandoMotor));
    avatar.decir(T.pensandoMotor, { estado: 'pensando' });
    try {
      const maia = ahorro ? null : await motores.maia();
      const stockfish = await motores.stockfish(); // sin él (página sin aislar) el primo juega igual, sin comentar las jugadas
      if (destruida) return;
      if (ahorro && !stockfish) {
        avatar.decir(T.sinModoAhorro, { estado: 'animando' });
        return elegirColor(primo);
      }
      await jugar(primo, color, { maia, stockfish });
    } catch {
      if (destruida) return;
      avatar.decir(T.motorFallo, { estado: 'animando' });
      ofrecerDescarga(primo, color, T.motorFallo);
    }
  }

  function ofrecerDescarga(primo, color, aviso = T.descargaAviso(TOTAL_MAIA_MB)) {
    const barra = h('progress', { class: 'primos-barra', max: 100, value: 0, hidden: true, 'aria-label': T.descargando });
    const pct = h('span', { class: 'primos-pct', 'aria-live': 'polite' });
    const estado = h('p', { class: 'primos-descarga-aviso', role: 'status' }, aviso);
    const botones = h('div', { class: 'herr-barra' });
    const bajar = botonAccion('cargar', T.descargar, descargar, { principal: true, etiqueta: T.descargar, rol: 'descargar' });
    const ahorrar = botonAccion('rayo', T.modoAhorro, () => prepararPartida(primo, color, { ahorro: true }), { etiqueta: T.modoAhorro, rol: 'modo-ahorro' });
    const atras = botonAccion('flecha-izq', T.ahoraNo, sala, { etiqueta: T.ahoraNo });
    botones.append(bajar, ahorrar, atras);
    mostrarVista(h('div', { class: 'primos-descarga' }, h('h2', { class: 'primos-titulo' }, T.descargaTitulo), estado, barra, pct, botones));
    avatar.decir(T.descargaAviso(TOTAL_MAIA_MB), { estado: 'atento' });

    async function descargar() {
      botones.hidden = true;
      barra.hidden = false;
      estado.textContent = T.descargando;
      try {
        await motores.descargarMaia(({ fraccion }) => {
          const valor = Math.round(fraccion * 100);
          barra.value = valor;
          pct.textContent = T.progreso(valor);
          barra.setAttribute('aria-valuetext', T.progresoAria(valor));
        });
      } catch {
        if (destruida) return;
        barra.hidden = true;
        pct.textContent = '';
        botones.hidden = false;
        estado.textContent = T.descargaFallo;
        avatar.decir(T.descargaFallo, { estado: 'animando' });
        return;
      }
      if (!destruida) prepararPartida(primo, color);
    }
  }

  // ---------- la partida ----------
  async function jugar(primo, color, { maia, stockfish }) {
    const dialogos = await cargarDialogos(primo.id);
    if (destruida) return;
    let comentarista = null;
    const primoAvatar = new Avatar({
      sonido,
      opcionesSvg: { ruta: (cara) => rutaDeCara(primo.id, cara), etiqueta: `${primo.nombre}, primo de Capi` },
      etiqueta: `${primo.nombre}: tócame`,
      frases: (banco) => comentarista?.deBanco(banco) ?? '',
    });
    restaurarGuia = shell.ponerGuia(primoAvatar);
    shell.diapositiva('primos-partida'); // en pantallas bajas la barra de arriba se esconde para darle sitio al tablero (css/primos.css)

    const { tablero, caja } = crearCajaTablero({ ...app, animar: app.animar() }, undefined);
    caja.classList.add('herr-tablero');
    tablero.orientar(color === 'b'); // con negras, el niño ve sus piezas abajo
    const estado = h('p', { class: 'herr-estado', 'aria-live': 'polite' }, T.jugando(primo.nombre, color));
    const final = h('div', { class: 'primos-final', hidden: true });
    const botones = {
      pista: botonAccion('pista', T.pista, () => sesion?.pedirPista(), { rol: 'pista' }),
      terminar: botonAccion('cerrar', T.terminar, () => sesion?.preguntarTerminar(), { rol: 'terminar' }),
    };
    const barra = h('div', { class: 'herr-barra' }, botones.pista, botones.terminar);
    const nota = !maia ? h('p', { class: 'primos-nota' }, T.modoAhorroEnCurso) : null;
    mostrarVista(h('div', { class: 'herr herr-con-tablero primos-partida', 'data-primo': primo.id }, estado, caja, barra, final, nota));
    tablero.coordenadas(almacen.ajustes.coordenadas);

    const repintar = () => {
      const enCurso = !!sesion && !sesion.terminada;
      botones.pista.disabled = !enCurso || sesion.ocupado;
      botones.terminar.disabled = !enCurso;
    };
    const ofrecerAyuda = () => primoAvatar.decir(T.pista, {
      estado: 'atento',
      acciones: [
        { texto: T.pista, icono: 'pista', principal: true, onClick: () => sesion?.pedirPista() },
        { texto: T.terminar, icono: 'cerrar', onClick: () => sesion?.preguntarTerminar() },
      ],
    });
    primoAvatar.onAyuda = ofrecerAyuda;

    const creada = crearSesionPrimo({
      primo, dialogos, colorNino: color, tablero, avatar: primoAvatar, sonido, maia, stockfish,
      eloNino: () => almacen.eloNino,
      alTerminar: (res) => { registrarFinal(almacen, primo, res); mostrarFinal(primo, final, creada.comentarista); },
      alError: (tipo) => almacen.registrarError(tipo),
      alCambiar: repintar,
    });
    comentarista = creada.comentarista;
    sesion = creada.sesion;
    primoAvatar.temaFrases = [];
    const saludo = comentarista.decir('saludo');
    sesion.iniciar();
    primoAvatar.decir(saludo.frase, { estado: saludo.estado });
    repintar();
  }

  function mostrarFinal(primo, contenedor, comentarista) {
    contenedor.hidden = false;
    contenedor.replaceChildren(
      h('p', { class: 'primo-cita' }, comentarista.frase('revancha')),
      h('div', { class: 'herr-barra' },
        botonAccion('repetir', T.otraVez(primo.nombre), () => elegirColor(primo), { principal: true, etiqueta: T.otraVez(primo.nombre), rol: 'revancha' }),
        botonAccion('primos', T.otroPrimo, sala, { etiqueta: T.otroPrimo, rol: 'otro-primo' })));
  }

  sala();
  return {
    destruir() {
      destruida = true;
      volverAPipo();
      motores.cerrar();
      el.remove();
    },
  };
}
