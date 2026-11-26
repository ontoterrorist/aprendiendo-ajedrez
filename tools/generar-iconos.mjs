// Dibuja los iconos PNG de la app (192, 512 y uno "maskable") a partir de assets/icono.svg.
// Solo hace falta volver a correrlo si cambia el icono. Uso: node tools/generar-iconos.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';

const FONDO = '#ff7a3d'; // el naranja del icono: el borde de un icono "maskable" se recorta, así que se rellena de color
const svg = await readFile(new URL('../assets/icono.svg', import.meta.url), 'utf8');
const aDataUrl = (texto) => `data:image/svg+xml;base64,${Buffer.from(texto).toString('base64')}`;

const ICONOS = [
  { archivo: 'icono-192.png', lado: 192, relleno: 0, redondeado: true },
  { archivo: 'icono-512.png', lado: 512, relleno: 0, redondeado: true },
  { archivo: 'icono-maskable-512.png', lado: 512, relleno: 0.14, redondeado: false }, // el dibujo queda en la "zona segura" central
];

const navegador = await chromium.launch({ channel: 'chrome' });
for (const { archivo, lado, relleno, redondeado } of ICONOS) {
  const pagina = await navegador.newPage({ viewport: { width: lado, height: lado } });
  const margen = Math.round(lado * relleno);
  const fondo = redondeado ? 'transparent' : FONDO;
  await pagina.setContent(`<body style="margin:0;background:${fondo};display:grid;place-items:center;width:${lado}px;height:${lado}px">
    <img src="${aDataUrl(svg)}" style="width:${lado - 2 * margen}px;height:${lado - 2 * margen}px"></body>`);
  const png = await pagina.screenshot({ omitBackground: redondeado });
  await writeFile(new URL(`../assets/${archivo}`, import.meta.url), png);
  console.log(`assets/${archivo}`);
  await pagina.close();
}
await navegador.close();
