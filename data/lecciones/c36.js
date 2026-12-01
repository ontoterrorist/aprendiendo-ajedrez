// Partida clásica 36: Akiba Rubinstein – Emanuel Lasker, San Petersburgo, 1909 (encabezado del PGN: "Rubinstein, A. - Lasker, Em", St. Petersburg, 1909.??.??), 1-0 en 40 jugadas (79 plies).
// Elección documentada: partida famosa de Rubinstein con blancas ante Lasker: gana el peón aislado de d5 con 11.Nxd5, y cuando Lasker entrega una torre en e3 la combinación 17.Rxc6+ lo deja con ventaja.
// Fuente de las jugadas: PGN "Chess Secrets - Heroes of Classical Chess" (Craig Pritchett, Everyman 2010), 40 jugadas completas y legales; termina en 40.a3 con resultado 1-0 en el encabezado.
// Hay otra entrada "Rubinstein A, Lasker Em, St. Petersburg 1909" de 38 plies: es un fragmento de final de torres (Muller & Lamprecht), no esta partida.
// La línea muestra las jugadas 1 a 27 (cortada en un final de torres favorable a las blancas); el resto de la partida no se enseña.
// Comprobado con Stockfish: 16.Rc1 (+1.0), 17.Rxc6+ (la única que no pierde: las otras dan -6.9) y 20.Qxc6+ (+2.0, la otra opción solo +0.1) son las mejores; tras 27...Rb7 la ventaja blanca es clara (+3.6).
// Lleva el color del ganador: las blancas (lado 'w'). Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c36',
  numero: 36,
  titulo: 'Rubinstein – Lasker',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Rubinstein – Lasker',
      texto: 'San Petersburgo, 1909. Un peón solito en d5 cae, y después una torre se sacrifica en c6.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c36-linea',
      titulo: 'El peón de d5 y el golpe en c6',
      cabecera: 'Rubinstein – Lasker · San Petersburgo, 1909',
      lado: 'w',
      intro: 'En San Petersburgo, en 1909, Akiba Rubinstein ganó con blancas a Emanuel Lasker (40 jugadas en total). Vemos hasta la jugada 27: Rubinstein se lleva el peón aislado de d5 y después gana en un final de torres.',
      pasos: [
        {
          san: 'd4 d5 Nf3 Nf6',
          di: 'Los dos empiezan con el peón de dama y sacan el caballo del rey. Todavía no hay sorpresas: cada uno ocupa el centro.',
        },
        {
          san: 'c4 e6 Bg5 c5',
          di: 'Rubinstein ataca el centro con c4. Su alfil sale a g5 y clava al caballo de f6. Lasker contesta con c5 para pelear por el centro.',
        },
        {
          san: 'cxd5 exd5 Nc3 cxd4',
          di: 'Las blancas capturan en d5 y las negras recapturan con el peón de e. Esto deja a las negras con un peón en d5 sin peones vecinos, un peón aislado. Después cambian en d4.',
          hacer: [{ marcar: ['d5'], tipo: 'objetivo' }],
        },
        {
          san: 'Nxd4 Nc6 e3 Be7',
          di: 'El caballo blanco recaptura en d4 y se queda bien en el centro. Lasker saca el caballo de b8 a c6 y el alfil a e7. e3 abre el camino al alfil de f1.',
        },
        {
          san: 'Bb5 Bd7 Bxf6 Bxf6',
          di: 'El alfil blanco ataca al caballo de c6; Lasker lo protege con Bd7. Después cambian alfil por caballo en f6: así, ¡el caballo que protegía a d5 desaparece!',
          hacer: [{ marcar: ['d5'], tipo: 'x' }],
        },
        {
          san: 'Nxd5 Bxd4 exd4 Qg5',
          di: 'Rubinstein captura el peón de d5 con el caballo. Lasker se lleva el caballo de d4 con el alfil y el peón blanco recaptura. La dama negra sale a g5 y apunta al caballo de d5 y al peón de g2.',
          hacer: [{ flecha: ['g5', 'd5'] }, { flecha: ['g5', 'g2'] }],
        },
        {
          san: 'Bxc6 Bxc6 Ne3 O-O-O',
          di: 'Cambio de alfil por caballo en c6. El caballo blanco se retira a e3 y está a salvo. Las blancas ganaron un peón. Lasker enroca largo.',
        },
        {
          san: 'O-O Rhe8',
          di: 'Rubinstein enroca y mantiene al rey a salvo. Lasker pone una torre en e8, frente al caballo de e3.',
        },
        {
          san: 'Rc1 Rxe3',
          di: 'Las blancas ponen la torre en c1, frente al alfil de c6 y al rey negro. Lasker captura el caballo de e3 con su torre.',
          hacer: [{ flecha: ['c1', 'c6'] }],
        },
        {
          san: 'Rxc6+ bxc6',
          di: '¡El golpe! La torre blanca toma el alfil de c6 con jaque. Stockfish dice que es la única jugada que no pierde: las otras pierden mucho.',
          hacer: [{ marcar: ['c6'], tipo: 'x' }],
        },
        {
          san: 'Qc1 Rxd4',
          di: 'La dama blanca ataca a la torre negra de e3. Lasker no la defiende: toma el peón de d4 con la otra torre.',
        },
        {
          san: 'fxe3 Rd7',
          di: 'El peón de f2 captura a la torre de e3 y ataca a la torre de d4, que se retira a d7.',
        },
        {
          san: 'Qxc6+ Kd8',
          di: 'La dama blanca captura el peón de c6 con jaque, y el rey negro se va a d8. Las blancas tienen un peón de más. Stockfish dice que Qxc6+ es la mejor.',
          hacer: [{ flecha: ['c1', 'c6'] }],
        },
        {
          san: 'Rf4 f5',
          di: 'La torre blanca sale a f4 para ayudar a la dama. Lasker empuja el peón de f a f5.',
        },
        {
          san: 'Qc5 Qe7',
          di: 'La dama blanca sube a c5 y propone cambiar las damas. Lasker pone la suya en e7.',
        },
        {
          san: 'Qxe7+ Kxe7',
          di: 'Cambio de damas. Ahora quedan torres y peones: un final. Rubinstein tiene un peón de ventaja.',
        },
        {
          san: 'Rxf5 Rd1+',
          di: 'La torre blanca se lleva el peón de f5. Lasker responde con jaque desde d1 con su torre.',
        },
        {
          san: 'Kf2 Rd2+ Kf3 Rxb2',
          di: 'El rey blanco se acerca al centro y las negras se llevan el peón de b2 con la torre. Las negras recuperan un peón.',
        },
        {
          san: 'Ra5 Rb7',
          di: 'Rubinstein ataca al peón de a7 con la torre. Lasker lo protege con la torre en b7. Stockfish ve ventaja blanca clara aquí. La partida siguió hasta la jugada 40.',
          hacer: [{ flecha: ['f5', 'a5'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c36-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '2krr3/pp3ppp/2b5/6q1/3P4/4N3/PP3PPP/R2Q1RK1 w - - 4 16',
        objetivo: 'llega', pieza: 'a1', destino: 'c1', solucion: ['a1c1'],
        enunciado: 'Eres Rubinstein. Pon una torre frente al alfil de c6 y al rey negro, en la columna c.',
        explicacion: 'Rc1: la torre apunta a c6 y al rey de c8. Prepara el golpe que viene.',
        pistas: { 'no-cumple-objetivo': 'Tu torre de a1 va a la columna c: casilla c1.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c36-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '2kr4/pp3ppp/2b5/6q1/3P4/4r3/PP3PPP/2RQ1RK1 w - - 0 17',
        objetivo: 'llega', pieza: 'c1', destino: 'c6', solucion: ['c1c6'],
        enunciado: 'Eres Rubinstein. Tu torre puede capturar al alfil con jaque. ¡Es el golpe!',
        explicacion: 'Rxc6+: la torre toma el alfil con jaque. Es la única jugada que no pierde.',
        pistas: { 'no-cumple-objetivo': 'Tu torre de c1 sube por la columna c hasta el alfil de c6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c36-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '2k5/p2r1ppp/2p5/6q1/8/4P3/PP4PP/2Q2RK1 w - - 1 20',
        objetivo: 'llega', pieza: 'c1', destino: 'c6', solucion: ['c1c6'],
        enunciado: 'Eres Rubinstein. Tu dama puede capturar un peón con jaque. ¡Hazlo!',
        explicacion: 'Qxc6+: la dama toma el peón con jaque y las blancas quedan con un peón de más.',
        pistas: { 'no-cumple-objetivo': 'Tu dama de c1 sube por la columna c hasta el peón de c6.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Rubinstein y Lasker!' },
  ],
};
