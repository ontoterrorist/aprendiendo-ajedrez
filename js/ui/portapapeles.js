// Copiar texto al portapapeles. Usa la API moderna y, si el navegador no la deja (http, iframe), un textarea temporal.
export async function copiarTexto(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    const caja = Object.assign(document.createElement('textarea'), { value: texto });
    caja.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
    document.body.append(caja);
    caja.select();
    const ok = document.execCommand('copy');
    caja.remove();
    return ok;
  }
}
