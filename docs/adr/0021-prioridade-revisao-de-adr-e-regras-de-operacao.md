# 0021 — Prioridade no ROADMAP, revisão de toda ADR, status rejected e regras de operação

- Status: accepted
- Domínio: product

## Contexto
Comparação do seed com outros projetos do dono, em 2026-12-02. Com um arquivo por item ([ADR 0019](0019-seed-prd-compilado-roadmap-por-item.md)), a ordem de prioridade, antes dada pela posição, sumiu do índice. Faltavam regras para ADR recusada, falha de automação, preparo do ambiente na nuvem e uso de dados reais em teste; e a revisão independente só valia para o trabalho, não para a decisão escrita.

## Decisão
Aprovada pelo dono em 2026-12-02, para o seed e para o EasyDocs:
1. Item do ROADMAP tem `Prioridade` (inteiro a partir de 1, ou vazio); o índice ordena por ela dentro da versão.
2. ADR `accepted` já autoriza implementar o que ela exige.
3. Automação que falha vira aviso e pergunta; o passo não é feito à mão sem avisar.
4. Status `rejected` para ADR recusada pelo dono, fora do PRD.
5. Projeto que precisa de preparo na nuvem declara um script idempotente executado no início da sessão.
6. Teste e `check` nunca usam dados reais.
7. Toda ADR escrita é revisada por ao menos um revisor independente, que ratifica, complementa ou diverge; o autor reanalisa e registra o que discordou e não modificou; só então a ADR segue para aprovação. Pedido do dono: funciona como a revisão de código.

## Alternativas
- Ordem escrita à mão num trecho do ROADMAP: o índice é gerado e a lista envelheceria. Rejeitada.
- Revisar só ADR de risco: o dono pediu todas.
- PR com squash e release automático por workflow: servem a um projeto com deploy automatizado, não ao método. Rejeitada pelo dono.

## Consequências
Cada decisão custa ao menos uma rodada de revisão. A prioridade precisa ser mantida por quem cria o item. O script de preparo é escrito por cada projeto; o seed não traz um.

## Revisões

## Resumo

O item do ROADMAP tem prioridade numérica que ordena o índice. Toda ADR escrita passa por revisor independente (ratifica, complementa ou diverge) e pela reanálise do autor, que informa o que não acatou, antes de seguir para aprovação; recusada fica `rejected`. ADR aceita já autoriza implementar. Automação que falha vira aviso e pergunta. Projeto que precisa de preparo na nuvem tem script idempotente. Teste e `check` nunca usam dados reais.
