// Apertura básica 10: Defensa Eslava con negras. 1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 dxc4 5.a4 Bf5 6.e3 e6 7.Bxc4 Bb4 8.O-O Nbd7 9.Qe2 Bg6 10.e4 O-O
// Fuentes PGN (cursos de Eric): "Short & Sweet: The Slav", "The Slav - Move by Move" (Lakdawala; incluye Anand - Kramnik y Topalov - Kramnik con esta línea) y "Crush the Slav with the Boor Attack".
// Cada jugada (línea principal y variantes) se buscó con tools/explorar-apertura.mjs; 8...Nbd7 9.Qe2 Bg6 10.e4 O-O aparece en 5 líneas del curso de Lakdawala.
// Los ejercicios usan el tablero volteado (colores invertidos) porque siempre mueven las blancas: es la misma posición vista desde las negras.
// Estilo: peones centrales. Las explicaciones de Capi son originales (CC BY 4.0).

export default {
  id: 'a10',
  numero: 10,
  titulo: 'Defensa Eslava',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Defensa Eslava',
      texto: 'Con c6 proteges d5 y tu alfil de dama sale libre antes de encerrarse.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a10-eslava',
      titulo: 'Defensa Eslava: línea principal',
      cabecera: 'Defensa Eslava · Línea principal · con negras · peones centrales',
      lado: 'b',
      intro: 'La Defensa Eslava es una forma muy sólida de responder a 1.d4. Llevas las negras: c6 defiende d5 y sacas el alfil de c8 antes de cerrar con e6. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'd4 d5',
          di: 'Las blancas abren con el peón de dama. Tú contestas igual y te quedas con un peón firme en el centro.',
          hacer: [{ marcar: ['d4', 'd5'], tipo: 'zona' }],
        },
        {
          san: 'c4 c6',
          di: 'Las blancas atacan tu peón de d5. En vez de e6, juegas c6: lo defiendes con un peón y el alfil de c8 sigue libre para salir. Esa es la gran idea de la Eslava.',
          hacer: [{ flecha: ['c4', 'd5'] }, { flecha: ['c8', 'f5'] }],
          variantes: [
            {
              nombre: '3.cxd5: cambio de peones',
              san: 'cxd5 cxd5 Nc3 Nf6 Bf4 Nc6',
              di: 'Si las blancas cambian en d5, recapturas con el peón de c y conservas un peón central. Sacas los caballos a f6 y c6 y desarrollas con calma.',
            },
            {
              nombre: '3.Nc3: llegas a lo mismo',
              san: 'Nc3 Nf6 Nf3 dxc4 a4 Bf5',
              di: 'Si las blancas sacan primero el caballo de b1, llegas a la misma posición por otro camino: tras Nf3 sigues con dxc4 y Bf5.',
            },
          ],
        },
        {
          san: 'Nf3 Nf6',
          di: 'Las blancas sacan el caballo a f3 y tú el tuyo a f6: los dos vigilan el centro. Todavía no sueltas el peón de d5.',
          hacer: [{ marcar: ['f3', 'f6'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '4.e3: el alfil sale antes',
              san: 'e3 Bf5 Nc3 e6 Nh4 Bg6',
              di: 'Si las blancas juegan e3, sacas el alfil a f5 antes de cerrar con e6. Si lo atacan con Nh4, se retira a g6 y sigue vivo.',
            },
          ],
        },
        {
          san: 'Nc3 dxc4',
          di: 'Las blancas suman presión sobre d5. Ahora sí capturas en c4. El peón extra dura poco, pero con ese cambio ya puedes sacar el alfil de c8.',
          hacer: [{ marcar: ['c4'], tipo: 'sol' }],
        },
        {
          san: 'a4 Bf5',
          di: 'a4 impide que defiendas el peón con b5. Tú aprovechas y sacas el alfil a f5, fuera de la cadena de peones, antes de jugar e6.',
          hacer: [{ marcar: ['f5'], tipo: 'sol' }, { marcar: ['b5'], tipo: 'x' }],
        },
        {
          san: 'e3 e6',
          di: 'e3 prepara recuperar el peón. Con e6 abres la diagonal del alfil de f8 y refuerzas el centro. Tu alfil de f5 ya salió: ¡no quedó encerrado!',
          hacer: [{ flecha: ['f8', 'b4'] }],
        },
        {
          san: 'Bxc4 Bb4',
          di: 'Las blancas recuperan el peón. Bb4 clava el caballo de c3 contra el rey: no puede moverse a su antojo y las blancas deben pensar en cómo soltarlo.',
          hacer: [{ flecha: ['b4', 'e1'] }, { marcar: ['c3'], tipo: 'objetivo' }],
        },
        {
          san: 'O-O Nbd7',
          di: 'Las blancas enrocan. Tu caballo de b8 sale a d7 y protege al de f6. Ya solo te falta enrocar: casi todas tus piezas están en juego.',
          hacer: [{ marcar: ['d7'], tipo: 'sol' }],
        },
        {
          san: 'Qe2 Bg6',
          di: 'La dama blanca sale a e2 y prepara e4. Tu alfil se va a g6 antes de que lo ataquen: sigue vivo y vigila una diagonal larga hacia la casilla b1.',
          hacer: [{ flecha: ['f5', 'g6'] }],
        },
        {
          san: 'e4 O-O',
          di: 'Las blancas toman espacio con e4. Tú enrocas: rey a salvo y torre lista para jugar. Posición sólida, con todas tus piezas bien colocadas.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a10-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqkb1r/pp2pppp/2n2n2/2pp4/3P4/2P2N2/PP2PPPP/RNBQKB1R w KQkq - 3 4',
        objetivo: 'captura', destino: 'c5', solucion: ['d4c5'],
        enunciado: 'Llevas las negras (vistas desde tu lado). Captura el peón rival con tu peón de d.',
        explicacion: 'Es dxc4 en la partida real: ganas un peón por un rato y liberas a tu alfil de dama.',
        pistas: { 'no-cumple-objetivo': 'Tu peón de d4 puede comer el peón rival que está en c5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a10-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqkb1r/1p2pppp/2n2n2/p1Pp4/8/2P2N2/PP2PPPP/RNBQKB1R w KQkq - 0 5',
        objetivo: 'llega', pieza: 'c1', destino: 'f4', solucion: ['c1f4'],
        enunciado: 'Ya tienes un peón extra. Saca el alfil de dama fuera de los peones.',
        explicacion: 'En la partida real es Bf5: el alfil sale al lado de afuera antes de que juegues e6.',
        pistas: {
          'pieza-no-corresponde': 'Usa el alfil que está junto a tu dama, en c1.',
          'no-cumple-objetivo': 'El alfil de c1 va en diagonal hasta f4.',
        },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la Defensa Eslava! c6, alfil afuera y un centro muy sólido.' },
  ],
};
