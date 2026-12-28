# Revisão do alinhamento às regras enxutas (`895e5f0`)

- Data: 2026-12-28
- Revisor: agente independente (Claude Opus 5.5), revisão leve
- Commit avaliado: `895e5f0` (branch `claude/project-thread-ynonfw`), `fix(seed): alinha check, modelo de item e docs às regras enxutas`
- Veredito: **aprovado** (sem P1; 1 P2 e 2 P3)

## O que foi conferido

1. **O que o `check` valida.** Conferido contra `seed/scripts/views.mjs` (linhas 44–48 e 65–67) e `seed/scripts/lib.mjs`. ADR: Status (lista fixa), Domínio (`product`, `design`, `architecture`) e Resumo (obrigatório só em `accepted`, até 800 caracteres, sem títulos). Item: Estado, Prioridade (inteiro a partir de 1 ou vazia) e as seções Objetivo, Escopo e Validação. O modelo de ADR do `new.mjs` traz `- Status: proposed`, `- Domínio: product` e as seis seções citadas. `Versão` agrupa o ROADMAP e prioridade vazia vai para o fim (`views.mjs`, `ordem` e `versoes`). A afirmação é verdadeira.
2. **`new.mjs` sem `## Percurso`.** O teste novo em `views.test.mjs` falha com o `new.mjs` anterior (`not ok 3`, ensaio numa cópia descartável) e passa com o atual.
3. **CONFORMANCE (C5, C6, C8).** Coerentes com o `AGENTS.md` do seed (resposta curta, aprovação explícita do dono para mudar o `AGENTS.md`, esqueleto antes da funcionalidade). Matriz com a coluna C8.
4. **README.** O link para a ADR 0023 resolve; o texto bate com o Resumo da ADR.
5. **R-025.** `seed/scripts/tags.mjs` (lista `PUBLIC`) só reconhece `.js/.ts` e variantes (`.mjs`, `.cjs`, `.jsx`, `.tsx`), `.py`, `.go` e `.rs`. A afirmação é verdadeira: `.pas`/`.dpr` passam sem conferência.
6. `npm run check`: aprovado (docs ok; 51/51 testes do seed; visualizador 1 aprovado e 6 pulados por falta de fixture, já registrado no R-019).

## Achados

- **P2 — contradiz a lista "Saem" da ADR 0023.** O item 1 da Decisão diz que saem "os detalhes do formato das tags e do cabeçalho de ADR e item". O commit volta a pôr no `AGENTS.md` (raiz e seed) o cabeçalho da ADR, as seções do modelo e o significado de `Versão`, `Prioridade` e `Assunto`. O motivo é bom (o agente não descobre sozinho o que `Versão` e `Assunto` fazem, e o texto anterior afirmava validação que não existe), mas a ADR `accepted` não descreve essa mudança no `AGENTS.md`, e a regra exige aprovação explícita do dono para ela. Levar ao dono antes do merge e, se aprovar, ajustar a frase da ADR 0023.
- **P3 — "exatamente" é forte.** O `check` também reprova nome de arquivo fora do padrão e número duplicado de ADR e item, e não confere as seções quando o Estado é inválido. O texto não precisa listar isso, mas o CHANGELOG e o R-019 dizem "exatamente".
- **P3 — o modelo de ADR traz seções que o `check` não exige.** Correto e declarado no texto ("já traz ... O `check` valida ..."); só registrar que Contexto, Decisão etc. continuam sem conferência, como o próprio R-019 (3) aponta.
