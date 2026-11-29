"""Ayudas comunes para tallar sprites apilados con la skill sprite-stacking.

Flujo: dibujar 4 vistas ortogonales (arriba, lado, frente, espalda) -> hoja de 4 vistas -> tira de capas.
Las vistas son matrices RGBA (alto, ancho, 4) a tamaño nativo: un pixel de la matriz es un pixel de arte.
"""
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image

RAIZ = Path(__file__).resolve().parents[2]
SALIDA = RAIZ / 'assets' / 'apilados'
TMP = Path(__file__).resolve().parent / 'out' / 'apilados'  # ignorado por git (tools/arte/out/)
TALLADOR = Path.home() / '.claude' / 'skills' / 'sprite-stacking' / 'scripts' / 'views_to_slices.py'

CONTORNO = (32, 20, 12, 255)  # contorno de 1 px de cada vista: el tallador lo quita solo
ESCALA, HUECO, MARGEN = 8, 48, 48  # la hoja se amplía 8x, con huecos claros entre vistas


def color(hexa):
    """'#rrggbb' -> (r, g, b, 255)."""
    return (int(hexa[1:3], 16), int(hexa[3:5], 16), int(hexa[5:7], 16), 255)


def oscurecer(c, factor):
    return (*(int(v * factor) for v in c[:3]), 255)


def aclarar(c, factor):
    return (*(int(v + (255 - v) * factor) for v in c[:3]), 255)


def lienzo(ancho, alto):
    return np.zeros((alto, ancho, 4), np.uint8)


def rect(a, x, y, w, h, c):
    a[y:y + h, x:x + w] = c


def malla(a):
    """Coordenadas (x, y) de cada pixel, para pintar con máscaras."""
    y, x = np.mgrid[0:a.shape[0], 0:a.shape[1]]
    return x, y


def elipse(a, cx, cy, rx, ry):
    """Máscara de una elipse. El centro es continuo: (13, 15) cae entre pixeles."""
    x, y = malla(a)
    return ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1


def disco(a, cx, cy, r, r_min=0):
    """Máscara de un disco (o de un anillo si r_min > 0)."""
    m = elipse(a, cx, cy, r, r)
    return m & ~elipse(a, cx, cy, r_min, r_min) if r_min else m


def pegar_dibujo(a, filas, paleta, x, y):
    """Pinta un dibujo de texto (una letra por pixel; '.' es transparente) con su paleta."""
    for j, fila in enumerate(filas):
        for i, tecla in enumerate(fila):
            if tecla != '.':
                a[y + j, x + i] = paleta[tecla]


def con_contorno(a):
    """Añade 1 px de contorno oscuro alrededor de lo opaco (la vista crece 1 px por cada lado)."""
    h, w = a.shape[:2]
    g = np.zeros((h + 2, w + 2, 4), np.uint8)
    g[1:-1, 1:-1] = a
    opaco = g[..., 3] > 0
    vecino = np.zeros_like(opaco)
    vecino[1:] |= opaco[:-1]
    vecino[:-1] |= opaco[1:]
    vecino[:, 1:] |= opaco[:, :-1]
    vecino[:, :-1] |= opaco[:, 1:]
    g[vecino & ~opaco] = CONTORNO
    return g


def hoja(vistas):
    """Hoja 1x4 sobre blanco plano, ampliada con vecino más cercano."""
    grandes = [Image.fromarray(v).resize((v.shape[1] * ESCALA, v.shape[0] * ESCALA), Image.NEAREST) for v in vistas]
    ancho = sum(g.width for g in grandes) + HUECO * (len(grandes) - 1) + 2 * MARGEN
    alto = max(g.height for g in grandes) + 2 * MARGEN
    papel = Image.new('RGBA', (ancho, alto), (255, 255, 255, 255))
    x = MARGEN
    for g in grandes:
        papel.paste(g, (x, MARGEN), g)
        x += g.width + HUECO
    return papel


def tallar(nombre, arriba, lado, frente, espalda, extra=()):
    """Talla la tira de capas en assets/apilados/<nombre>.png y devuelve sus medidas.

    `capas` = alto de la vista de lado (con contorno), como pide la skill para que las capas caigan sobre los pixeles.
    """
    TMP.mkdir(parents=True, exist_ok=True)
    SALIDA.mkdir(parents=True, exist_ok=True)
    vistas = hoja([con_contorno(v) for v in (arriba, lado, frente, espalda)])
    vistas.save(TMP / f'{nombre}-vistas.png')
    capas = lado.shape[0] + 2
    tira = SALIDA / f'{nombre}.png'
    orden = [sys.executable, str(TALLADOR), str(TMP / f'{nombre}-vistas.png'), str(tira),
             '--slices', str(capas), '--order', 'reading', '--top-nose', 'down', '--colours', '0',
             '--shade', '0.15', '--preview', str(TMP / f'{nombre}-revision.png'), *extra]
    resultado = subprocess.run(orden, capture_output=True, text=True)
    if resultado.returncode:
        raise RuntimeError(f'{nombre}: el tallador falló\n{resultado.stdout}\n{resultado.stderr}')
    if resultado.stderr.strip():
        print(f'  aviso ({nombre}): {resultado.stderr.strip()}')
    with Image.open(tira) as im:
        ancho, alto = im.size
    if ancho % capas:
        raise RuntimeError(f'{nombre}: la tira mide {ancho} px y no se divide en {capas} capas')
    return {'ancho': ancho // capas, 'alto': alto, 'capas': capas}
