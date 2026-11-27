# Créditos y licencias

## Código de terceros

**chess.js** v1.4.0, de Jeff Hlywa. Licencia BSD-2-Clause.
Está copiado dentro del repositorio, sin CDN, en `js/vendor/chess.js`. El texto completo de la licencia está en `js/vendor/chess.LICENSE`.
Se usa para las reglas exactas: legalidad, jaque, mate, ahogado, enroque, captura al paso y coronación.

Las herramientas de desarrollo (`tools/` y `tests/`) usan `playwright-core` (Apache-2.0) solo en el computador de quien desarrolla. No viaja con la app y no se carga en el navegador de los niños.

## Obra original de este proyecto

Todo lo demás se hizo para esta app y no copia ningún juego ni marca:

- **Pipo**, el caballito de madera con bufanda roja, en pixel art dibujado por código con [pxl](https://github.com/crsolver/claude-pxl) (MIT); fuente en `tools/arte/pipo.px.js`. Sus 15 accesorios también son pixel art hecho con pxl; fuente en `tools/arte/accesorios.px.js`.
- Las **medallas** y el **Pipo giratorio** son sprites apilados (*sprite stacking*): cada figura se dibuja por código en cuatro vistas y la skill `sprite-stacking` las talla en capas (`tools/arte/medallas.py`, `tools/arte/pipo_apilado.py`); `js/ui/apilado.js` las hace girar.
- El **set de piezas** y las marcas del tablero (`js/tablero/`).
- Los **iconos** de la interfaz y de la aplicación (`assets/`).
- Los **efectos de sonido y la música**: se sintetizan al momento con WebAudio. No hay archivos de audio.
- Los **textos** y los **ejercicios** de las 15 unidades (`data/lecciones/`). Cada posición fue comprobada con `tools/validar.mjs`.
- El **rival** de la unidad 15 (`js/motor/`): un minimax con poda alfa-beta escrito para este proyecto.

## Privacidad

La app no envía datos a ningún sitio: no hay cuentas, analítica, anuncios, fuentes ni recursos externos. El progreso vive solo en el `localStorage` del navegador.

## Licencia del proyecto

Aún no se ha elegido una licencia para el código propio, así que por defecto todos los derechos quedan reservados. Antes de publicarlo, añade un archivo `LICENSE` con la que prefieras (por ejemplo MIT para el código y CC BY 4.0 para los textos y ejercicios).
