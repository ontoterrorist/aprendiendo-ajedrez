# Maia-3 (modelo y tabla de jugadas)

- **Qué es:** Maia-3, un transformador (Chessformer) que predice la jugada que haría una persona de un Elo dado. Autores: Monroe, Eilender, Chalmers, Tang y Anderson (CSSLab, Universidad de Toronto). Paper: "Chessformer: A Unified Architecture for Chess Modeling", ICLR 2026, arXiv 2605.19091.
- **De dónde salen los archivos:** https://github.com/CSSLab/maia-platform-frontend, commit `3a0a1d6e16defaed8121ae0afdfc51a6269396bb`.
  - `maia3_simplified.onnx` (unos 45,7 MB) <- `public/maia3/maia3_simplified.onnx`
  - `all_moves_maia3.json` y `all_moves_maia3_reversed.json` <- `src/lib/engine/data/`
- **Licencia:** GPL-3.0, la del repositorio de origen (ver `LICENSE`, copia exacta). El archivo del modelo no trae otra licencia aparte.
- **Código fuente correspondiente:** el repositorio de arriba, y https://github.com/CSSLab/maia3 (inferencia en Python). El código de este proyecto que codifica el tablero y decodifica la salida (`js/primos/maia-codec.js`) es una adaptación de `src/lib/engine/tensor.ts` y `maia.ts` de ese commit.
- **Cómo se vuelve a bajar:** `node tools/traer-vendor.mjs`.
- **Entrada del modelo:** `tokens` (lote x 64 x 12, desde las blancas), `elo_self` y `elo_oppo` (lote). **Salida:** `logits_move` (4352) y `logits_value` (perdida, tablas, victoria).
