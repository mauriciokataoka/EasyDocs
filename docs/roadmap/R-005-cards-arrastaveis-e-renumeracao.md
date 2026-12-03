# R-005 — ROADMAP: cards arrastáveis + auto-renumeração de versão

- Estado: congelado
- Versão:
- Assunto: viewer, arraste, versão, writer

Congelado por decisão do dono em 2026-10-15; reativar só por decisão dele. Viewer: [ADR 0017](../adr/0017-congelar-viewer.md) ("não estou vendo necessidade mais").

## Objetivo

reordenar por arraste e recalcular a versão pela posição (algoritmo da [ADR 0008](../adr/0008-roadmap-semver-reorder.md)), com write-back que preserva a formatação ([ADR 0010](../adr/0010-writer-roundtrip-ast.md)).

## Escopo

UI + writer.

## Riscos

corromper o `.md`; o novo formato de item (bullet `**R-NNN — …**` + linhas indentadas) deve sobreviver ao roundtrip e o ID não pode mudar.

## Validação

testes do core de roundtrip com este ROADMAP como fixture + F5.

## Dependências

Desde 2026-12-02 o ROADMAP é um arquivo por item em `docs/roadmap/` ([ADR 0019](../adr/0019-seed-prd-compilado-roadmap-por-item.md)); o formato em bullet e o "este ROADMAP como fixture" citados acima precisam ser revistos antes de reativar.
