# R-017 — ROADMAP em um arquivo por item e reserva de números

- Estado: concluído
- Data: 2026-12-02
- Assunto: roadmap, arquivamento, índice, new.mjs


## Texto original

- **R-017 — ROADMAP em um arquivo por item, com índice gerado, e reserva de números** · Estado: planejado, aguardando o dono aprovar a proposta (I0)
  **Objetivo:** o ROADMAP não voltar a inchar e agentes em paralelo não repetirem números. Evidência: [nota de campo](field-notes/2026-12-02-evolucao-roadmap-derivado.md).
  **Escopo proposto:** item em `docs/roadmap/R-NNN-titulo.md`; `docs/ROADMAP.md` vira índice gerado (ID, título, estado, versão, link) dos ativos; concluído, cancelado ou substituído é movido por script para `docs/history/roadmap/` com índice também gerado; `check` reprova estado fora da lista e item encerrado ainda ativo; texto do item descreve só o que falta (pareceres vão para field-notes); script de criação (`item` ou `adr`) busca o remoto, calcula o próximo número, cria o esqueleto na `main`, commita e dá push como reserva, tentando o número seguinte se o push for recusado; `check` reprova número de ADR duplicado.
  **Validação:** testes dos scripts, inclusive duas reservas concorrentes; scaffold de projeto vazio; revisão independente.

## Encerramento

- Data: 2026-12-02. Resultado: concluído; implementado no `seed/` ([ADR 0019](../../adr/0019-seed-prd-compilado-roadmap-por-item.md)), aprovado pelo dono em 2026-12-02.
- Evidência (Windows 11, Node 24): `npm run check` aprovado (11 testes do seed; no viewer 1 aprovado e 6 pulados por falta da fixture local); scaffold de projeto vazio roteirizado aprovado; revisão independente por agente em três rodadas: [revisão](../../field-notes/2026-12-02-revisao-seed-adr-roadmap.md), [reconferência](../../field-notes/2026-12-02-reconferencia-seed-adr-roadmap.md), [terceira rodada](../../field-notes/2026-12-02-terceira-revisao-seed-adr-roadmap.md). Final: aprovado com ressalvas P3.
- Limitações: macOS e nuvem não executados (R-015); scaffold conduzido por um modelo não executado; ressalvas P3 em R-019.
