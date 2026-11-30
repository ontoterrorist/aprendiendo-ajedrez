// Ayudante de los humos y las capturas: llega a una entrada del menu principal como lo haria una persona.
// En pantallas angostas abre el cajon con el boton de menu; en las anchas despliega el grupo de la entrada.

/** Abre lo que haga falta para que la entrada `id` (data-herramienta) se vea. No hace clic en ella. */
export async function abrirMenuHasta(pagina, id) {
  const entrada = pagina.locator(`.herramienta[data-herramienta="${id}"]`);
  if (await entrada.isVisible()) return entrada;
  const hamburguesa = pagina.locator('.menu-hamburguesa');
  if (await hamburguesa.isVisible()) {
    await hamburguesa.click();
  } else {
    await pagina.locator('.menu-grupo', { has: entrada }).locator('.menu-disparador').click();
  }
  await entrada.waitFor({ state: 'visible' });
  return entrada;
}

/** Va a la entrada `id` del menu (tablero, primos, reloj, mapa, inicio...). */
export async function irAEntrada(pagina, id) {
  const entrada = await abrirMenuHasta(pagina, id);
  await entrada.click();
}
