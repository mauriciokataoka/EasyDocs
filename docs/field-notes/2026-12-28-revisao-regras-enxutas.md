# Revisão das regras enxutas e do esqueleto antes da primeira funcionalidade (ADR-0023)

- Data: 2026-12-28
- Revisor: agente independente (Claude Opus 5.5)
- Commit avaliado: `ca8cfeb` (branch `claude/project-thread-ynonfw`), comparado com `f50a96a`.
- Escopo: revisão leve de `AGENTS.md`, `seed/AGENTS.md`, ADR-0023 e R-003 do seed: regra importante que sumiu, contradição entre raiz, seed e ADRs aceitas, e bloqueio real na seção de código (Delphi FMX).
- `npm run check`: aprovado (saída 0) no commit avaliado, Linux, ambiente de nuvem.

## Posição

**Complementa.** O corte é coerente com o pedido do dono e com a ADR-0007 (enxuto). Raiz e seed estão alinhados: as diferenças são só as esperadas (caminhos `scripts/` x `seed/scripts/`, início com `init.mjs`, ADR 0001 x ADR-0020, dispensa do esqueleto para os scripts do EasyDocs). Não há P1. Os achados abaixo pedem repor poucas linhas que a própria ADR-0023 diz manter; nenhum muda comportamento, escopo ou critério de pronto em relação às ADRs aceitas.

## Achados

1. **P2 — Critério de pronto encolheu, contra a ADR-0014 aceita.** "Pronto para revisão" perdeu "validação manual prevista feita" e "nenhuma regressão conhecida sem decisão explícita", e a regra de testes perdeu "interface ou integração difícil: validação manual registrada" (ADR-0014, itens 5 e 8). A ADR-0023 afirma que o critério não muda. Em Delphi FMX, onde tela quase não tem teste automático, um agente pode dar a tela por pronta sem validação manual. Sugestão: repor as três expressões, em uma linha cada, nos dois arquivos.
2. **P2 — Revisão de ADR não tem "o mesmo conteúdo da ADR-0021".** Sumiram duas partes do item 7 da ADR-0021: "nova rodada só se a decisão mudar além do proposto pelo revisor" e "o revisor commita a própria nota; se não puder, o autor commita sem editar". A primeira é justamente o freio contra ciclos longos que o dono pediu: sem ela, "toda ADR com a decisão alterada passa por revisor" pode ser lido como nova rodada a cada correção. Sugestão: repor as duas frases no parágrafo **Revisão**.
3. **P2 — Teste do exemplo em Delphi e `check` em todo ambiente.** O esqueleto exige caso de uso com teste já no primeiro trabalho, e `scripts/test.mjs` roda no `check`. Teste Delphi (DUnitX) precisa do compilador, que não existe na nuvem Linux nem no macOS; o `check` reprovaria ali, contra a ADR-0015 ("igual em todos os ambientes"). O problema já existia para `src/`, mas o esqueleto o antecipa para o primeiro dia. Não é bloqueio da regra, mas a ADR da stack precisa dizer o que `test.mjs` faz onde o compilador falta. Sugestão: citar isso no escopo do item do esqueleto em R-003 ou nas Consequências da ADR-0023.
4. **P3 — "Dependências chegam pelo construtor" em formulário FMX.** No Delphi, o formulário criado por `Application.CreateForm` tem construtor fixo (`Create(AOwner)`). Se a frase valer para a interface, o agente pode tentar mudar o construtor do form e quebrar a criação automática. Sugestão: deixar claro que a frase vale para domínio, aplicação e infraestrutura, e que a tela recebe o caso de uso por propriedade ou por um ponto de composição.
5. **P3 — "ADR da stack" e "ADR `architecture`".** A dispensa vai para a "ADR da stack" e o passo 4 pede uma ADR `architecture` com as camadas. Não fica claro se é a mesma ADR. Sugestão: dizer que pode ser a mesma.
6. **P3 — Linhas curtas removidas sem cobertura de script:** "mudança mista de código e docs conta como código" (branch); "hook que reprova por erro seu é só corrigir" (está na ADR-0021, mas não no `AGENTS.md`); "regra de ferramenta de orquestração não entra em ADR nem no `AGENTS.md`". Nenhuma faz o agente errar de forma grave; a primeira é a mais útil de manter.
