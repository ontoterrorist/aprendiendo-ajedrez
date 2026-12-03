// Apertura 8: Defensa Caro-Kann (básica, con negras · peones centrales).
// Línea principal: 1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5 5.Ng3 Bg6 6.h4 h6 7.Nf3 Nd7 8.h5 Bh7 9.Bd3 Bxd3 10.Qxd3 e6.
// Fuentes PGN de Eric (explorador): The Caro-Kann Starter Kit (variante Clásica, con la línea exacta hasta 10…e6 y siguiente 11.Bd2 Ngf6)
// y Combat the Caro-Kann with 3.exd5 (variante del Cambio). Las jugadas 3.e5 Bf5 4.Nf3 e6 5.Be2 Nd7 (Avance) también figuran
// en el Starter Kit. 3.Nc3 dxe4 4.Nxe4 Bf5 5.Ng3 Bg6 6.h4 h6 7.Nf3 Nd7 tienen cientos de líneas en las carpetas de la Caro-Kann.
// Stockfish (prof. 18): tras 10…e6 la posición está igualada (+0,3 para las blancas); 4…Bf5 es una de las mejores jugadas (-0,29, casi igual a la primera);
// en el ejercicio 2 Bh2 (equivale a ...Bh7) es la única jugada razonable.
// El niño lleva las negras (lado 'b'); los ejercicios usan la posición volteada (colores y filas invertidos) para que muevan las blancas.
// Las explicaciones son de Capi (originales, CC BY 4.0).

// Tras 4.Nxe4, con colores volteados: aquí Bf4 equivale al 4…Bf5 de las negras.
const ESPEJO_ANTES_DE_ALFIL = 'r1bqkbnr/ppp2ppp/8/3pn3/8/2P5/PP2PPPP/RNBQKBNR w KQkq - 0 4';
// Tras 8.h5, con colores volteados: aquí el alfil de g3 está atacado y se retira a h2 (en la partida, ...Bh7).
const ESPEJO_ANTES_DE_BH7 = 'r1bqkb1r/ppp2pp1/5nn1/3p4/7p/2P3BP/PP1NPPP1/R2QKBNR w KQkq - 0 8';

export default {
  id: 'a08',
  numero: 8,
  titulo: 'Defensa Caro-Kann',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Defensa Caro-Kann',
      texto: 'Sólida como una roca: primero sacas tu alfil y después cierras la puerta con e6.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a08-caro',
      titulo: 'Caro-Kann: variante Clásica',
      cabecera: 'Defensa Caro-Kann · variante Clásica 4.Nxe4 · Negras · peones centrales',
      lado: 'b',
      intro: 'Tú llevas las negras. La Caro-Kann es parecida a la Francesa, pero con una gran diferencia: aquí sacas el alfil de dama ANTES de cerrar tu cadena de peones. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 c6',
          di: 'Las blancas abren con e4. Tú contestas c6: un peón modesto que prepara d5 y protege ese peón desde atrás. Es una jugada modesta, pero muy firme.',
          hacer: [{ marcar: ['c6'], tipo: 'zona' }, { flecha: ['c6', 'd5'] }],
        },
        {
          san: 'd4 d5',
          di: 'Las blancas toman el centro con d4 y tú plantas d5, apoyado por el peón de c6. Ahora tu peón de d5 ataca el de e4 y la tensión empieza.',
          hacer: [{ marcar: ['c6', 'd5'], tipo: 'sol' }, { flecha: ['d5', 'e4'] }],
          variantes: [
            {
              nombre: '¿Y si 3.e5? (Avance)',
              san: 'e5 Bf5 Nf3 e6 Be2 Nd7',
              di: 'Las blancas avanzan y ganan espacio. Sin problema: tu alfil sale a f5 ANTES de cerrar con e6, así no se queda encerrado. Después sacas el caballo a d7.',
            },
            {
              nombre: '¿Y si 3.exd5? (Cambio)',
              san: 'exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4',
              di: 'Cambian peones y el centro queda simétrico. Tú sacas piezas con calma: caballo a c6, caballo a f6 y alfil a g4, vigilando la casilla f3. Partida igualada.',
            },
          ],
        },
        {
          san: 'Nc3 dxe4',
          di: 'Nc3 defiende e4 y refuerza el ataque. Tú cambias de peón: dxe4 elimina el peón central de las blancas. Tu alfil de c8 ya tiene el camino libre y saldrá enseguida. Esta es la idea de la Caro-Kann.',
          hacer: [{ marcar: ['c8'], tipo: 'luz' }, { flecha: ['d5', 'e4'] }],
        },
        {
          san: 'Nxe4 Bf5',
          di: 'Las blancas recuperan el peón con el caballo. Tú sacas el alfil de c8 a f5, fuera de la cadena de peones y atacando el caballo. ¡Esa es la gran diferencia con la Francesa!',
          hacer: [{ flecha: ['c8', 'f5'] }, { flecha: ['f5', 'e4'] }],
        },
        {
          san: 'Ng3 Bg6',
          di: 'El caballo se retira a g3 y ataca tu alfil. Tú lo pones en g6: sigue activo, vigilando la diagonal que llega hasta e4 y d3, y a salvo por ahora.',
          hacer: [{ flecha: ['g3', 'f5'] }, { marcar: ['g6'], tipo: 'luz' }],
        },
        {
          san: 'h4 h6',
          di: 'h4 amenaza con h5, que atacaría tu alfil de g6. Con h6 dejas libre la casilla de h7: así, tu alfil tendrá adónde retirarse. Una jugadita pequeña pero muy útil.',
          hacer: [{ flecha: ['h4', 'h5'] }, { marcar: ['h7'], tipo: 'luz' }],
        },
        {
          san: 'Nf3 Nd7',
          di: 'Tras Nf3 las blancas desarrollan su caballo. Tú sacas el caballo de b8 a d7 y no a f6, así un cambio en f6 no te estropea los peones. Además deja f6 libre para tu otro caballo.',
          hacer: [{ marcar: ['d7'], tipo: 'sol' }],
        },
        {
          san: 'h5 Bh7',
          di: 'Ahora sí: h5 ataca tu alfil. Gracias a h6 ya tiene refugio. Bh7 lo retira y sigue vigilando la diagonal hacia e4 y d3. No perdiste nada, ¡ya lo habías previsto!',
          hacer: [{ flecha: ['h5', 'g6'] }, { marcar: ['h7'], tipo: 'luz' }],
        },
        {
          san: 'Bd3 Bxd3',
          di: 'Las blancas ofrecen cambio de alfiles y tú aceptas: cambias tu alfil activo por el blanco, y recapturan con la dama. Menos piezas rivales, menos peligros: tu posición queda firme.',
          hacer: [{ marcar: ['d3'], tipo: 'objetivo' }],
        },
        {
          san: 'Qxd3 e6',
          di: 'Ya con tu alfil fuera, puedes cerrar con e6: abre la diagonal de tu otro alfil (f8) y apoya el centro. Posición igualada: tienes un juego sólido y fácil de jugar.',
          hacer: [{ marcar: ['e6'], tipo: 'zona' }, { marcar: ['f8'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a08-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: ESPEJO_ANTES_DE_ALFIL,
        objetivo: 'llega', pieza: 'c1', destino: 'f4', solucion: ['c1f4'],
        enunciado: 'La Caro-Kann al revés. Antes de cerrar con un peón, saca tu alfil de c1: ¡llévalo a f4!',
        explicacion: 'Bf4: tu alfil sale fuera de la cadena de peones y ataca al caballo. Con las negras sería ...Bf5.',
        pistas: { 'no-cumple-objetivo': 'Tu alfil de c1 recorre la diagonal hasta f4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a08-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: ESPEJO_ANTES_DE_BH7,
        objetivo: 'llega', pieza: 'g3', destino: 'h2', solucion: ['g3h2'],
        enunciado: 'Un peón rival amenaza tu alfil de g3. Retíralo a un lugar seguro: ¡a h2!',
        explicacion: 'Bh2 salva el alfil y mantiene la diagonal abierta. Con las negras sería ...Bh7, posible gracias a ...h6.',
        pistas: { 'no-cumple-objetivo': 'Tu alfil de g3 retrocede una casilla en diagonal.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la Caro-Kann! Alfil fuera primero, cadena de peones después.' },
  ],
};
