# R-021 — Entregar a semente já gerada, sem SCAFFOLD

- Estado: aguardando validação
- Versão: v1.2.0
- Assunto: seed, scaffold, init, determinismo

## Objetivo

Agentes de provedores diferentes interpretam cada um a seu modo os passos do `SCAFFOLD.md`. Como a semente é usada copiando a pasta inteira e renomeando, e o dono informou em 2026-12-02 que ela não precisa mais ser só dois arquivos, ela pode vir já gerada.

## Escopo

Aprovado pelo dono em 2026-12-03 ([ADR 0022](../adr/0022-semente-entregue-ja-gerada-com-init-mjs-no-lugar-do-scaffold.md)): `seed/` traz as docs prontas (ADR do objetivo em `proposed`, itens iniciais, índices); o `SCAFFOLD.md` dá lugar a um `scripts/init.mjs` curto que faz o que não se copia (repositório git, ativação e permissão dos hooks, primeiro commit); o `AGENTS.md` manda rodá-lo quando a pasta não tem git.

## Resultado em 2026-12-03

Windows 11, Node 24, commit `b27dbd3`: `npm run check` aprovado (testes do seed 44/44; visualizador 1 aprovado e 6 não executados por falta de fixture). `init` demonstrado numa cópia descartável de `seed/`. macOS, nuvem e agente real: não executados.

O dono quer terminar o ciclo de revisões antes do merge; em 2026-12-03 pediu um prompt para revisores de outros harnesses e levantou os pontos do R-023.

Em 2026-12-03 o dono aprovou o merge e o release. Um agente novo (OpenCode, na revisão externa) iniciou uma cópia até a primeira pergunta. O item fica aberto só pelo que a Validação pede e não foi executado: macOS e nuvem.

## Validação

Teste que copia `seed/` para uma pasta vazia, roda o `init` e o `check`; execução em Windows, macOS e nuvem; revisão independente.

## Percurso

- 2026-12-03 · feat/semente-gerada@63c1753 · revisões externas (Codex Desktop e OpenCode) · sem P1; P2 tratados no R-023 · [nota 1](../field-notes/2026-12-03-revisao-geral-codex-desktop-gpt-6.md) · [nota 2](../field-notes/2026-12-03-revisao-geral-opencode-muse-wonder.md)
- 2026-12-03 · feat/semente-gerada@c393d6c · agente independente (Claude Sonnet 5.5) · 4 P2, 5 P3; ADR-0022: diverge · [nota](../field-notes/2026-12-03-revisao-semente-gerada.md)
- 2026-12-03 · feat/semente-gerada@7264288 · mesmo revisor · anteriores resolvidos; 1 P2 novo, 2 P3; ADR-0022: ratifica · [nota](../field-notes/2026-12-03-reconferencia-semente-gerada.md)
- 2026-12-03 · feat/semente-gerada@90803b6 · mesmo revisor · aprovado, 2 P3; ADR-0022: ratifica · [nota](../field-notes/2026-12-03-conferencia-final-semente-gerada.md)
- 2026-12-03 · feat/semente-gerada@b27dbd3 · mesmo revisor · aprovado para merge; ADR-0022: ratifica · [nota](../field-notes/2026-12-03-ultima-checagem-semente-gerada.md)

## Riscos

- P3 aceito: com "dubious ownership" o `init` para, como deve, mas diz que o `.git` é irreconhecível e esconde a orientação do git sobre `safe.directory`.
- Não executado: macOS, nuvem, agente real seguindo o `AGENTS.md` (`docs/CONFORMANCE.md`), git anterior ao 2.28.
- O commit `c393d6c` concluiu o merge de `main` com mensagem `feat` em vez de `chore(merge)`; já enviado, não foi reescrito.
