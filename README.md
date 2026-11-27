# Aprendiendo Ajedrez

Una app web para que niños de 6 a 10 años aprendan ajedrez desde cero, en español, con Pipo, un caballito de madera con bufanda roja que los acompaña.

Son 15 unidades (del tablero a una partida completa). Cada una es un mazo de diapositivas: portada, explicación animada, "Tu turno" guiado, desafío y premio. Hay estrellas, medallas, un mapa de aventura, accesorios para Pipo, racha diaria y un repaso de los ejercicios que costaron.

Es estática: HTML, CSS y JavaScript con módulos ES. No hay framework ni paso de compilación, no hay cuentas, analítica, anuncios ni recursos externos. Todo el progreso se queda en el navegador (`localStorage`).

## Probarla en tu computador

Los módulos ES no funcionan abriendo `index.html` con doble clic (`file://`). Hace falta un servidor local cualquiera. Con Node:

```
node tools/servir.mjs 8080
```

y abre `http://localhost:8080/`. (También sirve `python -m http.server`.)

## Publicarla en GitHub Pages

Todas las rutas son relativas, así que funciona en `https://usuario.github.io/repo/` sin cambiar nada.

1. Sube el repositorio a GitHub (`git push`).
2. En el repositorio: **Settings > Pages**.
3. En **Build and deployment** elige **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`. Guarda.
4. Espera un minuto. La dirección aparece arriba en esa misma página.

Antes de publicar una versión nueva, regenera la lista de archivos para el modo sin conexión:

```
node tools/precache.mjs
```

(La prueba `npm test` falla si olvidas hacerlo.) Esa lista lleva una versión calculada con el contenido: al cambiar cualquier archivo cambia la versión y los dispositivos se actualizan solos la próxima vez que abran la app con conexión.

## Sin conexión (PWA)

Tras la primera visita con conexión, un service worker (`sw.js`) guarda toda la app. Después funciona sin internet y se puede instalar en el celular o la tablet ("Agregar a la pantalla de inicio"). El manifiesto es `manifest.json` y los iconos están en `assets/`.

## Para quien mantiene el código

Requiere Node 20 o superior. La app misma no necesita Node; solo las herramientas.

```
npm install              # solo para las pruebas de navegador (playwright-core, usa tu Chrome instalado)
npm test                 # pruebas unitarias (reglas, diagnóstico de errores, motor, perfiles, partida, PWA...)
node tools/validar.mjs   # valida TODOS los ejercicios (ver abajo)
node tools/humo.mjs      # prueba de humo en navegador: recorre las 15 unidades en 4 tamaños de pantalla
```

### Qué valida `tools/validar.mjs`

Cada posición de cada ejercicio se comprueba con las mismas reglas que usa la app:

- el FEN es válido y le toca a las blancas;
- cada solución es legal y cumple el objetivo (un "mate en 1" termina de verdad en `isCheckmate()`);
- no existen soluciones alternativas que el ejercicio no declare, en mates y capturas;
- cada diapositiva trae los campos que necesita y sus textos son cortos.

Los ejercicios no se escriben de memoria: si una posición no pasa el validador, no entra.

### Prueba de humo

`node tools/humo.mjs [--solo=movil|minimo|horizontal|escritorio] [--capturas] [--perfiles]`

Abre la app en Chrome, juega todas las unidades de punta a punta (incluido un error a propósito, la puerta de "Tu turno" y una partida contra Pipo), comprueba las estrellas guardadas, que nada se solape, que los botones midan 48 px o más y que la consola quede en cero errores. Tarda varios minutos por tamaño. `--capturas` guarda una foto de cada diapositiva en `capturas/`. `--perfiles` es una versión rápida que solo revisa perfiles y zona de adultos.

### Estructura

```
index.html, manifest.json, sw.js, precache.json
css/                   estilos
js/
  app.js               arranque y rutas
  presentacion/        mazo de diapositivas (flechas, gesto de deslizar, puerta de "Tu turno")
  tablero/             tablero SVG, piezas, marcas, arrastre
  reglas/              posiciones (chess.js y validador propio de piezas sueltas), objetivos, diagnóstico de errores
  sesion/              ejercicios, pistas que escalan, partida contra Pipo
  avatar/              Pipo (pixel art en assets/pipo/) y sus accesorios (assets/accesorios/); el arte se regenera con tools/pipo-arte.mjs
  ui/apilado.js        sprite stacking: Pipo y las medallas giran en 3D falso (assets/apilados/, se regeneran con
                       python tools/arte/apilados.py; necesita Python con Pillow y NumPy)
  motor/               el rival: minimax con poda alfa-beta, 3 niveles
  gamificacion/        estrellas, medallas, mapa, repaso, accesorios
  estado/              perfiles y progreso (localStorage), exportar e importar
  adultos/             zona de adultos
  audio/               efectos y música con WebAudio
  vendor/chess.js      chess.js (BSD-2), copiado dentro del repo
data/lecciones/        una unidad por archivo: diapositivas y ejercicios (FEN, objetivo, soluciones, pistas)
assets/                iconos
tests/, tools/         pruebas y herramientas (no viajan a producción)
```

### Cómo se escribe una lección

Cada `data/lecciones/uNN.js` exporta `{ id, numero, titulo, diapositivas }`. Los ejercicios son datos puros: `id`, `fen`, `objetivo` (`llega`, `captura`, `mate1`, `corona`, `salJaque`, `recoge`, `toca`), `solucion` (todas las jugadas válidas en UCI), `enunciado`, `explicacion` y, si quieres, `pistas` propias por tipo de error. Corre `node tools/validar.mjs uNN` hasta que diga "Todo en orden".

## Decisiones de diseño

- **Sin voz.** Pipo solo escribe; no se usa `speechSynthesis`. El botón de silencio apaga efectos y música.
- **Los errores no castigan.** Pipo nunca dice "mal" ni "incorrecto". Las pistas escalan: un empujoncito, una pista visual y, al tercer error, "¿Te muestro?" con una demostración que el niño repite.
- **El niño siempre lleva las blancas** y corona siempre en dama, para simplificar.
- **Privacidad.** No sale ni un byte del dispositivo. Para cambiar de dispositivo, la zona de adultos exporta e importa el progreso como archivo.
- **El motor usa partes internas de chess.js** (a través de un único adaptador, `js/motor/chess-rapido.js`) para ser unas 30 veces más rápido. Si actualizas chess.js, `tests/motor-rapido.test.mjs` te dice si algo cambió.

## Créditos y licencias

Ver [CREDITOS.md](CREDITOS.md).
