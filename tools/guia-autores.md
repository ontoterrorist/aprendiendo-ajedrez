# Guía para escribir lecciones (Superaventura `sNN` y Clásicas `cNN`)

Todo en español, con tildes y eñes reales. **Sin emojis** en archivos ni comandos. Los niños tienen de 6 a 10 años: frases cortas, palabras simples.
Cada lección es un archivo de datos puros `data/lecciones/<id>.js` (sin lógica, sin imports salvo constantes locales). Menos de 600 líneas.
La guía del juego es **Capi** (por Capablanca): habla en primera persona, cálida, sin dar sermones. Los errores nunca se castigan.

## Herramientas (todas desde la carpeta del repo, Windows `cmd`)

| Para qué | Comando |
|---|---|
| Listar las partidas de un duelo o de un jugador (solo cabeceras) para elegir | `node tools/buscar-partida.mjs Kasparov Karpov --anio=1985 --lista --max=40` (un solo apellido vale) |
| Ver las jugadas ya normalizadas de las que coinciden | `node tools/buscar-partida.mjs <apellido1> <apellido2> --anio=1858 --max=3` |
| Ver qué partidas de una lista existen | `node tools/verificar-partidas.mjs <lista.txt>` |
| FEN tras unas jugadas (y volteado para que el niño juegue con blancas) | `node tools/fen.mjs "e4 e5 Nf3" --pos [--volteado] [--desde="<fen>"]` |
| Valorar una posición con Stockfish (para no afirmar tonterías) | `node tools/evaluar.mjs "<fen>" --prof=16 --lineas=3` |
| Validar tus lecciones (jugadas legales, objetivos, textos, tamaños) | `node tools/validar.mjs s01 s02` |

`buscar-partida.mjs` responde en segundos (usa un índice ya creado de la colección de PGN de Eric: unas 3800 archivos). El año se compara con la fecha y con el nombre del evento; algunas partidas traen fecha `????`, prueba sin `--anio` si no sale nada. Los nombres de los jugadores van sin tildes (`Lowenthal`, `Gruenfeld`, `Reti`). Si una partida aparece repetida con distintas jugadas, elige la que coincide con la fama de la partida (año y evento del encabezado PGN).
`validar.mjs` debe terminar con "Todo en orden". **No toques `data/unidades.js`, `data/indice.js` ni `precache.json`**: los actualiza quien coordina.
No hagas `git commit` ni `git push`. No uses `echo` ni `node -e` con comillas complejas: crea archivos con las herramientas de archivos.

## Regla de oro: nada inventado

- Las jugadas salen de un PGN o de la base de Lichess, nunca de memoria. El validador comprueba que sean legales, pero no que sean las de la partida.
- Los datos del encabezado (jugadores, lugar, año, resultado) son los del PGN. No inventes anécdotas ("se dice que...", apuestas, frases famosas) si no están en la fuente.
- Capi explica **lo que se ve en el tablero**: qué pieza va a dónde, qué amenaza, qué plan. Si dices que una jugada es "la mejor", "un error" o "gana una pieza", compruébalo con `evaluar.mjs`.
- Si dudas del nombre de una apertura o de una idea, usa una descripción neutra ("una defensa muy sólida") en vez de un nombre dudoso.
- Los textos de Capi son originales (licencia CC BY 4.0 del repo). No copies comentarios de libros ni de cursos.

## Formato común

```js
// Comentario de cabecera: qué partida/idea es, de dónde salen las jugadas (archivo PGN o Lichess), decisiones (por qué esta partida).
export default {
  id: 'c21', numero: 21, titulo: 'Título corto',   // numero = el número del id (c21 -> 21, s05 -> 5). El título debe coincidir con data/unidades.js SOLO si te lo pidieron.
  diapositivas: [
    { tipo: 'portada', titulo: '...', texto: '...', estado: 'contento' },
    // ... diapositivas ...
    { tipo: 'premio', texto: '¡...!' },   // la última
  ],
};
```

La primera diapositiva es siempre `portada` y la última `premio`. Tipos disponibles: `portada`, `explicacion`, `tuTurno`, `desafio`, `linea`, `premio` (no uses `partida`).

### `linea`: jugadas comentadas (el corazón de cada lección)

```js
{
  tipo: 'linea', id: 'c21-linea', titulo: 'Título de la línea',
  cabecera: 'Blancas – Negras · Lugar, año',     // datos del PGN
  fen: '...',            // OPCIONAL: posición de partida (para lecciones de estrategia que muestran un fragmento). Sin fen empieza desde el inicio.
  lado: 'w',             // 'w' o 'b': el color que lleva el niño al practicarla de memoria (el del ganador, o el que enseña la idea)
  final: 'mate',         // 'mate' | 'tablas' | 'abandono' | (omitir si el fragmento se corta sin final). Si la última jugada da mate, DEBES declarar 'mate'.
  intro: '...',          // hasta 260 letras
  pasos: [
    { san: 'e4 e5', di: 'Explicación de Capi (hasta 260 letras).', hacer: [{ flecha: ['e2','e4'] }, { marcar: ['e5'], tipo: 'zona' }] },
    { san: 'Nf3 Nc6', di: '...', variantes: [{ nombre: 'Otra idea (máx. 40 letras)', san: 'd4 exd4', di: '...' }] },
  ],
},
```

- Cada paso suele ser una jugada de blancas y una de negras (`san: 'e4 e5'`), en SAN inglés (`Nf3`, `Qxf7#`, `O-O`, `b1=Q+`). Puedes poner una sola jugada si lo pide el final.
- `hacer` en una línea solo admite `marcar` y `flecha`. Marcas: `luz`, `sol`, `luna`, `x`, `objetivo`, `pista`, `zona`, `v1`, `v3`, `v5`, `v9`; también `'linea:b5-e8'` para resaltar una diagonal/columna.
- Una variante sale de la posición **al final de su paso** y no puede empezar con la misma jugada que la línea principal.
- Mínimo 4 jugadas y 2 pasos. Solo se admite coronar en dama.
- **Línea larga:** para memorizarla, lo ideal son partidas de hasta ~30 jugadas. Si la partida real es más larga, corta en un punto en que ya esté decidida o sea clara, omite `final` (o usa `abandono` solo si la partida termina de verdad ahí) y explícalo en la `intro` ("Vemos las primeras 30 jugadas").
- Una línea que se juega de memoria da estrellas por sí sola (su `id` cuenta).

### `tuTurno` / `desafio`: ejercicios

**El niño siempre juega con blancas: el FEN dice `w`.** Si la posición real tiene turno de negras, voltéala (espejo de colores y de filas: lo que eran piezas negras pasan a blancas y se invierte el tablero verticalmente) y dilo en el enunciado: "Colores cambiados: ..." (ver `c20`). Un `desafio` lleva de 3 a 5 ejercicios.

```js
{ tipo: 'tuTurno', ejercicio: {
  id: 'c21-e1', tipo: 'mueve', modo: 'ajedrez', fen: '...',
  objetivo: 'llega', pieza: 'b5', destino: 'b6', solucion: ['b5b6'],     // todas las jugadas que cumplen (el validador las cuenta y exige que las declares todas)
  enunciado: '(máx. 110 letras)', explicacion: '(máx. 110 letras)',
  pistas: { 'no-cumple-objetivo': 'Pista amable', 'pieza-no-corresponde': 'Pista amable' },
} }
```

- `tipo: 'mueve'` con objetivo `llega` (`pieza` = casilla de origen y `destino`; si omites `pieza`, vale cualquier pieza que llegue), `captura` (`destino` opcional), `corona`, `mate1`, `salJaque`.
- `tipo: 'toca'` (reconocer): `objetivo: 'toca', acepta: { lista: ['d5','e4'] }, solucion: ['d5']`. Ideal para "toca el peón aislado", "toca la casilla débil". Reglas de `acepta`: `lista`, `color`, `fila`, `columna`, `diagonalDe`. `solucion` debe estar dentro de `acepta`. Pistas válidas: `'toca-otra'`.
- Claves de `pistas` válidas: `pieza-no-corresponde`, `bloqueada`, `come-propia`, `deja-rey-en-jaque`, `no-responde-jaque`, `peon-frente`, `peon-diagonal`, `no-cumple-objetivo`, `pieza-sin-defensa`, `ahogado-pedia-mate`, `pieza-rival`, `toca-otra`.
- Los ids son únicos en todo el juego: `<id de la lección>-e1`, `-e2`... y en un desafío siguen el mismo conteo.
- Los ejercicios salen de **posiciones reales de la partida** (el FEN que ves con `buscar-partida` + el código de abajo) con la jugada real como solución. Comprueba con `evaluar.mjs` que esa jugada es de verdad buena (o la mejor) y que el objetivo no tiene una solución alternativa trivial.

### `explicacion`: una idea paso a paso sobre un tablero

```js
{ tipo: 'explicacion', fen: '...', modo: 'suelta', pasos: [
  { di: 'Frase corta (máx. 110 letras).', hacer: [{ marcar: ['d5'], tipo: 'zona' }, { flecha: ['c3','d5'] }] },
  { di: '...', hacer: [{ limpiar: true }, { mover: ['c3','d5'] }] },
] }
```

Acciones: `marcar`, `flecha`, `mover` (`[origen, destino]`, debe haber pieza en origen), `limpiar`, `reiniciar`. `modo: 'suelta'` permite posiciones sin los dos reyes.

## Cómo sacar un FEN de la partida

Con `buscar-partida.mjs` obtienes las jugadas; con `fen.mjs`, el FEN tras jugarlas:

```
node tools/fen.mjs "e4 e5 Nf3 Nc6 Bb5" --pos
node tools/fen.mjs "e4 e5 Nf3 Nc6 Bb5" --volteado --pos     (toca a negras: espejo con colores cambiados, turno blancas)
node tools/fen.mjs "Nf3 Nc6" --desde="<fen de un fragmento>"
```

`--pos` dibuja el tablero para revisarlo a ojo. En un FEN volteado las columnas (a-h) no cambian, solo las filas y los colores; la solución del ejercicio se escribe sobre ese tablero ya volteado (una jugada negra `d7d5` pasa a ser `d2d4`). Valida siempre con `validar.mjs`.

## Plantilla de una partida clásica (`cNN`)

Mira `data/lecciones/c20.js` y `c14.js`. En orden:

1. Comentario de cabecera: partida, torneo, año, por qué se eligió, fuente de las jugadas (archivo PGN o Lichess), el color que lleva el niño.
2. `portada` con el título (jugadores) y una frase que enganche.
3. Una `linea` con la partida completa o su tramo decisivo (ver "Línea larga"). 15 a 30 pasos, cada uno con una explicación de Capi que diga **la idea** (qué quiere cada bando), no solo la jugada. Pon 2 o 3 variantes solo donde de verdad enseñen algo (una jugada que parecía buena pero no lo era, una trampa).
4. 2 o 3 `tuTurno` con momentos clave de la partida (el golpe táctico, el plan, la jugada final).
5. `premio`.

## Plantilla de una lección de estrategia (`sNN`)

Mira `data/lecciones/u14.js` (explicación + ejercicios) y `t01.js` (con línea). **De 5 a 12 ejercicios más una línea.** En orden:

1. `portada`: la idea en una frase.
2. `explicacion` (4 a 6 pasos) sobre una posición sencilla (puede ser una posición de partida real) que muestre la idea con flechas y marcas.
3. 2 o 3 `tuTurno` de reconocimiento (`toca`: "toca el peón aislado") y 1 o 2 de aplicar (`mueve`).
4. Una segunda `explicacion` solo si hace falta (un matiz: "pero ojo, a veces..."). No rellenes.
5. Un `desafio` de 3 a 4 ejercicios con posiciones de partidas reales.
6. Una `linea` con un fragmento de **una partida real de maestros** que muestre la idea de la lección: usa `fen` (la posición donde empieza el fragmento) y 8 a 16 jugadas con la explicación de Capi. En la `cabecera` y la `intro` di quién jugó, dónde y cuándo (datos del PGN).
7. `premio`: "¡Ya sabes ...!".

Tono para niños: "mira", "fíjate", "¿ves?". Explica la idea con una imagen simple ("el peón aislado está solito, sin amigos que lo cuiden"). Lo importante es que el niño pueda decir luego "esto es un peón aislado, y lo ataco con mis piezas".

## Antes de avisar que terminaste

1. `node tools/validar.mjs <tus ids>` sin errores.
2. Relee: ¿alguna frase de Capi afirma algo que no verificaste? ¿Hay jugadas que no están en la fuente? ¿Hay alguna anécdota inventada? Corrige o borra.
3. Informa: lista de ids con título final, partida (jugadores, torneo, año) y archivo fuente, número de ejercicios, y cualquier duda o recorte (por ejemplo, "línea cortada en la jugada 30").
