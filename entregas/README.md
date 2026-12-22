# Entregas dos Trabalhos de Fixação (TF)

Esta pasta é a **única** parte do repositório que recebe Pull Requests dos alunos. Cada PR traz **um único arquivo**: `entregas/aula-XX/SEU-RA/entrega.md`.

O trabalho em si (spec do Kiro, análises, ADRs, diagramas, protótipo) fica no **seu** repositório público **`unifaat_arquitetura_portifolio`**, na pasta `aula-XX/`. O `entrega.md` só aponta para ele e resume as evidências.

---

## Preparação (uma vez no semestre)

1. Crie o repositório **`unifaat_arquitetura_portifolio`** no seu GitHub (público). Estrutura em [docs/portfolio.md](../docs/portfolio.md).
2. Faça um **fork** deste repositório (`AleTavares/arquitetura_2027_1`) para a sua conta.
3. Clone o fork:

   ```bash
   git clone git@github.com:SEU-USUARIO/arquitetura_2027_1.git
   cd arquitetura_2027_1
   git remote add upstream https://github.com/AleTavares/arquitetura_2027_1.git
   ```

## A cada TF

### 1. Publique o trabalho no portfólio

```bash
cd unifaat_arquitetura_portifolio
git checkout -b feature/aula-XX-descricao
# ... desenvolva em aula-XX/ ...
git add aula-XX/
git commit -m "feat(aula-XX): descrição curta"
git checkout main
git merge feature/aula-XX-descricao
git push origin main feature/aula-XX-descricao
```

### 2. Registre a entrega no fork da disciplina

```bash
cd arquitetura_2027_1
git checkout main
git pull upstream main            # traz as aulas novas
git checkout -b entregas/aula-XX/SEU-RA
mkdir -p entregas/aula-XX/SEU-RA
# crie entregas/aula-XX/SEU-RA/entrega.md usando o modelo do TF.md da aula
git add entregas/aula-XX/SEU-RA/entrega.md
git commit -m "feat(aula-XX): entrega TF - SEU NOME (RA: SEU-RA)"
git push -u origin entregas/aula-XX/SEU-RA
```

### 3. Abra o Pull Request

| Campo | Valor |
|---|---|
| **Base** | `AleTavares/arquitetura_2027_1` → `main` |
| **Compare** | `SEU-USUARIO/arquitetura_2027_1` → `entregas/aula-XX/SEU-RA` |
| **Título** | `[Aula XX] RA: SEU-RA - SEU NOME` |
| **Descrição** | Preenchida automaticamente pelo template; marque o checklist |

Exemplo de título: `[Aula 05] RA: 2027101234 - Maria Souza`

---

## Regras do PR

1. O PR contém **somente** `entregas/aula-XX/SEU-RA/entrega.md`. Qualquer arquivo fora de `entregas/` **bloqueia o PR automaticamente** (verificação "Validar entrega").
2. **Um PR por aula.** Para corrigir, faça novo commit na mesma branch: o PR se atualiza sozinho.
3. O link do portfólio deve abrir sem login (repositório **público**) e apontar para a pasta da aula na branch `main`.
4. **Nunca** inclua tokens, senhas ou dados pessoais reais (CPF, telefone, endereço), nem no `entrega.md` nem no portfólio. Os dados da Prato Cheio usados no curso são fictícios.
5. Evidências devem ser **suas**. Prints sem data/hora ou sem identificação podem ser recusados.
6. **Prazo:** 1 semana após a aula. A data considerada é a do último commit no PR.
7. Declare no `entrega.md` onde usou IA (Kiro ou outra) e o que revisou.

## Modelo genérico do `entrega.md`

Cada `TF.md` traz o modelo específico da aula. A base comum é:

```markdown
# Entrega — Aula XX: TÍTULO

**Aluno:** Nome completo
**RA:** 0000000000
**Data:** AAAA-MM-DD

## Repositório

- Portfólio: https://github.com/SEU-USUARIO/unifaat_arquitetura_portifolio
- Pasta da aula: https://github.com/SEU-USUARIO/unifaat_arquitetura_portifolio/tree/main/aula-XX

## Checklist
- [ ] item 1
- [ ] item 2

## Evidências
(prints ou trechos de saída de comandos)

## Uso de IA
(onde usou, qual ferramenta, o que revisou/corrigiu)

## Reflexão
(3 a 5 linhas: o que aprendeu, o que deu errado, o que faria diferente)
```
