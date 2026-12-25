# Avaliação

| Componente | Valor | Peso na nota final | Como é avaliado |
|---|:---:|:---:|---|
| **Prova prática** — Entrega 3 (Aula 15) | 5,0 | | O portfólio inteiro na tag `entrega-3`: spec, decisões, harness e relatório de conformidade |
| **Prova teórica** (Aula 15) | 5,0 | | Individual, escrita, sem consulta: 7 questões de múltipla escolha e 3 dissertativas sobre o **seu** trabalho prático |
| **Nota da prova** (prática + teórica) | 0 a 10 | **8,0** | Lançada no AVA de 0 a 10; o AVA aplica o peso |
| **TFs** — Trabalhos de Fixação das aulas 01 a 14 | | **1,5** | O conjunto dos 14 TFs |
| **TAs** — Trabalhos Anteriores à aula (15×) | | **0,5** | O conjunto dos 15 TAs, respondidos no AVA |
| **Nota final** | | **10,0** | |

**Nota final = (prova prática + prova teórica) × 0,8 + TFs + TAs**

- **TFs (até 1,5):** média das notas dos 14 TFs, de 0 a 10, multiplicada por 0,15. TF não entregue conta como zero.
- **TAs (até 0,5):** proporção de acertos nas questões do AVA, multiplicada por 0,5.

> **Exemplo:** prática 3,8 + teórica 3,5 = 7,3 na prova, que vale 5,84 com o peso 8. Com TFs de média 8,0 (1,2) e 80% de acertos nos TAs (0,4), a nota final é **7,44**.

## Regras gerais dos TFs

- **Prazo:** 1 semana após a aula (até 23h59 do dia anterior à aula seguinte).
- **Atraso:** aceito até 1 semana, com desconto de 30%. Depois disso, nota zero.
- **Formato:** PR neste repositório com **apenas** `entregas/aula-XX/SEU-RA/entrega.md`.
- **Nota mínima de cada TF para considerá-lo entregue:** 60% dos critérios.
- **Plágio:** portfólios ou specs copiados de colegas zeram o TF de ambos. Trabalhos em grupo são permitidos apenas quando o TF disser, e cada aluno entrega o seu PR.
- **Uso de IA:** obrigatório nesta disciplina (Kiro), **com revisão**. Todo TF tem uma seção "Uso de IA" em que o aluno declara o que a IA gerou e o que ele mudou. Spec aceita sem revisão, ou que o aluno não sabe explicar, é tratada como não entregue.

## O projeto do semestre

O projeto é a spec da **Operação Prato Cheio**, construída em três entregas:

| Entrega | Aula | Conteúdo | Como conta |
|---|:---:|---|---|
| **1 — Spec** | 08 | Contexto, requisitos funcionais e não funcionais, restrições, ADRs, diagramas C4, `tasks.md` e protótipo inicial | É o TF da Aula 08 |
| **2 — Harness** | 13 | Critérios de aceite em Gherkin, checklist arquitetural, hook de validação, testes de contrato, teste de carga e cenários de segurança | É o TF da Aula 13 |
| **3 — Conformidade** | 15 | O projeto completo e corrigido, a execução do harness e o relatório de conformidade spec × implementação | É a **prova prática** |

As Entregas 1 e 2 contam **só** como TF. O que você corrigir nelas até a Aula 15 vale na prova prática.

### Prova prática: critérios (5,0)

| Critério | Pontos |
|---|:---:|
| Clareza do problema: o relatório mostra a causa raiz e os requisitos que a atacam | 0,75 |
| Qualidade da spec: requisitos testáveis, restrições e rastreabilidade | 1,0 |
| Decisões arquiteturais: ADRs com alternativas e consequências reais, e a situação de cada um | 1,25 |
| Harness: cobertura dos requisitos e resultado da execução | 1,0 |
| Relatório de conformidade: evidência em todo status, honestidade sobre o que falta, clareza para quem decide | 1,0 |

### Prova teórica (5,0)

- Feita na Aula 15, à caneta, em 1h40, sem consulta, sem computador e sem celular.
- 7 questões de múltipla escolha (1,75), sobre o conteúdo do semestre e o trabalho prático, e 3 dissertativas (3,25), sobre o **seu** trabalho prático.

### As duas provas se conferem

As respostas das dissertativas são comparadas com o portfólio na tag `entrega-3`. Se elas não baterem com o que você entregou, o professor chama você para uma conversa curta, com o portfólio aberto, antes de fechar a nota da prova prática. A parte que você não souber explicar é tratada como não entregue.
