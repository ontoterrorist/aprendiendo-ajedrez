"""Las medallas como sprite stacking: una moneda de pie sobre un pedestal, con moño rojo y un emblema por medalla.

Todas comparten forma (y vistas de arriba y de lado); cambian el color del fondo y el emblema.
Medidas nativas (pixeles de arte): 26 de ancho x 30 de alto x 8 de fondo.
"""
from apilado_comun import aclarar, color, con_contorno, disco, lienzo, malla, oscurecer, pegar_dibujo, rect, tallar  # noqa: F401

ANCHO, ALTO, FONDO = 26, 30, 8
CX, CY, RADIO = 13, 15, 12  # centro continuo y radio de la moneda (24 px de diámetro: filas 3..26)
GROSOR = 6                  # grosor de la moneda; el pedestal es 2 px más hondo

ORO, ORO_CLARO, ORO_OSC = color('#ffc83d'), color('#ffe58a'), color('#c98a12')
PIEDRA, PIEDRA_CLARA, PIEDRA_OSC = color('#8a8a8a'), color('#b8b8b8'), color('#5c5c5c')
LISTON, LISTON_OSC = color('#e2415a'), color('#b02a42')

# Emblemas de 12x12 con sus colores propios (se leen bien sobre cualquier fondo oscuro).
PALETA_EMBLEMA = {k: color(v) for k, v in {
    'W': '#fff6e0', 'R': '#e2415a', 'B': '#4a7bd8', 'Y': '#ffd84a',
    'O': '#ff8a2a', 'G': '#52e0a0', 'S': '#f4c98c', 'D': '#4a2f1a',
}.items()}

EMBLEMAS = {
    'cohete': ['.....WW.....', '....WWWW....', '...WWWWWW...', '...WWBBWW...', '...WWBBWW...', '...WWWWWW...',
               '..RWWWWWWR..', '..RWWWWWWR..', '.RR.WWWW.RR.', '.R..OOOO..R.', '....OYYO....', '.....YY.....'],
    'caballo': ['...SS.......', '..SSSSSS....', '.SSSDSSSS...', 'SSSSSSSSSS..', 'SSSSSSSSSSS.', '.SSSSSSSSS..',
                '..SSSSSSS...', '...SSSSSS...', '..SSSSSSSS..', '.SSSSSSSSSS.', '.SSSSSSSSSS.', '.SSSSSSSSSS.'],
    'rey': ['.....YY.....', '....YYYY....', '.....YY.....', '....WWWW....', '...WWWWWW...', '....WWWW....',
            '...WWWWWW...', '...WWWWWW...', '....WWWW....', '...WWWWWW...', '..WWWWWWWW..', '..WWWWWWWW..'],
    'estrella': ['.....YY.....', '.....YY.....', '....YYYY....', '....YYYY....', 'YYYYYYYYYYYY', '.YYYYYYYYYY.',
                 '..YYYYYYYY..', '...YYYYYY...', '...YYYYYY...', '..YYYYYYYY..', '..YYY..YYY..', '..YY....YY..'],
    'fuego': ['.....O......', '.....OO.....', '....OOO.....', '....OOOO....', '...OOOOOO...', '..OOOYYOOO..',
              '..OOYYYYOO..', '.OOOYYYYOOO.', '.OOYYYYYYOO.', '.OOYYWWYYOO.', '..OOYWWYOO..', '...OOOOOO...'],
    'repetir': ['....GGGGG...', '..GGGGGGWWW.', '.GGGG...WWWW', '.GGG.....WW.', 'GGG.......W.', 'GGG.......G.',
                'GGG.......G.', '.GGG.....GG.', '.GGGG...GGG.', '..GGGGGGGG..', '....GGGGG...', '............'],
    'libro': ['............', '.WWWWW.WWWWW', 'WWWWWWWWWWWW', 'WBBBBWWBBBBW', 'WWWWWWWWWWWW', 'WBBBBWWBBBBW',
              'WWWWWWWWWWWW', 'WBBBBWWBBBBW', 'WWWWWWWWWWWW', '.RRRRRRRRRR.', '............', '............'],
    'alerta': ['....YYYY....', '....YYYY....', '....YYYY....', '...YYDDYY...', '...YYDDYY...', '..YYYDDYYY..',
               '..YYYDDYYY..', '.YYYYYYYYYY.', '.YYYYDDYYYY.', 'YYYYYDDYYYYY', 'YYYYYYYYYYYY', 'YYYYYYYYYYYY'],
    'trofeo': ['.YYYYYYYYYY.', 'YY.YYYYYY.YY', 'Y..YYYYYY..Y', 'YY.YYYYYY.YY', '.YYYYYYYYYY.', '..YYYYYYYY..',
               '....YYYY....', '.....YY.....', '.....YY.....', '....YYYY....', '...YYYYYY...', '...YYYYYY...'],
}

# id de la medalla (js/gamificacion/medallas.js) -> (emblema, color del fondo)
MEDALLAS = {
    'primera-isla': ('cohete', '#2b3a8f'),
    'domador-caballo': ('caballo', '#1f7a5a'),
    'primer-mate': ('rey', '#4f6b12'),
    'sin-pistas': ('estrella', '#14808c'),
    'estrellas-25': ('estrella', '#a8326a'),
    'racha-3': ('fuego', '#4a4a4a'),
    'racha-10': ('fuego', '#161616'),
    'repaso': ('repetir', '#2b5fb0'),
    'rey-del-tablero': ('trofeo', '#7a3d10'),
    'aperturista': ('libro', '#5b3a8f'),
    'estratega': ('libro', '#9a4b12'),
    'teorico': ('libro', '#1d5f7a'),
    'cazatrampas': ('alerta', '#8f1f2b'),
}


def cara(emblema, fondo):
    """Vista de frente (y de espalda): pedestal, moneda con borde dorado, emblema y moño."""
    a = lienzo(ANCHO, ALTO)
    rect(a, 7, 27, 12, 3, PIEDRA)
    rect(a, 7, 27, 12, 1, PIEDRA_CLARA)
    rect(a, 7, 29, 12, 1, PIEDRA_OSC)
    x, y = malla(a)
    luz = (x - CX) + (y - CY)  # arriba-izquierda negativa, abajo-derecha positiva
    borde = disco(a, CX, CY, RADIO)
    a[borde] = ORO
    a[borde & (luz < -5)] = ORO_CLARO
    a[borde & (luz > 7)] = ORO_OSC
    cara_ = color(fondo)
    a[disco(a, CX, CY, 9)] = cara_
    a[disco(a, CX, CY, 9, 8.2) & (luz > 2)] = oscurecer(cara_, 0.7)  # hundido hacia abajo-derecha
    pegar_dibujo(a, EMBLEMAS[emblema], PALETA_EMBLEMA, CX - 6, CY - 6)
    moño = ['RR......RR', 'RRR....RRR', 'RRRR..RRRR', 'RRRRRRRRRR', '.RRRRRRRR.']
    pegar_dibujo(a, moño, {'R': LISTON}, 8, 0)
    rect(a, 8, 4, 10, 1, LISTON_OSC)
    return a


def arriba():
    """Vista de arriba, con el frente hacia abajo: pedestal, canto de la moneda y moño."""
    a = lienzo(ANCHO, FONDO)
    rect(a, 7, 0, 12, FONDO, PIEDRA_CLARA)
    rect(a, 1, 1, 24, GROSOR, ORO)
    rect(a, 1, 1, 24, 1, ORO_CLARO)
    rect(a, 1, 6, 24, 1, ORO_OSC)
    rect(a, 8, 2, 10, 4, LISTON)
    return a


def lado():
    """Vista de lado, con el frente a la izquierda: moneda de canto, pedestal y moño de perfil."""
    a = lienzo(FONDO, ALTO)
    rect(a, 1, 3, GROSOR, 24, ORO)
    rect(a, 1, 3, 1, 24, ORO_CLARO)
    rect(a, 6, 3, 1, 24, ORO_OSC)
    rect(a, 0, 27, FONDO, 3, PIEDRA)
    rect(a, 0, 29, FONDO, 1, PIEDRA_OSC)
    rect(a, 2, 0, 4, 3, LISTON)
    return a


def generar():
    """Talla todas las medallas y devuelve sus medidas por nombre de tira."""
    datos = {}
    for id_, (emblema, fondo) in MEDALLAS.items():
        frente = cara(emblema, fondo)
        nombre = f'medalla-{id_}'
        datos[nombre] = tallar(nombre, arriba(), lado(), frente, frente)
        print(f'  {nombre}: {datos[nombre]}')
    return datos
