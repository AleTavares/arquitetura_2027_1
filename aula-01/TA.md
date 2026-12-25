# TA — Aula 01: Resolução de problemas complexos e Spec-Driven Development

> **Trabalho Anterior à aula.** Leia o texto, depois responda às 5 questões no AVA. Tempo estimado: 1h30.

## Objetivos da leitura

- Diferenciar um problema **complicado** de um problema **complexo**.
- Conhecer quatro ferramentas de decomposição: **Primeiros Princípios**, **5 Porquês**, **decomposição funcional** e **árvore de problemas**.
- Entender por que requisitos incompletos são a regra e como agir sob ambiguidade.
- Saber o que é **Spec-Driven Development** e quais arquivos uma spec do Kiro tem.
- Explicar **como a resolução de problemas e a spec se complementam**.

---

## 1. O problema que vamos resolver

A **Rede Prato Cheio** é uma ONG de Atibaia que funciona como banco de alimentos. Ela recolhe o que sobra em 3 supermercados, 25 bancas de feira e produtores rurais da região e distribui para 600 famílias cadastradas e 12 entidades (creches, asilos e casas de acolhimento). Tudo é feito por 40 voluntários.

![Cenário atual da Prato Cheio](img/cenario-atual.svg)

*Figura 1 — A operação atual: doações avisadas no WhatsApp, controle numa planilha com três versões e cadastro num caderno.*

Na última Campanha de Natal, três coisas deram errado:

1. **Desperdício.** 300 kg de perecíveis estragaram no galpão. Chegaram numa sexta-feira à noite e só foram encontrados na segunda.
2. **Distribuição desigual.** Algumas famílias receberam três cestas na mesma semana; outras não receberam nenhuma.
3. **Prestação de contas.** A Secretaria de Assistência Social pediu os números do ano para renovar o convênio. A ONG não conseguiu dizer quantas famílias atendeu, nem quantos quilos distribuiu.

E um risco que ninguém tinha percebido: a planilha com nome, CPF, renda e endereço das famílias estava compartilhada como "qualquer pessoa com o link pode ver".

A presidente, Dona Cida, procurou a faculdade com um pedido direto: **"Precisamos de um aplicativo."**

Repare que ela trouxe uma **solução**, não um problema. Talvez um aplicativo seja mesmo parte da resposta. Talvez não: muitos voluntários são idosos, o galpão não tem internet estável e os produtores rurais mal usam e-mail. Se o squad começar desenhando telas, corre o risco de construir muito bem a coisa errada. Esta aula é sobre o que vem **antes** de desenhar qualquer coisa.

## 2. Problemas complicados e problemas complexos

Nem todo problema difícil é do mesmo tipo. O modelo **Cynefin**, proposto por Dave Snowden, separa os problemas pela relação entre causa e efeito:

![Cynefin simplificado](img/cynefin.svg)

*Figura 2 — Quatro tipos de problema e a forma de agir em cada um.*

| Tipo | Causa e efeito | Como agir | Exemplo |
|---|---|---|---|
| **Claro** | Óbvios para qualquer pessoa | Seguir o procedimento | Redefinir a senha de um voluntário |
| **Complicado** | Conhecidos por especialistas; exigem análise | Analisar, chamar quem sabe, aplicar boa prática | Calcular a rota mais curta para 12 coletas |
| **Complexo** | Só ficam claros **depois**, olhando para trás | Experimentar em pequena escala, observar, ajustar | Fazer a Prato Cheio parar de desperdiçar comida |
| **Caótico** | Não há tempo para entender | Agir para estabilizar, entender depois | O galpão alagou com as doações dentro |

Um problema **complicado** tem muitas partes, mas é decomponível e previsível: um especialista sabe a resposta, ou sabe como chegar nela. Montar um motor de avião é complicado.

Um problema **complexo** tem partes **interdependentes** que mudam umas às outras, gente com interesses diferentes e **comportamento emergente**: o sistema faz coisas que nenhuma parte isolada faz. Não há uma resposta certa à espera de ser descoberta; há respostas melhores ou piores, e você só descobre qual é qual experimentando. Criar um filho é complexo.

Na Prato Cheio, se o squad criar um aplicativo de cadastro, os voluntários vão mudar o jeito de trabalhar, os supermercados podem passar a doar mais (ou menos), as famílias vão se comportar diferente. A intervenção muda o problema. Isso é o sinal clássico de complexidade.

Os pesquisadores Horst Rittel e Melvin Webber chamaram problemas assim de **problemas perversos** (*wicked problems*), em 1973. Algumas características que eles descreveram:

- Não existe formulação definitiva: **entender o problema e propor a solução acontecem juntos**.
- Não existe ponto final óbvio: você para quando o resultado é "bom o suficiente" ou quando o recurso acaba.
- As soluções não são certas ou erradas, são **melhores ou piores** para cada envolvido.
- Cada solução implantada tem consequências que não dá para desfazer por completo.

Na computação, exemplos típicos de problemas complexos são "construir um sistema de pagamentos", "migrar um sistema antigo para microsserviços" e "escalar para 10 milhões de usuários". A parte técnica de cada um é complicada; o todo, com pessoas, negócio e prazos, é complexo.

> **Consequência prática:** em problemas complexos não basta pensar muito no começo. É preciso um método que **registre o que se sabe**, **separe o que é suposição** e permita **testar e corrigir** em ciclos curtos. Guarde essa ideia: ela é a ponte para o Spec-Driven Development.

## 3. Quatro ferramentas para decompor problemas

### 3.1 Pensamento por Primeiros Princípios

Pensar por **primeiros princípios** é desmontar um problema até as verdades que não dá para reduzir mais e reconstruir a solução a partir delas, em vez de copiar o que todo mundo faz (raciocínio por analogia).

O exemplo mais citado é o de Elon Musk sobre baterias. O mercado dizia que baterias para carros elétricos eram caras e sempre seriam. Em vez de aceitar o preço do pacote pronto, ele perguntou: *do que uma bateria é feita?* Cobalto, níquel, alumínio, carbono, polímeros, um invólucro. Comprando esses materiais no mercado, o custo era uma fração do preço da bateria pronta. Logo, o problema não era "baterias são caras", era "ninguém montou baterias de um jeito mais barato".

O método tem três passos:

1. **Liste as premissas** que todo mundo está aceitando.
2. **Questione cada uma:** isso é uma lei da física, uma regra de negócio real ou só um costume?
3. **Reconstrua** a partir do que sobrou de verdade.

Na Prato Cheio:

| Premissa aceita | Pergunta | O que sobra de verdade |
|---|---|---|
| "Precisamos de um aplicativo" | Precisamos de um app ou de saber o que chegou e quando vence? | Alguém responsável precisa **saber de cada doação perecível** a tempo de distribuí-la |
| "Os voluntários vão usar o celular" | Todos têm smartphone? O galpão tem internet? | Qualquer solução precisa funcionar para voluntários com pouca familiaridade digital |
| "Precisamos cadastrar tudo sobre as famílias" | Para que serve cada dado? | Só é necessário o dado que serve para **não duplicar** e para **priorizar** o atendimento |

Repare que a última linha também resolve, de quebra, parte do problema de privacidade: dado que você não coleta não vaza. Esse é o tipo de descoberta que só aparece quando se questiona a premissa.

### 3.2 Os 5 Porquês

Técnica criada na Toyota (Taiichi Ohno a popularizou): diante de um problema, pergunte "por quê?" repetidas vezes até chegar a uma **causa raiz**, algo que, se corrigido, impede que o problema volte. Cinco é uma referência, não uma regra: às vezes bastam três, às vezes são sete.

Exemplo, para o desperdício da Campanha de Natal:

1. **Por que 300 kg de perecíveis estragaram?** Porque ficaram no galpão de sexta à noite até segunda.
2. **Por que ficaram lá o fim de semana inteiro?** Porque ninguém foi distribuí-los.
3. **Por que ninguém foi distribuí-los?** Porque a coordenação não sabia que eles tinham chegado.
4. **Por que a coordenação não sabia?** Porque o aviso foi só uma mensagem no WhatsApp, perdida entre 300 outras.
5. **Por que o aviso dependia de uma mensagem no WhatsApp?** Porque **não existe um registro de entrada de doações com responsável e alerta de validade**.

A resposta 5 é uma causa raiz útil: é um **processo** que pode ser mudado. Três cuidados:

- **Pessoas não são causa raiz.** "Porque o voluntário foi descuidado" não resolve nada: o próximo voluntário pode ser descuidado também. Pergunte por que o processo permitiu o descuido.
- **Um problema pode ter várias causas.** Quando um "por quê" tem duas respostas boas, siga as duas: a análise vira uma árvore.
- **Pare quando chegar a algo que você pode mudar.** "Porque o Brasil tem desigualdade" é verdade, mas não é acionável para o squad.

### 3.3 Decomposição funcional

Decompor funcionalmente é quebrar o que um sistema **faz** em funções menores, e cada função em subfunções, até que cada parte seja pequena o bastante para ser entendida, estimada e construída. Use **verbos**: funções são ações.

```
Operar o banco de alimentos
├── Captar doações
│   ├── Cadastrar doadores
│   └── Agendar coletas
├── Receber e armazenar
│   ├── Registrar entrada de doação
│   └── Controlar validade
├── Atender beneficiários
│   ├── Cadastrar famílias
│   └── ...
├── Distribuir
│   └── ...
└── Prestar contas
    └── ...
```

Dois testes para saber se a decomposição está boa:

- **Completude:** as funções filhas, juntas, cobrem tudo o que a função mãe faz?
- **Independência:** dá para explicar cada função sem precisar explicar as outras junto? Quando duas funções estão sempre grudadas, talvez sejam uma só.

A decomposição funcional é o primeiro rascunho da **arquitetura**: no Módulo 1 cada grupo de funções vai virar um módulo ou componente.

### 3.4 Árvore de problemas

A árvore de problemas organiza visualmente um problema em três partes, como uma árvore:

- **Tronco:** o problema central, numa frase.
- **Raízes:** as causas (e, abaixo delas, as causas raiz).
- **Copa:** os efeitos, ou seja, as consequências que as pessoas sentem.

![Árvore de problemas — biblioteca](img/arvore-problemas.svg)

*Figura 3 — Um exemplo fora da narrativa: livros da biblioteca que não voltam no prazo.*

A árvore é útil porque separa o que as pessoas **reclamam** (os efeitos: "a fila de reserva é enorme") do que de fato **causa** o problema. Quem ataca os efeitos (compra mais exemplares) gasta dinheiro e o problema continua. Quem ataca as causas raiz (lembrete automático, bloqueio de novo empréstimo, prazo diferente por tipo de livro) resolve.

E aqui está o primeiro elo com a especificação:

- **causas raiz** viram **requisitos** ("o sistema deve lembrar o aluno dois dias antes do prazo");
- **efeitos** viram **métricas de sucesso** e **critérios de aceite** ("a fila de reservas cai para menos de uma semana").

### 3.5 Quando usar cada uma

| Ferramenta | Pergunta que responde | Melhor momento |
|---|---|---|
| 5 Porquês | Por que isso aconteceu? | Diante de um incidente concreto |
| Árvore de problemas | Qual é o problema central, suas causas e seus efeitos? | Para organizar vários incidentes e queixas |
| Primeiros Princípios | Isso que todos aceitam é mesmo verdade? | Quando a solução parece "óbvia" ou já veio pronta |
| Decomposição funcional | O que a solução precisa fazer, em partes gerenciáveis? | Quando o problema já está entendido e é hora de planejar |

## 4. O papel da ambiguidade

Requisitos incompletos não são falha do cliente: são a **norma**. A Dona Cida conhece a Prato Cheio como ninguém, mas não sabe dizer o que um sistema deve fazer, nem tem obrigação de saber. O trabalho de transformar o que ela sabe em algo construível é do squad.

Como agir sob ambiguidade:

1. **Não pergunte "o que você quer no aplicativo?".** A resposta será uma lista de telas copiadas de outro app. Pergunte sobre o **trabalho** e os **fatos**:
   - "Me conta a última vez que uma doação estragou. O que aconteceu, passo a passo?"
   - "Como vocês sabem hoje que uma família já recebeu a cesta do mês?"
   - "Se daqui a um ano tudo estiver funcionando, o que vai ser diferente?"
2. **Separe fatos de suposições.** Escreva em listas diferentes o que alguém disse (fato), o que você deduziu (inferência) e o que você está chutando (suposição).
3. **Torne as suposições explícitas.** Uma suposição escrita pode ser verificada; uma suposição na cabeça vira bug.
4. **Decida o que dá para decidir e marque o resto.** Uma lista de **perguntas em aberto** é um artefato legítimo e valioso de qualquer spec.

## 5. De problema a especificação: Spec-Driven Development

### 5.1 O que é

**Spec-Driven Development** (desenvolvimento guiado por especificação) é uma forma de construir software em que uma **especificação escrita** (a *spec*) é o artefato central: ela vem antes do código, guia a construção e é usada para verificar o resultado. O fluxo do curso é:

```
Problema → Requisitos → Design → Tarefas → Código → Validação → Feedback → (volta à spec)
```

A spec **não** é um documento burocrático escrito uma vez e esquecido numa pasta. É um **artefato vivo**, versionado junto com o projeto, atualizado sempre que se aprende algo novo. É o **contrato** entre o problema e a solução.

### 5.2 Por que isso ficou importante agora: IA

Assistentes de IA geram código muito rápido. Isso criou um jeito de trabalhar apelidado de *vibe coding*: você descreve o que quer numa frase, a IA gera, você testa, pede ajustes, e assim por diante, sem plano.

Para protótipos descartáveis, funciona. Para problemas complexos, tem um defeito grave: **quando o pedido é ambíguo, a IA não pergunta, ela supõe**. Peça "um aplicativo para um banco de alimentos" e você receberá telas de login, cadastro de produtos com código de barras, carrinho de compras e painel administrativo. Bem feito, rápido e, muito provavelmente, resolvendo o problema errado. As suposições da IA ficam escondidas no código, onde ninguém revisa.

A spec inverte isso: antes do código, a IA ajuda a escrever requisitos e design **em texto**, onde as suposições ficam **visíveis** e o humano pode aprovar, corrigir ou recusar cada uma.

### 5.3 Por que spec-first reduz retrabalho

Estudos clássicos de engenharia de software (Barry Boehm e outros) mostram que um erro custa muito mais para corrigir quanto mais tarde é descoberto: um requisito errado corrigido ainda no papel custa minutos; o mesmo erro descoberto com o sistema em uso custa semanas. Na disciplina, resumimos assim: **decisões tomadas na spec custam centavos; decisões tomadas no código custam dias.**

### 5.4 A spec no Kiro

Nesta disciplina usamos o **Kiro**, um ambiente de desenvolvimento com IA que tem o fluxo de spec embutido. No modo **Spec**, uma funcionalidade vira três arquivos em `.kiro/specs/<nome>/`:

| Arquivo | Conteúdo | Responde |
|---|---|---|
| `requirements.md` | Histórias de usuário com critérios de aceitação | **O quê** e **por quê** |
| `design.md` | Arquitetura, componentes, dados, decisões | **Como** |
| `tasks.md` | Lista de tarefas pequenas e ordenadas, ligadas aos requisitos | **Em que passos** |

Além disso, os arquivos de **steering** em `.kiro/steering/` guardam o contexto permanente do projeto. O mais importante para hoje é o `product.md`: o problema, os usuários e o que significa sucesso. Tudo o que o Kiro gerar vai levar esse contexto em conta.

Os critérios de aceitação são escritos na notação **EARS** (*Easy Approach to Requirements Syntax*), que força frases testáveis:

```
WHEN uma doação com itens perecíveis for registrada
THE SYSTEM SHALL exigir a data de validade de cada item perecível
```

Em português: *QUANDO uma doação com itens perecíveis for registrada, O SISTEMA DEVE exigir a data de validade de cada item perecível.* Um requisito nesse formato dá para testar: ou o sistema exige a validade, ou não exige.

## 6. Como as duas coisas se complementam

Este é o ponto central da aula. Resolução de problemas complexos e Spec-Driven Development não são dois assuntos: são **duas faces do mesmo ciclo**.

![Ponte entre resolução de problemas e spec](img/ponte-problema-spec.svg)

*Figura 4 — A resolução de problemas é o pensamento; a spec é o registro e a execução desse pensamento.*

Em 1945 o matemático George Pólya, no livro *How to Solve It* (A Arte de Resolver Problemas), descreveu quatro etapas para resolver qualquer problema: **entender** o problema, **elaborar um plano**, **executar** o plano e **verificar** o resultado. Compare com as fases de uma spec:

| Pólya | Ferramentas desta aula | Fase da spec | Arquivo no Kiro |
|---|---|---|---|
| Entender o problema | 5 Porquês, árvore de problemas, perguntas | Requisitos | `product.md`, `requirements.md` |
| Elaborar um plano | Primeiros princípios, decomposição funcional | Design | `design.md` |
| Executar o plano | Atacar um subproblema por vez | Tarefas e código | `tasks.md` |
| Verificar o resultado | "Resolvemos a causa ou o sintoma?" | Validação (harness) | critérios de aceite, testes |

E o que cada lado dá ao outro:

| A resolução de problemas dá à spec… | A spec dá à resolução de problemas… |
|---|---|
| O **problema certo**: sem ela, a spec especifica com perfeição a solução errada | **Memória**: a análise sai da cabeça e do quadro branco e vira texto versionado |
| **Causas raiz**, que viram requisitos | **Rastreabilidade**: cada requisito aponta para a causa que ele ataca |
| **Efeitos**, que viram métricas e critérios de aceite | **Verificação**: dá para testar se a causa foi atacada |
| **Premissas questionadas**, que viram restrições e perguntas em aberto | **Visibilidade das suposições**, inclusive as da IA |
| Uma **decomposição** que vira componentes e tarefas | Um **ciclo de feedback**: o que a validação ensina volta para a spec |

Lembre-se do Cynefin: em problemas complexos, o jeito certo de agir é **sondar, perceber e responder**. Cada volta do ciclo de Spec-Driven Development é exatamente isso: a spec registra a hipótese ("se registrarmos a entrada com alerta de validade, o desperdício cai"), a construção é a sonda, a validação é a percepção e a atualização da spec é a resposta. Sem a spec, os ciclos acontecem, mas ninguém lembra o que foi aprendido.

A frase para guardar: **a resolução de problemas decide *qual* problema resolver; a spec garante que ele foi *mesmo* resolvido.**

## 7. Como vamos trabalhar

- Cada aluno mantém um repositório público, **`unifaat_arquitetura_portifolio`**, que também é o projeto do Kiro: as specs ficam em `.kiro/specs/`, as análises e decisões nas pastas das aulas.
- A spec da Prato Cheio começa hoje e cresce o semestre inteiro.
- **A IA é o rascunho; você é o editor.** Em todo trabalho você vai declarar o que a IA gerou e o que você mudou.
- Ao final do semestre, as provas vão perguntar de cada requisito: *de qual causa ele veio?* E de cada decisão: *quais eram as alternativas?*

---

## Questões

**1.** Considere três pedidos que chegaram ao squad: (I) "calcular o peso total de alimentos doados no mês a partir das notas de entrada"; (II) "fazer com que nenhuma família da cidade passe fome"; (III) "redefinir a senha esquecida de uma voluntária no sistema de e-mail da ONG". Segundo o modelo Cynefin, como classificá-los, nessa ordem?

- a) Claro, complexo, claro
- b) Complexo, complicado, caótico
- c) Complicado, complexo, caótico
- d) Claro, caótico, complexo
- e) Complexo, claro, complicado

**2.** Ao aplicar os 5 Porquês a "uma família recebeu três cestas na mesma semana", um grupo chegou às respostas abaixo como causa raiz. Qual delas é a causa raiz **mais útil** para a especificação?

- a) A voluntária que entregou as cestas não prestou atenção.
- b) A família agiu de má-fé ao buscar cestas em três pontos.
- c) O WhatsApp é uma ferramenta ruim.
- d) Há muita pobreza em Atibaia.
- e) Não existe um identificador único de família consultável nos pontos de entrega.

**3.** Dona Cida disse: "precisamos de um aplicativo para os voluntários". Qual atitude representa o pensamento por **primeiros princípios**?

- a) Pesquisar os aplicativos de bancos de alimentos mais baixados, comparar as avaliações e copiar as funcionalidades de maior sucesso.
- b) Começar o protótipo imediatamente para mostrar algo concreto na próxima reunião.
- c) Aceitar o pedido, pois o cliente sempre sabe o que precisa.
- d) Pedir à IA que gere um aplicativo completo, mostrar à Dona Cida e ajustar depois com base no que ela disser.
- e) Perguntar qual necessidade fundamental o aplicativo atenderia e se essa necessidade exige mesmo um aplicativo.

**4.** Numa árvore de problemas, o problema central é "doações perecíveis estragam antes de serem distribuídas". Um dos efeitos é "famílias recebem menos alimentos frescos do que poderiam". Na passagem para a especificação, esse **efeito** deve se transformar principalmente em:

- a) Uma métrica de sucesso ou um critério de aceite.
- b) Uma tarefa do `tasks.md`, para que a equipe de desenvolvimento a execute.
- c) Um componente do design.
- d) Nada: efeitos devem ser descartados, pois só as causas raiz interessam à especificação.
- e) Uma restrição de tecnologia.

**5.** Sobre a relação entre resolução de problemas complexos e Spec-Driven Development, assinale a alternativa correta:

- a) São alternativas: quem escreve uma spec não precisa analisar o problema antes, pois a IA faz essa análise ao gerar os requisitos.
- b) A análise encontra o problema certo; a spec registra esse entendimento, expõe as suposições e permite verificar o resultado.
- c) A resolução de problemas só serve para problemas claros; a spec só serve para problemas caóticos.
- d) A spec deve ser escrita uma única vez, no início, e não pode mudar durante o projeto, para que o entendimento não se perca.
- e) Com IA, o vibe coding torna a spec desnecessária em qualquer tipo de problema.

---

## Referências

- SNOWDEN, D. J.; BOONE, M. E. **A Leader's Framework for Decision Making**. *Harvard Business Review*, nov. 2007. Disponível em: <https://hbr.org/2007/11/a-leaders-framework-for-decision-making>.
- RITTEL, H. W. J.; WEBBER, M. M. **Dilemmas in a General Theory of Planning**. *Policy Sciences*, v. 4, p. 155–169, 1973.
- PÓLYA, G. **A arte de resolver problemas**. Rio de Janeiro: Interciência, 1995. (Original: *How to Solve It*, 1945.)
- OHNO, T. **O Sistema Toyota de Produção: além da produção em larga escala**. Porto Alegre: Bookman, 1997.
- MAVIN, A. et al. **Easy Approach to Requirements Syntax (EARS)**. In: IEEE International Requirements Engineering Conference (RE'09), 2009.
- BÖCKELER, B. **Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl**. martinfowler.com, 2025. Disponível em: <https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html>.
- KIRO. **Documentação: Specs e Steering**. Disponível em: <https://kiro.dev/docs/specs/> e <https://kiro.dev/docs/steering/>.
- BOEHM, B. W. **Software Engineering Economics**. Englewood Cliffs: Prentice-Hall, 1981.
- RICHARDS, M.; FORD, N. **Fundamentos da Arquitetura de Software**. Rio de Janeiro: Alta Books, 2024.
