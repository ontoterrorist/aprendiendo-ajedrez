"""Pipo como sprite stacking: el caballito de madera de pie sobre su peana, con bufanda roja, para que gire.

Mismos colores que su pixel art (tools/arte/pipo.px.js). Medidas nativas: 36 de ancho x 44 de alto x 24 de fondo.
El apilado no guarda expresiones: aquí Pipo va contento. Las caras y los accesorios viven en el Pipo plano.
"""
from apilado_comun import color, elipse, lienzo, malla, pegar_dibujo, rect, tallar

ANCHO, ALTO, FONDO = 36, 44, 24
CX = 18  # eje de simetría (en la vista de lado, la cabeza se centra en x = 12 y el frente es x = 0)

C = {k: color(v) for k, v in {
    'w': '#f4c98c', 'W': '#d9a265', 'd': '#9a6430',   # madera clara, media, oscura
    'm': '#c07a35', 'M': '#7a4a1c', 'n': '#7a4a1c',   # melena, trazos oscuros, narinas
    'h': '#fff0d6', 'H': '#e8c99a',                   # hocico
    'p': '#ff9aa0', 'b': '#ff8aa0',                   # interior de oreja, mejillas
    'r': '#ee3b50', 'R': '#a3182c', 'c': '#fff6d6',   # bufanda, boca, rayas
    'i': '#2b2250',                                   # ojos
}.items()}

OREJA = ['..W..', '.WWW.', '.WpW.', 'WWpWW', 'WWWWW']
OREJA_ATRAS = [fila.replace('p', 'W') for fila in OREJA]
MELENA = ['mmMmmMmm', '.mmMMmm.', '..mmmm..', '...mm...']


def esfera(a, cx, cy, rx, ry):
    """Bola de madera: aro medio y centro claro."""
    a[elipse(a, cx, cy, rx, ry)] = C['W']
    a[elipse(a, cx, cy - 0.6, rx - 1, ry - 1)] = C['w']


def peana(a, cx, rx):
    a[elipse(a, cx, 40, rx, 3.6)] = C['d']
    a[elipse(a, cx, 39, rx, 3.4)] = C['W']
    a[elipse(a, cx, 38, rx - 3, 2.2)] = C['w']


def bufanda(a, cx, rx, cy=31, rayas=True):
    a[elipse(a, cx, cy, rx, 4)] = C['R']
    banda = elipse(a, cx, cy - 1, rx, 3.5)
    a[banda] = C['r']
    if rayas:
        x, _ = malla(a)
        for x0 in range(int(cx - rx) + 2, int(cx + rx) - 1, 6):  # rayas de 2 px: las finas parpadean al girar
            a[banda & ((x == x0) | (x == x0 + 1))] = C['c']


def cola(a, x):
    """Punta de la bufanda que cuelga: una raya crema y borde oscuro. Corta, para no llegar a la peana."""
    rect(a, x, 32, 5, 6, C['r'])
    rect(a, x, 34, 5, 2, C['c'])
    rect(a, x + 4, 32, 1, 6, C['R'])
    rect(a, x, 37, 5, 1, C['R'])


def cuerpo(a, cx, ancho):
    # arranca detrás de la cabeza: si no, queda una fila vacía y el contorno la rellena de negro
    rect(a, cx - ancho // 2, 22, ancho, 17, C['w'])
    rect(a, cx - ancho // 2, 22, 2, 17, C['W'])


def frente(delante=True):
    """Frente (con cara contenta) o espalda (melena y cola al otro lado)."""
    a = lienzo(ANCHO, ALTO)
    peana(a, CX, 17.5)
    cuerpo(a, CX, 14)
    oreja = OREJA if delante else OREJA_ATRAS
    pegar_dibujo(a, oreja, C, 7, 1)
    pegar_dibujo(a, oreja, C, 24, 1)
    esfera(a, CX, 15.5, 12, 10.5)
    if delante:
        pegar_dibujo(a, MELENA, C, 14, 5)
        a[elipse(a, CX, 21, 7, 4.5)] = C['H']
        a[elipse(a, CX, 20.5, 7, 4)] = C['h']
        rect(a, 15, 20, 1, 1, C['n'])
        rect(a, 20, 20, 1, 1, C['n'])
        rect(a, 7, 18, 3, 2, C['b'])
        rect(a, 26, 18, 3, 2, C['b'])
        for x0 in (11, 22):  # ojos grandes, de 3 px, con un brillo
            rect(a, x0, 11, 3, 5, C['i'])
            rect(a, x0 + 1, 12, 1, 2, C['c'])
        rect(a, 16, 23, 5, 3, C['R'])
        rect(a, 17, 25, 3, 1, C['p'])
    else:
        cabeza = elipse(a, CX, 15.5, 11, 9.5)
        x, y = malla(a)
        a[cabeza & (y < 17)] = C['m']
        for x0 in range(CX - 8, CX + 9, 4):  # mechones
            a[cabeza & (y < 17) & (x == x0)] = C['M']
    bufanda(a, CX, 11.5, rayas=False)  # lisa: las rayas se proyectan en todo el volumen y ensucian
    cola(a, 24 if delante else 7)
    return a


def lado():
    """De lado, con el frente a la izquierda (x = 0): hocico que sobresale, melena atrás y la cola de la bufanda."""
    a = lienzo(FONDO, ALTO)
    peana(a, 12, 11.5)
    cuerpo(a, 12, 14)
    pegar_dibujo(a, OREJA_ATRAS, C, 9, 1)
    esfera(a, 12, 15.5, 10, 10.5)
    x, y = malla(a)
    a[elipse(a, 12, 15.5, 9, 9.5) & (x >= 9) & (y < 14)] = C['m']
    a[elipse(a, 4.5, 21, 4.5, 4.5)] = C['H']
    a[elipse(a, 4.5, 20.5, 4.5, 4)] = C['h']
    bufanda(a, 12, 10.5, rayas=False)
    cola(a, 8)
    return a


def arriba():
    """Desde arriba (frente hacia abajo): peana, cabeza con la melena de atrás hacia adelante, orejas y hocico."""
    a = lienzo(ANCHO, FONDO)
    a[elipse(a, CX, 12, 17.5, 11.5)] = C['W']
    a[elipse(a, CX, 11.5, 16, 10)] = C['w']
    cabeza = elipse(a, CX, 11, 12, 10)
    a[cabeza] = C['w']
    x, y = malla(a)
    a[cabeza & (abs(x - CX) <= 2) & (y < 13)] = C['m']
    a[cabeza & (x == CX) & (y < 13)] = C['M']
    rect(a, 7, 11, 5, 5, C['W'])
    rect(a, 24, 11, 5, 5, C['W'])
    a[elipse(a, CX, 19.5, 7, 4.5)] = C['h']
    return a


def generar():
    """Talla a Pipo (redondeado, que es una figura de torno) y devuelve sus medidas."""
    datos = {'pipo': tallar('pipo', arriba(), lado(), frente(True), frente(False), extra=('--round',))}
    print(f'  pipo: {datos["pipo"]}')
    return datos
