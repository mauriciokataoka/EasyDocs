# 0021 — Prioridade no ROADMAP, revisão de toda ADR, status rejected e regras de operação

- Status: proposed
- Domínio: product

## Contexto
Comparação do seed com outros projetos do dono, em 2026-12-02. Com um arquivo por item ([ADR 0019](0019-seed-prd-compilado-roadmap-por-item.md)), a ordem de prioridade, antes dada pela posição, sumiu do índice. Faltavam regras para ADR recusada, falha de automação, preparo do ambiente na nuvem e uso de dados reais em teste; e a revisão independente só valia para o trabalho, não para a decisão escrita.

## Decisão
Para o seed e para o EasyDocs. Os sete itens foram aprovados pelo dono em 2026-12-02; os limites e acréscimos descritos abaixo e em Revisões aguardam a aprovação dele:
1. Item do ROADMAP tem `Prioridade` (inteiro a partir de 1, ou vazio); o índice ordena por ela dentro da versão.
2. ADR `accepted` já autoriza implementar o que ela exige.
3. Automação que falha vira aviso e pergunta; o passo não é feito à mão sem avisar.
4. Status `rejected` para ADR recusada pelo dono, fora do PRD.
5. Projeto que precisa de preparo na nuvem declara um script idempotente executado no início da sessão.
6. Teste e `check` nunca usam dados reais.
7. Toda ADR escrita é revisada por ao menos um revisor independente, que ratifica, complementa ou diverge; o autor reanalisa e registra o que discordou e não modificou; só então a ADR segue para aprovação. Pedido do dono: funciona como a revisão de código.

### Limites propostos após a revisão (aguardam o dono)
- Item 2 não alcança item congelado nem trabalho adiado; mudança no `AGENTS.md` ou novidade estrutural só quando o texto aprovado a descreve.
- Item 3: sempre relatar; perguntar quando não der para corrigir a causa ou quando o caminho for fazer à mão ou contornar. Hook reprovado por erro do próprio agente é só corrigir; falha de hook que não é erro dele cai na regra.
- Item 7: ordem registrar, revisar, reanalisar, perguntar. Decisão vinda do dono pode nascer aceita, com revisão antes do merge ou da conclusão. Sem revisor disponível, registra-se `revisão não executada` e o dono decide. Nova rodada só se a decisão mudar além do proposto pelo revisor. O revisor commita a própria nota; se não puder, o autor commita sem editar.

## Alternativas
- Ordem escrita à mão num trecho do ROADMAP: o índice é gerado e a lista envelheceria. Rejeitada.
- Revisar só ADR de risco: o dono pediu todas.
- PR com squash e release automático por workflow: servem a um projeto com deploy automatizado, não ao método. Rejeitada pelo dono.

## Consequências
Cada decisão custa ao menos uma rodada de revisão. A prioridade precisa ser mantida por quem cria o item. O script de preparo é escrito por cada projeto; o seed não traz um.

## Revisões

- 2026-12-02 · agente independente (Claude Sonnet 5.5) · **diverge** (3 P2, 4 P3) · [parecer](../field-notes/2026-12-02-revisao-melhorias-seed.md). Reanálise do autor: os P2 e P3 foram aceitos e incorporados (limites acima e emenda na ADR 0016).
- **Mantido pelo autor, a confirmar pelo dono:** os acréscimos ao texto aprovado que o parecer apontou: "ordem explícita" e "reorganização" no item 2; deploy no item 3; motivo da recusa no 4; hook `SessionStart`, teste e segredos locais no 5; ADR alterada, complemento tratado como divergência no 7; motivo da ordem no item 1; no item 5, "não fazer nada fora da nuvem"; a ordem do item 7 permite perguntar antes só para formular a decisão; a exceção do item 2 cita apenas a publicação (além dos limites).
- 2026-12-02 · mesmo revisor · **complementa** (P2 anteriores resolvidos; 1 P3 de código) · [parecer](../field-notes/2026-12-02-reconferencia-melhorias-seed.md). Reanálise: complementos aceitos; nada discordado nesta rodada. Ao aceitar: incorporar os limites à Decisão e atualizar o Resumo.
- 2026-12-03 · revisor externo (Codex Desktop, GPT-6) · **ratifica** · [parecer](../field-notes/2026-12-03-revisao-geral-codex-desktop-gpt-6.md)
- 2026-12-03 · revisor externo (OpenCode, Muse Wonder) · **complementa** · [parecer](../field-notes/2026-12-03-revisao-geral-opencode-muse-wonder.md)
- Reanálise do autor: o complemento só lembra que os acréscimos dependem do dono.

## Resumo

O item do ROADMAP tem prioridade numérica que ordena o índice. Toda ADR escrita passa por revisor independente (ratifica, complementa ou diverge) e pela reanálise do autor, que informa o que não acatou, antes de seguir para aprovação; recusada fica `rejected`. ADR aceita já autoriza implementar. Automação que falha vira aviso e pergunta. Projeto que precisa de preparo na nuvem tem script idempotente. Teste e `check` nunca usam dados reais.
