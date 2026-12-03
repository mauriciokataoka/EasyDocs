# 0022 — Semente entregue já gerada, com init.mjs no lugar do SCAFFOLD

- Status: accepted
- Domínio: product

## Contexto
O `SCAFFOLD.md` pedia a cada agente que escrevesse a estrutura do projeto novo, e agentes de provedores diferentes interpretavam os passos cada um a seu modo. A semente é usada copiando a pasta inteira e renomeando, e o dono informou em 2026-12-02 que ela não precisa mais ser só dois arquivos. Em 2026-12-03 ele aprovou a troca.

## Decisão
1. `seed/` é um projeto novo já gerado: `AGENTS.md`, `README.md`, `docs/` (modelo de ADR, ADR 0001 do objetivo em `proposed`, itens iniciais, CHANGELOG, field-notes e documentos gerados), `.gitignore`, `.gitattributes`, `.editorconfig`, `assets/`, hooks e scripts.
2. `SCAFFOLD.md` deixa de existir.
3. `scripts/init.mjs` faz só o que a cópia não leva: garante o repositório em `main`, ativa os hooks e lhes dá permissão de execução, põe o nome da pasta no `README.md`, cria o `CLAUDE.md` com a importação, roda o `check` e commita somente os arquivos da semente (mais `LICENSE`, se houver). Num projeto já iniciado, só ativa os hooks.
4. Antes de alterar qualquer coisa, ele para quando: a pasta está dentro de outro repositório; o repositório tem commits em qualquer branch e não é um projeto já iniciado (inclusive um commit feito à mão antes do `init`); a cópia está incompleta; há arquivo que não veio da semente, em qualquer pasta; o `CLAUDE.md` tem conteúdo próprio; há um `.git` não vazio que o git não reconhece; ou a pasta ainda tem o nome do modelo (`seed` ou `Nome do projeto`). Arquivos do sistema e de ferramenta local (`.claude/`, `.maestri/`, `.DS_Store`, `Thumbs.db`, `desktop.ini`) não impedem e não entram no commit.
5. O `AGENTS.md` manda rodá-lo quando a pasta ainda não é um repositório com o `AGENTS.md` commitado.

## Alternativas
- Manter o `SCAFFOLD.md`: continua dependendo da interpretação de cada agente.
- Pacote publicado (`npx`): exige publicar e manter um pacote.
- `CLAUDE.md` dentro de `seed/`: um agente trabalhando no EasyDocs o carregaria e tomaria as regras da semente como suas. Por isso o `init` o cria.

## Consequências
A estrutura do projeto novo é a mesma para qualquer agente e é testada pelo `check` do EasyDocs. Mudar o modelo é editar os arquivos de `seed/` e regenerar os índices. A semente passa a exigir Node para começar. Arquivo novo na semente precisa entrar na lista do `init` (o teste reprova se faltar). Aplicar a semente a um repositório que já existe deixa de ser caminho do `init`: é decisão caso a caso do dono. Projetos já criados não mudam.

## Revisões

- 2026-12-03 · agente independente (Claude Sonnet 5.5) · **diverge** nos itens 3 e 4 (4 P2, 5 P3) · [parecer](../field-notes/2026-12-03-revisao-semente-gerada.md). Reanálise do autor: a alternativa do revisor foi adotada, com duas paradas a mais (`CLAUDE.md` próprio e pasta chamada `seed`).
- **Mantido pelo autor:** o `init` cria o `CLAUDE.md` seja qual for o agente (o parecer observou que a regra diz "se você usa"): o arquivo só importa o `AGENTS.md` e evita que o resultado dependa de quem rodou.
- 2026-12-03 · mesmo revisor · **ratifica** o texto; achou 1 P2 de código (histórico em outra branch) e 2 P3 · [parecer](../field-notes/2026-12-03-reconferencia-semente-gerada.md). Reanálise do autor: os três corrigidos; o item 4 ficou mais explícito.
- 2026-12-03 · mesmo revisor · **ratifica**; 2 P3 de gatilho improvável · [parecer](../field-notes/2026-12-03-conferencia-final-semente-gerada.md). Reanálise do autor: os dois corrigidos.

## Resumo

A semente é um projeto novo já gerado: copia-se a pasta `seed/`, renomeia-se e roda-se `node scripts/init.mjs`, que garante o git em `main`, ativa os hooks, nomeia o `README`, cria o `CLAUDE.md` e commita só os arquivos da semente. Ele para sem alterar nada diante de outro repositório, commits alheios, cópia incompleta, arquivo estranho, `CLAUDE.md` com conteúdo próprio, `.git` irreconhecível ou pasta com o nome do modelo. Não há mais `SCAFFOLD.md`.
