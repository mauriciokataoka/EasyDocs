Afazeres/pendências do projeto: somente trabalho aberto, com IDs permanentes (ADR 0014).

# ROADMAP — EasyDocs

> Só trabalho **aberto**. Concluído (check + demonstração + revisão independente por agente) vai íntegro p/ [docs/history/roadmap](history/roadmap/INDEX.md). A posição do card gera a versão (ADR 0008); o ID `R-NNN` é a identidade e nunca muda. Formato e critérios em [AGENTS.md](../AGENTS.md). Viewer congelado: [ADR 0017](adr/0017-congelar-viewer.md). ROADMAP anterior: [arquivo](history/roadmap/2026-10-roadmap-checklist-inicial.md).

## v0.5.0
- **R-014 — Atualizar o seed com o aprendido num projeto derivado** · Estado: planejado
  **Objetivo:** trazer para o `seed/` as mudanças de metodologia testadas em uso real num projeto derivado (comparação de 2026-12-02). Aguarda o dono escolher quais candidatos entram; mudança de `AGENTS.md` ou artefato novo segue I0/I2.
  **Escopo:** candidatos recomendados: (a) `CLAUDE.md` (config do agente) versionado, só importando o `AGENTS.md`, no lugar de "privado"; (b) seção "Revisão independente": revisor não edita código, testes nem dados, grava parecer em `docs/field-notes/` tentando provar que não funciona; ensaio de reprodução em `var/` ignorada pelo git; cada agente commita só a própria edição com `git add` explícito; implementador critica cada achado, corrige os confirmados com teste que falha sem a correção e reporta discordâncias ao dono; (c) `views.mjs` gera no `docs/PRD.md`, entre marcadores, o resumo das ADRs aceitas `product` e `protocol` e a lista das `proposed`, preservando a âncora manual (reprova marcadores ausentes ou duplicados); (d) corrigir `views.mjs`: título com sufixo (`## Decisão (emenda)`) hoje gera seção vazia sem erro (reproduzido em 2026-12-02), com teste de regressão; corrigir também a comparação de fim de linha: no Windows com `core.autocrlf=true` o `views.mjs --check` acusa views desatualizadas que só diferem em CRLF/LF, e o `check` falha numa árvore limpa (reproduzido em 2026-12-02); corrigir os testes do seed que usam `new URL(...).pathname` (no Windows vira `/C:/…`; usar `fileURLToPath`), pois em 2026-12-02 `npm run check` no Windows deu 1 teste aprovado e 3 falhos (`check`, `tags`, `views`), com as views regeneradas localmente; (e) hook `pre-commit` que regenera as views quando uma ADR entra no commit e recusa ADR alterada sem stage; `check` avisa se os hooks não estão ativos e ignora `var/`; (f) `.gitignore` do SCAFFOLD passa a incluir `.env` e `var/` (hoje só `.DS_Store`, apesar da regra de segredos); (g) `check` contra inchaço: estado de item fora da lista, item concluído ainda no ROADMAP, linha ou arquivo grande demais (ROADMAP, índice de field-notes). (h) trabalho na nuvem, onde o push de tag pode ser recusado: `release.mjs` não aborta se só a tag falhar (avisa que ficou local, com teste) e modelo opcional de workflow mínimo que cria a tag no remoto a partir do commit `chore(release)`, citado na regra de versão do `AGENTS.md`; (i) agentes em paralelo escolhem o mesmo `R-NNN` ou número de ADR e renumeram depois (visto várias vezes): definir regra de reserva (buscar o remoto antes de numerar) e estender a `check` à duplicata de número de ADR (a de `R-NNN` no ROADMAP já é reprovada). Candidatos opcionais: modelo de CI mínimo que só roda o `check`, para quando não há máquina local disponível (dentro da exceção já prevista na regra de CI); regra de reaproveitar código existente antes de implementar, informando divergências; linha `Percurso:` no item (branch, commits, revisor, veredito); bloco curto "Como retomar" no topo do ROADMAP, substituído e não acumulado; publicação/deploy só com autorização do dono, com volta atrás documentada; regras de uma ferramenta de orquestração ficam fora das ADRs e do `AGENTS.md`.
  **Fora de escopo:** workflow de CI que regenera views e commita na `main` (contraria "sem GitHub Actions por padrão"; o hook cobre o caso local); roteiro de deploy, testes de linguagem específica e trava de suíte, próprios daquele projeto.
  **Validação:** `npm run check`; testes novos de `views.mjs` e `check.mjs`; scaffold de um projeto vazio a partir do seed; revisão independente por agente.
  **Riscos:** inchar o `AGENTS.md` do seed; limites de tamanho do `check` mal calibrados bloquearem push.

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
