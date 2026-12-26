---
marp: true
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
  /* fim-animacoes */
---

<!-- secao: Abertura -->
<!-- _class: abertura -->
<!-- _header: '' -->
<!-- _footer: '' -->
<!-- _paginate: false -->

![bg](../docs/img/fundo-abertura.svg)

![h:64](../docs/img/logo-unifaat-branco.png)

# Arquitetura de Solução

## Aula 01 — Resolução de problemas complexos e Spec-Driven Development

**Operação Prato Cheio**

Prof. Alexandre Tavares · UniFAAT · 2027-1

![w:300 QR Code desta aula no GitHub](img/qr-aula.png)
Abra esta aula no GitHub

---

# Combinados da disciplina

* **15 aulas de 4 h**, cada uma com: apresentação · **TA** (antes) · **laboratório** · **TF** (depois)
* Tudo o que você produzir vai para **um** repositório seu: `unifaat_arquitetura_portifolio`
* Entrega de cada TF: **PR** neste repositório com **apenas** `entregas/aula-XX/SEU-RA/entrega.md`
* Ferramenta central: **Kiro**, no modo **Spec**, desde hoje
* IA é **obrigatória**, com **revisão humana** declarada em toda entrega

| Prova (prática 5,0 + teórica 5,0) | TFs (01–14) | TAs |
|:-:|:-:|:-:|
| peso 8,0 | 1,5 | 0,5 |

---

# A filosofia da disciplina

> Um arquiteto de soluções não entrega código. Entrega **decisões justificadas**.

* A **spec** é o contrato
* O **harness** é a prova
* Você não vai sair sabendo "qual tecnologia usar"
* Vai sair sabendo **como decidir** e **como provar** que a decisão foi boa

---

<!-- secao: Episódio -->
<!-- _class: episodio -->

# Episódio 1: "Precisamos de um aplicativo"

A **Rede Prato Cheio** é um banco de alimentos de Atibaia: 3 supermercados, 25 feirantes e produtores doam; **600 famílias** e **12 entidades** recebem; **40 voluntários** fazem tudo.

- Campanha de Natal: **300 kg** de perecíveis estragaram no galpão
- Algumas famílias receberam **3 cestas**; outras, **nenhuma**
- A Secretaria pediu números para o convênio: **ninguém sabia**
- Planilha com **CPF das famílias** aberta para "qualquer pessoa com o link"

> "Precisamos de um aplicativo." — Dona Cida, presidente

---

# O cenário atual

Rede Prato Cheio hoje: tudo passa pelo WhatsApp e pela planilha.

![w:990 center](img/cenario-atual.svg)

---

<!-- _class: destaque -->
<!-- _header: '![h:34](../docs/img/logo-unifaat-branco.png)' -->

# "Precisamos de um aplicativo"

Isso é uma **solução**.

Qual é o **problema**?

---

# Vocês são o Squad de Arquitetura

| Aulas | O que a Prato Cheio ganha |
|:-:|---|
| 01–02 | O problema entendido e os requisitos especificados |
| 03–06 | Princípios, estilos de arquitetura e decisões registradas (ADRs) |
| 07–08 | Spec completa com diagramas C4 e protótipo gerado a partir de tarefas |
| 09 | **Harness**: a prova de que a solução cumpre a spec |
| 10–12 | Dados, integrações e nuvem, com custo estimado |
| 13–14 | Segurança e LGPD, IA como componente |
| **15** | **Provas: entrega da prática e prova teórica** |

---

<!-- secao: Problemas complexos -->
# Nem todo problema difícil é igual

Que tipo de problema é este? (inspirado no Cynefin, de Dave Snowden).

![w:850 center](img/cynefin.svg)

---

# Complicado × complexo

| | **Complicado** | **Complexo** |
|---|---|---|
| Partes | Muitas, mas separáveis | Interdependentes: uma muda a outra |
| Causa e efeito | Conhecidos por especialistas | Só ficam claros **depois** |
| Resposta certa | Existe | Existem respostas **melhores ou piores** |
| Como agir | Analisar e aplicar boa prática | **Sondar → perceber → responder** |
| Exemplo | Rota mais curta para 12 coletas | Fazer a Prato Cheio parar de desperdiçar |

> Rittel e Webber (1973), *wicked problems*: **entender o problema e propor a solução acontecem juntos**.

---

# Exemplos de problemas complexos em computação

* "Construir um sistema de pagamentos"
* "Migrar um monólito para microsserviços"
* "Escalar para 10 milhões de usuários"
* "Digitalizar 100% dos processos de uma escola em 6 meses"

A parte técnica de cada um é **complicada**.
O todo (pessoas, negócio, prazo, dinheiro) é **complexo**.

---

<!-- secao: Ferramentas -->
# Ferramenta 1: Primeiros Princípios

* Desmontar o problema até o que **não dá para reduzir mais**
* Reconstruir a partir daí, em vez de copiar o que todo mundo faz
* Baterias "são caras"? Do que uma bateria é feita? Quanto custam os materiais?

| Premissa | Pergunta | O que sobra de verdade |
|---|---|---|
| "Precisamos de um app" | Precisamos de um app ou de **saber o que chegou e quando vence**? | Alguém responsável precisa saber de cada perecível **a tempo** |
| "Cadastrar tudo das famílias" | Para que serve cada dado? | Só o dado que evita **duplicidade** e define **prioridade** |

---

# Ferramenta 2: 5 Porquês

1) **Por que 300 kg estragaram?** Ficaram no galpão de sexta a segunda.
2) **Por quê?** Ninguém foi distribuí-los.
3) **Por quê?** A coordenação não sabia que tinham chegado.
4) **Por quê?** O aviso se perdeu entre 300 mensagens do WhatsApp.
5) **Por quê?** **Não existe registro de entrada com responsável e alerta de validade.**

> **Pessoas não são causa raiz.** "O voluntário foi descuidado" não resolve: pergunte por que o processo permitiu.

---

# Ferramenta 3: Decomposição funcional

![w:1120 center](img/decomposicao-funcional.svg)

* Use **verbos**: funções são ações
* **Completude:** as filhas cobrem tudo o que a mãe faz?
* **Independência:** dá para explicar cada uma sozinha?
* É o **primeiro rascunho da arquitetura**

---

# Ferramenta 4: Árvore de problemas

Exemplo: a biblioteca da faculdade.

![w:900 center](img/arvore-problemas.svg)

---

# Quando usar cada ferramenta

| Ferramenta | Pergunta que responde | Melhor momento |
|---|---|---|
| **5 Porquês** | Por que isso aconteceu? | Diante de um incidente concreto |
| **Árvore de problemas** | Qual o problema central, causas e efeitos? | Para organizar várias queixas |
| **Primeiros Princípios** | Isso que todos aceitam é verdade? | Quando a solução já veio pronta |
| **Decomposição funcional** | O que a solução precisa fazer, em partes? | Problema entendido, hora de planejar |

---

<!-- secao: Spec-driven -->
# Ambiguidade é a regra, não a exceção

* **Não pergunte** "o que você quer no aplicativo?"
* **Pergunte sobre fatos:** "me conta a última vez que uma doação estragou"
* "Como vocês sabem hoje que uma família já recebeu a cesta?"
* "Daqui a um ano, se der certo, o que vai ser diferente?"
* Separe **fatos**, **suposições** e **perguntas em aberto**
* Uma suposição **escrita** pode ser verificada; na cabeça, ela vira bug

---

# Spec-Driven Development

A spec vem antes, guia a construção e verifica o resultado.

![w:1150 center](../docs/img/fluxo-spec-driven.svg)

A **spec** é um artefato **vivo**: vem antes do código, guia a construção e verifica o resultado.

---

# Por que agora? Porque a IA supõe

* *Vibe coding*: descrever numa frase, a IA gera, testar, pedir ajuste…
* Para protótipo descartável, funciona
* Para problema complexo: **pedido ambíguo → a IA não pergunta, ela supõe**
* "App para banco de alimentos" → login, código de barras, carrinho, painel…
* As suposições ficam **escondidas no código**, onde ninguém revisa

> Na spec, as suposições aparecem **em texto**, antes do código, onde você pode aprovar, corrigir ou recusar.

---

# Decisões custam mais quanto mais tarde

* Requisito errado corrigido **no papel**: minutos
* O mesmo erro descoberto **com o sistema em uso**: semanas
* Estudos clássicos de Barry Boehm mostram esse aumento de custo

> **Decisões tomadas na spec custam centavos. Decisões tomadas no código custam dias.**

---

# A spec no Kiro

| Arquivo | Conteúdo | Responde |
|---|---|---|
| `.kiro/steering/product.md` | Problema, usuários, sucesso, restrições | **Para quem e para quê** (contexto permanente) |
| `.kiro/specs/<nome>/requirements.md` | Histórias de usuário + critérios de aceitação | **O quê** e **por quê** |
| `.kiro/specs/<nome>/design.md` | Componentes, dados, decisões | **Como** |
| `.kiro/specs/<nome>/tasks.md` | Tarefas pequenas ligadas aos requisitos | **Em que passos** |

Critério de aceitação em **EARS**, testável com sim ou não:

```
QUANDO uma doação com itens perecíveis for registrada
O SISTEMA DEVE exigir a data de validade de cada item perecível
```

---

<!-- secao: Problema e spec -->
<!-- _class: destaque -->
<!-- _header: '![h:34](../docs/img/logo-unifaat-branco.png)' -->

# Como as duas coisas se complementam?

A resolução de problemas decide **qual** problema resolver.

A spec garante que ele foi **mesmo** resolvido.

---

# O mesmo ciclo, em duas faixas

Resolver o problema e especificar a solução são o mesmo ciclo.

![w:890 center](img/ponte-problema-spec.svg)

---

# Pólya (1945) já tinha o roteiro

| Pólya | Ferramentas de hoje | Fase da spec | No Kiro |
|---|---|---|---|
| **Entender** o problema | 5 Porquês, árvore, perguntas | Requisitos | `product.md`, `requirements.md` |
| **Planejar** | Primeiros princípios, decomposição | Design | `design.md` |
| **Executar** | Um subproblema por vez | Tarefas e código | `tasks.md` |
| **Verificar** | Resolveu a causa ou o sintoma? | Validação (harness) | critérios de aceite, testes |

---

# O que cada lado dá ao outro

| A resolução de problemas dá à spec… | A spec dá à resolução de problemas… |
|---|---|
| O **problema certo** (sem ela, a spec descreve bem a solução errada) | **Memória**: a análise sai do quadro e vira texto versionado |
| **Causas raiz** → requisitos | **Rastreabilidade**: requisito → causa que ele ataca |
| **Efeitos** → métricas e critérios de aceite | **Verificação**: dá para testar se a causa foi atacada |
| **Premissas questionadas** → restrições e perguntas | **Suposições visíveis**, inclusive as da IA |
| **Decomposição** → componentes e tarefas | **Feedback**: o que a validação ensina volta para a spec |

> Problema complexo pede **sondar → perceber → responder**. Cada volta do ciclo da spec é uma sonda **registrada**.

---

<!-- secao: Prática -->
# Laboratório de hoje

1) **Dinâmica em grupo:** decompor um problema complexo em 30 min (cartões A–F)
2) Criar o portfólio `unifaat_arquitetura_portifolio` e abrir no **Kiro**
3) **Análise da Prato Cheio:** 5 Porquês, árvore, primeiros princípios, decomposição
4) **Experimento:** o mesmo problema pedido à IA em modo *vibe* e em modo *spec*
5) **Você é o editor:** revisar cada requisito que o Kiro gerou

👉 `aula-01/laboratorio.md`

---

# Dinâmica: as regras

* **5 min:** o problema central numa frase, **sem citar solução**
* **10 min:** 5 Porquês + árvore de problemas
* **10 min:** 3 premissas questionadas (primeiros princípios)
* **5 min:** 4 a 6 funções (verbos!) de uma solução
* **90 s por grupo:** problema central · premissa derrubada · solução "óbvia" que vocês **não** recomendariam

---

# TF da Aula 01

**Do caos à primeira spec**

* `aula-01/analise-problema.md`: 5 Porquês dos 4 incidentes, árvore, premissas, decomposição, perguntas
* `.kiro/steering/product.md` **escrito por você**
* `.kiro/specs/prato-cheio/requirements.md` gerado no Kiro **e revisado**
* `aula-01/revisao-requisitos.md`: decisão sobre cada requisito
* `aula-01/experimento-vibe-spec.md`: comparação e reflexão
* Entrega: PR com `entregas/aula-01/SEU-RA/entrega.md`

> Requisitos entregues exatamente como a IA gerou = **zero** na parte da spec.

**Prazo:** 1 semana

---

<!-- _class: capa -->
<!-- _header: '' -->

![h:64](../docs/img/logo-unifaat-branco.png)

# Próxima aula

## Requisitos: do relato ao requisito testável

**"Cada um quer uma coisa"**

Leia o **TA da Aula 02** antes de vir.
