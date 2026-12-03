# Reconferência das melhorias do seed (R-020) e da ADR-0021

- Data: 2026-12-02. Revisor: agente independente (Claude Sonnet 5.5). Só revisão.
- Alvo: `feat/melhorias-seed` em `e35b233`, comparada com `dceff80`; correções da [revisão anterior](2026-12-02-revisao-melhorias-seed.md).
- Ambiente: Windows 11, Git Bash, Node v24.15.0, git 2.54.0. Ensaios em clones descartáveis com remoto bare local; nenhum push ou tag no remoto real.
- Nota não commitada por este revisor: o pedido proíbe commit no checkout compartilhado.
- **Posição sobre a [ADR-0021](../adr/0021-prioridade-revisao-de-adr-e-regras-de-operacao.md): complementa.** Os três P2 anteriores estão resolvidos.
- **Código: aprovado**, com 1 P3 novo.
- **Nada impede levar ao dono**, depois de registrada a linha deste parecer em `## Revisões`. **O merge depende da resposta dele.**

## Verificações
| Verificação | Resultado |
|---|---|
| `npm run check` no checkout | aprovado: status 0; scripts do seed 23/23; visualizador 1 aprovado e 6 pulados, logo não é aprovação do visualizador |
| Contraprovas: arquivar item com erro; hook antigo do seed; hook antigo da raiz; hook sem `unset` | aprovado: o teste correspondente falha em cada caso |
| Item encerrado com erro (prioridade inválida, seção ausente) ao lado de um válido, com `pre-commit` | aprovado: só o válido é arquivado; o commit é recusado até a correção e depois arquiva os outros |
| `git -c url...insteadOf -c user.name` em push de worktree ligado, hook da raiz | aprovado: status 0; configuração local, refs, `HEAD`, estado e worktrees inalterados |
| Projeto gerado, hook do seed, `git -c` e `GIT_CONFIG_COUNT`, com `scripts/test.mjs` que usa git | aprovado: o teste recebe a configuração e não recebe `GIT_DIR`; ponta preservada, `core.bare=false` |
| Mesmo push com `-c core.hooksPath=.githooks` | **falhou** (P3-1), sem alterar o repositório |
| Texto das regras novas nos dois `AGENTS.md` | aprovado: mesmas mudanças |
| ADR-0016: emenda, Resumo e PRD | aprovado: `rejected` consta |

## P3 do código
1. **Os testes dos scripts obedecem a qualquer `git -c` herdado.** Com o hook preservando a configuração, `git -c core.hooksPath=.githooks push` reprova o `check` no teste "new: reserva ignora a árvore local em andamento" (22 de 23). Pela leitura, o hook de `dceff80`, que removia tudo, não tinha esse efeito. `-c commit.gpgsign=true` com um programa de assinatura inexistente, por alias, derruba 12 testes. A falha é visível e nada é alterado. Correção: os arquivos de teste removerem `GIT_CONFIG_PARAMETERS` e `GIT_CONFIG_COUNT` do próprio ambiente; scripts e hooks continuam preservando.

## ADR-0021: complementos
Não mudam o comportamento pretendido; tornam o texto fiel ao que já está proposto.

1. **Resumo sem os limites.** Ao ser aceita, o PRD publicaria "ADR aceita já autoriza implementar" e "automação que falha vira aviso e pergunta" sem ressalvas. Atualizar o Resumo junto com a aprovação, e incorporar à Decisão os limites aceitos (o título "Limites propostos... aguardam o dono" deixa de valer).
2. **`--no-verify` e a lista de automações.** A lista é "release, publicação, deploy", mas `--no-verify` contorna hook. A frase "Hook que reprova por erro seu é só corrigir" deixa implícito que as outras falhas de hook caem na regra; vale escrever isso.
3. **Lista do que foi "mantido pelo autor" incompleta para o dono.** Faltam "não faça nada fora dela" (item 5), a ressalva de que a dúvida para formular a decisão pode ser perguntada antes, e o fato de a exceção do item 2 agora citar só a publicação (saiu "o que este arquivo reserva ao dono").
4. **Estado misto a explicar ao dono.** A ADR está `proposed`, mas a seção Decisão diz "Aprovada pelo dono"; a emenda da ADR-0016, já aceita, apoia-se nela para `rejected`. O pedido deve separar: 7 itens já aprovados; limites e acréscimos aguardando.

## Para levar ao dono e fazer o merge
1. O autor reanalisa este parecer e registra a linha em `## Revisões` (a regra nova só deixa a ADR seguir depois disso).
2. O dono decide os limites e os acréscimos. O `AGENTS.md` da branch já os traz: sem aprovação explícita (I2), não devem chegar à `main`.
3. Aprovado: ADR `accepted`, Decisão e Resumo ajustados, documentos regenerados e `check`; então merge. Se ele recusar ou mudar algum ponto, o texto muda antes do merge, com nova rodada apenas se a decisão for além do que um revisor propôs.

O P3 do código não impede o merge.

## Não executado
macOS, Linux, nuvem (inclusive o hook `SessionStart`), servidor remoto real, `npm run release`, `gh api` real, `git rebase -x` nesta rodada, SCAFFOLD nesta rodada, interface do visualizador, 6 testes do visualizador, conformância do texto com outros modelos.
