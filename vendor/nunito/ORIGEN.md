# Nunito (tipografía redondeada y gruesa)

- **Qué es:** la familia Nunito, una sans redondeada diseñada por Vernon Adams y mantenida por Jacques Le Bailly y Manvel Shmavonyan. Es la letra de toda la interfaz (títulos y texto), en su versión variable (pesos de 200 a 1000).
- **De dónde sale el archivo:** el paquete `@fontsource-variable/nunito` 5.3.0 de npm, subconjunto latino (`files/nunito-latin-wght-normal.woff2`, 39 KB). Cubre el español completo (ñ, tildes, ¡ y ¿).
- **Licencia:** SIL Open Font License 1.1 (ver `LICENSE`). Permite usarla, copiarla y redistribuirla con la aplicación; no se puede vender sola.
- **Fuente original:** https://github.com/googlefonts/nunito
- **Uso:** `@font-face` en `css/base.css`, con `font-display: swap` (si tarda, se ve la letra del sistema y luego se cambia). Entra en el precache de la PWA, así que funciona sin conexión.
- **Cómo se vuelve a bajar:** `npm pack @fontsource-variable/nunito@5.3.0`, descomprimir y copiar `package/files/nunito-latin-wght-normal.woff2` y `package/LICENSE` aquí.
