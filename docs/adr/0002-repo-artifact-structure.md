Modelo Nygard para decisões de arquitetura. *Status · Contexto · Decisão · Consequências*.

# ADR 0002 — Estrutura de artefatos do repositório (EasyDocs)

- Status: accepted
- Domínio: architecture

## Contexto
O repositório não tem runtime; precisa de um conjunto estável de artefatos estáticos e de um fluxo reproduzível que o agente操作流程 (ler → inicializar → decidir → versionar).

## Decisão
Adotar a estrutura de pastas:
- `AGENTS.md` (raiz) — protocolo canônico do agente; fonte de verdade.
- `SCAFFOLD.md` (raiz, efêmero) — inicializador; cria `docs/` e se auto-apaga.
- `README.md` (raiz) — entrada p/ humano.
- `seed/` — entregável do gerador (cópia inalterada de `AGENTS.md`+`SCAFFOLD.md`); **não executar aqui**, só no projeto destino.
- `docs/` — `PRD` (âncora), `ROADMAP`, `CHANGELOG`, `adr/`.
- `docs/adr/` — ADRs Nygard indexados.
- `docs/history/` — arquivado off-graph.
- `assets/` — mídias/refs.

Fluxo: agente lê `AGENTS.md` → retoma via `ROADMAP`+`adr/`; se `SCAFFOLD.md` existir e a pasta só tiver os dois arquivos-base, executa 1×; iterações viram ADRs/`ROADMAP`; `CHANGELOG` reflete releases SemVer.

Convenções: ADR Nygard (adr.github.io), Keep a Changelog + SemVer, Conventional Commits, links Markdown relativos (ADR 0013).

## Consequências
- Estrutura previsível e agnóstica a stack.
- `seed/` desacoplado permite reuso como template.
- `docs/history/` fora do grafo evita poluição de navegação.

## Emenda de 2026-12-02

A estrutura vigente é a do Resumo: `AGENTS.md` e `SCAFFOLD.md` do gerador vivem em `seed/` (não há `SCAFFOLD.md` na raiz); o `AGENTS.md` da raiz é adaptado ao EasyDocs, não uma cópia; o PRD é gerado ([ADR 0019](0019-seed-prd-compilado-roadmap-por-item.md)).

## Emenda de 2026-12-03

O `SCAFFOLD.md` deixa de existir: `seed/` é um projeto novo já gerado, iniciado por `seed/scripts/init.mjs` ([ADR 0022](0022-semente-entregue-ja-gerada-com-init-mjs-no-lugar-do-scaffold.md)).

## Revisões

- 2026-12-03 · revisor externo (Codex Desktop, GPT-6) · **ratifica** · [parecer](../field-notes/2026-12-03-revisao-geral-codex-desktop-gpt-6.md)
- 2026-12-03 · revisor externo (OpenCode, Muse Wonder) · **ratifica** · [parecer](../field-notes/2026-12-03-revisao-geral-opencode-muse-wonder.md)

## Resumo

O repositório é o próprio gerador: `seed/` é o entregável, um projeto novo já gerado que se copia e renomeia (não se executa aqui); a raiz usa o mesmo método, com os scripts de `seed/scripts/`. Docs canônicas em `docs/` (PRD e índices gerados, ADRs, um arquivo por item do ROADMAP, CHANGELOG, field-notes, history). Na raiz, `README.md` é a entrada para humano e `assets/` guarda mídias e referências.
