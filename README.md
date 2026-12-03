# Aprendiendo Ajedrez

Una app web para que niños de 6 a 10 años aprendan ajedrez desde cero, en español, con Capi, un caballito de madera con bufanda roja que los acompaña.

Son ocho zonas en el mapa (cada una con su pestaña):

- **Aventura** (15): del tablero a una partida completa.
- **Superaventura** (40): se abre al terminar la Aventura.
- **Tácticas** (6): clavadas, horquillas, enfilada y rayos X, descubiertas, mate del pasillo, desviar y atraer.
- **Aperturas básicas** (12): Italiana, Gambito Escocés, 1...e5 con negras, Gambito de Dama, Londres, Francesa, Caro-Kann, Escandinava, Eslava, Ataque Índico de Rey y Defensa Moderna.
- **Aperturas medias** (12): Ruy López cerrada, Berlinesa, Petroff, Dragón, Alapin y Rossolimo, India de Rey, Nimzoíndia, Catalana, Francesa (Avance y Tarrasch), Inglesa, Holandesa y Pirc/Alekhine.
- **Aperturas avanzadas** (10): Marshall, Najdorf, Sveshnikov, Grünfeld, Semieslava, Gambito de Dama a fondo, Benoni, Winawer, Italiana/Evans y Caro-Kann a fondo.
- **Trampas** (10): las trampas más comunes de cada apertura, con la defensa para no caer.
- **Clásicas** (100): partidas famosas para memorizar y comprender, con Capi explicando las ideas.

Las jugadas de las aperturas y trampas salen de los PGN de la carpeta de ajedrez de su autor; lo que no está allí lo respalda Stockfish y se declara en la cabecera de cada lección (ver `data/lecciones/GUIA.md`).

Cada unidad es un mazo de diapositivas: portada, explicación animada, "Tu turno" guiado, desafío y premio. Las aperturas y las clásicas traen además una **línea** con dos modos: "Mira" (Capi juega y explica) y "De memoria" (el niño pone sus jugadas). Hay estrellas, medallas, un mapa de aventura, accesorios para Capi, racha diaria y un repaso de los ejercicios que costaron.

Aparte de las islas, los **Primos de Capi** son 13 rivales (de 800 a 2000 de Elo, de 100 en 100) que se van desbloqueando al avanzar y a los que se juega desde la barra de arriba. Ver la sección "Los Primos de Capi".

Arriba hay una **barra de herramientas** siempre a mano: tablero libre (mueve los dos colores, carga o copia FEN y PGN), reloj de ajedrez, chuleta de bolsillo (valor de piezas, notación, mates básicos) y enlaces a Lichess.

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
node tools/humo.mjs      # prueba de humo en navegador: recorre las 15 unidades de la aventura en 4 tamaños de pantalla
node tools/humo-islas.mjs  # idem para las islas nuevas y las herramientas (móvil y horizontal)
node tools/humo-primos.mjs # idem para los Primos de Capi, con Maia-3 y Stockfish de verdad (baja ~58 MB del servidor local)
node tools/torneo-primos.mjs --partidas=4   # calibración: los primos juegan entre sí y se ajusta su Elo observado
node tools/traer-vendor.mjs   # vuelve a bajar Maia-3, ONNX Runtime y Stockfish a vendor/ (solo si falta algo)
node tools/precache.mjs  # regenera precache.json (hacerlo cada vez que se agrega o quita un archivo)
node tools/buscar-partida.mjs <apellido> <apellido> [--anio=1858]   # busca una partida en tus PGN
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

Abre la app en Chrome, juega todas las unidades de punta a punta (incluido un error a propósito, la puerta de "Tu turno" y una partida contra Capi), comprueba las estrellas guardadas, que nada se solape, que los botones midan 48 px o más y que la consola quede en cero errores. Tarda varios minutos por tamaño. `--capturas` guarda una foto de cada diapositiva en `capturas/`. `--perfiles` es una versión rápida que solo revisa perfiles y zona de adultos.

### Estructura

```
index.html, manifest.json, sw.js, precache.json
css/                   estilos
js/
  app.js               arranque y rutas
  presentacion/        mazo de diapositivas (flechas, gesto de deslizar, puerta de "Tu turno")
  tablero/             tablero SVG, piezas, marcas, arrastre
  reglas/              posiciones (chess.js y validador propio de piezas sueltas), objetivos, diagnóstico de errores
  sesion/              ejercicios, pistas que escalan, partida contra Capi
  avatar/              Capi (pixel art en assets/pipo/) y sus accesorios (assets/accesorios/); el arte se regenera con tools/pipo-arte.mjs
  ui/apilado.js        sprite stacking: Capi y las medallas giran en 3D falso (assets/apilados/, se regeneran con
                       python tools/arte/apilados.py; necesita Python con Pillow y NumPy)
  motor/               el rival de la unidad 15: minimax con poda alfa-beta, 3 niveles (y los estilos de los primos)
  primos/              los Primos de Capi: Maia-3 y Stockfish en workers, juez, comentarista, desbloqueo, Elo, descarga
  gamificacion/        estrellas, medallas, mapa, repaso, accesorios
  estado/              perfiles y progreso (localStorage), exportar e importar
  adultos/             zona de adultos
  audio/               efectos y música con WebAudio
  vendor/chess.js      chess.js (BSD-2), copiado dentro del repo
  herramientas/        barra superior: tablero libre, reloj, chuleta, Lichess
data/unidades.js       zonas (islas) y unidades
data/primos.js         las 13 fichas de los primos; data/primos/<id>.js trae los diálogos de cada uno (GUIA.md explica el esquema)
vendor/                Maia-3, ONNX Runtime y Stockfish (cada carpeta con su LICENSE y su ORIGEN.md)
data/lecciones/        una unidad por archivo: diapositivas y ejercicios (FEN, objetivo, soluciones, pistas); GUIA.md explica el esquema
assets/                iconos
tests/, tools/         pruebas y herramientas (no viajan a producción)
```

### Cómo se escribe una lección

Cada `data/lecciones/uNN.js` exporta `{ id, numero, titulo, diapositivas }`. Los ejercicios son datos puros: `id`, `fen`, `objetivo` (`llega`, `captura`, `mate1`, `corona`, `salJaque`, `recoge`, `toca`), `solucion` (todas las jugadas válidas en UCI), `enunciado`, `explicacion` y, si quieres, `pistas` propias por tipo de error. Corre `node tools/validar.mjs uNN` hasta que diga "Todo en orden".

## Los Primos de Capi

13 primos con nombre propio, carácter y avatar de pixel art: Gomi (800), Morovi (900), Menchi (1000), Fischi (1100), Muzi (1200), Henri (1300), Marinita (1400), Talito (1500), Polgi (1600), Karpi (1700), Arbuni (1800), Vasqui (1900) y Gapri (2000). Se entra por el botón **Primos** de la barra de arriba.

- **Desbloqueo.** Gomi con la unidad 10 y Morovi con la 14. De Menchi a Talito, cada uno con una táctica (t01 a t06, en orden). Polgi, Karpi, Arbuni y Vasqui con 12, 14, 16 y 18 estrellas de Tácticas. Gapri con 18 estrellas y habiéndole ganado a Vasqui. El modo profesor los abre todos.
- **Cómo juegan.** Cada primo elige sus jugadas con **Maia-3**, un modelo que imita a una persona de ese Elo (con sus errores humanos, no un Stockfish recortado). Desde los 1600, Polgi, Arbuni y Gapri eligen entre las jugadas humanas las más agresivas, y Karpi y Vasqui las más posicionales; un "guardián" de Stockfish impide que el estilo los haga perder más de un punto de peón frente a la jugada que Maia prefería.
- **Qué dicen.** Stockfish juzga cada jugada del niño y el primo comenta cuando vale la pena (como mucho una vez cada 3 jugadas): un jaque, una dama capturada, una jugada muy buena, una muy mala o tres flojas seguidas. **Los errores no castigan**: el primo nunca se burla, y si el niño se rinde, no pasa nada (no cuenta ni mueve su Elo).
- **El Elo del niño** empieza en 800 y solo sirve para decirle al modelo contra quién juega; nunca se muestra como puntaje. Cada primo guarda su récord de partidas.
- **Descarga.** Maia-3 pesa unos 58 MB: se baja una sola vez, la primera vez que se juega, con aviso de wifi y barra de progreso, y queda en una caché propia (`primos-maia-v1`) que no se borra al actualizar la app. Quien no quiera esperar elige **Jugar en modo ahorro**: Stockfish (1,7 MB) con la fuerza limitada, sin descargar nada más. El código y el arte de los primos sí entran en el precache; los motores no.
- **Aislamiento entre orígenes.** Stockfish necesita memoria compartida, y eso exige que la página esté aislada (cabeceras COOP `same-origin` y COEP `require-corp`). GitHub Pages no deja poner cabeceras, así que las agrega el service worker (`conAislamiento` en `sw.js`). En la primera visita la página todavía no está aislada: la pantalla de primos se recarga una sola vez por visita cuando el service worker ya la controla. Si aun así Stockfish no está disponible, el primo juega igual pero no comenta las jugadas. Maia no necesita nada de esto (corre con un solo hilo).
- **Si algo falla** (sin conexión antes de bajar el modelo, un navegador muy viejo), el rival cae al minimax de `js/motor/` y la partida sigue.
- **Calibración.** `node tools/torneo-primos.mjs` hace que los primos jueguen entre sí con los motores reales y ajusta un Elo observado. Resultados de la última corrida abajo.

### Rendimiento

Medido en un equipo de escritorio con `node tools/latencia-primos.mjs` y en las partidas reales de `tools/humo-primos.mjs`:

- Maia-3 tarda en cargar un segundo y contesta en 150 a 340 ms por jugada; en una partida completa (con el juez y el comentarista) el primo responde en una mediana de 530 ms y como máximo 780 ms.
- Stockfish carga en unos 400 ms y juzga cada jugada del niño en menos de 120 ms (la app le da como máximo 3 s y sigue sin comentar si no responde).
- Memoria: el heap de JavaScript queda en unos 20 MB (el modelo vive en el motor de WebAssembly, que no se ve ahí).
- **No está medido en un celular real.** Chrome no frena los workers donde corren los motores, así que la simulación de CPU lenta no sirve para esto. Si en un aparato de gama media una jugada pasa de 2 s, la salida es el "modo ahorro" (Stockfish limitado), que ya existe y se elige al jugar.

### Calibración (88 partidas entre primos, Maia-3 y Stockfish reales)

Cada primo juega 4 partidas (2 con cada color) contra su vecino de arriba y de abajo, y contra el que está 3 puestos más allá; tope de 140 jugadas (4 partidas se resolvieron por material). El "Elo observado" es un ajuste de máxima verosimilitud anclado al promedio nominal (`--partidas=4 --pestanas=4 --saltos=1,3`, unos 12 minutos en un equipo de escritorio).

| Primo | Elo del primo | Estilo | Partidas | Puntos | Elo observado |
| --- | --- | --- | --- | --- | --- |
| Gomi | 800 | natural | 8 | 3 | 997 |
| Morovi | 900 | natural | 12 | 4,5 | 965 |
| Menchi | 1000 | natural | 12 | 5 | 1050 |
| Fischi | 1100 | natural | 16 | 11 | 1233 |
| Muzi | 1200 | natural | 16 | 7 | 1121 |
| Henri | 1300 | natural | 16 | 6,5 | 1141 |
| Marinita | 1400 | natural | 16 | 5,5 | 1195 |
| Talito | 1500 | natural | 16 | 6,5 | 1334 |
| Polgi | 1600 | dinámico | 16 | 9,5 | 1668 |
| Karpi | 1700 | posicional | 16 | 8,5 | 1732 |
| Arbuni | 1800 | dinámico | 12 | 8,5 | 1921 |
| Vasqui | 1900 | posicional | 12 | 8,5 | 1984 |
| Gapri | 2000 | dinámico | 8 | 4 | 1858 |

Qué se lee ahí, con honestidad: con 8 a 16 partidas por primo, el ruido es de unas decenas de puntos y la tabla solo permite juicios gruesos.

- El orden general se sostiene: los de 1600 o más superan a los de 1500 o menos, y dentro de ese grupo suben de a poco.
- Entre Gomi, Morovi y Menchi (800 a 1000) no se nota diferencia (se les ve en torno a 1000), y Fischi sale 100 puntos más fuerte de lo previsto. Para niños de 6 a 10 años el tramo bajo sigue siendo fácil, pero el escalón entre 800 y 1000 es más parejo que el nombre sugiere.
- Gapri (2000) sale unos 140 puntos bajo su Elo con solo 8 partidas, la mitad tablas: es lo que cabe esperar de un estilo agresivo contra Vasqui, que es posicional y sólido.
- Maia-3 está entrenado con partidas de Lichess, así que su Elo es el de esa escala (no el FIDE, ni el de un colegio); "1000" es un jugador casual de Lichess, bastante más fuerte que un niño que acaba de aprender.

No se tocó ningún parámetro a partir de estos números: con tan pocas partidas, ajustar sería perseguir ruido. Si se quiere afinar, correr `node tools/torneo-primos.mjs --partidas=12` (unos 35 minutos) y mirar la tendencia.

## Decisiones de diseño

- **Sin voz.** Capi solo escribe; no se usa `speechSynthesis`. El botón de silencio apaga efectos y música.
- **Los errores no castigan.** Capi nunca dice "mal" ni "incorrecto". Las pistas escalan: un empujoncito, una pista visual y, al tercer error, "¿Te muestro?" con una demostración que el niño repite.
- **En los ejercicios el niño siempre lleva las blancas** y corona siempre en dama, para simplificar. Solo en las líneas de memoria puede llevar las negras (campo `lado`).
- **Las lecciones nuevas siguen siendo datos puros.** El esquema (incluida la diapositiva `linea`) está en `data/lecciones/GUIA.md`.
- **Privacidad.** No sale ni un byte del dispositivo. Para cambiar de dispositivo, la zona de adultos exporta e importa el progreso como archivo.
- **El motor usa partes internas de chess.js** (a través de un único adaptador, `js/motor/chess-rapido.js`) para ser unas 30 veces más rápido. Si actualizas chess.js, `tests/motor-rapido.test.mjs` te dice si algo cambió.

## Créditos y licencias

El código es GPL-3.0 ([LICENSE](LICENSE)); hasta el commit `c42d1d1` fue MIT, y pasó a GPL al incorporar a los Primos de Capi, que usan Maia-3 y Stockfish (ambos GPL-3.0). Los textos, ejercicios y el arte original son CC BY 4.0 ([LICENSE-CONTENIDO.md](LICENSE-CONTENIDO.md)). El detalle y los créditos de terceros están en [CREDITOS.md](CREDITOS.md).
