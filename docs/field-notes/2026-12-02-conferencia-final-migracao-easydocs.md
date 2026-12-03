# Conferência final da migração do EasyDocs antes do merge

- Data: 2026-12-02. Revisor: agente independente (Claude Sonnet 5.5). Só revisão.
- Alvo: `refactor/migrar-formato-seed` em `6e77aae`, comparada com `e506e42`; correções da [reconferência](2026-12-02-reconferencia-migracao-easydocs.md).
- Ambiente: Windows 11, Git Bash e PowerShell, Node v24.15.0, git 2.54.0. Ensaios em clones descartáveis com remoto bare local, em pasta temporária; nenhum push ou tag no remoto real.
- **Veredito: aprovado. Nada impede o merge.** O P2 e os cinco P3 anteriores não se reproduziram. Há dois P3 novos.

## Verificações
| Verificação | Resultado |
|---|---|
| `npm run check` no checkout | aprovado: status 0; scripts do seed 17/17; visualizador 1 aprovado e 6 pulados, logo não é aprovação do visualizador |
| Worktree ligado: alias do git rodando os testes do seed; alias rodando `npm run check`; `git rebase -x` rodando `npm run check` (com `GIT_DIR` exportado) | aprovado nos três: status 0; configuração local, refs, `HEAD`, estado e lista de worktrees idênticos antes e depois |
| Projeto gerado cujo `scripts/test.mjs` usa git: alias e `rebase -x` | aprovado: status 0, ponta preservada, `core.bare=false` |
| `git push` de worktree ligado com o hook da raiz | aprovado: status 0, ponta preservada |
| `new.mjs` sem hooks, de `packages/vscode`, `docs/adr`, `seed/scripts`, `seed`, de subpasta em worktree ligado e por alias; `docs/` de projeto gerado | aprovado: reserva na raiz certa, sem `docs/` aninhado, `check` ok |
| Junção do Windows: `check`, `views --check` (caminho relativo, absoluto pela junção e real), `views`, `npm run check`, `new.mjs` da raiz e de subpasta; `cwd` com outra caixa | aprovado |
| Teste "seis clones": 600 processos num ensaio equivalente e 30 execuções isoladas | aprovado: 0 falhas. A falha era intermitente e a recusa não voltou a ocorrer aqui; a repetição foi provada pelo teste com `pre-receive` |
| Contraprovas: desfazer a limpeza em `release.test.mjs` e em `check.mjs`, a repetição, a raiz por `show-toplevel` e o `realpath` do `views.mjs` | aprovado: o teste correspondente falha em cada caso (a limpeza do `new.mjs` não, ver P3-2) |
| Emendas e Resumos das ADRs 0002, 0003 e 0014 | aprovado por leitura |

## P3
1. **A limpeza remove também configuração passada por ambiente (regressão do `new.mjs`).** A lista de `git rev-parse --local-env-vars` inclui `GIT_CONFIG_COUNT` e `GIT_CONFIG_PARAMETERS` (`git -c`).
   - Reprodução: projeto gerado com `origin` = `apelido:x.git`, resolvido só por `url.<base>.insteadOf` passado em `GIT_CONFIG_COUNT`/`KEY_0`/`VALUE_0` ou em `git -c` através de um alias.
   - Resultado: `git ls-remote origin` funciona e `new.mjs` falha (`Could not resolve hostname apelido`). Em `e506e42`, com as variáveis de ambiente, reservava.
   - Alcance: só ambientes que entregam reescrita de URL ou credencial ao git por essas variáveis; não sei se algum ambiente de nuvem em uso faz isso. A falha é visível e não altera nada. No ambiente deste ensaio elas não estavam definidas.
   - Correção: não remover `GIT_CONFIG_COUNT` nem `GIT_CONFIG_PARAMETERS` (não apontam para um repositório), com teste.
2. **O teste do repositório sentinela não cobre a limpeza do `new.mjs`.** Sem a chamada no `new.mjs`, o teste continua passando, porque o sentinela não tem remoto. Correção: dar um remoto ao sentinela e conferir que nada chega a ele.

## Não executado
macOS, Linux, nuvem, servidor remoto real, `gh api` real, `npm run release`, interface do visualizador (F5), 6 testes do visualizador.
