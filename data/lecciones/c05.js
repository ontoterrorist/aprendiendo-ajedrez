// Partida clásica 5: Lasker – Bauer, Amsterdam 1889. El doble sacrificio de alfil en h7 y g7.
// Fuente de las jugadas: PGN de la carpeta de Eric (tools/buscar-partida.mjs): "Bird's Opening – Move by Move" (Lakdawala, Everyman 2015,
// 75 semijugadas, 1-0) y "Art of Attack in Chess" (Vukovic, Everyman 2008), con el mismo orden de jugadas desde la 9.ª.
// Se recorta tras 23.Qxb7; la partida completa (38 jugadas) la ganó Lasker. Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c05',
  numero: 5,
  titulo: 'Lasker – Bauer',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Lasker – Bauer',
      texto: 'Amsterdam, 1889. Dos alfiles regalados en h7 y g7 que dejan al rey sin casa.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c05-linea',
      titulo: 'El doble sacrificio de alfil',
      cabecera: 'Lasker – Bauer · Amsterdam, 1889',
      lado: 'w',
      intro: 'Emanuel Lasker, que años después sería campeón del mundo, jugó con blancas. La partida completa dura 38 jugadas y la ganó él; aquí vemos las primeras 23, hasta que gana una pieza. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'f4 d5',
          di: 'Las blancas abren con f4: el peón vigila la casilla e5 y deja libre el camino de la torre. Esta apertura se llama Bird. Las negras toman el centro con d5.',
        },
        {
          san: 'e3 Nf6',
          di: 'e3 abre la puerta al alfil de casillas claras, que saldrá enseguida. Las negras sacan su caballo hacia el centro.',
        },
        {
          san: 'b3 e6',
          di: 'b3 prepara un alfil largo en b2, que mirará toda la diagonal hasta el rincón del rey negro. Las negras cierran con e6 y preparan su propio alfil.',
        },
        {
          san: 'Bb2 Be7',
          di: 'El alfil b2 es como un cañón apuntando hacia g7, aunque ahora el caballo negro de f6 le tapa el paso. Las negras sacan su alfil de rey para poder enrocar.',
          hacer: [{ flecha: ['b2', 'g7'] }],
        },
        {
          san: 'Bd3 b6',
          di: 'Segundo alfil, y este apunta a h7, justo delante del rey negro. Guarda esa idea: dos alfiles mirando hacia el rey. Las negras abren su propia diagonal con b6.',
          hacer: [{ flecha: ['d3', 'h7'] }],
        },
        {
          san: 'Nc3 Bb7',
          di: 'Cada bando saca una pieza más. Las blancas desarrollan el caballo de dama, y las negras ponen el alfil en b7 apuntando hacia el lado del rey blanco.',
        },
        {
          san: 'Nf3 Nbd7',
          di: 'Ya salen todas las piezas pequeñas. Un consejo para ti: primero saca caballos y alfiles, luego enroca. Es lo que hacen los dos aquí.',
        },
        {
          san: 'O-O O-O',
          di: 'Los dos reyes se ponen a salvo enrocando. Fíjate: el rey negro queda en g8, con los peones f7, g7 y h7 delante. Son su escudo, y ese escudo es el blanco de Lasker.',
          hacer: [{ marcar: ['f7', 'g7', 'h7'], tipo: 'zona' }],
        },
        {
          san: 'Ne2 c5',
          di: 'El caballo se va a e2 para dirigirse a g3. Las negras empujan c5 y ganan espacio en el centro. Todo parece tranquilo, pero Lasker ya trama su plan.',
        },
        {
          san: 'Ng3 Qc7',
          di: 'El caballo en g3 mira hacia h5 y e5. La dama negra se pone en c7 y apunta al peón f4. Ojo, porque no ven lo que se cocina en el lado de su rey.',
          hacer: [{ flecha: ['g3', 'h5'] }, { flecha: ['g3', 'e5'] }],
        },
        {
          san: 'Ne5 Nxe5',
          di: 'El caballo salta a e5, un puesto fuerte que el peón f4 protege. Las negras lo cambian. Cambiar un defensor de su rey es justo lo que le conviene a Lasker.',
        },
        {
          san: 'Bxe5 Qc6',
          di: 'Ahora el alfil blanco está en e5, en una gran diagonal que apunta a g7. Las negras ponen la dama en c6 detrás del peón d5. Parece sólido, pero le falta un defensor.',
          hacer: [{ flecha: ['e5', 'g7'] }],
        },
        {
          san: 'Qe2 a6',
          di: 'La dama blanca se acerca por la diagonal e2–h5 hacia el rey negro. Las negras pierden un tiempo con a6, preparando b5 en el otro lado del tablero.',
          hacer: [{ flecha: ['e2', 'h5'] }],
        },
        {
          san: 'Nh5 Nxh5',
          di: 'El caballo salta a h5 y las negras lo comen. ¡Parece que se regala una pieza! Pero ese caballo negro quedó en h5 sin protección, en la línea de la dama. Eso es lo que quería Lasker.',
          hacer: [{ marcar: ['h5'], tipo: 'objetivo' }],
        },
        {
          san: 'Bxh7+',
          di: 'Primer sacrificio. El alfil de d3 come el peón h7 con jaque y abre la línea de la dama hacia h5. Con este golpe el escudo del rey empieza a caerse.',
          hacer: [{ flecha: ['d3', 'h7'] }],
          variantes: [
            {
              nombre: '¿Y si 15…Kh8?',
              san: 'Kh8 Qxh5',
              di: 'Si el rey no come, las blancas ganan un peón y recuperan el caballo con Qxh5. Quedan con un peón más y con el rey negro aún bajo ataque.',
            },
          ],
        },
        {
          san: 'Kxh7 Qxh5+',
          di: 'El rey come el alfil, pero la dama recupera la pieza de h5 con jaque. Las blancas dieron un alfil y llevan un peón y un caballo: el rey negro quedó al descubierto.',
          hacer: [{ flecha: ['e2', 'h5'] }],
        },
        {
          san: 'Kg8 Bxg7',
          di: 'Segundo sacrificio. El alfil de e5 se come el peón g7 y deja al rey sin su pared. Si no lo comen, el alfil sigue ahí, a un paso del rey, y la dama también ataca. Es un ataque sin freno.',
          hacer: [{ flecha: ['e5', 'g7'] }],
        },
        {
          san: 'Kxg7 Qg4+',
          di: 'El rey se come el segundo alfil y las blancas dan jaque con la dama. Los peones h y g ya no existen: ¡el rey que parecía tan protegido ahora está a la intemperie!',
        },
        {
          san: 'Kh7 Rf3',
          di: 'La torre sube a f3 para viajar por la tercera fila hasta h3. Es un refuerzo que llega justo a tiempo: todas las piezas blancas ya atacan, y las negras siguen mirando.',
          hacer: [{ flecha: ['f1', 'f3'] }, { flecha: ['f3', 'h3'] }],
        },
        {
          san: 'e5 Rh3+',
          di: 'Las negras empujan e5 buscando contraataque, pero llega Rh3+ y el rey no puede huir: la dama de g4 le corta la columna g. Solo le queda interponer su dama.',
        },
        {
          san: 'Qh6 Rxh6+',
          di: 'La dama negra se pone delante del rey para frenar el jaque. Las blancas cambian torre por dama y el rey negro sigue en peligro. Son 5 puntos por 9: ¡un gran negocio!',
        },
        {
          san: 'Kxh6 Qd7',
          di: 'La dama blanca ataca a la vez a los alfiles de b7 y de e7. Eso se llama doble ataque o horquilla: no se pueden salvar los dos, ¡y las blancas ganan uno!',
          hacer: [{ flecha: ['d7', 'b7'] }, { flecha: ['d7', 'e7'] }],
        },
        {
          san: 'Bf6 Qxb7',
          di: 'Las negras salvan el alfil de e7 y la dama blanca se come el de b7. Lasker tiene una pieza más y el rey negro sigue sin refugio. Lo que sigue ya es técnica.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c05-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r4rk1/1b2bppp/ppq1p3/2ppB2n/5P2/1P1BP3/P1PPQ1PP/R4RK1 w - - 0 15',
        objetivo: 'captura', destino: 'h7', solucion: ['d3h7'],
        enunciado: 'El caballo negro quedó en h5 sin protección. ¡Da el primer sacrificio con jaque en h7!',
        explicacion: 'Bxh7+ abre la línea de la dama hacia h5 y rompe el escudo del rey.',
        pistas: { 'no-cumple-objetivo': 'El alfil de casillas claras puede comer el peón que está delante del rey.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c05-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r4rk1/1b2bpp1/ppq1p3/2ppB2Q/5P2/1P2P3/P1PP2PP/R4RK1 w - - 1 17',
        objetivo: 'captura', destino: 'g7', solucion: ['e5g7'],
        enunciado: 'Segundo golpe: ¡el alfil de e5 se come el peón g7!',
        explicacion: 'Bxg7 desarma al rey. Si lo toma, Qg4+ y Rf3 llegan con fuerza.',
        pistas: { 'no-cumple-objetivo': 'El alfil de e5 mira en diagonal hacia el peón que protege al rey.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c05-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r4r2/1b2bp1k/ppq1p3/2pp4/5PQ1/1P2P3/P1PP2PP/R4RK1 w - - 2 19',
        objetivo: 'llega', pieza: 'f1', destino: 'f3', solucion: ['f1f3'],
        enunciado: 'Trae la torre de f1 a f3, listos para Rh3+.',
        explicacion: 'Rf3 es la torre que sube y luego da el jaque por h3. El ataque no se detiene.',
        pistas: { 'no-cumple-objetivo': 'Mueve la torre de f1 dos casillas hacia delante, por su columna.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces el doble sacrificio de Lasker!' },
  ],
};
