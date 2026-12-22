// Índice e rodapé de navegação dos slides, no padrão do modelo de apresentação adotado.
//
// O marp.config.mjs coloca este código no fim de cada aula-XX.html. Ele só age na
// apresentação no navegador: no PDF e no PNG ficam o rodapé e o número de página do Marp.
//
// Rodapé de cada slide:  ☰ Índice · Aula NN · [seções da aula] · 07 / 28 · ← →
// e uma barra de progresso. As seções vêm dos comentários <!-- secao: Nome --> do .md,
// que o marp.config.mjs transforma em data-secao no slide onde a seção começa.
// O índice (botão ou tecla I) lista todos os slides agrupados por seção.
;(() => {
  const iniciar = () => {
    const svgs = [...document.querySelectorAll('svg.bespoke-marp-slide')]
    if (!svgs.length || document.documentElement.classList.contains('nav-aula-on')) return
    document.documentElement.classList.add('nav-aula-on')

    const ir = (n) => {
      if (dialogo.open) dialogo.close()
      location.hash = '#' + (n + 1)
    }
    const doisDigitos = (n) => String(n).padStart(2, '0')
    const total = svgs.length
    const aula = (location.pathname.match(/aula-(\d+)/) || [])[1]
    const rotuloAula = aula ? 'Aula ' + aula : ''

    // slides e seções
    const slides = svgs.map((svg, n) => {
      // com imagem de fundo (![bg]) o Marp cria camadas só de fundo; o conteúdo fica na outra
      const sec =
        svg.querySelector('section:not([data-marpit-advanced-background="background"]):not([data-marpit-advanced-background="pseudo"])') ||
        svg.querySelector('section')
      const titulo = sec.querySelector('h1, h2')
      return {
        n,
        sec,
        titulo: titulo ? titulo.textContent.replace(/\s+/g, ' ').trim() : 'Slide ' + (n + 1),
        inicio: sec.getAttribute('data-secao'),
      }
    })
    const secoes = []
    for (const s of slides) {
      if (s.inicio || !secoes.length) secoes.push({ nome: s.inicio || 'Início', slides: [] })
      secoes[secoes.length - 1].slides.push(s)
      s.secao = secoes.length - 1
    }

    const botao = (texto, acao, classe) => {
      const b = document.createElement('button')
      b.type = 'button'
      b.innerHTML = texto
      if (classe) b.className = classe
      b.addEventListener('click', (e) => {
        e.stopPropagation()
        acao()
      })
      return b
    }

    // índice
    const dialogo = document.createElement('dialog')
    dialogo.className = 'indice-aula'
    const atalho = (filtro, rotulo) => {
      const s = slides.find((x) => filtro.test(x.titulo))
      return s ? [s.n, rotulo || s.titulo] : null
    }
    const atalhos = [[0, 'Capa'], atalho(/^Laborat/), atalho(/^TF\b/, 'TF'), atalho(/^Próxima aula/)].filter(Boolean)
    const item = ([n, titulo]) => botao('<span>' + doisDigitos(n + 1) + '</span>' + titulo, () => ir(n))
    const montarIndice = () => {
      const atual = slideAtual()
      dialogo.replaceChildren()
      const topo = document.createElement('header')
      topo.innerHTML = '<strong>' + (rotuloAula ? rotuloAula + ' · ' : '') + 'Índice</strong>'
      topo.append(botao('Fechar ×', () => dialogo.close(), 'fechar'))
      const grade = document.createElement('div')
      grade.className = 'grade'
      const nav = document.createElement('nav')
      atalhos.forEach((a) => nav.append(item(a)))
      grade.append(nav)
      secoes.forEach((secao, k) => {
        const bloco = document.createElement('section')
        bloco.innerHTML = '<h3><span>' + doisDigitos(k + 1) + '</span>' + secao.nome + '</h3>'
        secao.slides.forEach((s) => {
          const b = item([s.n, s.titulo])
          if (s.n === atual) b.classList.add('atual')
          bloco.append(b)
        })
        grade.append(bloco)
      })
      dialogo.append(topo, grade)
    }
    const abrirIndice = () => {
      montarIndice()
      dialogo.showModal()
      const atual = dialogo.querySelector('.atual')
      if (atual) atual.focus()
    }
    document.body.append(dialogo)
    dialogo.addEventListener('click', (e) => {
      if (e.target === dialogo) dialogo.close()
    })

    const slideAtual = () => Math.max(0, svgs.findIndex((s) => s.classList.contains('bespoke-marp-active')))

    // rodapé de cada slide
    for (const s of slides) {
      const rodape = document.createElement('nav')
      rodape.className = 'rodape-aula'
      rodape.append(botao('☰ &nbsp;Índice', abrirIndice, 'indice'))
      if (rotuloAula) {
        const r = document.createElement('span')
        r.className = 'aula'
        r.textContent = rotuloAula
        rodape.append(r)
      }
      const capitulos = document.createElement('span')
      capitulos.className = 'capitulos'
      secoes.forEach((secao, k) => {
        capitulos.append(botao(secao.nome, () => ir(secao.slides[0].n), k === s.secao ? 'selecionado' : ''))
      })
      const contador = document.createElement('span')
      contador.className = 'contador'
      contador.textContent = doisDigitos(s.n + 1) + ' / ' + doisDigitos(total)
      const anterior = botao('←', () => ir(s.n - 1), 'seta')
      const proximo = botao('→', () => ir(s.n + 1), 'seta')
      anterior.disabled = s.n === 0
      proximo.disabled = s.n === total - 1
      anterior.setAttribute('aria-label', 'Slide anterior')
      proximo.setAttribute('aria-label', 'Próximo slide')
      rodape.append(capitulos, contador, anterior, proximo)
      const trilha = document.createElement('div')
      trilha.className = 'trilha-aula'
      trilha.style.width = (100 * (s.n + 1)) / total + '%'
      s.sec.append(rodape, trilha)

      // rótulo de contexto no alto, como no modelo: "Aula 01 / Ferramentas · 3 de 5"
      if (!s.sec.classList.contains('abertura')) {
        const secao = secoes[s.secao]
        const pos = secao.slides.indexOf(s)
        const topo = document.createElement('div')
        topo.className = 'topo-aula'
        topo.innerHTML =
          (rotuloAula ? '<span>' + rotuloAula + '</span><i>/</i>' : '') +
          '<b>' + secao.nome + '</b>' +
          (secao.slides.length > 1 ? '<em>' + (pos + 1) + ' de ' + secao.slides.length + '</em>' : '')
        s.sec.append(topo)
      }
    }

    // com o índice aberto, as teclas não mudam o slide por trás dele
    window.addEventListener(
      'keydown',
      (e) => {
        if (dialogo.open) {
          if (e.key !== 'Escape') e.stopPropagation()
          return
        }
        if ((e.key === 'i' || e.key === 'I') && !e.ctrlKey && !e.metaKey && !e.altKey) {
          e.preventDefault()
          e.stopPropagation()
          abrirIndice()
        }
      },
      true,
    )

    const estilo = document.createElement('style')
    estilo.textContent = `
      html.nav-aula-on section > footer, html.nav-aula-on section::after { display: none !important; }
      .rodape-aula { position: absolute; left: 3.5%; width: 93%; bottom: 0; height: 46px; display: flex; align-items: center; gap: 18px;
        border-top: 1px solid #00365d26; font: 500 14px Montserrat, 'Segoe UI', sans-serif; color: #182835; z-index: 5; }
      .rodape-aula button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
      .rodape-aula .indice { font-weight: 600; color: #00365d; }
      .rodape-aula .aula { color: #5b6b78; font-size: 14px; }
      .rodape-aula .capitulos { display: flex; align-items: center; gap: 4px; margin: 0 auto; }
      .rodape-aula .capitulos button { font-size: 14px; padding: 6px 9px; border-radius: 6px; color: #5b6b78; white-space: nowrap; }
      .rodape-aula .capitulos button:is(.selecionado, :hover, :focus-visible) { color: #00365d; background: #e7edf1; opacity: 1; }
      .rodape-aula .capitulos button.selecionado { font-weight: 600; color: #00365d; }
      .rodape-aula .contador { font-variant-numeric: tabular-nums; color: #5b6b7a; }
      .rodape-aula .seta { font-size: 24px; line-height: 1; color: #00365d; }
      .rodape-aula .seta:disabled { opacity: .25; cursor: default; }
      .rodape-aula button:hover:not(:disabled) { color: #21699e; }
      html.nav-aula-on section:not(.capa):not(.destaque):not(.abertura) { border-bottom: 0; }
      .topo-aula { position: absolute; left: 3.5%; width: 93%; top: 0; height: 64px; display: flex; align-items: center; gap: 8px;
        border-bottom: 1px solid #00365d1f; font: 500 14px Montserrat, 'Segoe UI', sans-serif; color: #5b6b78; z-index: 4; pointer-events: none; }
      .topo-aula i { font-style: normal; opacity: .6; }
      .topo-aula b { color: #21699e; font-weight: 600; }
      .topo-aula em { font-style: normal; font-variant-numeric: tabular-nums; margin-left: 4px; }
      .topo-aula em::before { content: '·'; margin-right: 8px; }
      section:is(.capa, .destaque) .topo-aula { color: #c9d9e6; border-bottom-color: #ffffff2e; }
      section:is(.capa, .destaque) .topo-aula b { color: #a9d9ec; }
      .trilha-aula { position: absolute; left: 0; bottom: 0; height: 3px; background: #21699e; z-index: 5; }
      section:is(.abertura, .capa, .destaque) .rodape-aula { color: #e7edf1; border-top-color: #ffffff33; }
      section:is(.abertura, .capa, .destaque) .rodape-aula :is(.indice, .seta) { color: #fff; }
      section:is(.abertura, .capa, .destaque) .rodape-aula :is(.aula, .contador) { color: #a9d9ec; }
      section:is(.abertura, .capa, .destaque) .rodape-aula .capitulos button { color: #c9d9e6; }
      section:is(.abertura, .capa, .destaque) .rodape-aula .capitulos button:is(.selecionado, :hover, :focus-visible) { color: #fff; background: #21699e66; }
      section:is(.abertura, .capa, .destaque) .trilha-aula { background: #a9d9ec; }
      dialog.indice-aula { width: min(88vw, 1200px); max-height: 88vh; overflow: auto; border: 0; border-radius: 14px; padding: 28px 36px 32px;
        background: #fff; color: #182835; font: 400 15px Montserrat, 'Segoe UI', sans-serif; box-shadow: 0 24px 80px #0008; }
      dialog.indice-aula::backdrop { background: #0d1722b3; backdrop-filter: blur(3px); }
      dialog.indice-aula[open] { animation: indice-entra .35s cubic-bezier(.22,1,.36,1); }
      @keyframes indice-entra { from { opacity: 0; transform: translateY(14px) scale(.98); } }
      dialog.indice-aula header { display: flex; align-items: center; margin-bottom: 18px; font-size: 20px; color: #00365d; }
      dialog.indice-aula button { display: block; font: inherit; color: inherit; background: none; border: 0; padding: 4px 0 4px 34px; text-indent: -34px; text-align: left; cursor: pointer; line-height: 1.35; }
      dialog.indice-aula .fechar { margin-left: auto; padding-left: 0; text-indent: 0; font-size: 14px; color: #5b6b7a; }
      dialog.indice-aula .grade { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px 36px; }
      dialog.indice-aula nav { grid-column: 1 / -1; display: flex; gap: 32px; border-bottom: 1px solid #00365d26; padding-bottom: 12px; font-weight: 600; }
      dialog.indice-aula nav button { padding-left: 0; text-indent: 0; }
      dialog.indice-aula h3 { margin: 0 0 8px; font-size: 17px; font-weight: 700; color: #00365d; letter-spacing: -.01em; }
      dialog.indice-aula span { display: inline-block; min-width: 34px; color: #21699e; font-weight: 600; font-size: 13px; font-variant-numeric: tabular-nums; }
      dialog.indice-aula button:is(:hover, :focus-visible) { color: #21699e; text-decoration: underline; text-underline-offset: 4px; outline: none; }
      dialog.indice-aula button.atual { color: #00365d; font-weight: 700; }
      @media (prefers-reduced-motion: reduce) { dialog.indice-aula[open] { animation: none; } }
      @media print { .rodape-aula, .trilha-aula, .topo-aula, dialog.indice-aula { display: none !important; } }
    `
    document.head.append(estilo)
  }
  if (document.readyState === 'complete') iniciar()
  else window.addEventListener('load', iniciar)
})()
