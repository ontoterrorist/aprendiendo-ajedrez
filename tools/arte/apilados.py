"""Genera todos los sprites apilados de la app (medallas y Pipo) y escribe data/apilados.js con sus medidas.

Uso:  python tools/arte/apilados.py [medallas|pipo]     (sin argumento: todo)
Necesita Python 3 con Pillow y NumPy, y la skill sprite-stacking en ~/.claude/skills.
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from apilado_comun import RAIZ  # noqa: E402

DATOS = RAIZ / 'data' / 'apilados.js'
GENERADORES = {}


def registrar():
    import medallas
    GENERADORES['medallas'] = medallas.generar
    try:
        import pipo_apilado
        GENERADORES['pipo'] = pipo_apilado.generar
    except ImportError:
        pass


def leer_existentes():
    """Medidas ya guardadas, para no perder las que no se regeneran en esta pasada."""
    if not DATOS.exists():
        return {}
    texto = DATOS.read_text(encoding='utf-8')
    return json.loads(texto[texto.index('{'):texto.rindex('}') + 1])


def main():
    registrar()
    pedidos = sys.argv[1:] or list(GENERADORES)
    datos = leer_existentes()
    for nombre in pedidos:
        print(f'{nombre}:')
        datos.update(GENERADORES[nombre]())
    cuerpo = json.dumps(dict(sorted(datos.items())), indent=2, ensure_ascii=False)
    DATOS.write_text(
        '// Medidas de los sprites apilados (assets/apilados/*.png): ancho y alto de cada capa, y cuántas hay.\n'
        '// Lo escribe tools/arte/apilados.py: no se edita a mano.\n'
        f'export const APILADOS = {cuerpo};\n', encoding='utf-8')
    print(f'-> {DATOS.relative_to(RAIZ)}')


if __name__ == '__main__':
    main()
