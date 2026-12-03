# Reconferência da migração do EasyDocs para o formato do seed

- Data: 2026-12-02. Revisor: agente independente (Claude Sonnet 5.5). Só revisão.
- Alvo: `refactor/migrar-formato-seed` em `e506e42`, comparada com `a3bda43`; correções da [revisão anterior](2026-12-02-revisao-migracao-easydocs.md).
- Ambiente: Windows 11, Git Bash e PowerShell, Node v24.15.0, git 2.54.0. Ensaios em clones descartáveis com remoto bare local, em pasta temporária; nenhum push ou tag no remoto real.
- **Veredito: aprovado com ressalvas.** O P1 está corrigido no caminho do `pre-push` e os quatro P2 estão corrigidos nos cenários relatados. Resta um P2 (a mesma corrupção fora de hook) e P3.

## Verificações
| Verificação | Resultado |
|---|---|
| `npm run check` no checkout | aprovado: status 0; scripts do seed 14/14; visualizador 1 aprovado e 6 pulados, logo não é aprovação do visualizador |
| P1-1, push de worktree ligado com o hook da raiz | aprovado na segunda tentativa: push status 0, ponta preservada, 120 arquivos, `core.bare=false`. A primeira tentativa não corrompeu nada, mas o push falhou pelo teste de concorrência (P3-1) |
| P1-1, projeto gerado com o hook do seed e `scripts/test.mjs` que usa git | aprovado: push status 0, ponta preservada, `core.bare=false` |
| Teste de regressão do `pre-push` sem a linha do `unset` | aprovado: o teste falha, como deve |
| P2-1, `new.mjs` sem hooks na raiz, layout `seed/scripts/`: item, ADR, em branch, e `npm run new` a partir de `docs/` | aprovado: gerados citam `seed/scripts/views.mjs`; `check` ok após item e ADR na `main` e após `npm run new` |
| P2-1, layout `scripts/` (projeto gerado), da raiz e de `docs/` | aprovado: `check` ok |
| Orientação de merge do `new.mjs` | aprovado: cita `node seed/scripts/views.mjs` |
| P2-2, regras restauradas nos dois `AGENTS.md` | aprovado por leitura do diff; linha vazia inicial e exemplo `@PRD` corrigidos |
| P2-3, Resumo da ADR-0015 e emenda | aprovado por leitura: coerentes entre si e com o `AGENTS.md` |
| P2-4, emendas das ADRs 0002, 0014, 0017 e 0019 | aprovado, com as imprecisões do P3-4 |
| P3 anteriores (ADR-0020, Resumos 0003, 0006 e 0009, R-005, R-018, emenda da 0019) | aprovado por leitura, com as ressalvas do P3-4 |

## P2

### P2-1 Fora de hook, os testes ainda escrevem no repositório real
- A correção limpa o ambiente só no `pre-push`. Os arquivos de teste continuam herdando `GIT_*`; a revisão anterior pedia também essa limpeza.
- Reprodução (clone descartável, em worktree ligado): `git -c alias.v='!node --test seed/scripts/*.test.mjs' v`.
- Resultado: status 1; a ponta da branch do worktree vira commits de teste (`docs: encerra`), a árvore passa de 121 para 8 arquivos, `core.bare=true` e `user.name` do repositório é sobrescrito.
- `git rebase -x <comando>` num worktree ligado também exporta `GIT_DIR` ao comando (confirmado imprimindo a variável; os testes não foram rodados por esse caminho). `git rebase -x "npm run check"` é, portanto, um caminho plausível para o mesmo dano.
- Não foi introduzido pela migração.
- Correção: o `check.mjs` (ou cada arquivo de teste) remover do ambiente as variáveis listadas por `git rev-parse --local-env-vars`; teste de regressão que rode com `GIT_DIR` apontando para um repositório sentinela e confira que ele não mudou.

## P3
1. **Teste "seis clones ao mesmo tempo" é intermitente no Windows.** Falhou uma vez dentro do `pre-push` do worktree (um dos seis saiu com status 1; o teste descarta o stderr, logo a causa dessa ocorrência não foi capturada). Num ensaio equivalente com captura, 2 falhas em 330 processos no HEAD: `push da reserva recusado` com `unable to write file ./objects/...: Permission denied` e `unable to migrate objects to permanent storage` no bare local. Essa mensagem não está entre as que o `new.mjs` repete. Em `a3bda43`, 0 em 330; a lógica de repetição não mudou entre as duas revisões, logo não há indício de regressão. Isolado, o teste passou 12 de 12. É provavelmente particular de bare local no Windows (não ensaiado contra servidor remoto). Correção: repetir também nessa recusa e mostrar o stderr no teste.
2. **`new.mjs` chamado de um subdiretório, sem hooks, layout `seed/scripts/`:** `cd packages/vscode` e `node ../../seed/scripts/new.mjs item "x"` reserva com sucesso, mas envia os gerados citando `scripts/views.mjs`; o `check` na `main` reprova os quatro. Causa: a raiz é o `cwd`. Por `npm run new` a partir de `docs/` não ocorre. Correção: obter a raiz por `git rev-parse --show-toplevel`.
3. **`check` e `views --check` por uma junção do Windows, layout `seed/scripts/`:** com o `cwd` na junção, os quatro gerados são dados como desatualizados (`rode: node scripts/views.mjs`), com o mesmo repositório aprovado pelo caminho real. Causa: `views.mjs` compara o `cwd` não resolvido com o caminho resolvido do script. O `new.mjs` resolve a raiz e não sofre. Isto corrige a linha da revisão anterior que dava o `--check` por junção como aprovado. Correção: `fs.realpathSync` nos dois lados.
4. **Emendas e Resumos:** a emenda da ADR-0014 inclui o item 4 (Estados) entre os itens de formato substituídos pela ADR-0019, que não trata de estados; a lista vigente está no `AGENTS.md`, e o "Continuam valendo" não cita estados nem testes. A emenda da ADR-0002 declara vigente a estrutura do Resumo, que omite `README.md` e `assets/`. O Resumo da ADR-0003 acrescenta "(nos escritos à mão)", ressalva que a Decisão não traz.
5. **Teste do `pre-push` em projeto gerado (pela leitura):** o candidato `../../.githooks/pre-push` fica fora do projeto; se a pasta mãe tiver esse arquivo, o teste executa um hook alheio.

## Não executado
macOS, nuvem, servidor remoto real, `gh api` real, `npm run release` nesta rodada, interface do visualizador (F5), 6 testes do visualizador.
