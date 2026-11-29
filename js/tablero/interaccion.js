// Interacción del tablero: tocar dos casillas o arrastrar una pieza.
// Todo con Pointer Events (ratón, dedo y lápiz funcionan igual).
import { COLUMNAS } from '../reglas/casillas.js';
import { CASILLA } from './marcas.js';

const UMBRAL_ARRASTRE = 8; // píxeles antes de considerar que arrastra

function casillaEn(tablero, ev) {
  const ctm = tablero.svg.getScreenCTM();
  if (!ctm) return null;
  const pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(ctm.inverse());
  const x = Math.floor(pt.x / CASILLA);
  const y = Math.floor(pt.y / CASILLA);
  const col = tablero.voltea ? 7 - x : x;
  const fila = tablero.voltea ? y + 1 : 8 - y;
  return x >= 0 && x < 8 && y >= 0 && y < 8 ? COLUMNAS[col] + fila : null;
}

function puntoDelUsuario(tablero, ev) {
  return new DOMPoint(ev.clientX, ev.clientY).matrixTransform(tablero.svg.getScreenCTM().inverse());
}

export function conectarInteraccion(t) {
  let toque = null; // el dedo/ratón que está abajo

  const intentar = (from, to) => {
    t.seleccionar(null);
    const acepta = t.onIntento(from, to);
    if (!acepta) t.devolver(from);
  };

  t.svg.addEventListener('pointerdown', (ev) => {
    if (!t.habilitado || toque) return;
    const sq = casillaEn(t, ev);
    if (!sq) return;
    t.onMirar(ev.clientX, ev.clientY);
    t.onToque(sq, { x: ev.clientX, y: ev.clientY });
    if (t.modoToque) return;

    const puede = t.puedeSeleccionar(sq);
    toque = { id: ev.pointerId, sq, x: ev.clientX, y: ev.clientY, arrastra: false, yaEstabaSeleccionada: t.seleccion === sq, puede };

    if (t.seleccion && t.seleccion !== sq && !puede) {
      // Segunda pulsación: es el destino del movimiento.
      const origen = t.seleccion;
      toque = null;
      intentar(origen, sq);
      return;
    }
    if (puede && t.seleccion !== sq) {
      t.seleccionar(sq);
      t.onSeleccion(sq);
    }
    if (puede) t.svg.setPointerCapture(ev.pointerId);
  });

  t.svg.addEventListener('pointermove', (ev) => {
    if (!toque) {
      if (ev.pointerType === 'mouse') t.onMirar(ev.clientX, ev.clientY); // Pipo sigue al ratón
      return;
    }
    if (ev.pointerId !== toque.id) return;
    t.onMirar(ev.clientX, ev.clientY);
    if (!toque.puede) return;
    if (!toque.arrastra && Math.hypot(ev.clientX - toque.x, ev.clientY - toque.y) > UMBRAL_ARRASTRE) {
      toque.arrastra = true;
      const g = t.piezas.get(toque.sq);
      g?.classList.add('arrastrando');
      if (g) t.capaPiezas.append(g);
    }
    if (toque.arrastra) {
      const g = t.piezas.get(toque.sq);
      const p = puntoDelUsuario(t, ev);
      if (g) g.style.transform = `translate(${p.x - CASILLA / 2}px, ${p.y - CASILLA / 2}px)`;
    }
  });

  const soltar = (ev) => {
    if (!toque || ev.pointerId !== toque.id) return;
    const { sq, arrastra, yaEstabaSeleccionada } = toque;
    toque = null;
    t.svg.releasePointerCapture?.(ev.pointerId);
    if (arrastra) {
      t.piezas.get(sq)?.classList.remove('arrastrando');
      const destino = casillaEn(t, ev);
      if (destino && destino !== sq) intentar(sq, destino);
      else t.devolver(sq);
      return;
    }
    if (yaEstabaSeleccionada) t.seleccionar(null); // tocar la misma pieza otra vez: se suelta
  };
  t.svg.addEventListener('pointerup', soltar);
  t.svg.addEventListener('pointercancel', (ev) => {
    if (toque && ev.pointerId === toque.id) {
      t.devolver(toque.sq);
      t.piezas.get(toque.sq)?.classList.remove('arrastrando');
      toque = null;
    }
  });
}
