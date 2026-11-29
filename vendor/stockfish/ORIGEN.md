# Stockfish 19 (red pequeña) para navegador

- **Qué es:** el motor de ajedrez Stockfish compilado a WebAssembly por Lichess (`@lichess-org/stockfish-web` 0.5.0, compilación "smallnet": una sola red NNUE de 1,2 MB). Aquí juzga las jugadas del niño y es el plan B de los primos.
- **De dónde salen los archivos:** `public/stockfish/` de https://github.com/CSSLab/maia-platform-frontend, commit `3a0a1d6e16defaed8121ae0afdfc51a6269396bb`.
  - `sf_19_smallnet.{js,wasm}` y `sf_19_smallnet_relaxed-simd.{js,wasm}` (la segunda necesita SIMD relajado), y la red `nn-61e7af4bb97d.nnue`.
- **Licencia:** GPL-3.0 (ver `LICENSE`). La red NNUE la entrenó el equipo de Stockfish y se distribuye con el motor bajo la misma licencia.
- **Código fuente correspondiente:**
  - Stockfish: https://github.com/official-stockfish/Stockfish (autores en su archivo AUTHORS).
  - Compilación para la web: https://github.com/lichess-org/stockfish-web
- **Uso:** el motor necesita memoria WebAssembly compartida, por lo que la página debe estar aislada entre orígenes (cabeceras COOP/COEP). El service worker de esta app las añade; ver `sw.js`.
- **Cómo se vuelve a bajar:** `node tools/traer-vendor.mjs`.
