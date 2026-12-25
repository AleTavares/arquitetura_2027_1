# Relatório de Trabalho de Fixação — Aula 01

| Campo | Informação |
|---|---|
| **Instituição** | Centro Universitário UniFAAT |
| **Curso** | Análise e Desenvolvimento de Sistemas — 1º semestre |
| **Disciplina** | Arquitetura de Solução |
| **Professor** | Alexandre Tavares |
| **Período** | 2027-1 |
| **Aula** | 01 de 15 — Resolução de problemas complexos e Spec-Driven Development |
| **Módulo** | Módulo 0 — Pensar antes de construir |
| **Atividade** | TF 01 — Do caos à primeira spec |
| **Modalidade** | Individual, extraclasse (com base em dinâmica em grupo realizada em sala) |
| **Prazo** | 1 semana após a aula (até 23h59 do dia anterior à aula seguinte) |

## 1. Contexto

A disciplina é conduzida por meio de um estudo de caso contínuo: a arquitetura de uma solução para um banco de alimentos fictício de Atibaia (Rede Prato Cheio), que hoje opera com grupo de WhatsApp, planilha compartilhada e cadastro em papel, e sofre com desperdício de alimentos, distribuição desigual, falta de dados para prestação de contas e exposição de dados pessoais. A metodologia central é o *Spec-Driven Development* com apoio de IA (ferramenta Kiro): o aluno especifica, decide e valida, e a IA atua como copiloto revisado.

## 2. Objetivo do TF

Desenvolver no aluno a capacidade de **analisar um problema complexo antes de propor uma solução** e de **registrar esse entendimento numa especificação estruturada**, revisando criticamente o conteúdo gerado por IA. A atividade demonstra, na prática, como as técnicas de resolução de problemas fornecem o conteúdo da especificação e como a especificação torna esse conteúdo rastreável e verificável.

## 3. Competências e habilidades desenvolvidas

- Distinguir problemas complicados de problemas complexos e reconhecer quando uma "solução" foi apresentada no lugar do problema.
- Aplicar 5 Porquês, árvore de problemas, pensamento por primeiros princípios e decomposição funcional.
- Separar fatos, suposições e perguntas em aberto; formular perguntas a um cliente.
- Redigir requisitos com histórias de usuário e critérios de aceitação testáveis (notação EARS).
- Revisar criticamente conteúdo gerado por IA, identificando suposições não fundamentadas.
- Utilizar Git/GitHub e uma ferramenta de desenvolvimento assistido por IA (Kiro).

## 4. Descrição da atividade

O aluno cria seu repositório público de portfólio e, a partir do estudo de caso, elabora uma análise do problema contendo: problema central, 5 Porquês para quatro incidentes, árvore de problemas em diagrama, premissas questionadas por primeiros princípios, decomposição funcional em três níveis e lista de perguntas ao cliente. Com base nessa análise, escreve o documento de contexto do produto (*steering*) e gera, no Kiro, o primeiro documento de requisitos, que revisa item a item, registrando a decisão tomada sobre cada requisito. Por fim, compara o resultado com um pedido vago feito à mesma IA (experimento *vibe* × *spec*) e reflete sobre a complementaridade das duas práticas.

## 5. Entrega esperada

| Artefato | Local |
|---|---|
| Repositório público com README, `.gitignore` e estrutura de pastas | GitHub do aluno |
| `aula-01/analise-problema.md` (6 seções) | Portfólio |
| `.kiro/steering/product.md` | Portfólio |
| `.kiro/specs/prato-cheio/requirements.md` revisado | Portfólio |
| `aula-01/revisao-requisitos.md` e `aula-01/experimento-vibe-spec.md` | Portfólio |
| Arquivo `entrega.md` com links, causas raiz, números da revisão e reflexão, enviado por Pull Request | Repositório da disciplina |

## 6. Critérios de avaliação

| Critério | Peso |
|---|:---:|
| Estrutura do portfólio | 10% |
| Análise do problema | 30% |
| Documento de produto (`product.md`) | 15% |
| Spec e revisão | 30% |
| Experimento e reflexão | 15% |

A nota da atividade vai de 0 a 10, pela soma dos critérios. Não há nota mínima.

## 7. Recursos necessários

Computador com Git e Kiro (plano gratuito) ou, na falta deste, qualquer editor de texto e assistente de IA (plano B descrito no material); conta GitHub. Os computadores do laboratório da faculdade atendem à atividade. Não há custo para o aluno.

## 8. Relação com o projeto final

O `product.md` e o `requirements.md` iniciados nesta aula são a base da spec do projeto final. Eles serão refinados nas aulas seguintes, receberão design, decisões arquiteturais (ADRs) e tarefas, e na Aula 15 a prova prática verificará se cada requisito é rastreável até uma causa raiz identificada nesta análise.
