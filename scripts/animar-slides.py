"""Aplica o tema UniFAAT, as animações e os fragmentos aos decks Marp. Idempotente.

Uso (na raiz do repositório):
    python3 scripts/animar-slides.py aula-*/aula-*.md
Depois, gere o HTML (o "</dev/null" evita que o Marp fique esperando a entrada padrão
quando rodado por scripts):
    npx @marp-team/marp-cli aula-XX/aula-XX.md -o aula-XX/aula-XX.html --allow-local-files </dev/null

O que faz:
  - reescreve todo o front matter com o tema UniFAAT (cores e fonte de www.unifaat.com.br,
    logo no canto superior de cada slide, rodapé da disciplina);
  - nas capas (<!-- _class: capa -->), esconde o logo do cabeçalho e coloca o logo branco;
  - (o QR Code do primeiro slide vem de scripts/gerar-qrcodes.py; aqui fica só o estilo)
  - a capa do primeiro slide vira a abertura (<!-- _class: abertura -->): fundo escuro com o
    feixe de ondas de docs/img/fundo-abertura.svg (gerado por scripts/gerar-fundo-abertura.py),
    logo branco no alto, título grande, sem rodapé nem número de página;
  - nos slides de destaque (fundo azul), usa o logo branco no cabeçalho;
  - em slides comuns, troca '- item' por '* item' e '1. item' por '1) item' fora de blocos
    de código: no Marp, '*' e '1)' viram fragmentos (aparecem um a um).

Identidade visual (extraída do CSS de www.unifaat.com.br, dez/2026):
  #00365d azul UniFAAT (principal) · #21699e azul secundário · #182835 / #022643 escuros
  #e7edf1 fundo claro de destaque · #a9d9ec destaque sobre fundo escuro · fonte Montserrat
"""
import re
import sys

FRONT = r"""marp: true
theme: default
paginate: true
transition: fade
lang: pt-BR
header: '![h:34](../docs/img/logo-unifaat.png)'
footer: "Arquitetura de Solução — UniFAAT 2027-1 | Prof. Alexandre Tavares"
style: |
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');
  /* tema-unifaat */
  section {
    font-family: "Montserrat", "Segoe UI", "Helvetica Neue", Arial, sans-serif;
    font-size: 24px;
    color: #1f2d3a;
    background: #ffffff;
    padding: 84px 64px 64px;
    border-bottom: 10px solid #00365d;
  }
  /* texto no padrão do modelo: título escuro de peso médio e sem filete, subtítulo cinza,
     acento (#21699e) só em destaques, marcadores e números; conteúdo a partir do alto */
  section:not(.capa):not(.destaque):not(.abertura) { place-content: start !important; }
  header { left: auto; right: 48px; top: 20px; }
  h1 { color: #00365d; font-weight: 500; letter-spacing: -0.03em; line-height: 1.08; font-size: 1.6em; margin: 0 0 0.6em; padding: 0; border: none; }
  h1 + p, h1 + h2 { color: #5b6b78; font-size: 0.86em; font-weight: 500; line-height: 1.45; letter-spacing: 0; margin: -0.3em 0 0.9em; }
  h2 { color: #21699e; font-weight: 600; letter-spacing: -0.01em; }
  h3 { color: #00365d; font-weight: 600; }
  strong { color: #00365d; font-weight: 600; }
  ol > li > strong:first-child { color: #21699e; }
  ul, ol { padding-left: 1.2em; }
  li { line-height: 1.4; }
  li + li { margin-top: 0.3em; }
  ul > li::marker { color: #21699e; font-size: 0.8em; }
  ol { list-style: decimal-leading-zero; }
  ol > li::marker { color: #21699e; font-weight: 500; font-variant-numeric: tabular-nums; }
  a { color: #21699e; }
  table { font-size: 0.75em; border-collapse: collapse; }
  table th, table td { border: 0; text-align: left; padding: 8px 18px 8px 0; background: transparent; }
  table th { color: #00365d; font-weight: 600; border-bottom: 2px solid #00365d; }
  table td { border-bottom: 1px solid #00365d1f; font-variant-numeric: tabular-nums; }
  table tr, table tr:nth-child(2n) { background: transparent; }
  table td:first-child { color: #21699e; font-weight: 600; }
  code { font-family: "JetBrains Mono", "Cascadia Mono", Consolas, ui-monospace, monospace; font-size: 0.8em; padding: 0.12em 0.4em; border-radius: 4px; background: #e7edf1; color: #00365d; }
  pre { font-size: 0.68em; border-left: 5px solid #00365d; }
  blockquote { border-left: 3px solid #21699e; background: transparent; color: #182835; padding: 2px 0 2px 20px; font-style: normal; font-weight: 500; }
  img[alt~="center"] { display: block; margin: 0 auto; }
  footer { font-size: 12px; color: #5b6b7a; }
  section::after { color: #5b6b7a; font-size: 13px; }
  section.capa { background: linear-gradient(135deg, #022643 0%, #00365d 55%, #21699e 100%); color: #fff; justify-content: center; border-bottom: none; }
  section.capa h1 { color: #fff; font-size: 1.85em; }
  section.capa h2 { color: #a9d9ec; }
  section.capa strong, section.capa p { color: #f2f6f9; }
  section.capa footer, section.capa::after { color: #c9d9e6; }
  section.abertura { background: #0d1722; color: #fff; place-content: start !important; padding: 72px 96px 56px; border-bottom: none; }
  section.abertura h1 { color: #f4f7fa; border: none; font-size: 2.8em; font-weight: 600; letter-spacing: -0.02em; line-height: 1.05; margin: 46px 0 14px; padding: 0; }
  section.abertura h2 { color: #a9d9ec; font-weight: 600; font-size: 1.12em; margin: 0 0 26px; animation: sobe .8s .5s ease-out both; }
  section.abertura p { color: #c9d9e6; font-size: .8em; margin: 4px 0; }
  section.abertura strong { color: #fff; }
  /* QR Code da aula no primeiro slide (scripts/gerar-qrcodes.py) */
  section.abertura p:has(> img[src$="qr-aula.png"]) { position: absolute; right: 96px; top: 330px; width: 300px; margin: 0; padding: 0 0 14px; background: #fff; border-radius: 12px; color: #00365d; font-size: 19px; font-weight: 600; line-height: 1.2; text-align: center; }
  section.abertura img[src$="qr-aula.png"] { display: block; margin: 0 auto; border-radius: 12px; }
  section.abertura img[src$="qr-aula.png"] + br { display: none; }
  section.episodio { background: #f3f7fa; border-left: 18px solid #21699e; }
  section.episodio h1 { color: #00365d; }
  section.destaque { background: #00365d; color: #fff; justify-content: center; text-align: center; border-bottom: none; }
  section.destaque h1 { color: #fff; font-size: 1.65em; }
  section.destaque h1 + p { color: #fff; font-size: 1.15em; margin-top: 0; }
  section.destaque strong { color: #a9d9ec; }
  section.destaque p { font-size: 1.15em; }
  section.destaque footer, section.destaque::after { color: #c9d9e6; }
  /* fim-tema-unifaat */
  /* animacoes */
  /* Seguem o modelo de apresentação adotado: títulos palavra por palavra saindo do
     desfoque; conteúdo subindo em sequência; diagramas que se desenham. As palavras
     dos títulos e os diagramas dentro do slide vêm do marp.config.mjs. */
  @keyframes palavra { from { opacity: 0; transform: translateY(.42em); filter: blur(7px); } to { opacity: 1; transform: none; filter: none; } }
  @keyframes sobe { from { opacity: .0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
  @keyframes aparece { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
  @keyframes traca { from { stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0; } 12% { opacity: 1; } to { stroke-dasharray: 1; stroke-dashoffset: 0; opacity: 1; } }
  @keyframes flui { to { stroke-dashoffset: -24; } }
  @keyframes revela { from { opacity: 0; clip-path: inset(0 100% 0 0); } to { opacity: 1; clip-path: inset(0 0 0 0); } }
  h1 .pal { display: inline-block; animation: palavra .9s cubic-bezier(.22,1,.36,1) both; animation-delay: calc(.05s + var(--p, 0) * 70ms); }
  h2 { animation: sobe .6s .25s ease-out both; }
  section > p, blockquote, pre { animation: sobe .6s .35s ease-out both; }
  tbody tr:nth-child(1), ul > li:nth-child(1), ol > li:nth-child(1) { --r: 1; }
  tbody tr:nth-child(2), ul > li:nth-child(2), ol > li:nth-child(2) { --r: 2; }
  tbody tr:nth-child(3), ul > li:nth-child(3), ol > li:nth-child(3) { --r: 3; }
  tbody tr:nth-child(4), ul > li:nth-child(4), ol > li:nth-child(4) { --r: 4; }
  tbody tr:nth-child(5), ul > li:nth-child(5), ol > li:nth-child(5) { --r: 5; }
  tbody tr:nth-child(6), ul > li:nth-child(6), ol > li:nth-child(6) { --r: 6; }
  tbody tr:nth-child(7), ul > li:nth-child(7), ol > li:nth-child(7) { --r: 7; }
  tbody tr:nth-child(8), ul > li:nth-child(8), ol > li:nth-child(8) { --r: 8; }
  tbody tr:nth-child(9), ul > li:nth-child(9), ol > li:nth-child(9) { --r: 9; }
  tbody tr:nth-child(10), ul > li:nth-child(10), ol > li:nth-child(10) { --r: 10; }
  tbody tr:nth-child(11), ul > li:nth-child(11), ol > li:nth-child(11) { --r: 11; }
  tbody tr:nth-child(12), ul > li:nth-child(12), ol > li:nth-child(12) { --r: 12; }
  tbody tr:nth-child(13), ul > li:nth-child(13), ol > li:nth-child(13) { --r: 13; }
  tbody tr:nth-child(14), ul > li:nth-child(14), ol > li:nth-child(14) { --r: 14; }
  tbody tr:nth-child(15), ul > li:nth-child(15), ol > li:nth-child(15) { --r: 15; }
  tbody tr, ul > li:not([data-bespoke-marp-fragment]), ol > li:not([data-bespoke-marp-fragment]) { animation: sobe .5s ease-out both; animation-delay: calc(.3s + var(--r, 0) * 80ms); }
  img[alt~="center"] { animation: revela 1.1s .2s cubic-bezier(.22,1,.36,1) both; }
  svg.diagrama { display: block; margin: 0 auto; height: auto; }
  svg.diagrama .dg-item { transform-box: fill-box; animation: aparece .5s ease-out both; animation-delay: calc(.25s + min(var(--i), 40) * 25ms); }
  svg.diagrama .dg-traco { animation: traca .8s ease-out both; animation-delay: calc(.25s + min(var(--i), 40) * 25ms); }
  svg.diagrama .dg-fluxo { animation: aparece .5s ease-out both, flui 1.4s linear infinite; animation-delay: calc(.25s + min(var(--i), 40) * 25ms), 0s; }
  li[data-bespoke-marp-fragment] { transition: opacity .5s ease, transform .5s cubic-bezier(.22,1,.36,1), filter .5s ease; }
  li[data-bespoke-marp-fragment=inactive] { visibility: visible !important; opacity: 0; transform: translateY(14px); filter: blur(4px); }
  @media print { *, *::before, *::after { animation: none !important; transition: none !important; } }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
  /* fim-animacoes */"""

LOGO_CAPA = "![h:64](../docs/img/logo-unifaat-branco.png)"
HEADER_BRANCO = "<!-- _header: '![h:34](../docs/img/logo-unifaat-branco.png)' -->"


def fragmentar(slide):
    saida, codigo = [], False
    for linha in slide.split("\n"):
        if linha.lstrip().startswith("```"):
            codigo = not codigo
        elif not codigo:
            linha = re.sub(r"^(\s*)- ", r"\1* ", linha)
            linha = re.sub(r"^(\s*)(\d+)\. ", r"\1\2) ", linha)
        saida.append(linha)
    return "\n".join(saida)


def capa(slide):
    if "<!-- _header: '' -->" not in slide:
        slide = slide.replace("<!-- _class: capa -->", "<!-- _class: capa -->\n<!-- _header: '' -->", 1)
    if LOGO_CAPA not in slide:
        slide = re.sub(r"^(# .*)$", LOGO_CAPA + "\n\n" + r"\1", slide, count=1, flags=re.M)
    return slide


FUNDO_ABERTURA = "![bg](../docs/img/fundo-abertura.svg)"
DIRETIVAS_ABERTURA = "<!-- _class: abertura -->\n<!-- _header: '' -->\n<!-- _footer: '' -->\n<!-- _paginate: false -->"


def abertura(slide):
    if "_class: abertura" in slide:
        return slide
    slide = slide.replace("<!-- _header: '' -->\n", "", 1)
    slide = slide.replace("<!-- _class: capa -->", DIRETIVAS_ABERTURA + "\n\n" + FUNDO_ABERTURA, 1)
    if LOGO_CAPA not in slide:
        slide = re.sub(r"^(# .*)$", LOGO_CAPA + "\n\n" + r"\1", slide, count=1, flags=re.M)
    return slide


def processar(caminho):
    texto = open(caminho, encoding="utf-8").read()
    m = re.match(r"^---\n(.*?)\n---\n", texto, flags=re.S)
    corpo = texto[m.end():]

    slides, atual, codigo = [], [], False
    for linha in corpo.split("\n"):
        if linha.startswith("```"):
            codigo = not codigo
        if linha == "---" and not codigo:
            slides.append("\n".join(atual))
            atual = []
        else:
            atual.append(linha)
    slides.append("\n".join(atual))

    novos = []
    for i, s in enumerate(slides):
        if i == 0 and ("_class: capa" in s or "_class: abertura" in s):
            novos.append(abertura(s))
        elif "_class: capa" in s:
            novos.append(capa(s))
        elif "_class: episodio" in s:
            novos.append(s)
        elif "_class: destaque" in s:
            if HEADER_BRANCO not in s:
                s = s.replace("<!-- _class: destaque -->", "<!-- _class: destaque -->\n" + HEADER_BRANCO, 1)
            novos.append(fragmentar(s))
        else:
            novos.append(fragmentar(s))
    open(caminho, "w", encoding="utf-8").write("---\n" + FRONT + "\n---\n" + "\n---\n".join(novos))
    print(caminho, "ok")


for arquivo in sys.argv[1:]:
    processar(arquivo)
