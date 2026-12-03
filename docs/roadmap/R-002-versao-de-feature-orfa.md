# R-002 — Atribuir versão a feature órfã pela posição

- Estado: congelado
- Versão:
- Assunto: viewer, versão, órfã, parser

Congelado por decisão do dono em 2026-10-15; reativar só por decisão dele. Viewer: [ADR 0017](../adr/0017-congelar-viewer.md) ("não estou vendo necessidade mais").

## Objetivo

feature sem versão explícita recebe a versão da sua posição no doc ([ADR 0006](../adr/0006-viewer-experience-design.md), [ADR 0008](../adr/0008-roadmap-semver-reorder.md)).

## Escopo

`packages/vscode/src/core` (parser/modelo).

## Validação

teste do core com fixture de órfãs.
