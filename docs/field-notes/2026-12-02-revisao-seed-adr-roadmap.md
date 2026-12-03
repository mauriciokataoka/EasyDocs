# Revisão independente do seed: branch `feat/seed-adr-roadmap`

- Data: 2026-12-02. Revisor: agente independente (Claude Sonnet 5.5). Só revisão; código e docs revisados não foram alterados.
- Alvo: `git diff main...HEAD` (commit `8d37d5c`), foco em `seed/` ([ADR 0019](../adr/0019-seed-prd-compilado-roadmap-por-item.md)).
- Ambiente: Windows 11, Git Bash, Node v24.15.0, git 2.54.0, `core.autocrlf=true` no sistema. Ensaios em diretórios temporários, remotos bare locais, `GH_HOST=invalido.test`; nenhum push, tag ou `gh` contra o GitHub.
- **Veredito: reprovado.** Há quatro achados P1.

## Aprovado
- `npm run check` na branch: status 0. Ressalva: nos testes do viewer, 1 passou e 6 foram pulados (fixture `docs(example)` ausente neste clone).
- Scaffold de projeto vazio (pasta com espaço no nome), passos 1 a 9 do `SCAFFOLD.md` executados por script com conteúdo mínimo: `check` ok, dois commits, hooks `100755`, arquivos em LF.
- Pre-commit: primeiro item encerrado é arquivado no mesmo commit (`git commit` e `git commit -a`); stage parcial de um item é bloqueado.
- CRLF em ADR e item: `views` e `check` passam.
- Release com tag recusada pelo remoto e sem `gh` no `PATH`: branch sobe, aviso de tag pendente, status 0.
- Reserva simultânea em dois worktrees do mesmo repositório: R-005 e R-006.

## Base das reproduções
`P` = cópia de `seed/` com o scaffold feito. "Remoto" = `git init --bare -b main r.git`, `git remote add origin ../r.git`, `git push -u origin main`.

## P1

### P1-1 Release publica tag fora da `main`
- Reprodução: com remoto, outro clone envia um commit; no primeiro, commit `feat: a` e `node scripts/release.mjs`. O push é rejeitado (`fetch first`) com stack trace, e ficam o commit `chore(release)` e a tag local. Depois `git pull --rebase` e novo release: "tag pendente v0.1.0 publicada". No remoto, `git branch --contains v0.1.0` é vazio e a `main` continua sem o release e sem o `feat` (nada mais é enviado: "sem release").
- Mesma causa com `--no-push` seguido de `release.mjs`: a tag sobe e a `main` fica `ahead 2`.
- Causa: o laço de pendentes de `release.mjs` não confere se o commit está em `origin/main` nem se a tag local aponta para o commit listado.
- Correção: buscar `origin` antes de qualquer escrita e abortar se atrás; push rejeitado desfaz ou deixa estado retomável com mensagem; publicar pendente só se o commit for ancestral de `origin/main` e a tag local apontar para ele; enviar a branch pendente. Teste de regressão com remoto adiantado.

### P1-2 Clone raso repete versão e regride o CHANGELOG
- Reprodução: remoto com releases v0.1.0 e v0.2.0 e um commit `docs:`; `git clone --depth 1 file://…/r.git s` (sem tags locais); commit `fix: c`; `node scripts/release.mjs`.
- Resultado: cria **v0.1.0 (patch)**, envia a `main` com `## [0.1.0]` duplicado acima de `## [0.2.0]`; só a tag é recusada, com a mensagem enganosa de que outra máquina a publicará. Com `package.json`, a versão regrediria pelo mesmo caminho (não ensaiado).
- Correção: `git fetch --tags` (e `--unshallow` quando raso) antes de calcular; abortar se a versão calculada não for maior que o topo do CHANGELOG ou se a tag já existir no remoto. O laço de pendentes também não deve recriar localmente uma tag que já existe no remoto apontando para outro commit.

### P1-3 `new.mjs` depende do estado do diretório local
- Reprodução: com remoto, `git checkout -b feat/x`, criar `src/a.js` com tag (ainda sem `scripts/test.mjs`), `node scripts/new.mjs item "Durante WIP"`.
- Resultado: o `git push` feito a partir da raiz aciona o `pre-push`, que roda o `check` na árvore **local em andamento**, não no commit de reserva. Reserva abortada com stack trace. Vale para teste vermelho (TDD), documento gerado desatualizado etc. Também roda toda a suíte do projeto a cada tentativa.
- Correção: o commit de reserva (só `docs/`) é validado no worktree temporário e enviado sem o `check` da árvore local (por exemplo, push a partir do worktree com URL absoluta do remoto, ou variável que o hook reconheça); erro de hook vira mensagem clara. Teste com branch cujo `check` falha.

### P1-4 `release.mjs` quebra no Windows quando há `package.json` com script `check`
- Reprodução: `package.json` com `"scripts":{"check":"node scripts/check.mjs"}`, commit `feat`, `node scripts/release.mjs`.
- Resultado: `Error: spawnSync npm ENOENT`. O defeito já existe na `main`, mas a ADR 0019 e o `AGENTS.md` prometem o mesmo comando em todos os ambientes. O `npm run release` do próprio EasyDocs usa este script e tem `scripts.check` (não executado no repositório).
- Correção: no Windows chamar `npm` via shell (`npm.cmd` com `shell: true`) ou executar `process.env.npm_execpath`; teste com `package.json`.

## P2

### P2-1 Remoto vazio
`git remote add origin` para bare vazio e `new.mjs item "Novo"`: stack trace `couldn't find remote ref main`. É o estado logo após definir o remoto (R-002 do scaffold) antes do primeiro push. Corrigir: tratar como primeiro push ou orientar `git push -u origin main`, sem stack trace; o mesmo para `main` protegida (`[remote rejected]`, só por leitura do código).

### P2-2 Release sem remoto
Projeto recém-criado (o scaffold permite adiar o remoto): o release commita e cria a tag, depois estoura em `git push origin HEAD`; repetir diz "sem release". Corrigir: sem `origin`, comportar-se como `--no-push` e dizer isso; teste.

### P2-3 O fluxo prescrito de branch gera conflito em arquivo gerado
Branch `feat/x` muda o estado de R-004 e commita; `new.mjs item "Quinto"`; `git merge origin/main` como instruído: `CONFLICT (content) docs/ROADMAP.md`. Nem `AGENTS.md` nem o script dizem como resolver. Além disso, a mensagem padrão desse merge não segue a regra `chore(merge):`, e depois dele há commit de merge no histórico. Corrigir: documentar (ou automatizar com merge driver) "resolver fontes, rodar `views.mjs`, `git add`"; indicar `git merge origin/main -m "chore(merge): main"`.

### P2-4 `new.mjs` na `main` com árvore suja
Alterar R-001, rodar `views.mjs` sem commitar, `new.mjs item "Sujo"`: reserva ok, o `--ff-only` falha em silêncio e a saída manda "traga para a sua branch: git merge origin/main" estando na `main`; o comando aborta (`local changes … docs/ROADMAP.md would be overwritten`). Corrigir: detectar e explicar (commitar ou stash antes); mesmo cuidado com `main` divergente.

### P2-5 Concorrência: reservas perdidas
Oito clones rodando `new.mjs item` ao mesmo tempo: 5 reservaram (R-005 a R-009), 3 terminaram com "não consegui reservar o número depois de 5 tentativas". Sem espera entre tentativas. Corrigir: espera aleatória crescente e mais tentativas; teste concorrente real (o atual é sequencial).

### P2-6 Worktree temporário vaza
Item com estado inválido em `origin/main`, `new.mjs item "Z"`: `die()` chama `process.exit` dentro do `try`, o `finally` não roda; `git worktree list` mostra `…/Temp/new-XXXX (detached HEAD)`. Corrigir: lançar exceção e sair depois da limpeza. (O resíduo do ensaio foi removido.)

### P2-7 Pre-commit com `git commit -- <arquivo>` deixa o índice invertido
Marcar R-001 concluído e `git commit -m x -- docs/roadmap/R-001-…md`: o commit arquiva, mas depois `git status` mostra `MM docs/ROADMAP.md`, `RD history → roadmap` e o arquivado como não rastreado, isto é, o índice guarda a reversão. O commit seguinte, de outro arquivo, é bloqueado pelo hook. Corrigir: detectar commit parcial (`GIT_INDEX_FILE` temporário) e recusar quando houver fontes, com instrução; teste do hook (não há nenhum).

Relacionado (leitura do código): o hook bloqueia se existir item ou ADR não rastreado de **outro** agente na mesma árvore, e manda `git add`, contra "cada agente commita somente a própria edição".

### P2-8 Arquivos fora do padrão e nomes com espaço passam no `check`
- `docs/roadmap/R-012.md` e `r-013-min.md` com `Estado: xxx`, e `docs/adr/2-curta.md` com status inválido: ignorados por `views`, fora dos índices, `check` ok.
- `R-011-com espaco.md`: gera `[abrir](roadmap/R-011-com espaco.md)`, link Markdown inválido, e o `check` não o detecta.
- Corrigir: reprovar qualquer `.md` nessas pastas (exceto `INDEX.md` e `0000-`) fora do padrão de nome, ou codificar o destino (`%20` ou `<…>`).

### P2-9 Contradição no `seed/AGENTS.md` sobre I0
I0 manda registrar artefato, termo, doc ou pasta nova "como ADR com justificativa". A seção ADRs diz que ADR registra somente decisão do produto, que regra de fluxo mora apenas no `AGENTS.md`, e que domínio fora dos três "conta como I0" (que exigiria ADR). Uma mudança de processo não tem registro possível. Corrigir a redação de I0 (exige aprovação do dono, I2 no projeto derivado).

## P3
- Item só com `Estado` (sem Versão, Objetivo, Escopo, Validação) passa no `check`, embora o `AGENTS.md` os declare obrigatórios; o mesmo vale, por leitura, para as seções de ADR além do Resumo. `new.mjs` cria o item com Versão e seções vazias. Corrigir validando ou ajustando o texto.
- BOM UTF-8 num item (comum no PowerShell 5.1): o título no índice vira o nome do arquivo, sem erro. Remover o BOM em `ler`.
- Resumo com âncora local `[x](#contexto)`: o PRD é gerado com âncora inexistente e o `check` reprova o gerado. Reescrever também âncoras puras.
- Falhas de git em `new.mjs` e `release.mjs` saem como stack trace do Node.

## Não executado
- macOS e nuvem Linux; bit executável fora do Windows.
- Caminho de sucesso e de falha parcial da publicação de tag pela API (`gh api`) contra GitHub real.
- Scaffold conduzido por um modelo lendo o `SCAFFOLD.md` (aqui foi roteirizado).
- `main` protegida, `package-lock.json`/`packages/*` no release, `tags.mjs` além dos testes existentes.
- Viewer (6 testes pulados por falta de fixture).
