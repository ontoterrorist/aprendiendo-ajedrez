// Piezas compartidas por las herramientas que leen los PGN de la carpeta de ajedrez (buscar-partida, verificar-partidas).
// Recorrer 1 GB de PGN tarda ~40 s, así que se guarda un índice de cabeceras en tools/.cache/pgn.json (no va a git):
// la primera consulta lo crea y las siguientes tardan una fracción de segundo. Para rehacerlo, borra esa carpeta.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ_POR_DEFECTO = process.env.AJEDREZ_RAIZ ?? `${process.env.USERPROFILE}/OneDrive/Desktop/Ajedrez`;
const RUTA_CACHE = fileURLToPath(new URL('./.cache/pgn.json', import.meta.url));

/** Sin mayúsculas ni acentos: "Löwenthal" y "lowenthal" son lo mismo. */
export const normalizar = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Cada archivo .pgn debajo de `carpeta`, en cualquier profundidad. */
export async function* archivosPgn(carpeta) {
  for (const e of await readdir(carpeta, { withFileTypes: true }).catch(() => [])) {
    const ruta = join(carpeta, e.name);
    if (e.isDirectory()) yield* archivosPgn(ruta);
    else if (/\.pgn$/i.test(e.name)) yield ruta;
  }
}

/** Valor de una cabecera PGN ("White", "Date"...) o '' si no está. */
export const cabecera = (texto, etiqueta) => texto.match(new RegExp(`\\[${etiqueta} "([^"]*)"\\]`))?.[1] ?? '';

/** Parte un archivo PGN en partidas: cada una empieza en un "[Event". */
export const partidasDe = (texto) => texto.split(/\r?\n(?=\[Event )/).filter((p) => p.includes('[Event '));

/**
 * Índice de todas las partidas sin repetir (la misma partida suele estar en varios cursos):
 * { archivos: [ruta], partidas: [{ a: índice del archivo, n: número de partida en el archivo, b, n2, f, e, r }] }
 * con blancas, negras, fecha, evento y resultado tal cual vienen en el PGN, más `j` = "blancas negras" normalizado para buscar.
 */
export async function cargarIndice(raiz = RAIZ_POR_DEFECTO) {
  if (existsSync(RUTA_CACHE)) {
    const guardado = JSON.parse(await readFile(RUTA_CACHE, 'utf8'));
    if (guardado.raiz === raiz) return guardado;
  }
  console.error('Creando el índice de PGN (una sola vez, ~1 minuto)...');
  const archivos = [];
  const partidas = [];
  const vistas = new Set();
  for await (const ruta of archivosPgn(raiz)) {
    const texto = await readFile(ruta, 'utf8').catch(() => '');
    const lista = partidasDe(texto);
    if (!lista.length) continue;
    const a = archivos.push(ruta) - 1;
    lista.forEach((p, n) => {
      const [b, n2, f, e, r] = ['White', 'Black', 'Date', 'Event', 'Result'].map((c) => cabecera(p, c));
      const clave = `${b}|${n2}|${f}|${e}|${r}|${p.length}`;
      if (vistas.has(clave)) return;
      vistas.add(clave);
      partidas.push({ a, n, b, n2, f, e, r, j: normalizar(`${b} ${n2}`) });
    });
  }
  const indice = { raiz, archivos, partidas };
  await mkdir(fileURLToPath(new URL('./.cache', import.meta.url)), { recursive: true });
  await writeFile(RUTA_CACHE, JSON.stringify(indice));
  return indice;
}

/** Texto PGN de una partida del índice. */
export async function textoDePartida(indice, p) {
  return partidasDe(await readFile(indice.archivos[p.a], 'utf8'))[p.n];
}

/** ¿La entrada del índice la juegan todos esos apellidos (ya normalizados) y es del año dado (en fecha o evento)? */
export const coincide = (p, nombres, anio = '') =>
  nombres.every((n) => p.j.includes(n)) && (!anio || p.f.startsWith(anio) || p.e.includes(anio));
