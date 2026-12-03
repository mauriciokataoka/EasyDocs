# Revisão independente da semente gerada (R-021, ADR-0022, `c393d6c`)

- Data: 2026-12-03
- Revisor: Claude Sonnet 5.5, agente independente; só revisão.
- Alvo: branch `feat/semente-gerada`, commit `c393d6c`, comparado a `992793c`.
- Ambiente: Windows 11, Node 24.15.0, git 2.54.0. Ensaios em pastas descartáveis no temporário do sistema, com configuração global do git isolada e remotos `--bare` locais.

## Veredito

- **Código:** o caminho principal funciona (copiar, renomear, `node scripts/init.mjs`). Nenhum P1; 4 P2 e 5 P3. Recomendo corrigir os P2 antes do merge.
- **ADR-0022:** **diverge** nos itens 3 e 4 da Decisão (as correções mudam comportamento). A troca do `SCAFFOLD.md` pela semente gerada está ratificada.

## Verificações

- `npm run check` na raiz: **aprovado** (saída 0; 29/29 dos scripts, entre eles os 6 de `init.test.mjs`; visualizador 1 passou e 6 foram pulados por falta de fixture).
- Aprovado: caminho com espaço, acento e `$&`; `init.defaultBranch=master` sem `.git` prévio (nasce `main`); commit sem identidade git falha e a nova execução conclui; `check` reprovando e nova execução depois da correção; `.env` na raiz faz parar sem alterar; `assets/.env` fica fora do commit pelo `.gitignore`; projeto iniciado, com remoto: depois do primeiro `git push`, `new.mjs adr` reserva em `origin/main`; antes dele, pede o push; `release.mjs` sem commits `feat`/`fix` não publica.
- **Não executado:** macOS, nuvem (a Validação de R-021 os pede), agente real seguindo o `AGENTS.md` (CONFORMANCE), pasta com "dubious ownership", `git` anterior ao 2.28.

## Achados

### P2-1. Repositório que já tem commit: sucesso aparente sem iniciar nada

Reprodução: criar remoto com um commit (ex.: só `LICENSE`, como um repositório novo criado com licença ou README), clonar, copiar o conteúdo de `seed/` por cima e rodar o `init`. Saída 0, "repositório já iniciado; hooks ativados neste clone". Nada é commitado, o `README.md` fica "Nome do projeto", não há `CLAUDE.md`. Um `git add -A` e commit depois grava os hooks como `100644` no Windows (ignorados no macOS e na nuvem). Pela regra 1 do Início da semente, o agente nem chamaria o `init`, pois a pasta já tem commit.

Em um repositório com código e `core.hooksPath` próprio (`.husky`), copiar `scripts/` e `.githooks/` e rodar o `init` troca o `core.hooksPath` para `.githooks`, também com saída 0. A guarda do `SCAFFOLD.md` mandava não alterar nada e perguntar ao dono quando houvesse outro conteúdo.

Sugestão: só tratar como "já iniciado" quando o repositório é um projeto da semente (ex.: `AGENTS.md` e `scripts/init.mjs` rastreados em `HEAD`); senão, parar sem alterar.

### P2-2. `.git` sem commit em `master`: o projeto fica sem `main`

Reprodução: `git init` à mão com `init.defaultBranch=master` (ou clonar um remoto vazio com esse padrão), com a semente na pasta, e rodar o `init`. O primeiro commit vai para `master`; o item 3 da ADR diz que o `init` cria o repositório em `main`. Depois de `git push -u origin master`, `new.mjs item` falha com "o remoto ainda não tem a branch main: envie primeiro (git push -u origin main)", comando que também falha, pois não há `main` local. `release.mjs` aceita `master`.

Sugestão: sem commit algum, `git symbolic-ref HEAD refs/heads/main`; ter teste.

### P2-3. Conteúdo extra dentro das pastas aceitas entra no primeiro commit

Reprodução: antes do `init`, criar `.claude/settings.local.json`, `assets/credenciais.txt`, `docs/senhas.txt`, `scripts/token.key`, `.vscode/extra.json` (valores falsos). Saída 0 e todos são commitados. A guarda olha só os nomes da raiz, e `.claude/` está na lista aceita sem estar protegido pelo `.gitignore`. O `AGENTS.md` manda o push automático em seguida. O `SCAFFOLD.md` parava diante de `.claude/`, `assets/` ou `docs/` preexistentes. O Resumo da ADR ("para ... diante de conteúdo estranho") promete mais do que o código faz.

Sugestão: pôr `.claude/settings.local.json` no `.gitignore` da semente e comparar os arquivos (não só os nomes da raiz) com um manifesto, ou listar ao dono o que não veio da semente; no mínimo, dizer na ADR que a guarda vale só para a raiz.

### P2-4. Cópia sem os arquivos ocultos

- `cp -R seed/* destino/` (sem ocultos): o `init` já criou o repositório e configurou `core.hooksPath` quando falha com um `ENOENT ... chmod` que não diz o que fazer.
- Só sem `.gitignore`, `.gitattributes` e `.editorconfig`: saída 0 e projeto commitado sem proteção de `.env` nem LF.

O `SCAFFOLD.md` criava esses três arquivos se faltassem e parava pedindo a cópia completa quando faltava `.githooks/`. Isso se perdeu.

Sugestão: conferir os arquivos obrigatórios antes de qualquer alteração e pedir a cópia completa.

### P3-1. `init.test.mjs` falha no projeto gerado

No projeto já iniciado, `node --test scripts/init.test.mjs`: 5 de 6 falham, porque o teste copia a raiz inteira, com `.git`, como se fosse a semente. Os outros quatro arquivos de teste passam lá. `node --test` sem argumentos (um `scripts/test.mjs` ou `npm test` comum) descobre o arquivo. Sugestão: pular quando a "semente" já tem `.git`, ou não entregar o teste.

### P3-2. `.git` inválido dentro de outro repositório altera o repositório pai

Com um `.git/` vazio na cópia, dentro de outro repositório: "repositório já iniciado" e o `core.hooksPath` do **pai** passa a `.githooks`. Contraria o item 4. Caso raro. Sugestão: exigir que `rev-parse --show-toplevel` seja a própria pasta.

### P3-3. `CLAUDE.md`

Um `CLAUDE.md` preexistente com regras próprias é mantido e commitado, contra a regra 3 do Início ("SOMENTE a importação"), sem aviso. E o `init` o cria para qualquer agente, enquanto a regra 3 diz "SE você usa" (o SCAFFOLD dizia "se você for o Claude"). Não executado: se um agente que só lê `CLAUDE.md` descobre o `init` na pasta recém-copiada, antes de ele existir.

### P3-4. Lixo do sistema vai para o commit

`Thumbs.db` e `desktop.ini` são aceitos pela guarda e não estão no `.gitignore`.

### P3-5. Perdas menores e texto

- O SCAFFOLD mandava preencher a ADR 0001 com o que o agente já soubesse; a semente traz texto fixo e nada pede isso (R-003 cobre a conversa com o dono).
- O `README.md` da semente não diz como iniciar (só o `AGENTS.md` diz).
- Pasta copiada sem renomear vira "# seed" (R-001 cobre).
- O Resumo da ADR omite que a guarda de conteúdo vale só antes do primeiro commit e só na raiz.

## Fidelidade ao que o dono decidiu

Do dono: semente já gerada (docs prontas, ADR do objetivo em `proposed`, itens iniciais, índices) no lugar do SCAFFOLD; uso copiando e renomeando a pasta; `init.mjs` curto com git, ativação e permissão dos hooks e primeiro commit; `AGENTS.md` manda rodá-lo quando a pasta não tem git; teste que copia, roda `init` e `check`.

Acréscimos do autor, a levar ao dono:

1. Lista exata dos arquivos entregues: `.editorconfig`, `.gitignore`, `README.md`, `assets/.gitkeep`, modelo de ADR, CHANGELOG, field-notes (reproduzem o SCAFFOLD).
2. Branch `main`.
3. `init` põe o nome da pasta no `README.md`.
4. `init` cria o `CLAUDE.md`, para qualquer agente.
5. `init` roda o `check` antes do commit (e regenera os documentos).
6. Pode ser rodado de novo; com commit existente, só ativa os hooks.
7. Recusa dentro de outro repositório; recusa conteúdo estranho na raiz, com lista de nomes aceitos.
8. Condição "repositório **com commit**" no `AGENTS.md` (o dono ouviu "quando a pasta não tem git"), "se ele parar, relate e não contorne", e a ativação dos hooks passa a ser incondicional na regra 2.
9. ADR, item 5 e Consequências: Node obrigatório para começar; arquivo novo na raiz da semente entra na lista do `init`.
10. Mensagem do primeiro commit `docs: inicia o projeto`, um commit só.
11. Emendas nas ADRs 0002 e 0020 (mudam o Resumo e o objetivo publicado no PRD).
12. `AGENTS.md` da raiz: remove o SCAFFOLD do glossário, reescreve a regra 1 do Início (com a frase nova sobre `seed/docs/`) e a linha `seed/` do mapa. São mudanças necessárias e contidas, mas o texto aprovado não as descreve (I2): confirmar com o dono.
13. `README.md`, `index.html` (troca o comando `npx easydocs init`, que não existe neste repositório), CONFORMANCE (C1 e preparo) e `package.json`.

## Alternativa (divergência)

Item 3: o `init` garante `main` quando não há commit, e confere a cópia completa antes de alterar qualquer coisa. Item 4: para sem alterar também em repositório com commit que não seja um projeto da semente; a guarda cobre o conteúdo das pastas, ou a ADR declara o limite. Custo: um manifesto ou lista de arquivos a manter no `init`, alguns testes a mais, e quem quiser aplicar a semente a um repositório existente terá de fazê-lo com decisão explícita do dono.
