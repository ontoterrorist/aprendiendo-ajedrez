# ONNX Runtime Web 1.23.0

- **Qué es:** el motor que ejecuta el modelo Maia-3 en el navegador (WebAssembly).
- **De dónde salen los archivos:** `public/ort/` de https://github.com/CSSLab/maia-platform-frontend, commit `3a0a1d6e16defaed8121ae0afdfc51a6269396bb` (paquete `onnxruntime-web` 1.23.0).
  - `ort.wasm.min.js`, `ort-wasm-simd-threaded.mjs` y `ort-wasm-simd-threaded.wasm`.
- **Licencia:** MIT, Microsoft Corporation (ver `LICENSE`).
- **Código fuente:** https://github.com/microsoft/onnxruntime
- **Cómo se vuelve a bajar:** `node tools/traer-vendor.mjs`.
