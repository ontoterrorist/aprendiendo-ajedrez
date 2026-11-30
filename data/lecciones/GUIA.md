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

## Para terminar

1. `node tools/validar.mjs <id>` en cada lección → "Todo en orden".
2. Relee los textos buscando: errores de ortografía, comentarios de más de 260 caracteres, afirmaciones dudosas (en caso de duda, quítala).
3. Comprueba que ningún archivo pase de 600 líneas.
