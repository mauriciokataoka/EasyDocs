Afazeres/pendências do projeto: somente trabalho aberto, com IDs permanentes (ADR 0014).

# ROADMAP — EasyDocs

> Só trabalho **aberto**. Concluído (check + demonstração + revisão independente por agente) vai íntegro p/ [docs/history/roadmap](history/roadmap/INDEX.md). A posição do card gera a versão (ADR 0008); o ID `R-NNN` é a identidade e nunca muda. Formato e critérios em [AGENTS.md](../AGENTS.md). Viewer congelado: [ADR 0017](adr/0017-congelar-viewer.md). ROADMAP anterior: [arquivo](history/roadmap/2026-10-roadmap-checklist-inicial.md).

## v0.5.0
- **R-014 — Atualizar o seed: itens já decididos pelo dono** · Estado: planejado
  **Objetivo:** levar ao `seed/` o que o dono aprovou em 2026-12-02 após comparar com um projeto derivado.
  **Escopo:** (a) config do agente versionada só importando o `AGENTS.md`: **feito** em 2026-12-02 (`AGENTS.md`, `seed/AGENTS.md`, `CLAUDE.md`); (b) revisão independente: o revisor só revisa, não implementa nem altera nada, grava só a nota em `docs/field-notes/` e o índice (ensaio de reprodução em `var/`, ignorada); o agente que trabalha no projeto critica cada achado, corrige o que concorda (com teste que falha sem a correção) e reporta ao dono toda discordância; (d) `views.mjs` lê título com sufixo (hoje sai seção vazia sem erro); (f) `.gitignore` do scaffold com `.env`, `var/` e `.maestri/` (configuração de orquestrador local não vai ao remoto); (j) linha `**Percurso:**` no item, uma por rodada de revisão: data · branch@commit · revisor (modelo) · veredito · link da nota; (k) regras de fluxo de trabalho moram só no `AGENTS.md`, nunca em ADR; regra de ferramenta de orquestração não entra em nenhum dos dois; (l) publicar só com autorização do dono, e cada projeto que publica documenta no `AGENTS.md` como publicar e como voltar à versão anterior.
  **Validação:** `npm run check`; testes novos; scaffold de projeto vazio; revisão independente.
- **R-015 — Seed multiambiente (Windows, macOS, nuvem Linux)** · Estado: planejado, aguardando o dono aprovar a proposta
  **Objetivo:** o mesmo repositório funciona nas três máquinas, com tag de release em todas.
  **Escopo proposto:** (1) `.gitattributes` com `* text=auto eol=lf` e `git add --renormalize .` nos projetos existentes; scripts toleram CRLF; testes usam `fileURLToPath` (hoje no Windows: views acusadas desatualizadas e 3 testes falham). (2) O `AGENTS.md` manda ativar os hooks em todo clone novo (`git config core.hooksPath .githooks`). (3) Tag na nuvem: o proxy recusa push de tag (documentação oficial, 2026-12-02). Testar primeiro numa sessão de nuvem a criação da tag pela API REST (`gh api`); se falhar, workflow `tag.yml` cujo job só roda quando o commit é `chore(release)`; `release.mjs` envia branch e tag com `--atomic` e, recusado, envia só a branch sem abortar. (4) Sem CI de `check` por padrão: a VM da nuvem (Ubuntu) roda o mesmo `check` que as máquinas locais. (5) Testes: projeto com código DEVE ter `scripts/test.mjs` (ou equivalente declarado), chamado pelo `check`; o conteúdo depende da linguagem e é definido no próprio projeto.
  **Validação:** `npm run check` aprovado em Windows, macOS e nuvem; um release real em cada um com a tag no remoto.
- **R-016 — PRD compilado das ADRs** · Estado: planejado, aguardando o dono aprovar a proposta (I0)
  **Objetivo:** tudo o que o produto é fica em ADRs; o `docs/PRD.md` é só o compilado automático, sem texto manual. Pedido do dono em 2026-12-02.
  **Escopo proposto:** toda ADR aceita tem a seção `## Resumo` (curta, escrita à mão, atualizada quando a decisão muda); `views.mjs` gera o PRD inteiro a partir dos resumos, agrupados por domínio (`product`, `design`, `architecture`), com as `proposed` em "Em aberto" e sem `superseded`/`deprecated`; `check` reprova ADR aceita sem resumo, resumo longo demais ou PRD desatualizado; saem `ARCHITECTURE.md`, `DESIGN.md` e o domínio `protocol`; a ADR-0001 do projeto novo registra o objetivo (substitui o item de preencher a âncora no SCAFFOLD); hook `pre-commit` regenera o PRD. Não copiar o script do projeto derivado como está (resume cortando o início da Decisão).
  **Validação:** testes de `views.mjs`; scaffold de projeto vazio; revisão independente.
- **R-017 — ROADMAP em um arquivo por item, com índice gerado, e reserva de números** · Estado: planejado, aguardando o dono aprovar a proposta (I0)
  **Objetivo:** o ROADMAP não voltar a inchar e agentes em paralelo não repetirem números. Evidência: [nota de campo](field-notes/2026-12-02-evolucao-roadmap-derivado.md).
  **Escopo proposto:** item em `docs/roadmap/R-NNN-titulo.md`; `docs/ROADMAP.md` vira índice gerado (ID, título, estado, versão, link) dos ativos; concluído, cancelado ou substituído é movido por script para `docs/history/roadmap/` com índice também gerado; `check` reprova estado fora da lista e item encerrado ainda ativo; texto do item descreve só o que falta (pareceres vão para field-notes); script de criação (`item` ou `adr`) busca o remoto, calcula o próximo número, cria o esqueleto na `main`, commita e dá push como reserva, tentando o número seguinte se o push for recusado; `check` reprova número de ADR duplicado.
  **Validação:** testes dos scripts, inclusive duas reservas concorrentes; scaffold de projeto vazio; revisão independente.

## Congelado
> Adiado por decisão do dono em 2026-10-15; reativar só por decisão dele. Viewer: [ADR 0017](adr/0017-congelar-viewer.md) ("não estou vendo necessidade mais"). BDD: só faria sentido com o viewer estável.
- **R-002 — Atribuir versão a feature órfã pela posição** · Estado: congelado
  **Objetivo:** feature sem versão explícita recebe a versão da sua posição no doc ([ADR 0006](adr/0006-viewer-experience-design.md), [ADR 0008](adr/0008-roadmap-semver-reorder.md)).
  **Escopo:** `packages/vscode/src/core` (parser/modelo). **Validação:** teste do core com fixture de órfãs.
- **R-003 — Busca por versão + treeview** · Estado: congelado
  **Objetivo:** localizar cards por versão e navegar em árvore ([ADR 0006](adr/0006-viewer-experience-design.md)).
  **Escopo:** UI do webview e painel da Activity Bar. **Validação:** manual no Extension Development Host (F5) + nota de campo.
- **R-004 — Render de doc único (painel/aba do VSCode)** · Estado: congelado
  **Objetivo:** abrir um único doc estruturado em painel/aba. **Escopo:** extensão + webview. **Validação:** manual em F5 + nota de campo.
- **R-005 — ROADMAP: cards arrastáveis + auto-renumeração de versão** · Estado: congelado
  **Objetivo:** reordenar por arraste e recalcular a versão pela posição (algoritmo da [ADR 0008](adr/0008-roadmap-semver-reorder.md)), com write-back que preserva a formatação ([ADR 0010](adr/0010-writer-roundtrip-ast.md)).
  **Escopo:** UI + writer. **Riscos:** corromper o `.md`; o novo formato de item (bullet `**R-NNN — …**` + linhas indentadas) deve sobreviver ao roundtrip e o ID não pode mudar.
  **Validação:** testes do core de roundtrip com este ROADMAP como fixture + F5.
- **R-006 — Comando/menu de contexto (opcional)** · Estado: congelado
  **Objetivo:** atalho de contexto para abrir a visão estruturada. **Escopo:** manifesto da extensão. **Validação:** manual em F5.
- **R-011 — Módulo BDD opcional no seed** · Estado: congelado
  **Objetivo:** cenários Dado/Quando/Então ligados a testes, só para projetos em que comportamento observável importa. 
