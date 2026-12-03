# Reconferência do seed: branch `feat/seed-adr-roadmap` em `5618ce9`

- Data: 2026-12-02. Revisor: o mesmo agente independente (Claude Sonnet 5.5). Só revisão.
- Alvo: correções do commit `5618ce9` contra a [revisão anterior](2026-12-02-revisao-seed-adr-roadmap.md), e regressões.
- Ambiente: Windows 11, Git Bash, Node v24.15.0, git 2.54.0. Ensaios no scratchpad, remotos bare locais, `GH_HOST=invalido.test`; nada contra o GitHub real.
- **Veredito: reprovado.** Os 4 P1 anteriores estão corrigidos, mas a correção do release introduziu um P1 novo.

## Verificação geral
- `npm run check`: status 0. Scripts do seed: 11 testes aprovados. Viewer: 1 aprovado, 6 pulados (fixture ausente).
- Scaffold de projeto vazio roteirizado: aprovado.

## Achados anteriores
| Achado | Resultado | Evidência |
|---|---|---|
| P1-1 tag fora da `main` | aprovado | remoto adiantado: aborta antes de escrever; após `pull --rebase`, tag contida na `main`. `--no-push` seguido de release: envia branch e tag |
| P1-2 clone raso | aprovado | `--depth 1`: gera v0.2.1, CHANGELOG íntegro |
| P1-3 reserva presa à árvore local | aprovado | branch com `check` falhando: reserva ok |
| P1-4 `npm` no Windows | aprovado | release com `scripts.check` passa do `check` e commita |
| P2-1 remoto vazio | aprovado | mensagem pede `git push -u origin main`; remoto inexistente mostra o erro do git |
| P2-2 release sem remoto | aprovado | release só local, árvore limpa |
| P2-3 conflito em gerado | aprovado (documentado) | roteiro da mensagem resolve; commit `chore(merge): main`; `check` ok |
| P2-4 `main` suja | aprovado, ressalva | `pull --rebase` ainda pode dar conflito em gerado; a mensagem da `main` não repete como resolver |
| P2-5 concorrência | aprovado | 16 clones: 16 reservas; 10 worktrees do mesmo repositório: 10 reservas |
| P2-6 worktree vazado | aprovado | nenhum resíduo |
| P2-7 commit com pathspec | aprovado | recusado no repositório principal e em worktree ligado; `git commit -a` arquiva |
| P2-8 nomes fora do padrão | aprovado | coberto por teste (`2-curta.md`) e leitura de `views.mjs` |
| P2-9 contradição em I0 | aprovado | leitura do `seed/AGENTS.md` |
| P3 | parcial | BOM, âncora e seções de item corrigidos; seções de ADR além de Resumo e `Versão` vazia seguem sem validação |

## Achados restantes

### P1-N1 `git fetch --tags` trava o release para sempre após tag pendente
- Reprodução A: remoto recusa tags; no clone A, commit `feat` e `release.mjs` (aviso de tag pendente). Remover a recusa; clone B roda `release.mjs` ("tag pendente v0.1.0 publicada"). Em A: `git pull --rebase`, commit `fix`, `release.mjs`.
- Reprodução B (equivale à publicação por `gh api`, que cria outro objeto de tag; o `gh` real não foi executado): depois do aviso, criar no bare `git tag -a v0.1.0 main` com outro autor; commit `fix` em A; `release.mjs`.
- Resultado nas duas: `✘ release: não consegui buscar o remoto (git fetch --tags origin); nada foi alterado.` A causa real, escondida, é `! [rejected] v0.1.0 -> v0.1.0 (would clobber existing tag)`. Repetir não resolve; só apagando a tag local à mão, o que a mensagem não diz.
- Mesma trava: `release --no-push` num clone enquanto outro publica a mesma versão. Mesmo após `git pull --rebase` a tag local continua em conflito.
- Impacto: é o fluxo previsto para a nuvem (tag recusada, publicada pela API ou por outra máquina). Pela leitura do código, o caminho de sucesso via `gh api` deixa o próprio clone nesse estado.
- Os testes não pegam: o caso de tag pendente apaga a tag local (`git tag -d`) antes do segundo release.
- Critério de correção: o remoto manda nas tags já publicadas (por exemplo `git fetch --tags --force origin`, que preserva as tags só locais), ou tratar a divergência explicitamente; mostrar o stderr do git. Testes de regressão **sem** apagar a tag local, para as reproduções A e B; no caso `--no-push` concorrente, conferir também que o release seguinte não aceita dois `chore(release)` da mesma versão em silêncio.

### P3-N2 Reserva pode deixar a `main` vermelha
`new.mjs item 'Tratar [[nome]] e [x](y.md)'`: reservado e enviado; depois o `check` reprova `docs/ROADMAP.md` (wikilink e link quebrado), o que bloqueia o `pre-push` de quem trouxer a `main`. Antes de `5618ce9` o hook barrava o push. Corrigir: escapar o título nos documentos gerados ou rodar a validação de links no worktree da reserva.

### P3-N3 Mensagens de falha de push no release
- `main` protegida: o release é desfeito corretamente (HEAD, tag, `package.json`), mas o motivo do git ou do `pre-push` é engolido e a orientação é sempre `git pull --rebase`.
- Com release pendente e `main` protegida, o `git push origin HEAD` do laço de pendentes termina em stack trace.
- Corrigir: repassar o stderr e tratar o erro do envio pendente.

## Não executado
macOS, nuvem Linux, `gh api` real, `package-lock.json` e `packages/*`, scaffold conduzido por modelo, viewer (6 testes pulados).
