# Avaliação

| Componente | Peso | Como é avaliado |
|---|:---:|---|
| **TA** — Trabalho Anterior à aula (15×) | 10% | 5 questões de múltipla escolha por aula, respondidas antes da aula (no AVA da faculdade) |
| **TF** — Trabalho de Fixação das aulas 01 a 14 | 50% | PR com `entrega.md` + portfólio. Cada TF traz critérios e pesos próprios |
| **Projeto final** — Entregas 1, 2 e 3 + banca | 40% | Spec completa (Aula 08), harness (Aula 13), validação e apresentação (Aula 15) |

> Pesos sugeridos. Ajuste conforme o regimento da UniFAAT e o plano de ensino aprovado.

## Regras gerais dos TFs

- **Prazo:** 1 semana após a aula (até 23h59 do dia anterior à aula seguinte).
- **Atraso:** aceito até 1 semana, com desconto de 30%. Depois disso, nota zero.
- **Formato:** PR neste repositório com **apenas** `entregas/aula-XX/SEU-RA/entrega.md`.
- **Nota mínima de cada TF para considerá-lo entregue:** 60% dos critérios.
- **Plágio:** portfólios ou specs copiados de colegas zeram o TF de ambos. Trabalhos em grupo são permitidos apenas quando o TF disser, e cada aluno entrega o seu PR.
- **Uso de IA:** obrigatório nesta disciplina (Kiro), **com revisão**. Todo TF tem uma seção "Uso de IA" em que o aluno declara o que a IA gerou e o que ele mudou. Spec aceita sem revisão, ou que o aluno não sabe explicar, é tratada como não entregue.

## Projeto final (40%)

O projeto final é a spec da **Operação Prato Cheio** construída ao longo do semestre, em três entregas:

| Entrega | Aula | Conteúdo | Peso no projeto |
|---|:---:|---|:---:|
| **1 — Spec** | 08 | Contexto, requisitos funcionais e não funcionais, restrições, ADRs, diagramas C4, `tasks.md` e protótipo inicial | 35% |
| **2 — Harness** | 13 | Critérios de aceite em Gherkin, checklist arquitetural, hook de validação, testes de contrato, teste de carga e cenários de segurança | 30% |
| **3 — Validação e banca** | 15 | Execução do harness contra o protótipo, relatório de conformidade spec × implementação, apresentação | 35% |

### Critérios da banca (Entrega 3)

| Critério | Peso |
|---|:---:|
| Clareza do problema: o squad mostra que entendeu o problema antes da solução | 15% |
| Qualidade da spec: requisitos testáveis, restrições e rastreabilidade | 20% |
| Decisões arquiteturais: ADRs com alternativas e consequências reais | 25% |
| Harness: cobertura dos requisitos e resultado da execução | 20% |
| Apresentação e arguição: o aluno sabe justificar cada decisão | 20% |
