# R-019 — Ressalvas P3 da revisão do seed

- Estado: planejado
- Versão: v1.1.0
- Assunto: seed, release, maxBuffer, tag, validação

## Objetivo

fechar o que a [terceira rodada](../field-notes/2026-12-02-terceira-revisao-seed-adr-roadmap.md) deixou aberto.

## Escopo

(1) release aborta quando a tag remota da mesma versão aponta para outro commit (hoje a `main` pode ficar com dois `chore(release)` iguais); (2) `maxBuffer` ou saída herdada no push, pois um `pre-push` com saída acima de 1 MB faz o release ser desfeito com motivo vazio; (3) validar as demais seções de ADR e `Versão` de item, ou ajustar o texto do `AGENTS.md`. Em 2026-12-28 o texto do `AGENTS.md` (raiz e seed) passou a dizer exatamente o que o `check` valida (Status, Domínio e Resumo da ADR; Estado, Prioridade e as três seções do item), o que fecha o (3) pelo lado do texto.


Acrescentados pelas revisões de 2026-12-03: (4) ADR cujo número no título difere do número do arquivo passa no `check` ([parecer](../field-notes/2026-12-03-revisao-geral-opencode-muse-wonder.md)); (5) o visualizador congelado pula 6 testes em clone público por falta de fixture: criar uma sintética quando houver trabalho autorizado no pacote; (6) limites raros do `tags.mjs` e das âncoras ([parecer](../field-notes/2026-12-03-ultima-checagem-achados-externos.md)): tag no fim de linha de código do cabeçalho pode se perder em construções artificiais; bloco `/* */` sem asteriscos longe do cabeçalho reprova; tag em string de várias linhas que tenha marcador de comentário passa; âncoras de títulos com ênfase em volta de código ou tripla são recusadas.

## Validação

teste de regressão para cada um; revisão independente.
