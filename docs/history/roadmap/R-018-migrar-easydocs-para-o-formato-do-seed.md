# R-018 — Migrar o próprio EasyDocs para o formato novo do seed

- Estado: concluído
- Data: 2026-12-02
- Versão: v1.1.0
- Assunto: migração, formato, PRD, roadmap, AGENTS

## Objetivo

O EasyDocs passa a usar o mesmo formato que o seed entrega ([ADR 0019](../../adr/0019-seed-prd-compilado-roadmap-por-item.md)). Aprovado pelo dono em 2026-12-02 ("pode migrar"), incluindo o `AGENTS.md` da raiz.

## Escopo

Resumo nas ADRs vigentes; ADRs `protocol` passam a `product`; objetivo vira a ADR-0020; um arquivo por item; saem ARCHITECTURE, DESIGN, o README de ADR e a cópia antiga em `scripts/`; o modelo de ADR é atualizado; hooks e `package.json` usam `seed/scripts/`; `AGENTS.md` da raiz reescrito a partir do seed; documentos gerados citam o caminho real do script.

## Validação

`npm run check`; conferência de que nenhum conteúdo se perdeu; revisão independente.

## Percurso

- 2026-12-02 · refactor/migrar-formato-seed@a3bda43 · agente independente (Claude Sonnet 5.5) · reprovado: 1 P1, 4 P2 · [nota](../../field-notes/2026-12-02-revisao-migracao-easydocs.md)
- 2026-12-02 · refactor/migrar-formato-seed@e506e42 · mesmo revisor · aprovado com ressalvas: 1 P2, 5 P3 · [nota](../../field-notes/2026-12-02-reconferencia-migracao-easydocs.md)
- 2026-12-02 · refactor/migrar-formato-seed@6e77aae · mesmo revisor · aprovado: 2 P3 · [nota](../../field-notes/2026-12-02-conferencia-final-migracao-easydocs.md)

## Resultado, evidências e limitações

Concluído em 2026-12-02. `npm run check` aprovado no Windows 11 (Node 24): 17 testes do seed; no visualizador 1 aprovado e 6 pulados por falta da fixture local. Revisão independente em três rodadas (acima).
Não executado: macOS, nuvem, `gh api` real nesta rodada, interface do visualizador. Limitação: o visualizador congelado não lê o formato novo. Os 2 P3 finais seguem no item das melhorias aprovadas em 2026-12-02.
