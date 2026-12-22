# Laboratório — Aula 01: Do caos à primeira spec

> **Duração:** ~2h15 · **Ambiente:** papel/quadro + seu computador com Git e Kiro
> **Resultado:** problema da Prato Cheio decomposto, portfólio criado, `product.md` escrito por você e o primeiro `requirements.md` gerado pelo Kiro **e revisado** por você.

| Parte | O quê | Tempo | Formato |
|---|---|:---:|---|
| 0 | Ferramentas (faça antes da aula, se puder) | — | Individual |
| 1 | Dinâmica: decompor um problema complexo | 40 min | Grupos de 4 a 5 |
| 2 | Criar o portfólio e abrir no Kiro | 15 min | Individual |
| 3 | Análise do problema da Prato Cheio | 30 min | Individual (pode discutir em dupla) |
| 4 | Experimento: *vibe* × *spec* no Kiro | 40 min | Individual |
| 5 | Publicar no GitHub | 10 min | Individual |

---

## Parte 0 — Ferramentas (faça antes, se puder)

| Ferramenta | Verificação | Instalação |
|---|---|---|
| Conta no GitHub | Você consegue entrar em <https://github.com> | <https://github.com/signup> (use o e-mail da faculdade, se tiver) |
| Git | `git --version` | <https://git-scm.com/downloads> (Windows: instale o **Git for Windows**, que traz o **Git Bash**) |
| **Kiro** | O Kiro abre e mostra seu usuário logado | Passo a passo em [docs/kiro.md](../docs/kiro.md), seções 1 e 2 |

Faça login no Kiro **com a conta do GitHub**: é a mesma que vai guardar o portfólio.

> Ainda não sabe usar Git? Tudo bem: a disciplina *Fundamentos da Programação* ensina em paralelo. Aqui você vai copiar os comandos exatos. Se o Git não funcionar de jeito nenhum hoje, use o plano B da Parte 2.

---

## Parte 1 — Dinâmica: decompor um problema complexo (em grupo, sem computador)

**Objetivo:** praticar as quatro ferramentas num problema que **não** é o da Prato Cheio, antes de usá-las "valendo".

### 1.1 Sorteio do problema

Cada grupo recebe um cartão:

| Cartão | Problema |
|:---:|---|
| A | Uma escola estadual quer **digitalizar 100% dos seus processos em 6 meses**. Hoje matrícula, notas, frequência e comunicação com os pais são em papel e WhatsApp. |
| B | Uma rede de academias da região **perde 40% dos alunos novos em até 3 meses**. O dono quer "um app com treino e gamificação". |
| C | A **biblioteca municipal** tem 20 mil livros e só 300 empréstimos por mês. A Prefeitura pensa em fechá-la. |
| D | Os **feirantes de Atibaia** querem vender online, mas três tentativas de "marketplace local" já fracassaram. |
| E | A **UBS do bairro** tem fila às 5h da manhã para conseguir senha de consulta. |
| F | Os alunos da faculdade **perdem a primeira aula** porque o ônibus fretado atrasa quase todo dia. |

### 1.2 Roteiro (cronometre!)

1. **(5 min) Problema central.** Escrevam o problema numa frase, **sem citar solução**. "Falta um app" não vale; "alunos novos abandonam antes de criar o hábito" vale.
2. **(10 min) 5 Porquês + árvore.** Escolham o sintoma mais grave e perguntem "por quê?" até chegar numa causa que o grupo **poderia mudar**. Desenhem a árvore: efeitos em cima, problema no meio, causas embaixo.
3. **(10 min) Primeiros princípios.** Listem 3 premissas que "todo mundo aceita" sobre o problema (ex.: "o aluno precisa de um app"). Para cada uma: é lei, regra real ou costume? O que sobra de verdade?
4. **(5 min) Decomposição funcional.** Com base nas causas, quais 4 a 6 **funções** (verbos!) uma solução precisaria ter?

### 1.3 Apresentação e debate (10 min no total)

Cada grupo tem **90 segundos** e responde três perguntas:

- Qual é o problema central (numa frase)?
- Qual premissa vocês derrubaram?
- Qual solução "óbvia" vocês **não** recomendariam, e por quê?

> **Para o professor:** puxe o debate para a pergunta da aula. *"Se vocês tivessem pedido a uma IA 'faça um app para a academia', o que ela teria entregado? Teria atacado a causa que vocês encontraram?"*

Tire uma foto do cartaz do seu grupo: ela vai para o portfólio (Parte 5).

---

## Parte 2 — Criar o portfólio e abrir no Kiro

1. No GitHub: **New repository** → nome **`unifaat_arquitetura_portifolio`** → **Public** → marque **Add a README file** → **Create repository**.
2. Clone e crie a estrutura (no terminal; no Windows, use o **Git Bash**):

```bash
git clone https://github.com/SEU-USUARIO/unifaat_arquitetura_portifolio.git
cd unifaat_arquitetura_portifolio
git checkout -b feature/aula-01-problema
mkdir -p aula-01/img docs/adr docs/img .kiro/steering
```

3. Crie o `.gitignore`:

```bash
cat > .gitignore <<'EOF'
.env
*.pem
*.key
__pycache__/
.venv/
node_modules/
*.db
.DS_Store
Thumbs.db
EOF
```

4. Abra a pasta no Kiro: **File → Open Folder** → `unifaat_arquitetura_portifolio`. Se aparecer a pergunta "Do you trust the authors of the files in this folder?", responda **Yes** (a pasta é sua).
5. No Kiro, substitua o conteúdo do `README.md`:

```markdown
# unifaat_arquitetura_portifolio

Portfólio da disciplina **Arquitetura de Solução** — UniFAAT 2027-1

**Aluno:** Seu Nome · **RA:** 0000000000

Projeto: Operação Prato Cheio — arquitetura de uma solução para o banco de alimentos
Rede Prato Cheio (Atibaia), construída com Spec-Driven Development no Kiro.

| Aula | Tema | Status |
|:---:|---|:---:|
| 01 | Resolução de problemas complexos e Spec-Driven Development | ✅ |
```

> **Plano B (sem Git funcionando):** crie o repositório pelo site do GitHub e use **Add file → Create new file** para cada arquivo, digitando o caminho completo (ex.: `aula-01/analise-problema.md`). Para pastas que começam com ponto, digite `.kiro/steering/product.md` no nome do arquivo.

---

## Parte 3 — Análise do problema da Prato Cheio

Agora valendo. Releia o cenário no [TA, seção 1](TA.md#1-o-problema-que-vamos-resolver) e crie o arquivo **`aula-01/analise-problema.md`** com o modelo abaixo. O exemplo do desperdício já vem resolvido; os outros incidentes são com você.

````markdown
# Análise do problema — Rede Prato Cheio

## 1. Problema central

> [Uma frase, sem citar solução. Revise depois de fazer as seções 2 e 3.]

## 2. 5 Porquês

### 2.1 Desperdício: 300 kg de perecíveis estragaram (exemplo resolvido)

1. Por que estragaram? Ficaram no galpão de sexta à noite até segunda.
2. Por que ficaram lá? Ninguém foi distribuí-los.
3. Por que ninguém foi? A coordenação não sabia que tinham chegado.
4. Por que não sabia? O aviso foi uma mensagem perdida no WhatsApp.
5. Por que dependia do WhatsApp? **Não existe registro de entrada de doações com responsável e alerta de validade.**

**Causa raiz:** não existe registro de entrada de doações com responsável e alerta de validade.

### 2.2 Distribuição desigual: famílias com 3 cestas e outras com nenhuma

1. ...

**Causa raiz:** ...

### 2.3 Prestação de contas: sem números para o convênio

1. ...

**Causa raiz:** ...

### 2.4 Privacidade: planilha com CPF aberta por link

1. ...

**Causa raiz:** ...

## 3. Árvore de problemas

```mermaid
flowchart BT
    R1["Causa raiz: sem registro de entrada com alerta de validade"] --> C1["Coordenação não sabe o que chegou"]
    C1 --> P["PROBLEMA CENTRAL: ..."]
    P --> E1["Efeito: 300 kg de alimentos perdidos"]
    %% complete com as outras causas e efeitos
```

## 4. Primeiros princípios

| Premissa aceita | É lei, regra real ou costume? | O que sobra de verdade |
|---|---|---|
| "Precisamos de um aplicativo" | | |
| ... (mínimo 4 premissas) | | |

## 5. Decomposição funcional

```
Operar o banco de alimentos
├── Captar doações
├── Receber e armazenar
├── Atender beneficiários
├── Distribuir
└── Prestar contas
```

[Desça pelo menos mais um nível em cada função.]

## 6. Fatos, suposições e perguntas em aberto

| Fatos (alguém disse) | Suposições (eu acho) | Perguntas para a Dona Cida |
|---|---|---|
| | | |
````

> **Para ver o diagrama Mermaid:** o GitHub desenha o bloco `mermaid` automaticamente. No Kiro, instale a extensão **Markdown Preview Mermaid Support** (painel de extensões) e abra a pré-visualização com `Ctrl+Shift+V`.

---

## Parte 4 — Experimento: *vibe* × *spec*

A pergunta do experimento: **o que muda quando a IA recebe o problema decomposto em vez de um pedido vago?**

### 4.1 Rodada *vibe*: o pedido da Dona Cida, do jeito que veio

1. No Kiro, abra um **novo chat** (painel da direita) no modo de conversa comum, **não** no modo Spec.
2. Envie exatamente:

```text
Crie um aplicativo para um banco de alimentos.
Antes de criar qualquer arquivo, liste em tópicos as funcionalidades e as telas
que você vai construir. Não crie nem altere arquivos.
```

3. Copie a resposta para **`aula-01/experimento-vibe-spec.md`**, numa seção `## Rodada vibe`.
4. Logo abaixo, responda: **quais das quatro causas raiz da sua análise essa lista ataca?** E **o que a IA supôs sem ninguém ter dito** (ex.: "doadores usam código de barras", "existe estoque com preço")?

> A instrução "não crie arquivos" é para economizar créditos e manter o portfólio limpo. Se o Kiro criar algo mesmo assim, desfaça (o Kiro mostra os arquivos alterados e permite reverter) ou apague antes do commit.

### 4.2 Escreva o `product.md` (você, não a IA)

O *steering* é o contexto que o Kiro lê sempre. É aqui que a sua análise vira instrução para a IA. Crie **`.kiro/steering/product.md`** (a primeira linha do arquivo tem de ser o `---`):

```markdown
---
inclusion: always
---

# Produto: Rede Prato Cheio

## Problema
[O problema central da sua análise, numa frase.]

## Quem são os usuários
- [Ex.: voluntários do galpão, muitos idosos e com pouca familiaridade digital]
- ...

## Causas raiz que a solução deve atacar
1. Não existe registro de entrada de doações com responsável e alerta de validade.
2. ...
3. ...
4. ...

## O que é sucesso
- [Efeitos que devem desaparecer, de preferência com número. Ex.: "perda de perecíveis abaixo de 5% do recebido"]
- ...

## Restrições e premissas
- ONG sem equipe de TI e sem orçamento para licenças.
- Dados de famílias vulneráveis: coletar o mínimo necessário (LGPD).
- ...

## Fora do escopo por enquanto
- ...
```

### 4.3 Rodada *spec*: o mesmo problema, decomposto

1. No painel do Kiro, na seção **Specs**, clique em **`+`** (ou escolha **Spec** no chat). Escolha **Feature** e o fluxo **Requirements-First** se ele perguntar.
2. Envie o pedido abaixo. Use `#` no chat para anexar os dois arquivos como contexto (digite `#` e escolha **File**):

```text
Nome da spec: prato-cheio.
Leia o #product.md e a #analise-problema.md.
Gere APENAS o documento de requisitos (requirements.md), em português do Brasil.
Cada requisito deve ter história de usuário e critérios de aceitação em EARS
(QUANDO ... O SISTEMA DEVE ...).
Cada requisito deve indicar, numa linha "Origem:", qual causa raiz da análise ele ataca.
Se você precisar supor algo que não está nos arquivos, NÃO invente: liste numa seção
final "Perguntas em aberto".
Não gere design nem tarefas ainda.
```

3. O Kiro cria **`.kiro/specs/prato-cheio/requirements.md`**. **Não aprove** a etapa nem avance para o design ainda.

### 4.4 Revisão: você é o editor

Leia cada requisito gerado e preencha, em **`aula-01/revisao-requisitos.md`**:

```markdown
# Revisão do requirements.md gerado pelo Kiro

| Req. | Resumo | Origem declarada | A origem procede? | Decisão | Motivo |
|:---:|---|---|:---:|---|---|
| 1 | Registrar entrada de doação | Causa raiz 1 | Sim | Manter | — |
| 2 | ... | ... | Não: suposição da IA | Remover / Virar pergunta / Alterar | ... |
```

Depois, **edite o `requirements.md` à mão** aplicando as suas decisões: corrija frases, remova o que é suposição, mova dúvidas para "Perguntas em aberto". Confira cada critério de aceitação com a pergunta: *"dá para testar isso com um sim ou um não?"*.

### 4.5 Conclusão do experimento

Volte ao `aula-01/experimento-vibe-spec.md` e escreva uma seção `## Comparação`:

| Pergunta | Rodada vibe | Rodada spec |
|---|---|---|
| Quantas causas raiz foram atacadas? | | |
| Quantas suposições da IA você encontrou? | | |
| Onde as suposições apareceram (escondidas ou visíveis)? | | |
| Dá para verificar se o problema foi resolvido? Como? | | |

E termine com 3 a 5 linhas respondendo: **como a análise do problema e a spec se complementaram no seu experimento?**

---

## Parte 5 — Publicar no GitHub

1. Salve a foto do cartaz do grupo como `aula-01/img/dinamica-grupo.jpg`.
2. Crie o **`aula-01/README.md`**:

```markdown
# Aula 01 — Resolução de problemas complexos e Spec-Driven Development

## O que foi feito
- Dinâmica em grupo: problema do cartão X (foto em img/dinamica-grupo.jpg)
- Análise do problema da Prato Cheio: [analise-problema.md](analise-problema.md)
- Steering: [.kiro/steering/product.md](../.kiro/steering/product.md)
- Spec: [.kiro/specs/prato-cheio/requirements.md](../.kiro/specs/prato-cheio/requirements.md)
- Revisão dos requisitos: [revisao-requisitos.md](revisao-requisitos.md)
- Experimento vibe × spec: [experimento-vibe-spec.md](experimento-vibe-spec.md)

## O que aprendi
[3 a 5 linhas]
```

3. Commit e push:

```bash
git add .
git status                       # confira: .kiro/ precisa aparecer na lista
git commit -m "docs(aula-01): análise do problema e primeira spec da Prato Cheio"
git checkout main
git merge feature/aula-01-problema
git push origin main
git push origin feature/aula-01-problema
```

4. Abra o repositório no navegador e confira se a pasta `.kiro/` e o diagrama Mermaid aparecem.

---

## Problemas comuns

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| `git push` pede usuário e senha e recusa a senha | O GitHub não aceita senha da conta no terminal | Use o **GitHub Desktop**, ou crie um *Personal Access Token* (Settings → Developer settings) e use-o como senha, ou siga o plano B da Parte 2 |
| O Kiro criou arquivos na rodada vibe | O pedido foi interpretado como ordem de execução | Reverta pelo próprio Kiro ou apague os arquivos antes do `git add` |
| A spec saiu em inglês | O idioma não foi pedido, ou o Kiro ignorou | Peça "reescreva o requirements.md em português do Brasil" ou traduza à mão |
| O Kiro gerou design e tarefas junto | Fluxo rápido (*Quick Spec*) ou pedido ignorado | Apague `design.md` e `tasks.md`; eles serão feitos nas próximas aulas |
| `.kiro/` não aparece no GitHub | Pasta não foi adicionada | `git add .kiro/` e novo commit |
| O Mermaid aparece como texto no GitHub | Bloco sem a palavra `mermaid` ou com erro de sintaxe | Comece o bloco com `` ```mermaid ``; teste em <https://mermaid.live> |
| Créditos do Kiro acabaram | Limite do plano gratuito | Plano B de [docs/kiro.md](../docs/kiro.md#5-plano-b-sem-kiro) |
