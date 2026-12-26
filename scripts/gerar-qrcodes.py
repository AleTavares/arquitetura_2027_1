"""Gera o QR Code do primeiro slide de cada aula: aula-NN/img/qr-aula.png.

Cada QR Code abre a pasta da aula no repositório dos ALUNOS, no GitHub. O link só
funciona depois que a aula é publicada (scripts/publicar-alunos.sh NN).

Requisitos: pip install reportlab pillow

Uso (na raiz do repositório):
    python3 scripts/gerar-qrcodes.py                                      # todas as aulas
    python3 scripts/gerar-qrcodes.py --repo AleTavares/arquitetura_2027_2  # outro semestre
"""
import argparse
from pathlib import Path

from PIL import Image
from reportlab.graphics.barcode.qr import QrCodeWidget

RAIZ = Path(__file__).resolve().parent.parent
MARGEM = 4   # módulos brancos em volta: sem eles, o celular não reconhece o código
PONTO = 16   # pixels por módulo


def gerar(url, destino):
    qr = QrCodeWidget(url, barLevel='L').qr   # nível L: menos pontos, legível de mais longe
    qr.make()
    n = qr.getModuleCount()
    img = Image.new('1', (n + 2 * MARGEM,) * 2, 1)
    for y in range(n):
        for x in range(n):
            if qr.isDark(y, x):
                img.putpixel((x + MARGEM, y + MARGEM), 0)
    img.resize((img.width * PONTO,) * 2, Image.NEAREST).save(destino)


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--repo', default='AleTavares/arquitetura_2027_1', help='repositório dos alunos')
    repo = ap.parse_args().repo
    for n in range(1, 16):
        aula = f'aula-{n:02d}'
        destino = RAIZ / aula / 'img' / 'qr-aula.png'
        url = f'https://github.com/{repo}/tree/main/{aula}'
        gerar(url, destino)
        print(destino.relative_to(RAIZ), '->', url)
