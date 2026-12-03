# 0022 — Semente entregue já gerada, com init.mjs no lugar do SCAFFOLD

- Status: accepted
- Domínio: product

## Contexto
O `SCAFFOLD.md` pedia a cada agente que escrevesse a estrutura do projeto novo, e agentes de provedores diferentes interpretavam os passos cada um a seu modo. A semente é usada copiando a pasta inteira e renomeando, e o dono informou em 2026-12-02 que ela não precisa mais ser só dois arquivos. Em 2026-12-03 ele aprovou a troca. No mesmo dia, depois de analisar a importação para projetos existentes, decidiu simplificar: a pasta é sempre iniciada do modo padrão e a entrevista é só sobre o projeto.

## Decisão
1. `seed/` é um projeto novo já gerado: `AGENTS.md`, `README.md`, `docs/` (modelo de ADR, ADR 0001 do objetivo em `proposed`, itens iniciais, CHANGELOG, field-notes e documentos gerados), `.gitignore`, `.gitattributes`, `.editorconfig`, `assets/`, hooks e scripts.
2. `SCAFFOLD.md` deixa de existir.
3. `scripts/init.mjs` faz só o que a cópia não leva: garante o repositório em `main`, ativa os hooks e lhes dá permissão de execução, põe o nome da pasta no `README.md` e tira dele o pedido de início, cria o `CLAUDE.md` com a importação, roda o `check` e commita somente os arquivos da semente (mais `LICENSE`, se houver). Num projeto já iniciado, só ativa os hooks.
4. Antes de alterar qualquer coisa, ele para quando: a pasta está dentro de outro repositório; o repositório tem commits em qualquer branch e não é um projeto já iniciado (inclusive um commit feito à mão antes do `init`); a cópia está incompleta; há arquivo que não veio da semente, em qualquer pasta; o git não sabe o autor dos commits; o `CLAUDE.md` tem conteúdo próprio; há um `.git` não vazio que o git não reconhece; ou a pasta ainda tem o nome do modelo (`seed` ou `Nome do projeto`). Arquivos do sistema e de ferramenta local (`.claude/`, `.maestri/`, `.DS_Store`, `Thumbs.db`, `desktop.ini`) não impedem e não entram no commit.
5. Quem inicia é o agente: o usuário pede *Leia o AGENTS.md e inicie o projeto*. Quando a pasta ainda não é um repositório com o `AGENTS.md` commitado, o `AGENTS.md` manda conferir git e Node 18 ou mais novo (se faltar, pedir permissão para instalar; sem ela ou sem conseguir, parar e explicar, sem montar nada à mão), conferir o autor do git (se faltar, perguntar nome e e-mail e, com autorização, gravar na configuração global), rodar o script e entrevistar o dono somente sobre o projeto, pelos itens iniciais do ROADMAP (nome, objetivo e remoto). Não há pergunta sobre ser software: o item do objetivo manda decidir a stack se houver código.
6. O método não prevê instalação dentro de um projeto existente. Quem quiser trazer um projeto em andamento pede ao próprio agente que avalie e adapte, fora do suporte do método.

## Alternativas
- Manter o `SCAFFOLD.md`: continua dependendo da interpretação de cada agente.
- Pacote publicado (`npx`): exige publicar e manter um pacote.
- Importar para dentro de um projeto existente (subpasta, instrução descartável sem `AGENTS.md`, script que gera só os módulos escolhidos e se apaga): analisado e recusado pelo dono por complexidade.
- `CLAUDE.md` dentro de `seed/`: um agente trabalhando no EasyDocs o carregaria e tomaria as regras da semente como suas. Por isso o `init` o cria.

## Consequências
A estrutura do projeto novo é a mesma para qualquer agente e é testada pelo `check` do EasyDocs. Mudar o modelo é editar os arquivos de `seed/` e regenerar os índices. A semente passa a exigir Node para começar. Arquivo novo na semente precisa entrar na lista do `init` (o teste reprova se faltar). Trazer um projeto existente fica sem roteiro e sem garantia do método; a semente copiada para dentro de outro repositório não inicia. O `init.mjs` permanece no projeto: rodado de novo num projeto iniciado, só reativa os hooks, repondo `core.hooksPath=.githooks` mesmo que o dono tenha trocado. Projetos já criados não mudam.

## Revisões

- 2026-12-03 · agente independente (Claude Sonnet 5.5) · **diverge** nos itens 3 e 4 (4 P2, 5 P3) · [parecer](../field-notes/2026-12-03-revisao-semente-gerada.md). Reanálise do autor: a alternativa do revisor foi adotada, com duas paradas a mais (`CLAUDE.md` próprio e pasta chamada `seed`).
- **Mantido pelo autor:** o `init` cria o `CLAUDE.md` seja qual for o agente (o parecer observou que a regra diz "se você usa"): o arquivo só importa o `AGENTS.md` e evita que o resultado dependa de quem rodou.
- 2026-12-03 · mesmo revisor · **ratifica** o texto; achou 1 P2 de código (histórico em outra branch) e 2 P3 · [parecer](../field-notes/2026-12-03-reconferencia-semente-gerada.md). Reanálise do autor: os três corrigidos; o item 4 ficou mais explícito.
- 2026-12-03 · mesmo revisor · **ratifica**; 2 P3 de gatilho improvável · [parecer](../field-notes/2026-12-03-conferencia-final-semente-gerada.md). Reanálise do autor: os dois corrigidos.
- 2026-12-03 · mesmo revisor · decisão simplificada: **diverge** no item 5 (autor do git), ratifica os demais; 2 P2, 5 P3 · [parecer](../field-notes/2026-12-03-revisao-inicio-simplificado.md). Reanálise do autor: adotada a alternativa (agente configura e `init` confere antes de alterar).
- **Mantido pelo autor:** a condição de início não trata a subpasta de um repositório com `AGENTS.md` (instalar em projeto existente está fora do método, e o `init` para sem alterar).
- 2026-12-03 · mesmo revisor · **ratifica** as ADRs 0022 e 0020; 3 P3 · [parecer](../field-notes/2026-12-03-reconferencia-inicio-simplificado.md). Reanálise do autor: corrigidos o nome deduzido pelo git e o lugar da entrevista pendente.
- **Mantido pelo autor:** identidade definida só por `includeIf "gitdir:"` faz o `init` parar (raro; um `git init` à mão resolve).
- 2026-12-03 · mesmo revisor · **ratifica** · [parecer](../field-notes/2026-12-03-ultima-checagem-inicio-simplificado.md)
- 2026-12-03 · revisor externo (Codex Desktop, GPT-6) · **ratifica** · [parecer](../field-notes/2026-12-03-revisao-geral-codex-desktop-gpt-6.md)
- 2026-12-03 · revisor externo (OpenCode, Muse Wonder) · **ratifica** · [parecer](../field-notes/2026-12-03-revisao-geral-opencode-muse-wonder.md)

## Resumo

A semente é um projeto novo já gerado: copia-se a pasta `seed/`, renomeia-se e pede-se ao agente *Leia o AGENTS.md e inicie o projeto*. Ele confere git, Node e o autor dos commits (pede permissão para instalar ou configurar; sem isso, para), roda `scripts/init.mjs` e entrevista o dono só sobre o projeto. O script garante o git em `main`, ativa os hooks, nomeia o `README`, cria o `CLAUDE.md` e commita só os arquivos da semente; para sem alterar nada diante de qualquer coisa alheia. Não há instalação dentro de projeto existente.
