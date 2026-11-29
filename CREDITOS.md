# Créditos y licencias

## Código de terceros

**chess.js** v1.4.0, de Jeff Hlywa. Licencia BSD-2-Clause.
Está copiado dentro del repositorio, sin CDN, en `js/vendor/chess.js`. El texto completo de la licencia está en `js/vendor/chess.LICENSE`.
Se usa para las reglas exactas: legalidad, jaque, mate, ahogado, enroque, captura al paso y coronación.

### Los motores de los Primos de Pipo

Todo viaja dentro del repositorio, en `vendor/`; no se pide nada a ningun servidor externo al jugar. Cada carpeta trae su `LICENSE` y un `ORIGEN.md` con la procedencia exacta y el codigo fuente correspondiente.

- **Maia-3** (`vendor/maia3/`), de Monroe, Eilender, Chalmers, Tang y Anderson (CSSLab, Universidad de Toronto), GPL-3.0. Predice la jugada que haria una persona de un Elo dado: asi juegan los primos. Paper: arXiv 2605.19091. Obtenido del repositorio `CSSLab/maia-platform-frontend`, commit `3a0a1d6e`. `js/primos/maia-codec.js` es una adaptacion propia de su codificacion del tablero.
- **ONNX Runtime Web 1.23.0** (`vendor/ort/`), Microsoft, MIT. Ejecuta el modelo de Maia en el navegador.
- **Stockfish 19, red pequena** (`vendor/stockfish/`), compilado a WebAssembly por Lichess (`lichess-org/stockfish-web`), GPL-3.0; la red NNUE es del equipo de Stockfish. Juzga las jugadas del nino para que el primo las comente, vigila el estilo de los primos de 1600 en adelante y es el "modo ahorro" si no se descarga Maia.

Las herramientas de desarrollo (`tools/` y `tests/`) usan `playwright-core` (Apache-2.0) solo en el computador de quien desarrolla. No viaja con la app y no se carga en el navegador de los niños.

## Obra original de este proyecto

Todo lo demás se hizo para esta app y no copia ningún juego ni marca:

- **Pipo**, el caballito de madera con bufanda roja, en pixel art dibujado por código con [pxl](https://github.com/crsolver/claude-pxl) (MIT); fuente en `tools/arte/pipo.px.js`. Sus 15 accesorios también son pixel art hecho con pxl; fuente en `tools/arte/accesorios.px.js`.
- Las **medallas** y el **Pipo giratorio** son sprites apilados (*sprite stacking*): cada figura se dibuja por código en cuatro vistas y la skill `sprite-stacking` las talla en capas (`tools/arte/medallas.py`, `tools/arte/pipo_apilado.py`); `js/ui/apilado.js` las hace girar.
- El **set de piezas** y las marcas del tablero (`js/tablero/`).
- Los **iconos** de la interfaz y de la aplicación (`assets/`).
- Los **efectos de sonido y la música**: se sintetizan al momento con WebAudio. No hay archivos de audio.
- Los **textos** y los **ejercicios** de las unidades (`data/lecciones/`). Cada posición fue comprobada con `tools/validar.mjs`.
- Las **herramientas** de la barra superior (tablero libre, reloj, chuleta).

## Partidas y aperturas

Las jugadas de las partidas clásicas y de los ejemplos de táctica son hechos históricos de dominio público (una partida de ajedrez no tiene autor). Se verificaron contra colecciones de partidas en PGN y, en algunos casos, contra el explorador de maestros de **Lichess** (lichess.org, datos abiertos). Los comentarios y explicaciones de Pipo son texto original de este proyecto, no copian el de ningún libro. La fuente de cada partida está citada en un comentario al inicio de su archivo en `data/lecciones/`.

La app solo enlaza a Lichess desde la herramienta "Lichess" y esos enlaces se abren en otra pestaña; no carga nada de allí.
- El **rival** de la unidad 15 (`js/motor/`): un minimax con poda alfa-beta escrito para este proyecto.

## Privacidad

La app no envía datos a ningún sitio: no hay cuentas, analítica, anuncios, fuentes ni recursos externos. El progreso vive solo en el `localStorage` del navegador.

## Licencia del proyecto

Copyright (c) 2026 Ontoterrorist. Son varias licencias, cada una para lo suyo. El código propio fue MIT hasta el commit `c42d1d1` y es GPL-3.0 desde que se incorporaron Maia-3 y Stockfish (GPL-3.0), porque la app los distribuye junto a su código:

| Qué | Licencia | Archivo |
| --- | --- | --- |
| Código propio (HTML, CSS, JS, service worker, `tools/`, `tests/`) | GPL-3.0 | [LICENSE](LICENSE) |
| Textos, ejercicios y arte original (Pipo, piezas, íconos) | CC BY 4.0 | [LICENSE-CONTENIDO.md](LICENSE-CONTENIDO.md) |
| `chess.js` | BSD-2-Clause (Jeff Hlywa) | `js/vendor/chess.LICENSE` |
| Maia-3 (modelo y tabla de jugadas) | GPL-3.0 (CSSLab) | `vendor/maia3/LICENSE` |
| Stockfish 19 y su red NNUE | GPL-3.0 | `vendor/stockfish/LICENSE` |
| ONNX Runtime Web | MIT (Microsoft) | `vendor/ort/LICENSE` |
