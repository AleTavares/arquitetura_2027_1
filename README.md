# Arquitetura de Solução — UniFAAT 2027-1

**Curso:** Análise e Desenvolvimento de Sistemas (ADS) — 1º semestre
**Disciplina:** Arquitetura de Solução
**Professor:** Alexandre Tavares
**Instituição:** Centro Universitário UniFAAT — Atibaia/SP
**Semestre:** 2027-1
**Carga horária:** 80 horas, sendo 60 horas em 15 aulas presenciais de 4 horas e 20 horas de atividades em casa (TAs e TFs)
**Ferramenta central:** [Kiro](https://kiro.dev) no modo **Spec**, desde a primeira aula

> **Filosofia da disciplina:** um arquiteto de soluções não entrega código, entrega **decisões justificadas**. A spec é o contrato. O harness é a prova.

---

## A narrativa: Operação Prato Cheio

![Cenário atual](aula-01/img/cenario-atual.svg)

A **Rede Prato Cheio** é uma ONG de Atibaia que funciona como banco de alimentos. Ela recolhe o que sobra em **3 supermercados, 25 bancas de feira e produtores rurais** da região e distribui para **600 famílias cadastradas** e **12 entidades** (creches, asilos, casas de acolhimento). Tudo é feito por **40 voluntários**.

A operação inteira cabe num **grupo de WhatsApp com 200 pessoas**, numa **planilha compartilhada que já tem três versões** ("FINAL", "FINAL2" e "FINAL_agora_vai") e num **caderno de cadastro** que fica no galpão.

Na última **Campanha de Natal** a cidade doou 1,2 tonelada de alimentos. **300 kg de perecíveis estragaram no galpão**: chegaram numa sexta à noite e ninguém soube. Na mesma semana, algumas famílias receberam três cestas e outras nenhuma. Em janeiro, a **Secretaria de Assistência Social** pediu números para renovar o convênio e a ONG não conseguiu comprovar quantas famílias atendeu. Para piorar, a planilha com CPF, renda e endereço das famílias estava aberta para "qualquer pessoa com o link".

A presidente, Dona Cida, chegou à faculdade com um pedido simples:

> *"Precisamos de um aplicativo."*

**Você faz parte do Squad de Arquitetura que vai atender a Prato Cheio.** A primeira lição do semestre é que *"precisamos de um aplicativo"* é uma **solução**, não um **problema**. Antes de desenhar qualquer coisa, o squad precisa entender o problema de verdade, transformá-lo numa **especificação** e só então decidir a arquitetura. Cada aula resolve um pedaço. Na **Aula 15** cada um entrega a **prova prática** (a spec, as decisões de arquitetura e a prova de que a solução cumpre o que foi especificado) e faz a **prova teórica**, sobre o que entregou.

### Onde vamos chegar

| Problema de hoje | O que o squad entrega até o fim do semestre | Aula |
|---|---|:---:|
| "Precisamos de um aplicativo" (solução sem problema) | Problema decomposto e spec de requisitos revisada | 01, 02 |
| Ninguém sabe quem decide o quê | Princípios de arquitetura e *steering* do projeto no Kiro | 03 |
| Cada voluntário faz de um jeito | Design em camadas e escolha de estilo arquitetural justificada em ADRs | 04, 05 |
| O caminhão chega e ninguém fica sabendo | Arquitetura orientada a eventos para doações e validades | 06 |
| A Secretaria não entende o projeto | Spec arquitetural completa com diagramas C4 | 07 |
| Nada é verificado | Protótipo gerado a partir de tarefas e validado por um **harness** | 08, 09 |
| Planilha com três versões | Modelo de dados e decisão de banco documentada | 10 |
| Integração com supermercados e Prefeitura | Contratos de API, integração assíncrona e testes de contrato | 11 |
| Sem dinheiro, sem TI e com a Campanha de Natal chegando | Hospedagem, custo mensal e decisões de escalabilidade | 12 |
| Dados das famílias expostos | Segurança por design e LGPD na spec | 13 |
| "E se uma IA avisasse o que vai estragar?" | IA especificada como componente e agentes de IA no harness | 14 |
| Ninguém consegue provar o impacto | Relatório de conformidade spec × solução | 15 |

---

## O método: resolução de problemas + Spec-Driven Development

![Fluxo Spec-Driven](docs/img/fluxo-spec-driven.svg)

```
Problema → Requisitos → Design → Tarefas → Código → Validação (harness) → Feedback → spec
```

- **Resolver o problema antes de especificar.** First Principles, 5 Porquês, decomposição funcional e árvore de problemas transformam o caos em entendimento (Aula 01).
- **Especificar antes de construir.** O entendimento vira uma spec no Kiro: `requirements.md` → `design.md` → `tasks.md`.
- **A IA é o rascunho, o aluno é o editor.** Nada gerado pelo Kiro é aceito sem revisão.
- **Toda decisão relevante vira um ADR** (*Architecture Decision Record*).
- **A solução só está pronta quando passa no harness**: critérios de aceite, testes de contrato e checklist arquitetural derivados da spec.

---

## Plano de aulas

Cada aula tem 4 horas e segue o mesmo ritmo:

| Momento | Duração | O que acontece |
|---|---|---|
| **Antes da aula — TA** | ~1h30 (casa) | Leitura do texto teórico + 5 questões de múltipla escolha |
| Abertura e episódio da narrativa | 15 min | Qual problema da Prato Cheio vamos atacar hoje |
| Apresentação dos conceitos | 60 min | Slides (`aula-XX.md` / `aula-XX.html`) + demonstração no Kiro |
| **Laboratório** | 2h15 | Passo a passo prático, em grupo e no Kiro |
| Fechamento | 30 min | Revisão, dúvidas, apresentação do TF |
| **Depois da aula — TF** | 1 semana | Trabalho de fixação entregue via Pull Request |

> **Apresentando os slides:** abra o `aula-XX.html` no navegador (Chrome/Edge recomendados). As setas avançam item a item nas listas; o rodapé mostra as seções da aula e `I` (ou o botão ☰ Índice) abre o índice de slides; `F` entra em tela cheia; `P` abre o modo apresentador. Para PDF: `npx @marp-team/marp-cli aula-XX/aula-XX.md --pdf --allow-local-files`, rodado da raiz do repositório para que o `marp.config.mjs` seja usado.

### Módulo 0 — Pensar antes de construir

| Aula | Tema | Episódio da narrativa | Laboratório | Entrega (TF) |
|:---:|---|---|---|---|
| [01](aula-01/) | Resolução de problemas complexos e Spec-Driven Development: como se complementam | *"Precisamos de um aplicativo"* | Dinâmica de decomposição em grupo; portfólio; Kiro instalado; experimento *vibe* × *spec*; primeiro `requirements.md` | Análise do problema + `product.md` + `requirements.md` revisado |
| 02 | Requisitos: do relato ao requisito testável (RF, RNF, histórias de usuário, EARS) | *"Cada um quer uma coisa"* | Entrevista simulada com stakeholders, mapa de stakeholders, refinamento da spec no Kiro | `requirements.md` v2 + mapa de stakeholders + perguntas em aberto |

### Módulo 1 — Fundamentos de Arquitetura de Soluções

| Aula | Tema | Episódio | Laboratório | Entrega (TF) |
|:---:|---|---|---|---|
| 03 | O que é arquitetura, princípios fundamentais e o papel do arquiteto | *"Quem decide isso?"* | *Steering files* do Kiro (`product`, `tech`, `structure`) como princípios do projeto | Steering + análise de princípios |
| 04 | Cliente-servidor e arquitetura em camadas | *"O sistema no celular do voluntário"* | Primeiro `design.md` gerado e revisado; diagrama de camadas | `design.md` v1 |
| 05 | Monólito, SOA e microsserviços; Architecture Decision Records | *"Vamos fazer microsserviços porque a Netflix faz"* | ADR-001: monólito modular × microsserviços | ADR-001 + análise de trade-offs |
| 06 | Arquitetura orientada a eventos (filas, pub/sub, Event Sourcing, CQRS) e serverless | *"O caminhão chegou e ninguém soube"* | Catálogo de eventos do domínio, fluxo do alerta de validade e onde o serverless cabe | Catálogo de eventos + ADR-002 |

### Módulo 2 — Spec-Driven Development aplicado à arquitetura

| Aula | Tema | Episódio | Laboratório | Entrega (TF) |
|:---:|---|---|---|---|
| 07 | Anatomia da spec arquitetural e C4 Model: contexto, contêineres e componentes | *"A Secretaria quer ver o projeto"* | Spec consolidada no Kiro, matriz de rastreabilidade e diagramas C4 (níveis 1 a 3) em Mermaid | Spec consolidada + C4 |
| 08 | Do design às tarefas: `tasks.md`, execução assistida e revisão humana | *"A primeira versão na mão dos voluntários"* | Geração e execução de tarefas no Kiro; revisão do que foi gerado | **Projeto — Entrega 1:** spec completa + protótipo inicial |

### Módulo 3 — Harness de Validação

| Aula | Tema | Episódio | Laboratório | Entrega (TF) |
|:---:|---|---|---|---|
| 09 | Harness: critérios de aceite em Gherkin, checklist arquitetural e hooks do Kiro | *"Como saber que está pronto?"* | Cenários Gherkin, matriz requisito → cenário, checklist por ADR e primeiro hook de validação | Features Gherkin + checklist + hook |

> A partir daqui o harness **cresce a cada aula**: testes de contrato (11), testes de carga (12), cenários de segurança (13) e agentes de IA como validadores (14).

### Módulo 4 — Tecnologias e Ferramentas

| Aula | Tema | Episódio | Laboratório | Entrega (TF) |
|:---:|---|---|---|---|
| 10 | Dados: relacional × NoSQL, cache e modelagem | *"Uma planilha com três versões"* | Modelo de dados e ADR de banco | Modelo + ADR-004 |
| 11 | APIs e integração: REST, GraphQL, gRPC, síncrono × assíncrono, mensageria e testes de contrato | *"O supermercado vai conversar com o nosso sistema"* | Contrato OpenAPI, escolha do estilo de integração e testes de contrato no harness | ADR-005 + contrato + testes |
| 12 | Nuvem, escalabilidade e custos: IaaS, PaaS, SaaS, FaaS; AWS, Azure e GCP; Well-Architected | *"Campanha de Natal: 10× mais doações, e quanto custa?"* | Diagrama de implantação, estimativa de custo e teste de carga no harness | ADR-006 + custo + evidência de carga |

### Módulo 5 — Segurança e IA

| Aula | Tema | Episódio | Laboratório | Entrega (TF) |
|:---:|---|---|---|---|
| 13 | Segurança por design e LGPD: OAuth2, JWT, RBAC, criptografia, OWASP | *"Os dados das famílias vazaram?"* | Modelagem de ameaças leve e cenários de segurança no harness | **Projeto — Entrega 2:** harness completo |
| 14 | IA na arquitetura: IA como componente (serviços, agentes, *guardrails*) e agentes de IA como validadores | *"Um assistente que avisa o que vai estragar"* | Spec de uma funcionalidade de IA + agente revisor spec × código no harness | Spec da funcionalidade de IA + relatório do agente |

### Módulo 6 — Projeto Final

| Aula | Tema | Episódio | Laboratório | Entrega (TF) |
|:---:|---|---|---|---|
| 15 | Provas: entrega da prova prática e prova teórica | *"Prestação de contas"* | Prova teórica, prova comentada e o defeito do colega | **Prova prática — Entrega 3:** portfólio completo + relatório de conformidade |

> As aulas são publicadas neste repositório ao longo do semestre. O link da aula aparece na tabela quando o material estiver disponível.

---

## Estrutura deste repositório

```
arquitetura_2027_1/
├── README.md                     # Este arquivo: narrativa e plano de aulas
├── docs/
│   ├── kiro.md                   # Guia do Kiro: instalação, login, modos, specs, steering, plano B
│   ├── portfolio.md              # Estrutura obrigatória do repositório do aluno
│   ├── avaliacao.md              # Critérios e pesos de avaliação
│   └── img/                      # Imagens gerais
├── aula-01/ … aula-15/           # Uma pasta por aula
│   ├── README.md                 # Roteiro da aula (objetivos, agenda, links)
│   ├── aula-XX.md                # Apresentação (Marp) — fonte
│   ├── aula-XX.html              # Apresentação pronta para projetar
│   ├── TA.md                     # Trabalho Anterior à aula: teoria + 5 questões + referências
│   ├── laboratorio.md            # Passo a passo prático
│   ├── TF.md                     # Trabalho de Fixação: enunciado e regras de entrega
│   ├── relatorio-TF.md           # Descrição do TF para a coordenação (objetivo e entrega esperada)
│   └── img/                      # Diagramas da aula
├── entregas/                     # ÚNICA pasta que recebe PRs dos alunos
│   ├── README.md                 # Como entregar
│   └── aula-01/ … aula-15/
├── scripts/
│   ├── animar-slides.py          # Aplica o tema, as animações e os fragmentos aos decks Marp
│   ├── navegacao-slides.js       # Índice e rodapé de navegação (seções, contador, setas) dos slides
│   ├── gerar-qrcodes.py          # Gera o QR Code do primeiro slide, com o link da aula no GitHub
│   ├── gerar-fundo-abertura.py   # Gera o fundo animado do primeiro slide (docs/img/fundo-abertura.svg)
├── marp.config.mjs               # Embute os diagramas SVG nos slides, anima os títulos e liga as seções (<!-- secao: … -->) ao índice
└── .github/
    ├── pull_request_template.md
    ├── CODEOWNERS
    └── workflows/validar-entrega.yml   # Bloqueia PR que altera arquivos fora de entregas/
```

---

## Como funciona a entrega

Os alunos trabalham em **dois repositórios**:

| Repositório | Dono | Para que serve |
|---|---|---|
| **`unifaat_arquitetura_portifolio`** | Aluno (público, no GitHub do aluno) | Toda a spec (`.kiro/`), análises, ADRs, diagramas e protótipo do semestre, com uma pasta por aula |
| **Este repositório** (fork) | Professor | Apenas o arquivo `entregas/aula-XX/SEU-RA/entrega.md`, enviado por Pull Request, com o link para o portfólio e as evidências |

Resumo do fluxo de cada TF:

1. Desenvolva no `unifaat_arquitetura_portifolio`, numa branch `feature/aula-XX-...`, e faça merge na `main`.
2. No seu fork deste repositório, crie a branch `entregas/aula-XX/SEU-RA`.
3. Adicione **somente** `entregas/aula-XX/SEU-RA/entrega.md`.
4. Abra o PR com o título `[Aula XX] RA: SEU-RA`, sem o seu nome.

Quem nunca usou GitHub deve começar pelo [guia para iniciantes](aula-01/guia-github.md). O passo a passo completo está em [entregas/README.md](entregas/README.md) e no `TF.md` de cada aula. A estrutura do portfólio está em [docs/portfolio.md](docs/portfolio.md).

> PRs que alterem qualquer arquivo fora de `entregas/` são bloqueados automaticamente.

> **Git e GitHub:** o terminal é aprendido em paralelo na disciplina *Fundamentos da Programação*, e o Git é aprofundado em *Engenharia de Software*, no 2º semestre. Aqui, cada laboratório traz os comandos exatos para copiar.

---

## Stack do curso

| Ferramenta | Uso |
|---|---|
| **Kiro** (modo Spec, steering, hooks) | Spec-Driven Development com IA como copiloto |
| Markdown + Mermaid | Specs, ADRs e diagramas (C4, sequência, camadas) versionados como texto |
| Git + GitHub | Portfólio e entregas via Pull Request |
| Gherkin | Critérios de aceite do harness |
| OpenAPI | Contratos de API (Aula 11 em diante) |
| AWS Pricing Calculator | Estimativas de custo (Aula 12) |

Não é preciso saber programar para acompanhar a disciplina: o código do protótipo é gerado a partir da spec, e o trabalho do aluno é **especificar, decidir, revisar e validar**.

## Avaliação

Resumo (detalhes em [docs/avaliacao.md](docs/avaliacao.md)):

| Componente | Pontos na nota final |
|---|:---:|
| Prova (Aula 15): prática, 5,0 + teórica, 5,0 = 0 a 10, com peso 8 | 8,0 |
| TFs das aulas 01 a 14 (via PR) | 1,5 |
| TAs (questões antes da aula, 15×) | 0,5 |

## Pré-requisitos dos alunos

- Conta no GitHub e Git instalado
- **Kiro** instalado e com login feito (passo a passo em [docs/kiro.md](docs/kiro.md) e no laboratório da Aula 01)
- Nenhum conhecimento prévio de programação

## Dúvidas

Abra uma *issue* neste repositório ou use o canal da disciplina.
