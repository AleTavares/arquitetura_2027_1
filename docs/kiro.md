# Guia do Kiro para a disciplina

O **Kiro** é um ambiente de desenvolvimento (IDE) com agente de IA, baseado no VS Code. O que ele tem de especial para esta disciplina é o **modo Spec**: em vez de pedir código direto para a IA, você conduz um fluxo **Requisitos → Design → Tarefas**, e cada etapa vira um arquivo Markdown que você revisa e aprova antes da próxima.

> Documentação oficial: <https://kiro.dev/docs/>. As telas e os nomes de botões mudam com frequência. Se algo deste guia não bater com a sua versão, a documentação oficial vale.

---

## 1. Instalação

| Sistema | Requisito | Como instalar |
|---|---|---|
| Windows 10/11 (x64 ou ARM64) | — | Baixe em <https://kiro.dev/downloads/> o **User Installer** (não pede administrador) e execute |
| macOS (Intel ou Apple Silicon) | — | Baixe o `.dmg`, arraste o Kiro para **Aplicativos** |
| Linux (Ubuntu 24+, Debian 13+, Fedora 40+, Mint 22+, Arch) | x86_64 ou ARM64 | Baixe o pacote `.deb`/`.rpm` ou o `.tar.gz` na página de downloads |

Nos computadores do laboratório da faculdade o Kiro já está instalado: basta fazer login com a sua conta.

## 2. Login e plano gratuito

Na primeira abertura o Kiro pede login e abre o navegador. Use **GitHub** (recomendado: é a mesma conta do portfólio), **Google** ou **AWS Builder ID**.

- O plano **Kiro Free** é gratuito e tem um número **limitado de créditos por mês** (em dezembro de 2026, 50 créditos/mês). Gerar requisitos, design, tarefas e executar tarefas consome créditos.
- Verifique se há oferta para estudantes em <https://kiro.dev/students/>.
- **Economize créditos:** escreva um bom pedido inicial (é para isso que serve a Aula 01!), edite os arquivos da spec à mão quando a mudança for pequena e só peça à IA o que exige raciocínio.

## 3. Conceitos que vamos usar

| Conceito | Onde fica | Para que serve | Aula |
|---|---|---|:---:|
| **Chat (vibe)** | Painel de chat | Pedir algo direto, sem plano. Rápido, mas a IA preenche as lacunas com suposições | 01 |
| **Spec** | `.kiro/specs/<nome>/` | Fluxo estruturado: `requirements.md` → `design.md` → `tasks.md`, com aprovação em cada etapa | 01 em diante |
| **Steering** | `.kiro/steering/` | Contexto permanente do projeto que o Kiro lê sempre: `product.md`, `tech.md`, `structure.md` | 01 e 03 |
| **Hooks** | `.kiro/hooks/` | Ações automáticas disparadas por eventos (salvar arquivo, terminar uma tarefa…) | 09 |

### 3.1 Spec

Para criar: no painel do Kiro, clique no **`+`** da seção **Specs** (ou escolha **Spec** no chat), escolha **Feature** e descreva o problema. Nesta disciplina usamos o fluxo **Requirements-First**: primeiro os requisitos, depois o design, depois as tarefas.

Os requisitos são escritos como **histórias de usuário** com **critérios de aceitação** na notação **EARS** (*Easy Approach to Requirements Syntax*):

```markdown
### Requisito 1: Registro de doação

**User Story:** Como voluntário de recebimento, eu quero registrar uma doação
no momento em que ela chega, para que a coordenação saiba o que entrou no galpão.

#### Critérios de Aceitação

1. WHEN um voluntário registrar uma doação com itens perecíveis
   THE SYSTEM SHALL exigir a data de validade de cada item perecível
2. WHEN uma doação perecível for registrada fora do horário de expediente
   THE SYSTEM SHALL notificar o coordenador de plantão
```

> O Kiro costuma gerar a spec em inglês ou misturando idiomas. Peça explicitamente **"escreva a spec em português do Brasil"**. As palavras-chave EARS (`WHEN`, `THE SYSTEM SHALL`) podem ficar em inglês ou ser traduzidas (`QUANDO … O SISTEMA DEVE`); escolha uma forma e mantenha.

### 3.2 Steering

Arquivos Markdown em `.kiro/steering/` que o Kiro inclui como contexto. O comando **Generate Steering Docs** cria `product.md`, `tech.md` e `structure.md` a partir do projeto. Nesta disciplina, o `product.md` é escrito **por você** na Aula 01, a partir da análise do problema: é a forma de garantir que a IA trabalhe sobre o problema certo.

O cabeçalho opcional controla quando o arquivo entra no contexto:

```markdown
---
inclusion: always
---
```

(`always` é o padrão; também existem `fileMatch`, `manual` e `auto`.)

## 4. Regras da disciplina para uso do Kiro

1. **A IA é o rascunho, você é o editor.** Leia cada linha que o Kiro gerou antes de aprovar uma etapa.
2. **Marque o que a IA inventou.** Todo requisito que não veio do problema (do relato da ONG, das entrevistas, da sua análise) é uma suposição. Ou vira pergunta para o stakeholder, ou sai da spec.
3. **Não avance etapa com dúvida aberta.** Se o `requirements.md` tem algo que você não sabe explicar, não gere o design.
4. **Declare o uso** na seção "Uso de IA" de cada `entrega.md`.
5. **Nada de dados reais.** Não cole no Kiro CPF, telefone ou endereço de pessoas reais.

## 5. Plano B: sem Kiro

A spec é só Markdown. Se o Kiro estiver indisponível (sem créditos, sem internet, computador incompatível):

- Crie as pastas e os arquivos à mão (`.kiro/steering/product.md`, `.kiro/specs/prato-cheio/requirements.md`) em qualquer editor (VS Code, inclusive no navegador em <https://github.dev>).
- Use qualquer assistente de IA de chat como copiloto, colando o seu `product.md` no início da conversa e pedindo o mesmo formato (histórias de usuário + critérios EARS).
- O que é avaliado é a **qualidade da spec e da sua revisão**, não a ferramenta. Registre no `entrega.md` que usou o plano B.

## 6. Problemas comuns

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| Login abre o navegador e não volta ao Kiro | Navegador bloqueou o redirecionamento | Copie o código/URL mostrado no Kiro e cole no navegador; tente outro navegador |
| "Out of credits" / créditos esgotados | Plano gratuito no limite do mês | Use o plano B até a renovação; edite à mão o que for simples |
| A spec saiu em inglês | Pedido sem idioma | Peça "reescreva em português do Brasil" ou edite à mão |
| A pasta `.kiro/` não aparece no GitHub | Ela foi criada, mas não foi adicionada ao commit | `git add .kiro/` e faça commit |
| O Kiro não lê o `product.md` | Arquivo fora de `.kiro/steering/` ou cabeçalho com linha em branco antes do `---` | Confira o caminho e que o `---` é a primeira linha |
