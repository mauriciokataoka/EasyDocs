# R-019 — Ressalvas P3 da revisão do seed

- Estado: planejado
- Versão: v1.1.0
- Assunto: seed, release, maxBuffer, tag, validação

## Objetivo

fechar o que a [terceira rodada](../field-notes/2026-12-02-terceira-revisao-seed-adr-roadmap.md) deixou aberto.

## Escopo

(1) release aborta quando a tag remota da mesma versão aponta para outro commit (hoje a `main` pode ficar com dois `chore(release)` iguais); (2) `maxBuffer` ou saída herdada no push, pois um `pre-push` com saída acima de 1 MB faz o release ser desfeito com motivo vazio; (3) validar as demais seções de ADR e `Versão` de item, ou ajustar o texto do `AGENTS.md`.

## Validação

teste de regressão para cada um; revisão independente.
