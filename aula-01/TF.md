# Trabalho de Fixação (TF) — Aula 01: Do caos à primeira spec

## Desafio

A Dona Cida pediu "um aplicativo". Antes de aceitar ou recusar, o Squad de Arquitetura precisa mostrar à diretoria da Rede Prato Cheio **qual é o problema de verdade**, de onde ele vem e o que significa resolvê-lo. Depois, precisa transformar esse entendimento na **primeira versão da spec**, usando o Kiro como copiloto, e provar que **revisou** o que a IA escreveu.

Este TF fecha os artefatos que você começou no laboratório.

---

## Informações de Entrega

| Item | Detalhe |
|------|---------|
| **Prazo** | 1 semana após a aula (até 23h59 do dia anterior à aula seguinte) |
| **Forma de entrega** | Pull Request (PR) para o repositório da disciplina |
| **Pasta de entrega no fork** | `entregas/aula-01/SEU-RA/` |
| **Conteúdo do PR** | Apenas o arquivo `entrega.md` com links do portfólio + resumo |
| **Arquivos do projeto** | No repositório `unifaat_arquitetura_portifolio`: pasta `aula-01/` e pasta `.kiro/` |

### Como Entregar via Pull Request

> **Nunca usou GitHub?** Siga o [guia para iniciantes](guia-github.md): ele mostra cada clique e faz a entrega pelo navegador, sem clonar o fork. Os passos abaixo são o resumo para quem já conhece Git.

1. Faça um **fork** do repositório da disciplina (se ainda não fez)
2. Clone o seu fork localmente
3. Crie a branch `entregas/aula-01/SEU-RA` e a pasta `entregas/aula-01/SEU-RA/`
4. Adicione **apenas** o arquivo `entrega.md` (modelo abaixo); os arquivos do projeto ficam no `unifaat_arquitetura_portifolio`
5. Faça commit e push para o seu fork
6. Abra um **Pull Request** para o repositório original

**Modelo do arquivo `entrega.md`:**

```markdown
# Entrega — Aula 01: Do caos à primeira spec

**RA:** [Seu RA, só números]
**Data:** [Data da entrega]

## Repositório

- URL: https://github.com/SEU-USUARIO/unifaat_arquitetura_portifolio
- Pasta da aula: https://github.com/SEU-USUARIO/unifaat_arquitetura_portifolio/tree/main/aula-01
- Spec: https://github.com/SEU-USUARIO/unifaat_arquitetura_portifolio/blob/main/.kiro/specs/prato-cheio/requirements.md

## Checklist

- [ ] Portfólio público com README, .gitignore e estrutura de pastas
- [ ] `aula-01/analise-problema.md` com as 6 seções preenchidas
- [ ] 5 Porquês para os 4 incidentes (o do desperdício pode ser o exemplo, revisado por mim)
- [ ] Árvore de problemas em Mermaid renderizando no GitHub
- [ ] `.kiro/steering/product.md` escrito por mim
- [ ] `.kiro/specs/prato-cheio/requirements.md` gerado no Kiro e revisado
- [ ] `aula-01/revisao-requisitos.md` com a decisão sobre cada requisito
- [ ] `aula-01/experimento-vibe-spec.md` com as duas rodadas e a comparação

## Problema central

[A frase do problema central, copiada da sua análise]

## Causas raiz

1. [...]
2. [...]
3. [...]
4. [...]

## Números da revisão

- Requisitos gerados pelo Kiro: [N]
- Mantidos sem mudança: [N] · Alterados: [N] · Removidos: [N] · Viraram pergunta: [N]
- Suposições da IA encontradas: [N] (cite as duas mais perigosas)

## Uso de IA

[Ferramenta (Kiro ou plano B), em quais etapas usou, quantos créditos aproximadamente, o que você mudou no que ela gerou]

## Reflexão

[3 a 5 linhas: no seu experimento, como a análise do problema e a spec se complementaram? O que teria acontecido se o squad tivesse começado pelo "aplicativo"?]
```

---

## Exercício

### Parte A — Portfólio (estrutura)

- [ ] Repositório **público** chamado exatamente `unifaat_arquitetura_portifolio`
- [ ] `README.md` com autoria (sem o RA), descrição do projeto e tabela de status das aulas
- [ ] `.gitignore`
- [ ] Pastas `aula-01/`, `docs/`, `.kiro/steering/` e `.kiro/specs/prato-cheio/`
- [ ] `aula-01/README.md` explicando o que foi feito e com links para cada artefato
- [ ] Foto do cartaz da dinâmica em grupo (`aula-01/img/`)

### Parte B — Análise do problema (`aula-01/analise-problema.md`)

1. **Problema central** numa frase, **sem citar solução** ("falta um app" não vale).
2. **5 Porquês** para os quatro incidentes: desperdício, distribuição desigual, prestação de contas e privacidade. Cada um termina numa **causa raiz de processo**, não numa pessoa.
3. **Árvore de problemas** em Mermaid com o problema central, pelo menos **4 causas** (incluindo as causas raiz) e pelo menos **4 efeitos**.
4. **Primeiros princípios:** no mínimo **4 premissas** questionadas, incluindo "precisamos de um aplicativo".
5. **Decomposição funcional** com pelo menos **3 níveis** (raiz, funções, subfunções).
6. **Fatos, suposições e perguntas:** no mínimo **5 perguntas** para a Dona Cida que você precisaria responder antes do design.

### Parte C — Steering e spec

1. **`.kiro/steering/product.md`** escrito por você, com as seções do modelo do laboratório. As métricas de sucesso devem ser **verificáveis** (com número ou critério de sim/não).
2. **`.kiro/specs/prato-cheio/requirements.md`** gerado no Kiro a partir do `product.md` e da análise, e depois **editado por você**:
   - em português;
   - cada requisito com história de usuário, critérios EARS e linha `Origem:` apontando para uma causa raiz;
   - seção final **Perguntas em aberto**;
   - **sem** `design.md` e **sem** `tasks.md` (vêm nas próximas aulas).
3. **`aula-01/revisao-requisitos.md`**: tabela com **todos** os requisitos gerados, a origem declarada, se ela procede e a sua decisão (manter, alterar, remover, virar pergunta) com o motivo.

### Parte D — Experimento (`aula-01/experimento-vibe-spec.md`)

- Resposta da rodada *vibe* e a análise das suposições.
- Tabela de comparação vibe × spec.
- Conclusão: como as duas práticas se complementaram.

---

> **⚠️ NÃO inclua no PR nem no portfólio:**
> - Nomes, CPFs, telefones ou endereços de pessoas reais. A Prato Cheio é fictícia: se precisar de exemplos, invente.
> - Tokens do GitHub ou qualquer senha.

---

### Critérios de Avaliação

| Critério | Peso | Descrição |
|----------|------|-----------|
| Estrutura do portfólio | 10% | Público, README, .gitignore, pastas, `aula-01/README.md`, foto da dinâmica |
| Análise do problema | 30% | Problema central sem solução embutida; causas raiz de processo; árvore coerente; premissas bem questionadas; decomposição em 3 níveis |
| `product.md` | 15% | Escrito pelo aluno, fiel à análise, métricas verificáveis, restrições explícitas |
| Spec e revisão | 30% | Requisitos rastreáveis às causas raiz, critérios testáveis, suposições da IA identificadas e tratadas, perguntas em aberto |
| Experimento e reflexão | 15% | Comparação honesta, com exemplos concretos do que a IA supôs nas duas rodadas |

**Nota do TF:** de 0 a 10, pela soma dos critérios.

---

### Desafios Extras (opcionais, não valem ponto)

1. **Árvore de objetivos:** reescreva a árvore de problemas trocando cada frase negativa pela positiva ("doações perecíveis estragam" → "doações perecíveis são distribuídas antes do vencimento"). Ela é o rascunho dos objetivos do projeto.
2. **Cynefin:** classifique 6 subproblemas da sua decomposição funcional em claro, complicado ou complexo, e explique por que isso muda a forma de especificar cada um.
3. **Duas versões:** gere o `requirements.md` de novo **sem** o `product.md` (só com o pedido "aplicativo para banco de alimentos") e compare com o seu. Quantos requisitos coincidem?

---

### Lembretes Importantes

> **⚠️ A IA é o rascunho, você é o editor.** Um `requirements.md` entregue exatamente como o Kiro gerou, sem revisão, tira nota zero na Parte C, mesmo que esteja bonito.

> **📋 Fluxo de trabalho recomendado:**
> 1. Termine os artefatos na branch `feature/aula-01-problema`
> 2. Faça merge na `main` do portfólio e push
> 3. Confira os links e o diagrama Mermaid em uma aba anônima
> 4. Crie o `entrega.md` no fork da disciplina e abra o PR

---

### Prazo e Formato de Entrega

- **Prazo:** 1 semana após a aula (até 23h59 do dia anterior à aula seguinte)
- **Formato:** Pull Request no repositório da disciplina
- **Branch:** `entregas/aula-01/SEU-RA`
- **Target:** branch `main`
- **Destino do arquivo:** `entregas/aula-01/SEU-RA/entrega.md`
- **Título do PR:** `[Aula 01] RA: SEU-RA`

---

## Entrega

### 1 — Publicar no portfólio

```bash
cd unifaat_arquitetura_portifolio
git checkout feature/aula-01-problema
git add .kiro/ aula-01/ docs/ README.md .gitignore
git commit -m "docs(aula-01): análise do problema e primeira spec da Prato Cheio"
git checkout main
git merge feature/aula-01-problema
git push origin main
git push origin feature/aula-01-problema
```

### 2 — Registrar entrega no fork da disciplina

```bash
cd /caminho/para/arquitetura_2027_1
git checkout main && git pull upstream main
git checkout -b entregas/aula-01/SEU-RA
mkdir -p entregas/aula-01/SEU-RA
# Crie o arquivo entrega.md (modelo na seção Informações de Entrega)
git add entregas/aula-01/SEU-RA/entrega.md
git commit -m "feat(aula-01): entrega TF - RA SEU-RA"
git push -u origin entregas/aula-01/SEU-RA
```

Abra o Pull Request no GitHub com:
- **Título:** `[Aula 01] RA: SEU-RA`
- **Base:** `main` (AleTavares/arquitetura_2027_1)
- **Compare:** `entregas/aula-01/SEU-RA` (seu fork)

> **Dúvidas?** Abra uma issue no repositório ou pergunte no canal da disciplina.
