# R-025 — Conferências do check para Delphi e para o esqueleto

- Estado: concluído
- Data: 2026-12-28
- Versão: v1.2.0
- Prioridade: 1
- Assunto: check, tags, Delphi, Pascal, esqueleto, arquitetura

## Objetivo

Duas lacunas achadas em 2026-12-28, ao conferir o repositório contra a [ADR 0023](../../adr/0023-regras-enxutas-e-esqueleto-antes-da-primeira-funcionalidade.md). Cada uma muda o que o `check` reprova, então cada uma é decisão do dono antes de implementar. As duas partes foram aprovadas e implementadas em 2026-12-28; falta o merge, que o dono pediu para esperar. Prioridade 1 porque a stack principal do dono é Delphi.

## Escopo

1. **Tags no código em Delphi.** O `AGENTS.md` diz que toda entidade pública tem `@ADR`, `@PRD` ou `@ROADMAP` e que o `check` valida. Mas `seed/scripts/tags.mjs` só reconhece JavaScript e TypeScript, Python, Go e Rust. Num projeto Delphi (`.pas`, `.dpr`), e também em C#, Java, Kotlin, Dart e Swift, a regra fica sem conferência e o `check` passa calado. Proposta: reconhecer Pascal (classe, record e interface declarados em `type` e rotinas na seção `interface` da unit), com os comentários `//`, `{ }` e `(* *)`, e testes. Alternativa: escrever no `AGENTS.md` quais linguagens o `check` confere. **Aprovado pelo dono em 2026-12-28 e implementado** na mesma branch do PR #2 (unit `.pas`, seção `interface`, com teste); falta só o merge. Emenda na [ADR 0012](../../adr/0012-validacao-automatica-tags.md).
2. **Esqueleto sem ADR de arquitetura.** Hoje nada confere a seção Código do `AGENTS.md`. Uma conferência leve, igual para qualquer linguagem: quando `src/` tem arquivos, o `check` exige uma ADR `accepted` com `Domínio: architecture`. Não confere as camadas em si, que variam por linguagem. Alternativa: não conferir e confiar na regra escrita. **Aprovado pelo dono em 2026-12-28 e implementado** no `check.mjs`, com teste (sem código passa; código com ADR só proposta reprova; com ADR aceita passa). Emenda na [ADR 0023](../../adr/0023-regras-enxutas-e-esqueleto-antes-da-primeira-funcionalidade.md).

## Fora de escopo

Conferir a estrutura das pastas ou das classes: depende da linguagem e da ADR de cada projeto.

## Validação

Para cada parte aprovada: teste que falha sem a mudança, `check` aprovado no EasyDocs e numa cópia da semente, revisão independente leve.

## Resultado

2026-12-28, nuvem Linux, Node 22, merge `3293bec` (PR #2): as duas partes estão na `main`. `npm run check` aprovado (53 testes do seed; o visualizador com 1 aprovado e 6 não executados por falta de fixture, como antes). Revisão independente leve: [parecer](../../field-notes/2026-12-28-revisao-delphi-e-adr-de-arquitetura.md), ratifica; os dois P2 e um P3 corrigidos com teste. Limitações: em Delphi, constante entre parênteses na seção `interface` é cobrada como enumeração e genérico aninhado não é reconhecido; projetos já gerados que receberem o `check` novo reprovam se tiverem código em `src/` sem ADR de arquitetura aceita. Não executado: Delphi real no Windows.
