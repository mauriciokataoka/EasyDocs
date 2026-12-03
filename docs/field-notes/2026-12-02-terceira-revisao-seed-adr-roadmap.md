# Terceira revisão do seed: branch `feat/seed-adr-roadmap` em `4fe5316`

- Data: 2026-12-02. Revisor: o mesmo agente independente (Claude Sonnet 5.5). Só revisão.
- Alvo: `4fe5316` contra o P1-N1 e os P3-N2 e P3-N3 da [reconferência](2026-12-02-reconferencia-seed-adr-roadmap.md), e regressões do `--force`.
- Ambiente: Windows 11, Git Bash, Node v24.15.0, git 2.54.0. Ensaios no scratchpad, remotos bare locais, `GH_HOST=invalido.test`; nada contra o GitHub real.
- **Veredito: aprovado com ressalvas** (nenhum P1 ou P2 aberto nos ensaios; restam P3).

## Verificação
- `npm run check`: status 0. Scripts do seed: 11 testes aprovados. Viewer: 1 aprovado, 6 pulados (fixture ausente), portanto não é aprovação do viewer.
- Scaffold de projeto vazio roteirizado: aprovado.

## Achados tratados
| Achado | Resultado | Evidência |
|---|---|---|
| P1-N1, tag publicada por outro clone | aprovado | clone original, sem apagar a tag: release seguinte gera v0.1.1 e publica |
| P1-N1, tag remota como outro objeto (equivale à API) | aprovado | idem |
| P1-N1, `--no-push` concorrente | aprovado | pede `pull --rebase`; depois dele o release segue (v0.2.0), sem versão repetida quando o commit local é descartado ou o conflito é resolvido com o conteúdo do remoto |
| P3-N2, título com colchetes | aprovado | recusado antes de reservar; título com parênteses e barra vertical reservado e `check` ok |
| P3-N3, `main` protegida | aprovado | motivo do servidor exibido; HEAD, tag e árvore restaurados |
| P3-N3, release pendente e `main` protegida | aprovado | mensagem com o motivo, sem stack trace |
| Conflito na `main` suja | aprovado | a mensagem agora diz como resolver (leitura do código) |

## Regressões do `--force`
Nenhuma encontrada nos ensaios acima e no teste de clone raso da suíte. Pela leitura: tags só locais são preservadas; uma tag local de mesmo nome que a do remoto passa a ser a do remoto, que é a intenção.

## Ressalvas (P3)

### P3-R1 Dois `chore(release)` da mesma versão ainda passam em silêncio
- Reprodução: clone A roda `release --no-push` (v0.1.0, com data diferente no CHANGELOG para forçar conflito); clone B publica v0.1.0; em A, `git pull --rebase`, resolver mantendo o CHANGELOG **local** (`git checkout --theirs`), continuar e rodar `release.mjs`.
- Resultado: a `main` remota fica com dois commits `chore(release): v0.1.0`, e o release segue para v0.2.0 sem aviso. Exige resolução manual desfavorável.
- Correção: abortar quando um `chore(release): vX` não publicado tem a tag `vX` do remoto apontando para outro commit.

### P3-R2 Saída grande no `pre-push` impede o release
- Reprodução: `scripts/test.mjs` que imprime 3 MB e sai com 0; push manual funciona; `release.mjs` com commit `feat`.
- Resultado: "o remoto recusou o push da branch; o release foi desfeito", com motivo vazio. A causa é `ENOBUFS` (limite de 1 MB do `execFileSync`), confirmada chamando o push da mesma forma. O limite não nasceu neste commit.
- Correção: definir `maxBuffer` alto ou herdar a saída no push; teste com saída grande.

### Herdadas
Seções de ADR além de Resumo e `Versão` vazia em item continuam sem validação (não alteradas em `4fe5316`).

## Não executado
macOS, nuvem Linux, `gh api` real, release com `package-lock.json` ou `packages/*`, scaffold conduzido por modelo, viewer (6 testes pulados).
