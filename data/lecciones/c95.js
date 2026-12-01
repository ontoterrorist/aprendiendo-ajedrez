// Partida clásica 95: Judit Polgar – Anatoli Karpov, "7th Essent", 2003.10.12 (cabecera del PGN), 1-0 en 26 jugadas. Defensa Petrov (1.e4 e5 2.Nf3 Nf6).
// Elección documentada: en el índice la pareja Polgar–Karpov de 2003 aparece con una sola partida completa (la del 12 de octubre de 2003, 51 plies);
// las demás son fragmentos de finales de libros. El PGN termina en 26.Qh5+ con resultado 1-0; no sé más que eso del final.
// Fuentes de las jugadas: PGN de Eric "Polgar.pgn" (carpeta Opening Laboratory, Bonus-task3; cabecera "Judit Polgar - Anatoli Karpov", "7th Essent", 2003.10.12)
// y el PGN de "1.e4 - A Comprehensive White Repertoire" (Modern Chess Database; mismas 26 jugadas, sin cabecera).
// Comprobaciones con Stockfish (prof. 18-20): 20.d5 es la jugada preferida (+1.67); 24...Qc5 es un error grave (ni aparece entre las 4 mejores y permite mate forzado en 10);
// 24...g6 era mejor (+1.03 para las blancas); 25.Bxh7+ lleva a mate forzado (M10) y 26.Qh5+ a mate en 7.
// Lleva el color de la ganadora: las blancas (lado 'w'). Las jugadas se agrupan como (negra, blanca) desde la jugada 1...: así la variante sale justo después de la blanca clave.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c95',
  numero: 95,
  titulo: 'Polgar – Karpov',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Polgar – Karpov',
      texto: 'Essent, 2003. Un sacrificio de alfil en h7 y el rey negro queda sin casa.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c95-linea',
      titulo: 'El alfil en h7',
      cabecera: 'Polgar – Karpov · Essent, 2003',
      lado: 'w',
      final: 'abandono',
      intro: 'Judit Polgar llevó las blancas contra el campeón Anatoli Karpov en el torneo Essent de 2003 y ganó en 26 jugadas. Fíjate cómo ella junta sus piezas hacia el rey negro hasta dar el golpe.',
      pasos: [
        {
          san: 'e4',
          di: 'Judit abre con el peón de rey: ocupa el centro y deja salir al alfil y a la dama.',
        },
        {
          san: 'e5 Nf3',
          di: 'Karpov responde con el mismo peón. El caballo blanco sale a f3 y ataca al peón de e5.',
        },
        {
          san: 'Nf6 Nxe5',
          di: 'Karpov saca el caballo a f6 y ataca el peón de e4. Esta defensa se llama Petrov. Judit, en vez de defender, captura el peón de e5.',
        },
        {
          san: 'd6 Nf3',
          di: 'El peón de d6 ataca al caballo de e5, y este vuelve a f3. Ahora le toca a las negras capturar el peón de e4.',
        },
        {
          san: 'Nxe4 d4',
          di: 'Ahora sí, el caballo negro captura el peón de e4. Judit pone un peón en d4 para tener el centro.',
        },
        {
          san: 'd5 Bd3',
          di: 'Karpov planta su peón en d5, igual que el blanco en d4. El alfil blanco sale a d3 y ataca al caballo de e4.',
        },
        {
          san: 'Be7 O-O',
          di: 'El alfil negro sale a e7 y Judit enroca: así su rey queda a salvo y la torre se acerca al centro.',
        },
        {
          san: 'Nc6 c4',
          di: 'Karpov saca el otro caballo a c6, que ataca el peón de d4. Judit empuja c4: quiere romper el centro de las negras.',
        },
        {
          san: 'Nb4 Be2',
          di: 'El caballo negro salta a b4 y ataca al alfil de d3. El alfil se va a e2 y sigue protegiendo a su rey.',
        },
        {
          san: 'O-O a3',
          di: 'Karpov enroca. El peón de a3 ataca al caballo de b4: tiene que moverse.',
        },
        {
          san: 'Nc6 cxd5',
          di: 'El caballo vuelve a c6. Judit captura el peón de d5 y abre la columna c y el camino de sus piezas.',
        },
        {
          san: 'Qxd5 Nc3',
          di: 'La dama negra toma en d5. El caballo blanco sale a c3 y ataca a la dama, que tiene que decidir qué hacer.',
        },
        {
          san: 'Nxc3 bxc3',
          di: 'Karpov cambia caballos y el peón de b recaptura. Las blancas tienen un centro fuerte de peones en c3 y d4.',
        },
        {
          san: 'Qd6 Rb1',
          di: 'La dama negra se retira a d6. La torre blanca va a la columna b y ataca el peón de b7.',
        },
        {
          san: 'b6 Re1',
          di: 'Karpov defiende el peón con b6. La otra torre blanca va a la columna e, y vigila a las piezas negras en esa columna.',
        },
        {
          san: 'Be6 Bd3',
          di: 'El alfil negro sale a e6, y el alfil blanco vuelve a d3: apunta a h7, junto al rey negro.',
          hacer: [{ flecha: ['d3', 'h7'] }],
        },
        {
          san: 'Rae8 Rb5',
          di: 'Karpov pone la torre en la columna e. La torre blanca sube a b5, desde donde podrá ir al centro.',
        },
        {
          san: 'Na5 Rbe5',
          di: 'El caballo negro se va a a5. Judit coloca la torre en e5: ahora las dos torres blancas atacan por la columna e.',
        },
        {
          san: 'Nc6 R5e2',
          di: 'El caballo negro regresa a c6 y ataca la torre de e5. Judit la retira a e2: no la pierde y sigue con las dos torres en la columna e.',
        },
        {
          san: 'Bd7 d5',
          di: 'El alfil negro se va a d7. Judit empuja el peón de d5: ataca al caballo de c6 y gana espacio. Stockfish prefiere esta jugada.',
          hacer: [{ flecha: ['d4', 'd5'] }],
        },
        {
          san: 'Na5 Ne5',
          di: 'El caballo negro se va al borde, a a5. El caballo blanco se planta en e5, en el centro, y apunta hacia el rey y hacia d7.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }],
        },
        {
          san: 'Bf6 Bf4',
          di: 'El alfil negro ataca al caballo de e5. El alfil blanco se coloca en f4 y lo protege.',
        },
        {
          san: 'Bxe5 Bxe5',
          di: 'Karpov cambia su alfil por el caballo de e5. El alfil blanco recapturó y ahora ataca la dama negra desde e5.',
          hacer: [{ flecha: ['e5', 'd6'] }],
        },
        {
          san: 'Qxa3 Re3',
          di: 'La dama toma el peón de a3. Judit lleva la torre a e3: protege al alfil de e5 y queda lista para atacar por la tercera fila. Aquí las negras tenían una defensa mejor.',
          hacer: [{ flecha: ['e2', 'e3'] }],
          variantes: [
            {
              nombre: 'Mejor era g6',
              san: 'g6 c4',
              di: 'Con g6 las negras cierran la diagonal del alfil de d3 hacia h7. Para Stockfish las blancas seguían algo mejor, pero no había nada decisivo.',
            },
          ],
        },
        {
          san: 'Qc5 Bxh7+',
          di: 'Karpov juega Qc5, un error: no hace nada por su rey y el alfil de d3 apunta a h7 sin estorbos. Judit sacrifica el alfil con jaque. Stockfish ve mate forzado.',
          hacer: [{ flecha: ['d3', 'h7'] }, { marcar: ['h7'], tipo: 'objetivo' }],
        },
        {
          san: 'Kxh7 Qh5+',
          di: 'El rey captura el alfil y sale a h7. La dama blanca da jaque desde h5: el rey negro está al descubierto y las negras no tienen defensa. Aquí termina la partida en el PGN: 1-0.',
          hacer: [{ flecha: ['d1', 'h5'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c95-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '4rrk1/p1pbbppp/1pnq4/8/3P4/P1PB1N2/4RPPP/2BQR1K1 w - - 10 20',
        objetivo: 'llega', destino: 'd5', pieza: 'd4', solucion: ['d4d5'],
        enunciado: 'El caballo negro de c6 apunta a tu peón. ¡Empújalo y ataca al caballo!',
        explicacion: 'd5! ataca al caballo y gana espacio. Stockfish prefiere esta jugada.',
        pistas: { 'no-cumple-objetivo': 'El peón de d4 da un paso adelante, a d5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c95-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '4rrk1/p1pb1ppp/1p6/n1qPB3/8/2PBR3/5PPP/3QR1K1 w - - 2 25',
        objetivo: 'llega', destino: 'h7', pieza: 'd3', solucion: ['d3h7'],
        enunciado: 'El peón de h7 está solo, frente al rey. ¡Sacrifica el alfil con jaque!',
        explicacion: 'Bxh7+! abre el camino de la dama al rey. Stockfish ve mate forzado.',
        pistas: { 'no-cumple-objetivo': 'El alfil de d3 captura el peón de h7 con jaque.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c95-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '4rr2/p1pb1ppk/1p6/n1qPB3/8/2P1R3/5PPP/3QR1K1 w - - 0 26',
        objetivo: 'llega', destino: 'h5', pieza: 'd1', solucion: ['d1h5'],
        enunciado: 'El rey negro tomó el alfil y quedó en h7. ¡Da jaque con la dama!',
        explicacion: 'Qh5+ lleva a mate forzado en 7 jugadas, según Stockfish.',
        pistas: { 'no-cumple-objetivo': 'La dama de d1 va a h5 con jaque.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Polgar y Karpov!' },
  ],
};
