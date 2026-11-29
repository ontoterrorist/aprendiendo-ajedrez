// Partida clásica 19: Short – Timman, Tilburg 1991 (ronda 4). La marcha del rey blanco hasta g5.
// Fuentes: explorador de maestros de Lichess (id DH1VpdPy: cabecera, ronda 4, 1-0, 34 jugadas) y PGN de la carpeta de Eric
// (Jacobs, "Mastering the Opening", Everyman 2003), con las mismas jugadas. La variante 34...Kh7 viene del archivo de combinaciones de Eric.
// La partida completa dura 34 jugadas (más de las ~25 habituales), pero se muestra entera porque su final natural es 34.Kg5.
// Las jugadas son las de la partida; las explicaciones son de Pipo (originales, CC BY 4.0).

export default {
  id: 'c19',
  numero: 19,
  titulo: 'Short – Timman',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Short – Timman',
      texto: 'Tilburg, 1991. ¡Un rey que sale a pasear en pleno ataque!',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c19-linea',
      titulo: 'El paseo del rey',
      cabecera: 'Short – Timman · Tilburg, 1991',
      lado: 'w',
      final: 'abandono',
      intro: 'Nigel Short ganó esta partida en 34 jugadas. Lo más bonito es el final: su rey sale de casa, camina por el tablero hasta g5 y las negras se rinden. ¡Una idea rarísima y muy valiente!',
      pasos: [
        {
          san: 'e4 Nf6',
          di: 'Short abre con e4. Timman responde con el caballo, que ataca el peón al instante. Esta defensa, atrevida, se llama Alekhine: invita a las blancas a empujar sus peones.',
        },
        {
          san: 'e5 Nd5',
          di: 'El peón avanza y echa al caballo, que se va al centro, a d5. Las blancas ganan espacio, pero esos peones tan adelantados pueden convertirse en un blanco.',
        },
        {
          san: 'd4 d6',
          di: 'Las blancas ponen otro peón en el centro. Con d6, las negras atacan el peón de e5: su plan es que las blancas se pasen de ambiciosas.',
        },
        {
          san: 'Nf3 g6',
          di: 'El caballo defiende e5 y sale a jugar. Las negras preparan el alfil en g7, que vigilará la diagonal larga del tablero.',
        },
        {
          san: 'Bc4 Nb6',
          di: 'El alfil ataca el caballo de d5 para echarlo otra vez. El caballo se va a b6 y desde ahí ataca de vuelta al alfil.',
        },
        {
          san: 'Bb3 Bg7',
          di: 'El alfil se retira a b3 y sigue mirando hacia f7, por si acaso. Las negras ponen su alfil en g7 y ya casi están listas para enrocar.',
        },
        {
          san: 'Qe2 Nc6',
          di: 'La dama blanca protege el peón de e5 y deja libre la casilla de la torre. El caballo negro sale a c6 y presiona e5 y d4: las negras buscan hacer caer el centro.',
        },
        {
          san: 'O-O O-O',
          di: 'Los dos reyes se ponen a salvo enrocando por el lado corto: tras sus peones y con la torre cerca. Ahora empieza la pelea por el centro.',
        },
        {
          san: 'h3 a5',
          di: 'h3 evita que el alfil negro se clave en g4 contra la dama. Timman empuja a5: quiere seguir con a4 para echar al alfil de b3.',
        },
        {
          san: 'a4 dxe5',
          di: 'a4 frena el peón negro: ahora no puede avanzar. Las negras toman el peón de e5 y abren la partida.',
        },
        {
          san: 'dxe5 Nd4',
          di: 'El peón blanco recupera e5. El caballo negro salta a d4, un buen puesto: desde ahí ataca a la dama de e2 y al alfil de b3 a la vez.',
          hacer: [{ flecha: ['c6', 'd4'] }],
        },
        {
          san: 'Nxd4 Qxd4',
          di: 'Cambio de caballos. La dama negra queda en el centro, pero muy expuesta: las blancas podrán ganar tiempo atacándola con sus piezas.',
        },
        {
          san: 'Re1 e6',
          di: 'La torre apoya el peón de e5, que es la base del plan blanco. Con e6 las negras cierran la columna e y preparan el regreso del caballo a d5.',
        },
        {
          san: 'Nd2 Nd5',
          di: 'El caballo blanco se va a d2 para tener mejores casillas. El caballo negro vuelve a d5, un puesto fuerte en el centro.',
        },
        {
          san: 'Nf3 Qc5',
          di: 'El caballo vuelve a f3 y ataca a la dama negra: es un truco para ganar un tiempo. La dama tiene que moverse y se va a c5.',
        },
        {
          san: 'Qe4 Qb4',
          di: 'La dama blanca se instala en el centro, bien protegida. La dama negra va a b4 y amenaza la torre de e1, aunque está lejos de su rey.',
        },
        {
          san: 'Bc4 Nb6',
          di: 'El alfil ataca el caballo de d5. Las negras responden con Nb6 y atacan al alfil de vuelta: ahora el alfil podría ser capturado.',
        },
        {
          san: 'b3 Nxc4',
          di: 'b3 protege al alfil. Las negras cambian caballo por alfil y el peón blanco toma. Las blancas se quedan sin su alfil de casillas claras.',
        },
        {
          san: 'bxc4 Re8',
          di: 'El peón recupera la pieza. Las negras ponen una torre en e8 para presionar el peón de e5, aunque las blancas lo tienen bien protegido.',
        },
        {
          san: 'Rd1 Qc5',
          di: 'La torre toma la columna d, que está abierta. La dama negra se centraliza en c5, buscando algo de acción.',
        },
        {
          san: 'Qh4 b6',
          di: 'La dama blanca se va hacia el rey enemigo. Las negras juegan b6 para sacar su alfil a b7.',
        },
        {
          san: 'Be3 Qc6',
          di: 'El alfil ataca la dama negra en c5 y gana otro tiempo. La dama se va a c6. Las blancas van mejorando sus piezas jugada a jugada.',
        },
        {
          san: 'Bh6 Bh8',
          di: 'El alfil de h6 quiere cambiar el alfil de g7: el rey negro quedaría sin su guardián. El alfil negro evita el cambio y se va a h8.',
          hacer: [{ flecha: ['e3', 'h6'] }],
        },
        {
          san: 'Rd8 Bb7',
          di: 'La torre entra en d8: invade la última fila del tablero, la misma de las torres negras. El alfil negro sale a b7 para sumarse a la defensa.',
          hacer: [{ flecha: ['d1', 'd8'] }],
        },
        {
          san: 'Rad1 Bg7',
          di: 'La otra torre llega a la columna d: dos torres juntas son muy fuertes. El alfil negro vuelve a g7, donde el alfil de h6 puede cambiarse por él.',
        },
        {
          san: 'R8d7 Rf8',
          di: 'La torre baja a d7, a la séptima fila: allí amenaza f7 y c7. La torre negra baja a f8 para proteger el peón de f7, la casilla débil.',
          hacer: [{ marcar: ['f7', 'c7'], tipo: 'zona' }],
        },
        {
          san: 'Bxg7 Kxg7',
          di: 'Cambio de alfiles. El rey negro queda sin su alfil protector, y por eso las blancas pueden acercarse más y más.',
        },
        {
          san: 'R1d4 Rae8',
          di: 'La torre de d1 se va a d4 para proteger a la torre de d7, que la dama negra atacaba. Ahora las torres blancas se cuidan una a la otra.',
        },
        {
          san: 'Qf6+ Kg8',
          di: 'La dama da jaque en f6, al lado del rey. El rey negro retrocede a g8. La dama y las torres blancas dominan casi todo el tablero.',
          hacer: [{ flecha: ['h4', 'f6'] }],
        },
        {
          san: 'h4 h5',
          di: 'El peón de h4 vigila la casilla g5, la futura casa del rey blanco. Las negras juegan h5 para frenarlo, pero ese peón no protege la casilla g5.',
          hacer: [{ marcar: ['g5'], tipo: 'objetivo' }],
        },
        {
          san: 'Kh2 Rc8',
          di: '¡El rey blanco sale de su fila inicial! Sí, con damas y torres aún en el tablero. Las negras no pueden hacer daño: sus piezas están ocupadas defendiendo.',
        },
        {
          san: 'Kg3 Rce8',
          di: 'Otro paso del rey: g3. Timman solo mueve sus torres de un lado a otro: no encuentra ningún plan.',
        },
        {
          san: 'Kf4 Bc8',
          di: 'El rey blanco ya está en el centro del tablero, protegido por una dama y dos torres. Las negras pasan el tiempo con su alfil.',
        },
        {
          san: 'Kg5',
          di: '¡Kg5! El rey blanco llega a dos pasos del rey negro. Las negras casi no pueden mover sin perder algo, y Timman se rindió. Un rey que ataca: ¡qué locura!',
          hacer: [{ flecha: ['f4', 'g5'] }],
          variantes: [
            {
              nombre: '¿Y si 34…Kh7?',
              san: 'Kh7 Rxf7+ Rxf7 Qxf7+ Kh8 Kh6 Rg8 Qh7#',
              di: 'Tras Rxf7+ y los cambios, la dama da jaque, el rey blanco sube a h6 y ¡mate en h7! El rey blanco ayuda a dar el mate.',
            },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c19-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '4rr2/1bpR1pkp/1pq1p1p1/p3P3/P1PR3Q/5N1P/2P2PP1/6K1 w - - 2 29',
        objetivo: 'llega', destino: 'f6', pieza: 'h4', solucion: ['h4f6'],
        enunciado: 'La dama de h4 puede dar jaque al rey negro desde una casilla muy cercana. ¡Llévala a f6!',
        explicacion: 'Qf6+ da jaque y deja a la dama pegada al rey enemigo.',
        pistas: { 'no-cumple-objetivo': 'La dama baja por la diagonal h4-g5-f6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c19-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '2r2rk1/1bpR1p2/1pq1pQp1/p3P2p/P1PR3P/5N2/2P2PPK/8 w - - 2 32',
        objetivo: 'llega', destino: 'g3', pieza: 'h2', solucion: ['h2g3'],
        enunciado: 'El rey blanco está en h2 y quiere salir a pasear. ¡Llévalo a g3!',
        explicacion: 'Kg3: un primer paso del rey, que está muy seguro tras sus piezas.',
        pistas: { 'no-cumple-objetivo': 'El rey avanza una casilla, en diagonal, hacia el centro.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c19-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '2b1rrk1/2pR1p2/1pq1pQp1/p3P2p/P1PR1K1P/5N2/2P2PP1/8 w - - 6 34',
        objetivo: 'llega', destino: 'g5', pieza: 'f4', solucion: ['f4g5'],
        enunciado: 'El rey blanco está en f4. ¡Termina el paseo y llévalo a g5!',
        explicacion: 'Kg5! El rey llega al lado del rey negro, y las negras se rinden.',
        pistas: { 'no-cumple-objetivo': 'El rey sube una casilla en diagonal, a la casilla que vigila el peón de h4.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Short y Timman!' },
  ],
};
