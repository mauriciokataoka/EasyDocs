# Revisão independente: migração do EasyDocs para o formato do seed

- Data: 2026-12-02. Revisor: agente independente (Claude Sonnet 5.5). Só revisão.
- Alvo: `refactor/migrar-formato-seed` (`a3bda43`) comparada com `main` (`e4eae1f`); item R-018.
- Ambiente: Windows 11, Git Bash, Node v24.15.0, git 2.54.0. Ensaios em clones descartáveis de um bare local em pasta temporária; nenhum push ou tag no remoto real.
- **Veredito: reprovado.** Um P1 (já existia na `main`) e quatro P2.

## Aprovado
| Verificação | Resultado |
|---|---|
| `npm run check` na branch | status 0; scripts do seed 12/12; visualizador 1 aprovado e **6 pulados** (fixture ausente), logo não é aprovação do visualizador |
| Itens do ROADMAP | os 9 itens abertos têm arquivo; textos conferidos contra o ROADMAP anterior; R-011 já não tinha Escopo nem Validação; a frase de R-018 sobre o visualizador saiu do item e está nas Consequências da ADR-0019 |
| Histórico | itens arquivados só ganharam cabeçalho; checklist antigo movido sem alteração (100%); nenhum link relativo novo quebrado em `docs/`, inclusive em `history/` |
| ARCHITECTURE e DESIGN | eram views geradas das ADRs, sem texto próprio |
| `npm run views` | idempotente |
| `npm run new` com hooks ativos | item e ADR reservados; `check` ok depois |
| `pre-commit` | item concluído arquivado no mesmo commit |
| `pre-push` na árvore principal | push da `main` ok |
| `npm run release` (clone) | só `refactor`: sem release; com um `fix`: v1.0.1, tag publicada, `packages/vscode/package.json` espelhado |
| `views.mjs` em projeto gerado | aviso cita `scripts/views.mjs`; `--check` ok, inclusive em pasta com espaço; `--check` do EasyDocs também passou por uma junction |

## P1

### P1-1 Push a partir de um worktree ligado corrompe o repositório
- Reprodução (clone descartável, hooks ativos): `git worktree add ../w -b docs/z`; nele, alterar o README, commitar e `git push origin docs/z`.
- Resultado: o `pre-push` roda `npm run check` com `GIT_DIR` herdado do git; os testes do seed, que deveriam operar em pastas temporárias, operam no repositório real. A ponta de `docs/z` passa a ser uma cadeia de commits de teste (`chore: base`, `docs: a`, `docs: encerra`) cuja árvore tem 8 arquivos de fixture no lugar do projeto, e a configuração comum fica com `core.bare=true`. O push falha.
- Reproduzido também com `e4eae1f`: **não foi introduzido pela migração**. O push pela árvore principal não sofre o problema. O texto do `pre-commit` manda justamente usar worktree próprio.
- Correção: no `.githooks/pre-push` (raiz e `seed/`), antes do check, `unset $(git rev-parse --local-env-vars)`. Ensaiado no clone: push status 0, ponta preservada, `core.bare=false`. Os testes também devem limpar variáveis `GIT_*`. Teste de regressão com worktree ligado. Projetos gerados cujo `scripts/test.mjs` use git estão expostos pelo mesmo motivo (pela leitura).

## P2

### P2-1 `new.mjs` sem hooks ativos deixa a `main` vermelha
- Reprodução: clone novo, sem `npm run hooks`; `npm run new -- item "Sem hooks"`.
- Resultado: a reserva é enviada com `PRD`, `ROADMAP` e índices citando `scripts/views.mjs`; `npm run check` na `main` reprova os quatro como desatualizados, o que bloqueia o `pre-push` de quem trouxer a `main`.
- Causa: `new.mjs` roda o `views.mjs` da árvore local dentro do worktree temporário; o script fica fora do `cwd` e a nova lógica cai no caminho padrão `scripts/views.mjs`. Com hooks ativos o `pre-commit` conserta por acaso.
- Correção: executar o `views.mjs` do próprio worktree temporário (mesmo caminho relativo) ou passar o caminho; teste com layout `seed/scripts` e sem hooks.

### P2-2 Regras do dono que saíram do `AGENTS.md` da raiz
Comparado com o anterior, que é o único lugar de regras:
- CI: sumiram os limites para um workflow aprovado (`pull_request` e `main`, só `ubuntu-latest`, `cancel-in-progress`, `timeout-minutes`, `paths-ignore`, `workflow_dispatch`, macOS e Windows só manual).
- Evidência honesta: sumiu "registre a causa de falhas e de verificações não feitas" e a "revisão" avaliada (ficou só "ambiente").
- Sumiram "código novo ou integração externa sempre tem revisor" (hoje só implícito), "decisão que sobrevive à tarefa vira ADR" e "atualizar conteúdo em resposta direta ao dono é execução direta".
- Correção: restaurar, ou o dono confirmar cada retirada.

### P2-3 Resumo da ADR-0015 não é fiel
O Resumo diz "workflow só com aprovação do dono"; a Decisão (item 3), sem emenda, diz CI quando justificada e então mínima, com a lista de limites. O Resumo troca a condição e omite os limites. A Decisão ainda descreve o `check` com `INDEX` escrito à mão e IDs no ROADMAP único. Correção: emendar a Decisão e alinhar o Resumo.

### P2-4 ADRs aceitas com corpo que contradiz o estado, sem emenda
- ADR-0002: `SCAFFOLD.md` na raiz, PRD "âncora", `seed/` como "cópia inalterada". O Resumo diz outra coisa.
- ADR-0014: item em bullet, versão pela posição e "o viewer lê o novo ROADMAP sem mudança".
- ADR-0017: "o formato do ROADMAP continua compatível com o parser do viewer" é agora falso.
- ADR-0019, texto novo: o visualizador "mostra só o índice gerado". Ensaio com `parseRoadmap` sobre o `docs/ROADMAP.md` atual: um grupo `v1.1.0` com **zero** itens e nenhum congelado. Não mostra o índice. (A interface em F5 não foi executada.)
- Correção: emenda curta em cada uma e corrigir a frase da ADR-0019.

## P3
- ADR-0020 diz trazer "o texto do PRD anterior", mas reescreve: "protocolo é estático" virou "alterar por conta própria"; o não-objetivo do visualizador perdeu "(fora da estrutura SemVer/cards)". O Resumo omite problema e não-objetivos do visualizador, que por isso saíram do PRD.
- Resumos incompletos: ADR-0003 (introdução em itálico e kebab-case, que também não estão no `AGENTS.md`), ADR-0006 (casca única no VSCode), ADR-0009 (precedência do `AGENTS.md` aninhado, em tensão com "único lugar das regras").
- `new.mjs` orienta `node scripts/views.mjs`, caminho que não existe no EasyDocs.
- R-005 ainda fala em bullet `**R-NNN — …**` e "este ROADMAP como fixture".
- R-018 diz que "saem o modelo e o README de ADR"; `0000-template.md` continua (reescrito).
- A emenda da ADR-0019 anula o "último parágrafo", que também registrava a substituição das ADRs 0014 e 0018.
- `AGENTS.md` começa com linha vazia; o exemplo `@PRD objetivo-inicial` não corresponde a nada no PRD gerado.

## Não executado
macOS, nuvem, `gh api` real, interface do visualizador (F5), 6 testes do visualizador, scaffold de projeto gerado nesta rodada (só `views.mjs` nele).
