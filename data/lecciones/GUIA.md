# Cómo escribir una lección nueva (tácticas, aperturas, partidas clásicas)

Cada lección es un archivo `data/lecciones/<id>.js` con `export default { id, numero, titulo, diapositivas }`.
Son **datos puros**: nada de lógica. Modelos para copiar: `c01.js` (partida clásica), `u14.js` (tácticas con ejercicios), `u10.js` (mates).

## Reglas de oro

- Texto en español de Chile/neutro, para niños de 6 a 10 años que aprenden. Frases cortas, cálidas, sin jerga innecesaria.
  Cuando aparezca una palabra técnica (clavada, enfilada, gambito) se explica la primera vez con una imagen simple.
- **Sin emojis** en ningún archivo. **Escribe los caracteres reales** (á, é, ñ, ¡, ¿, –, …); jamás secuencias `\u00e1`.
- Las jugadas salen de **partidas reales verificadas**, nunca de memoria:
  `node tools/buscar-partida.mjs <apellido1> <apellido2> [--anio=1858] [--max=3]` busca en los 3797 PGN de la carpeta de Eric
  y devuelve las jugadas ya normalizadas. Si no aparece, usa el explorador de Lichess
  (`https://explorer.lichess.ovh/masters?play=e2e4,e7e5`) o la API de partidas de Lichess, y cita la fuente en un comentario del archivo.
- Las explicaciones de Capi son **originales** (se publican bajo CC BY 4.0). No copies comentarios de libros ni de cursos.
- Cada paso de la línea se pone a prueba con el validador: `node tools/validar.mjs <id>` (debe terminar en "Todo en orden").
- No toques archivos fuera de tus lecciones (`data/unidades.js`, `js/`, `css/`, `tools/` son del coordinador).

## Diapositivas disponibles

`portada`, `explicacion`, `tuTurno` (un ejercicio), `desafio` (varios ejercicios), `linea` (apertura/partida comentada), `premio`.
Mira `u14.js` para ver `explicacion`/`desafio` con tablero y marcas.

### Ejercicio (`tuTurno` / `desafio`)

```js
{ id: 't01-e1', tipo: 'mueve', modo: 'ajedrez', fen: '...', objetivo: 'mate1', solucion: ['c3d5'],
  enunciado: '...', explicacion: '...', pistas: { 'no-cumple-objetivo': '...' } }
```

- Objetivos útiles aquí: `mate1`, `captura`, `llega` (con `destino`), `toca` (con `acepta: { lista: [...] }`).
- `solucion` lista **todas** las jugadas válidas en UCI. El validador falla si hay otra jugada que cumple el objetivo y no la declaraste.
- **Siempre mueven las blancas** en los ejercicios (test del proyecto). Si tu posición real tiene turno negro, voltea los colores
  del FEN (mirror) o elige otra posición.
- Los ids de ejercicio son únicos en todo el proyecto: `<idLección>-e1`, `-e2`…
- Una lección de tácticas lleva 5 a 8 ejercicios repartidos en 2 o 3 diapositivas, de más fácil a más difícil.

### Diapositiva `linea`

```js
{
  tipo: 'linea',
  id: 'c02-linea',            // único; es el id de ejercicio que da estrellas
  titulo: 'La Ópera de Morphy',
  cabecera: 'Morphy – Duque de Brunswick y Conde Isouard · París, 1858',
  lado: 'w',                  // 'w' o 'b': qué color lleva el niño en el modo "De memoria"
  fen: '...',                 // opcional; por defecto la posición inicial
  final: 'mate',              // 'mate' | 'tablas' | 'abandono' (obligatorio si la última jugada da mate)
  intro: 'Lo que dice Capi antes de empezar.',
  pasos: [
    { san: 'e4 e5',                 // una o varias jugadas en SAN, separadas por espacio
      di: 'Explicación de Capi (máx. 260 caracteres).',
      hacer: [{ marcar: ['f7'], tipo: 'zona' }, { flecha: ['c4', 'f7'] }],   // opcional
      variantes: [{ nombre: '¿Y si 2…d6?', san: 'd6 d4', di: 'Qué pasa en esa otra idea.' }] },  // opcional
  ],
}
```

Límites que el validador exige: `di` ≤ 260 caracteres; nombre de variante ≤ 40; al menos 2 pasos y 4 jugadas en total;
las variantes parten de la posición **al final** del paso (son alternativas a la jugada que viene después en la línea principal) y no pueden empezar igual que esa jugada;
`tipo` de marca ∈ `luz, sol, luna, x, objetivo, pista, zona, v1, v3, v5, v9`; solo se corona en dama.

Consejos de didáctica:
- Agrupa 1 o 2 jugadas por paso (una de cada bando) y explica **la idea**, no solo "qué se jugó".
- Marca con `hacer` lo que Capi está señalando (la casilla débil, la amenaza). No pongas más de 2 o 3 marcas por paso.
- Una variante por paso como máximo en partidas; en aperturas pueden ser varias (es lo que se aprende: "¿y si juega otra cosa?").
- Partidas clásicas largas: recorta a la parte memorable (hasta unas 25 jugadas por bando, terminando en un momento natural: un mate, una
  ventaja decisiva o el abandono). Si recortas, di en `intro` cuánto dura la partida completa y cómo terminó.

## Estructura de cada tipo de lección

- **Táctica (`t01`–`t06`)**: `portada` → `explicacion` (la idea con un tablero y marcas) → `tuTurno` (el más fácil) → `explicacion`
  (variante o truco) → `desafio` (3 a 5 ejercicios) → `premio`. Opcional: una `linea` corta de una partida real donde aparezca el motivo.
- **Apertura (`a01`–`a04`)**: `portada` → `linea` principal (de memoria, 8 a 12 jugadas por bando) con las variantes más comunes
  (trampas incluidas) → 1 o 2 `tuTurno` con la jugada clave → `premio`.
- **Partida clásica (`c02`–`c20`)**: como `c01`: `portada` → `linea` → 1 a 3 `tuTurno` con el golpe decisivo → `premio`.
  La `portada` cuenta quiénes jugaron, dónde y cuándo (solo datos que figuren en las cabeceras del PGN o que estén bien establecidos).

## Aperturas por niveles y trampas (zonas `aperturas`, `intermedias`, `avanzadas`, `trampas`)

Ids y `numero`: `a01`–`a12` (básicas), `i01`–`i12` (medias), `v01`–`v10` (avanzadas), `x01`–`x10` (trampas). El `numero` de la lección es el puesto
dentro de su zona (`a05` → 5, `i03` → 3, `v10` → 10, `x07` → 7) y el título debe ser el de `data/unidades.js`. Ids de línea: `<id>-<tema>` (`i01-cerrada`); de ejercicio: `<id>-e1`…
La voz es la de Capi, pero en medias y avanzadas el vocabulario puede ser un poco más técnico (columna abierta, estructura, ruptura) si lo explica con una imagen simple.
En la `cabecera` de cada `linea` anota el bando y el estilo: `· peones centrales` o `· fianchetto` (alfil en g2/g7/b2/b7) cuando aplique.

| Nivel | Líneas (`linea`) | Jugadas por bando | Variantes | Otras diapositivas |
| --- | --- | --- | --- | --- |
| Básica `aNN` | 1 principal | 8 a 10 | 2 a 4 en total | 2 `tuTurno` |
| Media `iNN` | 2 o 3 (sistema principal + las respuestas más comunes del rival) | 10 a 12 | 3 a 6 por línea | 1 `explicacion` ("el plan de cada bando" con tablero y marcas) + 3 o 4 ejercicios (`tuTurno` y 1 `desafio` de 2 o 3) |
| Avanzada `vNN` | 3 o 4 (columna principal + subvariantes críticas) | 12 a 16 | 4 a 8 por línea | 1 o 2 `explicacion` (estructura de peones, planes, errores típicos) + 1 `desafio` de 3 o 4 + 1 o 2 `tuTurno` |
| Trampas `xNN` | 3 o 4 trampas, una `linea` corta cada una (6 a 12 jugadas) | las de la trampa | "¿Y si no cae?" con la defensa correcta | 1 `tuTurno` por trampa ("¡Aprovecha la trampa!") + 1 `desafio` final "¿Caes o no caes?" |

En una trampa, `lado` es el bando que **la pone** (el que sale ganando); la `intro` dice cómo se arma y los pasos explican por qué el rival "muerde".
Cada trampa debe enseñar también la defensa: una variante `¿Y si no cae?` o `Cómo evitarla`, para que se aprenda a ponerla **y** a no caer.
Las aperturas básicas y medias se presentan con la idea de cada bando (centro, desarrollo, enroque, plan) y no solo con jugadas.

### De dónde salen las jugadas (obligatorio)

Todo sale de los PGN de la carpeta de Eric, con el explorador (`tools/explorar-apertura.mjs`, ver su cabecera). Ejemplos:

```
node tools/explorar-apertura.mjs "e4 e5 Nf3 Nc6 Bc4 Bc5" --ruta="Italian"          # qué sigue después, con conteos de líneas
node tools/explorar-apertura.mjs "d4 d5 c4 e6" --ruta="Queen" --partidas=3 --arbol=0   # y 3 líneas completas
node tools/explorar-apertura.mjs "e4 e5 Nf3 Nc6 Bb5" --ruta="Tactics.Traps"          # el árbol de trampas (traps1-3.pgn)
```

`--ruta` es una expresión regular sobre la ruta del archivo (carpeta del curso incluida). Fuentes útiles: los cursos "Short & Sweet" (Italiana, Londres, Ruy López, Escocesa,
Eslava, Taimanov, Francesa, Holandesa, Najdorf, Gambito de Dama), `Mega Training Pack/Tactics/Traps`, `Psilohead - Trappy Repertoire`, `Bartholomew - 11 Opening Traps`
(en `entrenador-pgn/data/cursos/ff2669bab3d5.pgn`; pasa `--raiz=` apuntando a esa carpeta), los repertorios de `Mega Training Pack/! Modern Chess Database` (Marin, Avrukh, Kuljasevic...),
`Chessable PGN Collection` (`1. Openings`) y `Mega Training Pack/Openings - Learning` (`All Chess Openings a00 to a99`, `Opening Laboratory`).

Reglas de verificación:
1. Cada jugada de la línea principal (y de las variantes) debe aparecer en esas fuentes: pregunta al explorador con el prefijo de jugadas hasta ahí y comprueba que la jugada siguiente figura. Si algo no está, o es una trampa muy conocida que tus PGN no traen, puedes usarla **solo si Stockfish la respalda** (`node tools/evaluar.mjs "<fen>" --prof=18`, `tools/fen.mjs` da el FEN de una línea) y lo dices en el comentario de la cabecera del archivo.
2. Toda afirmación de Capi del tipo "gana la dama", "queda mejor" o "es un error" se comprueba con Stockfish. Una trampa que no funciona (la refutación es simple y el rival queda bien) se descarta o se presenta como "trampa que falla si el rival sabe".
3. No se inventan nombres, jugadores, años ni anécdotas. Si no estás seguro, no lo escribas: es mejor decir "una trampa clásica" que atribuirla mal.
4. Cabecera del archivo (comentarios `//`): apertura, nivel, qué archivos o cursos de PGN sirvieron (por nombre de curso, no por ruta completa), qué se comprobó con Stockfish y cualquier recorte.
5. Los textos de Capi son originales: no copies comentarios de los cursos; los PGN solo aportan jugadas, que son hechos.

### Herramientas y reglas duras para quien escribe un lote

Todas se ejecutan con `cwd` = la carpeta del proyecto, en `cmd.exe` de Windows (no existen `head`, `wc` ni `grep`: usa `findstr` o el explorador).

- `node tools\explorar-apertura.mjs "e4 e5 Nf3" --ruta="regex" [--partidas=3 --arbol=0 --largo=30]`: tus PGN como explorador (lee también las variantes). Prueba varios `--ruta`.
- `node tools\fen.mjs "e4 e5 Nf3" [--volteado] [--pos]`: FEN tras unas jugadas. Los ejercicios SIEMPRE mueven blancas; si en tu posición mueven negras usa `--volteado` y di en el enunciado que es "al espejo".
- `node tools\evaluar.mjs "<fen>" --prof=18`: Stockfish, para toda afirmación de Capi del tipo "gana material" o "es un error".
- `node tools\validar.mjs <id1> <id2>`: debe terminar en "Todo en orden".
- `set LECCIONES=a13,a14&& node --test tests\aperturas-niveles.test.mjs`: reglas de contenido (cabecera que cita PGN/Stockfish, sin emojis ni `\uXXXX`, ≤ 600 líneas, portada y premio, `lado` en cada línea; en trampas, la defensa en una variante y un desafío final). Sin la variable solo recorre lo ya activado.
- `evaluar` con `--lineas` > 1 hace una pasada de control con una sola línea y marca con `!` una mejor jugada que MultiPV se le escapó (pasa con sacrificios, como Bxf7+ en el Dragón Acelerado). Para decir "esto gana" confirma siempre con `--lineas=1` y `--prof=16` o más.

Límites del validador que conviene tener presentes: `enunciado` y `explicacion` de un ejercicio, y el `di` de cada paso de una diapositiva `explicacion`, **≤ 110 caracteres**;
`di`/`intro` de una `linea` ≤ 260; nombre de variante ≤ 40; un `desafio` lleva **de 3 a 5** ejercicios (para menos, usa `tuTurno`).

Reglas: textos con tildes reales y sin emojis (cuidado: dentro de `create_file` un `\u00e1` queda literal, escribe directamente á é í ó ú ñ ¿ ¡ …); no edites nada fuera de tus `data/lecciones/<ids>.js` (ni `unidades.js`, ni tests, ni GUIA, ni lecciones ajenas); scripts temporales solo en `%TEMP%`;
no corras `npm test`; aplica DRY (un FEN repetido va en una constante al inicio del archivo); mira un ejemplo ya terminado de tu nivel (`a05`, `i01`, `v02`...) para el tono y la estructura.
Al terminar: `validar` con tus ids, relee tus textos buscando faltas y afirmaciones dudosas, y reporta por id: título, líneas/ejercicios, fuentes PGN, qué verificaste con Stockfish y dudas o recortes.

## Para terminar

1. `node tools/validar.mjs <id>` en cada lección → "Todo en orden".
2. Relee los textos buscando: errores de ortografía, comentarios de más de 260 caracteres, afirmaciones dudosas (en caso de duda, quítala).
3. Comprueba que ningún archivo pase de 600 líneas.
