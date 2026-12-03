Afazeres/pendências do projeto: somente trabalho aberto, com IDs permanentes (ADR 0014).

# ROADMAP — EasyDocs

> Só trabalho **aberto**. Concluído (check + demonstração + revisão independente por agente) vai íntegro p/ [docs/history/roadmap](history/roadmap/INDEX.md). A posição do card gera a versão (ADR 0008); o ID `R-NNN` é a identidade e nunca muda. Formato e critérios em [AGENTS.md](../AGENTS.md). Viewer congelado: [ADR 0017](adr/0017-congelar-viewer.md). ROADMAP anterior: [arquivo](history/roadmap/2026-10-roadmap-checklist-inicial.md).

## v0.5.0
- **R-015 — Seed multiambiente (Windows, macOS, nuvem Linux)** · Estado: aguardando validação
  **Objetivo:** o mesmo repositório funciona nas três máquinas, com tag de release em todas. Aprovado pelo dono em 2026-12-02 e implementado no `seed/` (LF por `.gitattributes`, testes portáveis, hooks, `scripts/test.mjs`, sem CI, tag por git ou API com pendência publicada no release seguinte).
  **Escopo:** o que falta é validar fora do Windows. (1) Numa sessão de nuvem, num repositório descartável ou privado do dono, criar uma tag pela API: `gh api repos/{owner}/{repo}/git/tags` (annotated) e depois `git/refs`, e conferir com `git ls-remote --tags origin`. A mesma chamada funcionou a partir do Windows em 2026-12-02 (tag `teste-api-tag` criada e apagada), o que não prova a nuvem. (2) Se a nuvem recusar, criar `tag.yml` cujo job só roda em commit `chore(release)`. (3) Rodar `npm run check` no macOS e na nuvem.
  **Validação:** `check` aprovado nos três ambientes e um release real em cada um com a tag no remoto.
- **R-018 — Migrar o próprio EasyDocs para o formato novo do seed** · Estado: planejado, aguardando decisão do dono
  **Objetivo:** o EasyDocs ainda usa o formato anterior (PRD à mão, ARCHITECTURE/DESIGN, ROADMAP único, domínio `protocol`) com cópia dos scripts antigos em `scripts/`.
  **Escopo:** se aprovado: seção Resumo nas ADRs vigentes, destino das ADRs `protocol`, itens por arquivo, `AGENTS.md` da raiz (I2) e remoção de `scripts/`. Avaliar o viewer congelado, que lê o ROADMAP único.
  **Validação:** `npm run check` com os scripts do seed; revisão independente.
- **R-019 — Ressalvas P3 da revisão do seed** · Estado: planejado
  **Objetivo:** fechar o que a [terceira rodada](field-notes/2026-12-02-terceira-revisao-seed-adr-roadmap.md) deixou aberto.
  **Escopo:** (1) release aborta quando a tag remota da mesma versão aponta para outro commit (hoje a `main` pode ficar com dois `chore(release)` iguais); (2) `maxBuffer` ou saída herdada no push, pois um `pre-push` com saída acima de 1 MB faz o release ser desfeito com motivo vazio; (3) validar as demais seções de ADR e `Versão` de item, ou ajustar o texto do `AGENTS.md`.
  **Validação:** teste de regressão para cada um; revisão independente.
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
