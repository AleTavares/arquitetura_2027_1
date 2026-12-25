# Portfólio do aluno: `unifaat_arquitetura_portifolio`

Cada aluno cria **um** repositório público no próprio GitHub chamado exatamente **`unifaat_arquitetura_portifolio`**. Ele guarda a spec da Operação Prato Cheio, as análises, os ADRs, os diagramas e o protótipo. É o que o professor avalia na prova prática (Aula 15).

O portfólio é também um **projeto do Kiro**: você abre a pasta dele no Kiro, e o Kiro guarda as specs e os *steering files* dentro de `.kiro/`.

## Criação (Aula 01)

```bash
# no GitHub: New repository → nome: unifaat_arquitetura_portifolio → Public → Add README
git clone https://github.com/SEU-USUARIO/unifaat_arquitetura_portifolio.git
cd unifaat_arquitetura_portifolio
```

## Estrutura obrigatória

```
unifaat_arquitetura_portifolio/
├── README.md                    # Quem é você, índice das aulas, status de cada entrega
├── .gitignore
├── .kiro/
│   ├── steering/                # Contexto permanente do projeto para o Kiro
│   │   ├── product.md           # Aula 01: o problema, os usuários, o que é sucesso
│   │   ├── tech.md              # Aula 03: tecnologias e restrições técnicas
│   │   └── structure.md         # Aula 03: organização do projeto
│   ├── specs/
│   │   └── prato-cheio/         # A spec do semestre
│   │       ├── requirements.md  # Aula 01 em diante
│   │       ├── design.md        # Aula 04 em diante
│   │       └── tasks.md         # Aula 08 em diante
│   └── hooks/                   # Aula 09: validações automáticas (hooks do Kiro)
├── docs/
│   ├── adr/                     # ADR-001, ADR-002, … (Aula 05 em diante)
│   └── img/                     # Diagramas e prints de evidência
├── aula-01/
│   ├── README.md                # O que foi feito, decisões, evidências
│   └── ...                      # análises e artefatos da aula
├── ...
├── aula-15/
├── harness/                     # Aula 09 em diante: cenários, checklist, cobertura
└── prototipo/                   # Código gerado a partir de tasks.md (Aula 08 em diante)
```

### Regras

1. **Uma pasta por aula** (`aula-01` … `aula-15`), sempre com um `README.md` contendo: objetivo, o que foi feito, evidências e o que aprendeu.
2. A **spec é viva**: `requirements.md`, `design.md` e `tasks.md` são atualizados ao longo do semestre, nunca copiados para uma pasta nova. O histórico do Git mostra a evolução.
3. Trabalhe em branch `feature/aula-XX-descricao` e faça merge na `main` antes de entregar.
4. Commits pequenos e descritivos (`docs(aula-01): árvore de problemas da Prato Cheio`).
5. **Proibido** versionar dados pessoais reais, tokens ou senhas. Os dados da Prato Cheio são fictícios: invente nomes, nunca use CPF real.

### `.gitignore` mínimo

```gitignore
# Segredos
.env
*.pem
*.key

# Python / Node (protótipo)
__pycache__/
.venv/
node_modules/
*.db

# SO
.DS_Store
Thumbs.db
```
