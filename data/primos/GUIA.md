# Guía de los diálogos de los Primos de Capi

Cada primo tiene un archivo `data/primos/<id>.js` que exporta **solo datos**:

```js
// Diálogos de Gomi (...fuentes o notas si las hay)
export const DIALOGOS = {
  saludo: ['...', '...', '...'],
  // ... el resto de los momentos de la tabla de abajo
};
```

El coordinador los importa desde `data/primos.js`; no toques ese archivo ni ningún otro.

## Los momentos (todos obligatorios, mínimo 4 frases cada uno)

| Momento | Cuándo habla el primo |
| --- | --- |
| `saludo` | Al presentarse, antes de empezar la partida |
| `desbloqueo` | Pantalla de celebración: el niño acaba de desbloquearlo ("quiere jugar contigo") |
| `jaque` | El niño le da jaque |
| `capturaDama` | El niño captura la dama del primo |
| `muyBuena` | El niño hizo una jugada excelente (la mejor, o ganó mucho, o salvó la partida) |
| `muyMala` | El niño hizo una jugada muy floja (dejó una pieza colgando, perdió ventaja o permite un mate). Reacciona con tu personalidad **y da una pista amable** (por ejemplo: revisar si una pieza está protegida, mirar si el rey está a salvo, mirar las capturas del rival) |
| `protector` | Es la tercera o cuarta jugada floja seguida: el tono se vuelve más protector y alentador, nunca más burlón. Anima y ofrece una idea concreta |
| `gana` | El primo ganó la partida |
| `pierde` | El primo perdió (el niño le ganó o le dio mate). Reacción deportiva, con tu personalidad |
| `tablas` | La partida terminó en tablas |
| `rendida` | El niño abandonó la partida: sin reproche, con cariño |
| `revancha` | Invita a jugar otra partida |

## Reglas de las frases

- **Máximo 90 caracteres** cada una (caben en un globo pequeño). Mínimo 4 frases por momento y todas **distintas**.
- Español neutro de Chile o latino, para niños de 6 a 10 años. Frases cortas. Sin emojis, con caracteres reales (á é í ó ú ñ ¿ ¡), nunca `\uXXXX`.
- **Los errores no castigan.** Prohibido en cualquier frase, aunque sea en broma, decir o insinuar que el niño es malo: mal, malo, mala, incorrecto, error, equivocado, tonto, bobo, torpe, fatal, horrible, terrible, ridículo, perder el tiempo. Pueden sorprenderse, bromear sobre sí mismos o sobre la situación, pero nunca burlarse del niño.
- No nombres casillas ni jugadas concretas (el sistema no sabe cuál fue): habla de piezas, del rey, de la dama, de "esa jugada".
- Que **suene a la personalidad** (tabla abajo), con su vocabulario y sus manías, pero sin repetir la misma muletilla en todas las frases (máximo una frase de cada cuatro con la muletilla).
- Los tres primos de arriba (1600 en adelante) son más fuertes: pueden sonar algo más seguros, pero siempre amables.
- Nada de datos que cambien con el tiempo ni referencias a marcas o personas reales.
- Los chistes y datos curiosos deben ser **verdaderos y apropiados** para niños.
- Cada archivo debe tener menos de 120 líneas. Una frase por línea, entre comillas simples; si una frase lleva apóstrofo usa comillas dobles. Las frases con `¿?` y `¡!` van tal cual.

## Los primos y su voz

| id | Nombre | Elo | Género | Quién es |
| --- | --- | --- | --- | --- |
| pupi | Gomi | 800 | niña | Extrovertida y risueña, habla rapidísimo, se entusiasma con todo. Exclama mucho |
| pepo | Morovi | 900 | niño | Dormilón y despistado: bosteza, confunde cosas, sueña con siestas. Habla lento, con "mmm" y "zzz" suaves |
| pipa | Menchi | 1000 | niña | Artista y soñadora: ve colores, formas y pinturas en el tablero. Metáforas bonitas |
| pipon | Fischi | 1100 | niño | Musculoso y deportista: todo lo cuenta en flexiones, pesas y entrenamiento. Energía, pero buen compañero |
| pipina | Muzi | 1200 | niña | Nerd y científica: datos curiosos verdaderos, experimentos, hipótesis. Habla como en un laboratorio |
| popo | Henri | 1300 | niño | Introvertido y tímido: habla poquito y bajito, con "..." y frases cortas. Muy tierno |
| pepa | Marinita | 1400 | niña | Capitana de equipo, competitiva y deportista: "¡equipo!", "buen partido", juego limpio |
| pipolo | Talito | 1500 | niño | Bromista y payaso: juegos de palabras, chistes blancos, se ríe de sí mismo |
| pipita | Polgi | 1600 | niña | Aventurera y temeraria (juega al ataque): todo es una expedición, un mapa, un tesoro |
| pipote | Karpi | 1700 | niño | Sabio, tranquilo y jardinero (juega posicional): paciencia, semillas, raíces, estaciones |
| pipeta | Arbuni | 1800 | niña | Piloto de carreras (juega al ataque): velocidad, motores, pista, banderas |
| pipin | Vasqui | 1900 | niño | Perfeccionista y arquitecto (juega posicional): planos, cimientos, medidas, orden |
| pipolina | Gapri | 2000 | niña | La campeona de la familia, teatral y dramática (juega al ataque): escenario, aplausos, final de gran obra |

Todos son primos de **Capi**, el caballito de madera de bufanda roja; pueden mencionar a Capi o a "la familia" de vez en cuando.
