# R-016 — PRD compilado das ADRs

- Estado: concluído
- Data: 2026-12-02
- Assunto: PRD, resumo, ADR, views, domínios


## Texto original

- **R-016 — PRD compilado das ADRs** · Estado: planejado, aguardando o dono aprovar a proposta (I0)
  **Objetivo:** tudo o que o produto é fica em ADRs; o `docs/PRD.md` é só o compilado automático, sem texto manual. Pedido do dono em 2026-12-02.
  **Escopo proposto:** toda ADR aceita tem a seção `## Resumo` (curta, escrita à mão, atualizada quando a decisão muda); `views.mjs` gera o PRD inteiro a partir dos resumos, agrupados por domínio (`product`, `design`, `architecture`), com as `proposed` em "Em aberto" e sem `superseded`/`deprecated`; `check` reprova ADR aceita sem resumo, resumo longo demais ou PRD desatualizado; saem `ARCHITECTURE.md`, `DESIGN.md` e o domínio `protocol`; a ADR-0001 do projeto novo registra o objetivo (substitui o item de preencher a âncora no SCAFFOLD); hook `pre-commit` regenera o PRD. Não copiar o script do projeto derivado como está (resume cortando o início da Decisão).
  **Validação:** testes de `views.mjs`; scaffold de projeto vazio; revisão independente.

## Encerramento

- Data: 2026-12-02. Resultado: concluído; implementado no `seed/` ([ADR 0019](../../adr/0019-seed-prd-compilado-roadmap-por-item.md)), aprovado pelo dono em 2026-12-02.
- Evidência (Windows 11, Node 24): `npm run check` aprovado (11 testes do seed; no viewer 1 aprovado e 6 pulados por falta da fixture local); scaffold de projeto vazio roteirizado aprovado; revisão independente por agente em três rodadas: [revisão](../../field-notes/2026-12-02-revisao-seed-adr-roadmap.md), [reconferência](../../field-notes/2026-12-02-reconferencia-seed-adr-roadmap.md), [terceira rodada](../../field-notes/2026-12-02-terceira-revisao-seed-adr-roadmap.md). Final: aprovado com ressalvas P3.
- Limitações: macOS e nuvem não executados (R-015); scaffold conduzido por um modelo não executado; ressalvas P3 em R-019.
