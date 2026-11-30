// Mis tesoros: los accesorios que Capi puede llevar (uno por unidad terminada) y las medallas.
// Un accesorio cerrado enseña un candado y "Isla N" (forma + texto, no solo color).
import { h } from '../ui/dom.js';
import { icono } from '../ui/iconos.js';
import { miniPipo } from '../avatar/vestuario.js';
import { apilado, pipoGiratorio } from '../ui/apilado.js';
import { ACCESORIOS, accesoriosDesbloqueados } from '../gamificacion/coleccion.js';
import { MEDALLAS } from '../gamificacion/medallas.js';
import { TEXTOS } from '../textos/interfaz.js';

export async function mostrarColeccion(app) {
  const { shell, almacen, avatar, sonido } = app;
  shell.pantalla('coleccion');
  const abiertos = accesoriosDesbloqueados(almacen.perfil, almacen.ajustes.profesor);
  const ganadas = new Set(almacen.perfil.medallas);
  const tarjetas = new Map(); // id (o null = sin accesorio) -> botón

  const marcarPuesto = () => {
    for (const [id, boton] of tarjetas) {
      const puesto = (almacen.perfil.accesorio ?? null) === id;
      boton.classList.toggle('puesto', puesto);
      boton.setAttribute('aria-pressed', String(puesto));
    }
  };

  function elegirAccesorio(acc) {
    if (acc && !abiertos.has(acc.id)) {
      avatar.decir(TEXTOS.accesorioCerrado(acc.numero), { estado: 'animando' });
      return;
    }
    const id = acc?.id ?? null;
    almacen.ponerAccesorio(id);
    avatar.ponerAccesorio(id);
    marcarPuesto();
    sonido.reproducir(id ? 'estrella' : 'toque');
    avatar.decir(acc ? TEXTOS.accesorioPuesto(acc.nombre) : TEXTOS.accesorioQuitado, { estado: id ? 'contento' : 'reposo' });
  }

  function tarjetaAccesorio(acc) {
    const abierto = !acc || abiertos.has(acc.id);
    const nombre = acc?.nombre ?? TEXTOS.sinAccesorio;
    const boton = h('button', {
      class: `tesoro${abierto ? '' : ' cerrado'}`, type: 'button', 'aria-pressed': 'false',
      'data-accesorio': acc?.id ?? 'ninguno', 'aria-disabled': String(!abierto),
      'aria-label': abierto ? nombre : `${nombre}. ${TEXTOS.accesorioCerrado(acc.numero)}`,
      onClick: () => elegirAccesorio(acc),
    },
    abierto ? miniPipo(acc?.id ?? null) : h('span', { class: 'tesoro-candado' }, icono('candado', 40)),
    h('span', { class: 'tesoro-nombre' }, abierto ? nombre : `Isla ${acc.numero}`),
    h('span', { class: 'tesoro-puesto', 'aria-hidden': 'true' }, icono('check', 18)));
    tarjetas.set(acc?.id ?? null, boton);
    return boton;
  }

  function tarjetaMedalla(m) {
    const tengo = ganadas.has(m.id);
    const frase = tengo ? m.descripcion : TEXTOS.medallaCerrada;
    return h('button', {
      class: `tesoro medalla-tarjeta${tengo ? ' ganada' : ' cerrada'}`, type: 'button', 'data-medalla': m.id,
      'aria-label': `${m.nombre}. ${frase}`,
      onClick: () => avatar.decir(frase, { estado: tengo ? 'celebrando' : 'atento' }),
    },
    // ganada: gira despacito; cerrada: quieta, en sombra y con candado (no depende solo del color)
    h('span', { class: 'medalla-3d' },
      apilado(`medalla-${m.id}`, { escala: 2, gira: tengo && app.animar() }),
      tengo ? null : h('span', { class: 'medalla-candado', 'aria-hidden': 'true' }, icono('candado', 22))),
    h('span', { class: 'tesoro-nombre' }, m.nombre));
  }

  const el = h('div', { class: 'tesoros' },
    h('div', { class: 'pipo-gira' }, pipoGiratorio(app.animar())),
    h('h2', { class: 'tesoros-titulo' }, TEXTOS.accesoriosTitulo),
    h('div', { class: 'rejilla-tesoros' }, [null, ...ACCESORIOS].map(tarjetaAccesorio)),
    h('h2', { class: 'tesoros-titulo' }, TEXTOS.medallasTitulo),
    h('div', { class: 'rejilla-tesoros' }, MEDALLAS.map(tarjetaMedalla)));
  shell.escena.replaceChildren(el);
  marcarPuesto();

  avatar.temaFrases = [TEXTOS.saludoTesoros];
  avatar.decir(TEXTOS.saludoTesoros, { estado: 'contento' });
  return { destruir() { el.remove(); } };
}
