# R-018 — Migrar o próprio EasyDocs para o formato novo do seed

- Estado: em implementação
- Versão: v1.1.0
- Assunto: migração, formato, PRD, roadmap, AGENTS

## Objetivo

O EasyDocs passa a usar o mesmo formato que o seed entrega ([ADR 0019](../adr/0019-seed-prd-compilado-roadmap-por-item.md)). Aprovado pelo dono em 2026-12-02 ("pode migrar"), incluindo o `AGENTS.md` da raiz.

## Escopo

Resumo nas ADRs vigentes; ADRs `protocol` passam a `product`; objetivo vira a ADR-0020; um arquivo por item; saem ARCHITECTURE, DESIGN, o README de ADR e a cópia antiga em `scripts/`; o modelo de ADR é atualizado; hooks e `package.json` usam `seed/scripts/`; `AGENTS.md` da raiz reescrito a partir do seed; documentos gerados citam o caminho real do script.

## Validação

`npm run check`; conferência de que nenhum conteúdo se perdeu; revisão independente.
