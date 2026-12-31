# Guia de GitHub para iniciantes: como entregar os TFs

Este guia é para quem **nunca usou Git nem GitHub**. Com ele você consegue entregar o TF da Aula 01 e, depois, repetir o mesmo caminho em todas as aulas.

| Parte | O que você faz | Quando |
|---|---|---|
| [1. Entenda a ideia](#1-entenda-a-ideia) | Aprende as palavras e o caminho da entrega | Uma vez |
| [2. Prepare a sua conta](#2-prepare-a-sua-conta) | Conta, Git, portfólio e fork | Uma vez |
| [3. Guarde o trabalho no portfólio](#3-guarde-o-trabalho-no-portfólio) | Envia os arquivos do TF | Toda aula |
| [4. Entregue o TF](#4-entregue-o-tf) | Cria o `entrega.md` e abre o Pull Request, só pelo navegador | Toda aula |
| [5. Leia a resposta automática](#5-leia-a-resposta-automática) | Confere se a entrega foi aceita | Toda aula |
| [6. Deu errado?](#6-deu-errado) | Resolve os problemas mais comuns | Quando precisar |

> Os botões aparecem aqui em inglês porque o site do GitHub é em inglês. Onde estiver `SEU-USUARIO` ou `SEU-RA`, troque pelo **seu** usuário do GitHub e pelo **seu** RA.

---

## 1. Entenda a ideia

**Git** é um programa que guarda o histórico dos seus arquivos: o que mudou, quando e por quê. **GitHub** é o site onde esses arquivos ficam guardados e podem ser vistos por outras pessoas.

### Você usa dois repositórios

Repositório é uma pasta de projeto no GitHub.

| Repositório | O que vai nele |
|---|---|
| **Portfólio** (`unifaat_arquitetura_portifolio`) | O **trabalho**: análises, spec, diagramas |
| **Fork da disciplina** (`arquitetura_2027_1`) | Só o **recibo**: um arquivo `entrega.md` com os links do trabalho |

![O caminho da entrega: você faz o TF no computador, envia com push para o portfólio, coloca os links no entrega.md do seu fork e manda ao professor por Pull Request](img/entrega-caminho.svg)

Pense numa prova entregue na secretaria: o portfólio é a prova, o `entrega.md` é o recibo, e o Pull Request é o ato de entregar. **Sem Pull Request, o professor não recebe nada**, mesmo que o trabalho esteja pronto no portfólio.

### As palavras que você vai encontrar

![Git é como salvar o jogo: a main é o caminho principal, a branch é um caminho só seu, cada commit é um ponto salvo, o merge volta para a main e o push manda tudo para o GitHub](img/git-jogo.svg)

| Palavra | O que quer dizer |
|---|---|
| **Repositório** | A pasta do projeto, com todo o histórico |
| **Clone** | Baixar uma cópia do repositório para o seu computador |
| **Commit** | Salvar um ponto no histórico, com uma mensagem dizendo o que mudou |
| **Push** | Enviar os commits do seu computador para o GitHub |
| **Branch** | Uma linha de trabalho separada. A principal se chama `main` |
| **Merge** | Juntar uma branch em outra |
| **Fork** | A sua cópia, no GitHub, do repositório de outra pessoa |
| **Pull Request (PR)** | O pedido para o dono do repositório receber a sua mudança. **É a sua entrega** |

---

## 2. Prepare a sua conta

Faça esta parte **uma vez só**.

### 2.1 Crie a conta no GitHub

1. Entre em <https://github.com/signup> e crie a conta. Já tem uma? Use a que você tem.
2. Abra o e-mail que o GitHub mandou e **confirme o seu endereço**. Sem isso, você não consegue fazer fork nem abrir Pull Request.
3. Anote o seu usuário. Você vai usar a **mesma conta o semestre inteiro**, porque o seu RA fica ligado a ela.

> Não ponha o RA no nome de usuário: ele é público.

### 2.2 Proteja o seu nome e o seu e-mail

O repositório da disciplina é público, e cada commit mostra o nome e o e-mail de quem fez.

1. Clique na sua foto, no canto superior direito, e depois em **Settings → Emails**.
2. Marque **Keep my email addresses private**.
3. Copie o endereço terminado em `@users.noreply.github.com` que aparece nessa página. Você vai usá-lo no passo 2.3.
4. Em **Settings → Public profile**, deixe o campo **Name** vazio se não quiser o seu nome completo nos commits feitos pelo site.

### 2.3 Instale e configure o Git

1. Baixe em <https://git-scm.com/downloads> e instale com as opções padrão. No Windows, o instalador traz o **Git Bash**, que é o terminal usado nas aulas.
2. Abra o Git Bash (ou o Terminal, no Mac e no Linux) e confira se funcionou. Deve aparecer um número de versão:

   ```bash
   git --version
   ```

3. Diga ao Git quem você é. Use o seu **usuário** do GitHub e o e-mail que você copiou no passo 2.2:

   ```bash
   git config --global user.name "SEU-USUARIO"
   git config --global user.email "O-ENDERECO-QUE-VOCE-COPIOU"
   ```

> **Está num computador da faculdade?** Não use `--global`. Faça primeiro o clone do passo 2.4, entre na pasta com `cd` e rode os dois comandos lá, sem o `--global`. Assim, eles valem só para a sua pasta.

### 2.4 Crie o portfólio

Se você já fez isso na Parte 2 do [laboratório](laboratorio.md), pule para o passo 2.5.

1. No GitHub, clique em **+** (canto superior direito) → **New repository**.
2. Em **Repository name**, escreva exatamente `unifaat_arquitetura_portifolio`.
3. Escolha **Public**, ligue a opção de adicionar um **README** e clique em **Create repository**.
4. Baixe o repositório para o seu computador e entre na pasta:

   ```bash
   git clone https://github.com/SEU-USUARIO/unifaat_arquitetura_portifolio.git
   cd unifaat_arquitetura_portifolio
   ```

### 2.5 Faça o fork da disciplina

1. Abra <https://github.com/AleTavares/arquitetura_2027_1>.
2. Clique em **Fork** (no alto, à direita) e depois em **Create fork**.
3. Confira o endereço da página. Ele deve ser `github.com/SEU-USUARIO/arquitetura_2027_1`.

Pronto. Não é preciso baixar o fork: a entrega é feita pelo navegador.

---

## 3. Guarde o trabalho no portfólio

Repita esta parte **a cada TF**. O exemplo usa a Aula 01; nas outras, troque o número e o nome da branch pelos que estão no `TF.md` da aula.

### 3.1 Entre na pasta e na branch da aula

```bash
cd unifaat_arquitetura_portifolio
git checkout feature/aula-01-problema
```

Apareceu um erro dizendo que a branch não existe (`did not match`)? Crie a branch com `-b`:

```bash
git checkout -b feature/aula-01-problema
```

### 3.2 Faça o trabalho e salve um commit

Crie e edite os arquivos no Kiro e salve cada um. Depois, no terminal:

```bash
git status
git add .
git commit -m "docs(aula-01): análise do problema"
```

| Comando | O que ele faz |
|---|---|
| `git status` | Mostra o que mudou. Não altera nada: use sempre que ficar em dúvida |
| `git add .` | Escolhe todos os arquivos mudados para o próximo commit |
| `git commit -m "..."` | Salva esse ponto no histórico, com a sua mensagem |

Pode repetir esses comandos quantas vezes quiser. Commits pequenos são melhores que um só no fim.

### 3.3 Junte na `main` e envie para o GitHub

O professor olha a branch `main`, então o trabalho precisa chegar lá:

```bash
git checkout main
git merge feature/aula-01-problema
git push origin main
git push origin feature/aula-01-problema
```

Na primeira vez, o Git pode abrir uma janela pedindo login. Escolha entrar **pelo navegador** e autorize com a sua conta. A senha do GitHub **não funciona** digitada no terminal.

### 3.4 Confira no site

Abra `https://github.com/SEU-USUARIO/unifaat_arquitetura_portifolio` numa **janela anônima** do navegador. Os arquivos da aula estão lá? Então o professor também consegue ver.

> **O Git não funcionou de jeito nenhum?** Envie pelo site: na página do portfólio, clique em **Add file → Create new file** e digite o caminho completo, como `aula-01/analise-problema.md`. Para fotos, abra a pasta e use **Add file → Upload files**. O trabalho vale do mesmo jeito.

---

## 4. Entregue o TF

Repita esta parte **a cada TF**. É tudo pelo navegador.

### 4.1 Atualize o seu fork

1. Abra `https://github.com/SEU-USUARIO/arquitetura_2027_1`.
2. Clique em **Sync fork** e depois em **Update branch**. Se o botão não aparecer porque o fork já está em dia, siga em frente.
3. Veja se o seletor de branch, acima da lista de arquivos, mostra **main**. Se mostrar outra, troque para `main`.

### 4.2 Crie o `entrega.md`

1. Abra o `TF.md` da aula (o da Aula 01 está [aqui](TF.md)) e copie o **modelo do arquivo `entrega.md`**. O ícone de copiar aparece no canto do modelo.
2. Volte ao seu fork e clique em **Add file → Create new file**.
3. No campo do nome, digite o caminho inteiro. Cada `/` cria uma pasta:

   ```text
   entregas/aula-01/SEU-RA/entrega.md
   ```

   Para o RA 2027101234, por exemplo, fica `entregas/aula-01/2027101234/entrega.md`.

4. Cole o modelo e preencha:
   - na linha `**RA:**`, só os números, sem o seu nome;
   - troque `SEU-USUARIO` nos links pelo seu usuário;
   - para marcar um item do checklist, troque `[ ]` por `[x]`;
   - apague os textos entre colchetes que são só instrução.
5. Clique em **Preview** e teste cada link.

### 4.3 Salve numa branch nova

1. Clique em **Commit changes...**.
2. Em **Commit message**, escreva `feat(aula-01): entrega TF - RA SEU-RA`.
3. Marque **Create a new branch for this commit and start a pull request**.
4. No nome da branch, escreva `entregas/aula-01/SEU-RA`.
5. Clique em **Propose changes**.

### 4.4 Abra o Pull Request

O GitHub abre a página de comparação. **Confira os quatro campos do alto antes de continuar:**

| Campo | Deve mostrar |
|---|---|
| **base repository** | `AleTavares/arquitetura_2027_1` |
| **base** | `main` |
| **head repository** | `SEU-USUARIO/arquitetura_2027_1` |
| **compare** | `entregas/aula-01/SEU-RA` |

Se só aparecerem os campos **base** e **compare**, clique em **compare across forks** e escolha os quatro.

Depois:

1. Se aparecer o botão **Create pull request**, clique nele para abrir o formulário.
2. Em **Title**, apague o que estiver lá e escreva `[Aula 01] RA: SEU-RA`. Por exemplo: `[Aula 01] RA: 2027101234`.
3. Na descrição, preencha os dados e marque o checklist.
4. Clique em **Create pull request**.

> **Não achou a página?** Troque os dados neste endereço e cole no navegador:
> `https://github.com/AleTavares/arquitetura_2027_1/compare/main...SEU-USUARIO:entregas/aula-01/SEU-RA`

### 4.5 Confira o RA nos três lugares

![O mesmo RA na pasta, no título do Pull Request e no entrega.md, conferido por um robô com uma lupa](img/ra-tres-lugares.svg)

O RA precisa ser **igual** nos três, só com números:

- [ ] na pasta: `entregas/aula-01/SEU-RA/`
- [ ] no título do Pull Request: `[Aula 01] RA: SEU-RA`
- [ ] na linha `**RA:**` do `entrega.md`

---

## 5. Leia a resposta automática

Pouco depois de abrir o Pull Request, um robô confere a entrega e deixa um comentário nele. **A entrega só termina quando você lê esse comentário.**

![As quatro respostas do robô: entrega válida, RA não conferido, entrega bloqueada e entrega recusada](img/resposta-robo.svg)

| O comentário diz | O que significa | O que fazer |
|---|---|---|
| ✅ Entrega válida | Está tudo certo, e o RA está na lista da turma | Confira se o RA é mesmo o seu e aguarde a correção |
| ⚠️ RA ainda não foi conferido | O formato está certo, e a lista da turma ainda não foi carregada | Aguarde o professor |
| ❌ Entrega bloqueada | Há erro no arquivo, na pasta ou no título. O PR continua **aberto** | Corrija no mesmo PR |
| ❌ Entrega recusada: problema no RA | O RA está errado ou diferente em algum lugar. O PR foi **fechado** | Corrija e abra um PR **novo** |

### Como corrigir o arquivo

1. No seu fork, troque o seletor de branch de `main` para `entregas/aula-01/SEU-RA`.
2. Abra o `entrega.md` e clique no **lápis** (*Edit this file*).
3. Corrija e clique em **Commit changes...**. Mantenha marcada a opção de salvar **direto na branch** `entregas/aula-01/SEU-RA`.

O Pull Request aberto se atualiza sozinho. Se ele tiver sido **fechado** por causa do RA, repita o [passo 4.4](#44-abra-o-pull-request) para abrir um novo.

**Errou a pasta?** No mesmo editor, clique no campo do nome do arquivo, volte com a tecla Backspace e digite o caminho certo.

**Errou só o título?** Na página do Pull Request, clique em **Edit**, ao lado do título. Não precisa de commit.

---

## 6. Deu errado?

| O que aconteceu | Por quê | Como resolver |
|---|---|---|
| Não consigo fazer fork nem abrir PR | O e-mail da conta não foi confirmado | Abra o e-mail do GitHub e confirme. Se não achar, peça outro em **Settings → Emails** |
| `Authentication failed` ou `Password authentication is not supported` | O GitHub não aceita a senha da conta no terminal | Rode o `git push` de novo e entre pelo navegador. Se a janela não abrir, use o envio pelo site ([passo 3.4](#34-confira-no-site)) |
| `Permission denied (publickey)` | O clone foi feito com o endereço `git@github.com` | Na pasta do portfólio, rode `git remote set-url origin https://github.com/SEU-USUARIO/unifaat_arquitetura_portifolio.git` |
| `Permission ... denied to OUTRO-USUARIO` | O computador está com o login de outra pessoa | Veja o quadro sobre computador da faculdade, abaixo |
| `not a git repository` | Você está fora da pasta do projeto | Entre nela com `cd unifaat_arquitetura_portifolio` |
| `Please tell me who you are` | Faltou configurar nome e e-mail | Faça o [passo 2.3](#23-instale-e-configure-o-git) |
| `nothing to commit` | Nada mudou, ou o arquivo não foi salvo no Kiro | Salve o arquivo e rode `git status` |
| `rejected` ou `fetch first` no push | O GitHub tem mudanças que o seu computador não tem | Rode `git pull origin main` e depois o push de novo |
| O terminal ficou preso numa tela de texto depois do `merge` ou do `pull` | O Git abriu um editor para a mensagem | Aperte Esc, digite `:wq` e aperte Enter |
| O PR mostra mais de um arquivo | A branch não foi criada a partir da `main` | Volte ao [passo 4.1](#41-atualize-o-seu-fork), escolha `main` e faça a entrega de novo. Feche o PR errado |
| O link do portfólio dá erro 404 para o professor | O repositório está privado, ou o endereço está errado | No portfólio: **Settings → General → Change visibility → Public**. Teste em janela anônima |

> **Usou um computador da faculdade? Antes de levantar:**
> 1. Saia da sua conta do GitHub no navegador e no Kiro.
> 2. No Windows, abra o **Gerenciador de Credenciais → Credenciais do Windows** e remova a linha `git:https://github.com`.
>
> Sem isso, a próxima pessoa pode enviar arquivos com a sua conta.

**Continua travado?** Copie a mensagem de erro inteira e pergunte no canal da disciplina, ou abra uma *issue* no repositório. Não mostre senhas nem o seu nome no print.

---

## Resumo para as próximas aulas

1. **Portfólio:** trabalho na branch da aula → `add` → `commit` → `merge` na `main` → `push`.
2. **Fork:** **Sync fork** → **Add file** → `entregas/aula-XX/SEU-RA/entrega.md`.
3. **Pull Request:** branch nova → base `AleTavares/arquitetura_2027_1` → título `[Aula XX] RA: SEU-RA`.
4. **Resposta automática:** leia o comentário e corrija o que ele pedir.

**Prazo:** até 23h59 do dia anterior à aula seguinte. Não deixe o primeiro Pull Request para a última noite.

As regras completas estão em [entregas/README.md](../entregas/README.md), e o cálculo da nota está em [docs/avaliacao.md](../docs/avaliacao.md).
