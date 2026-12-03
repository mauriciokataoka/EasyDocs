# R-014 — Atualizar o seed: itens já decididos pelo dono

- Estado: concluído
- Data: 2026-12-02
- Assunto: seed, revisão independente, CLAUDE.md, percurso, publicação


## Texto original

- **R-014 — Atualizar o seed: itens já decididos pelo dono** · Estado: planejado
  **Objetivo:** levar ao `seed/` o que o dono aprovou em 2026-12-02 após comparar com um projeto derivado.
  **Escopo:** (a) config do agente versionada só importando o `AGENTS.md`: **feito** em 2026-12-02 (`AGENTS.md`, `seed/AGENTS.md`, `CLAUDE.md`); (b) revisão independente: o revisor só revisa, não implementa nem altera nada, grava só a nota em `docs/field-notes/` e o índice (ensaio de reprodução em `var/`, ignorada); o agente que trabalha no projeto critica cada achado, corrige o que concorda (com teste que falha sem a correção) e reporta ao dono toda discordância; (d) `views.mjs` lê título com sufixo (hoje sai seção vazia sem erro); (f) `.gitignore` do scaffold com `.env`, `var/` e `.maestri/` (configuração de orquestrador local não vai ao remoto); (j) linha `**Percurso:**` no item, uma por rodada de revisão: data · branch@commit · revisor (modelo) · veredito · link da nota; (k) regras de fluxo de trabalho moram só no `AGENTS.md`, nunca em ADR; regra de ferramenta de orquestração não entra em nenhum dos dois; (l) publicar só com autorização do dono, e cada projeto que publica documenta no `AGENTS.md` como publicar e como voltar à versão anterior.
  **Validação:** `npm run check`; testes novos; scaffold de projeto vazio; revisão independente.

## Encerramento

- Data: 2026-12-02. Resultado: concluído; implementado no `seed/` ([ADR 0019](../../adr/0019-seed-prd-compilado-roadmap-por-item.md)), aprovado pelo dono em 2026-12-02.
- Evidência (Windows 11, Node 24): `npm run check` aprovado (11 testes do seed; no viewer 1 aprovado e 6 pulados por falta da fixture local); scaffold de projeto vazio roteirizado aprovado; revisão independente por agente em três rodadas: [revisão](../../field-notes/2026-12-02-revisao-seed-adr-roadmap.md), [reconferência](../../field-notes/2026-12-02-reconferencia-seed-adr-roadmap.md), [terceira rodada](../../field-notes/2026-12-02-terceira-revisao-seed-adr-roadmap.md). Final: aprovado com ressalvas P3.
- Limitações: macOS e nuvem não executados (R-015); scaffold conduzido por um modelo não executado; ressalvas P3 em R-019.
