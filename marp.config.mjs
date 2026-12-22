// Configuração do Marp para os slides do curso. O marp-cli lê este arquivo sozinho
// quando é executado na raiz do repositório.
//
// Ela faz duas coisas para as animações seguirem o modelo de apresentação adotado:
//
//  1. Títulos (#): cada palavra vira um <span class="pal">, para entrar uma a uma,
//     saindo do desfoque (CSS em scripts/animar-slides.py).
//  2. Diagramas SVG locais (![w:860 center](img/x.svg)): o SVG é colocado dentro do
//     slide, em vez de usado como imagem. Assim o CSS do slide alcança as linhas e as
//     caixas: as linhas se desenham, os elementos entram em sequência e as linhas
//     tracejadas ganham um fluxo. Animações dentro de uma <img> rodariam uma vez só,
//     ao carregar a página, e não quando o slide aparece.
//  3. Índice e rodapé de navegação: cada <!-- secao: Nome --> do .md marca o slide
//     onde uma seção da aula começa (data-secao). O código de scripts/navegacao-slides.js
//     vai no fim do HTML e monta o rodapé (índice, seções, contador, setas) e o índice.
//
// Sem este arquivo os slides continuam funcionando, só que sem essas animações.

import { readFileSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const NAVEGACAO = resolve(dirname(fileURLToPath(import.meta.url)), 'scripts/navegacao-slides.js')

// Pastas dos .md passados na linha de comando: os caminhos das imagens são relativos a elas.
const pastas = process.argv.filter((a) => a.endsWith('.md')).map((a) => dirname(resolve(a)))

function acharArquivo(src) {
  const achados = pastas.map((p) => resolve(p, src)).filter((f) => existsSync(f))
  return [...new Set(achados)].length === 1 ? achados[0] : null
}

const escapar = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const DESENHAVEIS = new Set(['rect', 'text', 'path', 'line', 'polyline', 'polygon', 'circle', 'ellipse', 'image'])
let contadorDiagramas = 0

// Prepara um SVG para ficar dentro do slide.
function prepararSvg(svg, largura, altura) {
  const prefixo = `dg${++contadorDiagramas}-`
  svg = svg.replace(/<\?xml[^>]*\?>/, '').replace(/<!--[\s\S]*?-->/g, '')
  // ids únicos na página
  svg = svg
    .replace(/\bid="([^"]+)"/g, `id="${prefixo}$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${prefixo}$1)`)
    .replace(/(href)="#([^"]+)"/g, `$1="#${prefixo}$2"`)

  const viewBoxLargura = Number((svg.match(/viewBox="[\d.\s-]*?\s([\d.]+)\s[\d.]+"/) || [])[1])
  let i = 0
  let dentroDeDefs = 0
  let fundoMarcado = false
  // atributos de traço herdados dos <g> abertos (muitos diagramas põem stroke no grupo)
  const grupos = []
  const abertos = [] // elementos desenháveis abertos: true se ganharam um <g> com o transform
  const HERDAVEIS = ['stroke', 'stroke-dasharray', 'fill']
  const atributo = (attrs, nome) => {
    const m = attrs.match(new RegExp(`(?<![\\w-])${nome}="([^"]*)"`))
    return m ? m[1] : undefined
  }
  const herdado = (attrs, nome) => {
    const proprio = atributo(attrs, nome)
    if (proprio !== undefined) return proprio
    for (let g = grupos.length - 1; g >= 0; g--) if (grupos[g][nome] !== undefined) return grupos[g][nome]
    return undefined
  }

  svg = svg.replace(/<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>/g, (tag, fecha, nome, attrs, auto) => {
    if (nome === 'defs') {
      if (fecha) dentroDeDefs--
      else if (!auto) dentroDeDefs++
      return tag
    }
    if (nome === 'g' && dentroDeDefs === 0) {
      if (fecha) grupos.pop()
      else if (!auto) grupos.push(Object.fromEntries(HERDAVEIS.map((h) => [h, atributo(attrs, h)])))
      return tag
    }
    // fecha o <g> que recebeu o transform do elemento (ver abaixo)
    if (fecha && dentroDeDefs === 0 && DESENHAVEIS.has(nome)) return abertos.pop() ? `${tag}</g>` : tag
    if (fecha || dentroDeDefs > 0 || !DESENHAVEIS.has(nome)) return tag

    const classes = []
    let extra = ''
    // o retângulo de fundo do diagrama não anima
    if (!fundoMarcado && nome === 'rect' && !/\bx="/.test(attrs) && new RegExp(`width="${viewBoxLargura}"`).test(attrs)) {
      fundoMarcado = true
      if (!auto) abertos.push(false)
      return `<${nome}${attrs} class="dg-fundo"${auto}>`
    }
    const traco = herdado(attrs, 'stroke')
    const tracejado = !!herdado(attrs, 'stroke-dasharray') && herdado(attrs, 'stroke-dasharray') !== 'none'
    const temTraco = !!traco && traco !== 'none'
    const linha = nome === 'line' || nome === 'polyline' || (nome === 'path' && herdado(attrs, 'fill') === 'none')
    if (tracejado && linha) classes.push('dg-fluxo')
    else if (temTraco && linha && !tracejado) {
      classes.push('dg-traco')
      extra += ' pathLength="1"'
    } else classes.push('dg-item')

    const estilo = `--i:${i++}`
    let novosAttrs = attrs
    // a animação usa transform em CSS, que anularia o atributo transform (ex.: rotate):
    // o atributo passa para um <g> em volta
    let antes = ''
    const tf = novosAttrs.match(/\stransform="([^"]*)"/)
    if (tf) {
      novosAttrs = novosAttrs.replace(tf[0], '')
      antes = `<g transform="${tf[1]}">`
    }
    if (!auto) abertos.push(!!tf)
    // (?<![\w-]) evita casar com font-style=, data-class= etc.
    if (/(?<![\w-])style="/.test(novosAttrs)) novosAttrs = novosAttrs.replace(/(?<![\w-])style="/, `style="${estilo};`)
    else extra += ` style="${estilo}"`
    if (/(?<![\w-])class="/.test(novosAttrs)) novosAttrs = novosAttrs.replace(/(?<![\w-])class="/, `class="${classes.join(' ')} `)
    else extra += ` class="${classes.join(' ')}"`
    return `${antes}<${nome}${novosAttrs}${extra}${auto}>${tf && auto ? '</g>' : ''}`
  })

  const tamanho = [largura ? `width:${largura}px` : '', altura ? `height:${altura}px` : '', 'max-width:100%'].filter(Boolean).join(';')
  return svg.replace(/<svg\b/, `<svg class="diagrama" role="img" style="${tamanho}"`)
}

function animacoes(md) {
  // 1. palavras dos títulos
  md.core.ruler.push('palavras_do_titulo', (state) => {
    const tokens = state.tokens
    for (let k = 1; k < tokens.length; k++) {
      const t = tokens[k]
      if (t.type !== 'inline' || tokens[k - 1].type !== 'heading_open' || tokens[k - 1].tag !== 'h1') continue
      let n = 0
      const filhos = []
      for (const c of t.children || []) {
        if (c.type !== 'text') {
          filhos.push(c)
          continue
        }
        for (const parte of c.content.split(/(\s+)/)) {
          if (!parte) continue
          if (/^\s+$/.test(parte)) {
            const espaco = new state.Token('text', '', 0)
            espaco.content = parte
            filhos.push(espaco)
          } else {
            const p = new state.Token('palavra', '', 0)
            p.content = parte
            p.meta = { n: n++ }
            filhos.push(p)
          }
        }
      }
      t.children = filhos
    }
  })
  md.renderer.rules.palavra = (tokens, idx) =>
    `<span class="pal" style="--p:${tokens[idx].meta.n}">${escapar(tokens[idx].content)}</span>`

  // 2. diagramas SVG dentro do slide
  const imagemOriginal = md.renderer.rules.image
  md.renderer.rules.image = (tokens, idx, options, env, self) => {
    const t = tokens[idx]
    const src = t.attrGet('src') || ''
    const alt = t.content || ''
    const padrao = () => imagemOriginal(tokens, idx, options, env, self)
    if (!/\.svg$/i.test(src) || /^[a-z]+:/i.test(src) || /(^|\s)bg(\s|$)/.test(alt)) return padrao()
    const arquivo = acharArquivo(decodeURIComponent(src))
    if (!arquivo) return padrao()
    const largura = (alt.match(/\bw:(\d+)/) || [])[1]
    const altura = (alt.match(/\bh:(\d+)/) || [])[1]
    return prepararSvg(readFileSync(arquivo, 'utf8'), largura, altura)
  }

  // 3. seções da aula e navegação
  md.core.ruler.before('marpit_collect', 'secoes_da_aula', (state) => {
    if (state.inlineMode) return
    let slide = null
    let ultimo = -1
    state.tokens.forEach((t, k) => {
      if (t.type === 'marpit_slide_open') slide = t
      if (t.type === 'marpit_slide_close') ultimo = k
      if (t.type !== 'marpit_comment' || !slide) return
      const m = t.content.match(/^\s*secao:\s*(.+?)\s*$/)
      if (!m) return
      t.meta = t.meta || {}
      t.meta.marpitCommentParsed = 'secao' // não vira nota do apresentador
      slide.attrSet('data-secao', m[1])
    })
    if (ultimo >= 0 && existsSync(NAVEGACAO)) {
      const script = new state.Token('navegacao_da_aula', '', 0)
      state.tokens.splice(ultimo + 1, 0, script)
    }
  })
  md.renderer.rules.navegacao_da_aula = () => `<script>${readFileSync(NAVEGACAO, 'utf8')}</script>`
}

export default {
  engine: ({ marp }) => marp.use(animacoes),
}
