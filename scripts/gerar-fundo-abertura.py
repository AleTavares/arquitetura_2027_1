"""Gera docs/img/fundo-abertura.svg, o fundo do primeiro slide de cada aula.

Um feixe de linhas finas em onda, com pontos de luz que correm sobre algumas delas,
nas cores da UniFAAT. A técnica segue o modelo de apresentação usado como referência
(onda desenhada por soma de senos), refeita em SVG porque o Marp não executa JavaScript.

Uso (na raiz do repositório):
    python3 scripts/gerar-fundo-abertura.py
"""
from math import sin, cos

W, H = 1280, 720
LINHAS = 108
PASSO = 10

AZUL = "#00365d"          # azul UniFAAT
AZUL_2 = "#21699e"        # azul secundário
CLARO = "#a9d9ec"         # destaque sobre fundo escuro
GELO = "#e7edf1"
ESCURO = "#022643"
ESCURO_2 = "#182835"


def y_da_onda(x, q, fase=0.0):
    return (558 + q * 203 + sin(x * .005 + q * 4.4 + fase) * 57
            + cos(x * .0035 - fase + q) * 39 - 172 * (x / W) ** 3)


def caminho(q, fase=0.0):
    pts = [(x, y_da_onda(x, q, fase)) for x in range(-20, W + 30, PASSO)]
    return "M" + " L".join(f"{x},{y:.1f}" for x, y in pts)


def cor(k):
    if k % 14 == 0:
        return GELO, 1.6
    if k % 11 == 0:
        return "#ffffff", 1.1
    return (CLARO if k < 36 else AZUL_2), 1.15


partes = [f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="base" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="{ESCURO_2}"/><stop offset="1" stop-color="#0d1722"/>
  </linearGradient>
  <radialGradient id="brilho-1" cx="301" cy="0" r="662" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="{AZUL}" stop-opacity=".85"/><stop offset="1" stop-color="{AZUL}" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="brilho-2" cx="1020" cy="620" r="730" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="{AZUL_2}" stop-opacity=".7"/><stop offset="1" stop-color="{AZUL_2}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="chao" x1="0" y1="0" x2="0" y2="1">
    <stop offset=".86" stop-color="#0d1722" stop-opacity="0"/><stop offset="1" stop-color="#0d1722" stop-opacity=".9"/>
  </linearGradient>
</defs>
<style>
  .feixe {{ animation: respira 14s ease-in-out infinite alternate; transform-origin: 640px 600px; }}
  .feixe.b {{ animation-duration: 19s; animation-direction: alternate-reverse; }}
  @keyframes respira {{ from {{ transform: translateY(-6px) scaleY(.985); }} to {{ transform: translateY(8px) scaleY(1.02); }} }}
  @media (prefers-reduced-motion: reduce) {{ .feixe {{ animation: none; }} animateMotion {{ display: none; }} }}
</style>
<rect width="{W}" height="{H}" fill="url(#base)"/>
<rect width="{W}" height="{H}" fill="url(#brilho-1)"/>
<rect width="{W}" height="{H}" fill="url(#brilho-2)"/>
''']

grupos = {"a": [], "b": []}
for k in range(LINHAS):
    q = k / LINHAS
    c, largura = cor(k)
    opacidade = .85 - q * .45
    linha = (f'<path id="l{k}" d="{caminho(q)}" fill="none" stroke="{c}" '
             f'stroke-width="{largura}" stroke-opacity="{opacidade:.2f}"/>')
    grupos["a" if k % 2 == 0 else "b"].append(linha)

for nome, linhas in grupos.items():
    partes.append(f'<g class="feixe {nome}">\n' + "\n".join(linhas) + "\n</g>\n")

# pontos de luz correndo sobre algumas linhas (como no modelo)
for i, k in enumerate(range(0, LINHAS, 8)):
    raio = 3 if i % 2 == 0 else 2
    dur = 22 + (i * 7) % 15
    atraso = -((i * 5.3) % dur)
    partes.append(
        f'<circle r="{raio}" fill="{"#ffffff" if i % 3 == 0 else CLARO}" opacity=".95">'
        f'<animateMotion dur="{dur}s" begin="{atraso:.1f}s" repeatCount="indefinite">'
        f'<mpath href="#l{k}"/></animateMotion></circle>\n')

partes.append(f'<rect width="{W}" height="{H}" fill="url(#chao)"/>\n</svg>\n')

with open("docs/img/fundo-abertura.svg", "w", encoding="utf-8") as f:
    f.write("".join(partes))
print("docs/img/fundo-abertura.svg")
