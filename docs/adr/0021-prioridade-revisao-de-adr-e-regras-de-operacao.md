# 0021 — Prioridade no ROADMAP, revisão de toda ADR, status rejected e regras de operação

- Status: accepted
- Domínio: product

## Contexto
Comparação do seed com outros projetos do dono, em 2026-12-02. Com um arquivo por item ([ADR 0019](0019-seed-prd-compilado-roadmap-por-item.md)), a ordem de prioridade, antes dada pela posição, sumiu do índice. Faltavam regras para ADR recusada, falha de automação, preparo do ambiente na nuvem e uso de dados reais em teste; e a revisão independente só valia para o trabalho, não para a decisão escrita.

## Decisão
Para o seed e para o EasyDocs. Os sete itens foram aprovados pelo dono em 2026-12-02; os limites e acréscimos incorporados abaixo, em 2026-12-03.
1. Item do ROADMAP tem `Prioridade` (inteiro a partir de 1, ou vazio); o índice ordena por ela dentro da versão, e o motivo da ordem fica no texto do item.
2. ADR `accepted`, ou ordem explícita do dono, já autoriza implementar o que ela exige, inclusive documentos e reorganização. Não alcança item congelado nem trabalho adiado; mudança no `AGENTS.md` ou novidade estrutural só quando o texto aprovado a descreve; publicação continua com autorização própria.
3. Automação que falha (release, publicação, deploy) é sempre relatada, com o motivo. O agente pergunta quando não der para corrigir a causa ou quando o caminho for fazer o passo à mão ou contornar. Hook reprovado por erro do próprio agente é só corrigido; falha de hook que não é erro dele cai na regra.
4. Status `rejected` para ADR recusada pelo dono, com o motivo, fora do PRD.
5. Projeto que precisa de preparo na nuvem declara um script idempotente executado no início da sessão, que não faz nada fora da nuvem; segredos de desenvolvimento são gerados localmente e ficam fora do git.
6. O dono aprovou em 2026-12-05 o uso de cópias descartáveis de dados reais em testes, com proibição de tocar produção ou versionar dados reais e com `check` independente de rede e de cópias locais. A regra completa está nos arquivos `AGENTS.md` da raiz e da seed.
7. Toda ADR escrita, ou com a decisão alterada, é revisada por ao menos um revisor independente, que ratifica, complementa ou diverge; complemento que muda comportamento, contrato, escopo ou critério de pronto é divergência. Ordem: registrar, revisar, reanalisar (registrando o que se discordou e não modificou) e só então perguntar; a dúvida para formular a decisão pode ser perguntada antes. Decisão vinda do dono pode nascer aceita, com revisão antes do merge ou da conclusão. Sem revisor disponível, registra-se `revisão não executada` e o dono decide. Nova rodada só se a decisão mudar além do proposto pelo revisor. O revisor commita a própria nota; se não puder, o autor commita sem editar.

## Alternativas
- Ordem escrita à mão num trecho do ROADMAP: o índice é gerado e a lista envelheceria. Rejeitada.
- Revisar só ADR de risco: o dono pediu todas.
- PR com squash e release automático por workflow: servem a um projeto com deploy automatizado, não ao método. Rejeitada pelo dono.

## Consequências
Cada decisão custa ao menos uma rodada de revisão. A prioridade precisa ser mantida por quem cria o item. O script de preparo é escrito por cada projeto; o seed não traz um.

## Revisões

- 2026-12-05 · agente independente (Codex) · **ratifica** · [parecer](../field-notes/2026-12-05-revisao-redacao-dados-aprovada.md). Reanálise: observações aceitas como interpretação do texto aprovado; nada discordado.
- 2026-12-02 · agente independente (Claude Sonnet 5.5) · **diverge** (3 P2, 4 P3) · [parecer](../field-notes/2026-12-02-revisao-melhorias-seed.md). Reanálise do autor: os P2 e P3 foram aceitos e incorporados (limites acima e emenda na ADR 0016).
- **Mantido pelo autor, a confirmar pelo dono:** os acréscimos ao texto aprovado que o parecer apontou: "ordem explícita" e "reorganização" no item 2; deploy no item 3; motivo da recusa no 4; hook `SessionStart`, teste e segredos locais no 5; ADR alterada, complemento tratado como divergência no 7; motivo da ordem no item 1; no item 5, "não fazer nada fora da nuvem"; a ordem do item 7 permite perguntar antes só para formular a decisão; a exceção do item 2 cita apenas a publicação (além dos limites).
- 2026-12-02 · mesmo revisor · **complementa** (P2 anteriores resolvidos; 1 P3 de código) · [parecer](../field-notes/2026-12-02-reconferencia-melhorias-seed.md). Reanálise: complementos aceitos; nada discordado nesta rodada. Ao aceitar: incorporar os limites à Decisão e atualizar o Resumo.
- 2026-12-03 · revisor externo (Codex Desktop, GPT-6) · **ratifica** · [parecer](../field-notes/2026-12-03-revisao-geral-codex-desktop-gpt-6.md)
- 2026-12-03 · revisor externo (OpenCode, Muse Wonder) · **complementa** · [parecer](../field-notes/2026-12-03-revisao-geral-opencode-muse-wonder.md)
- Reanálise do autor: o complemento só lembra que os acréscimos dependem do dono.
- 2026-12-03 · dono do projeto · **aprovou** a decisão com os limites e acréscimos, inclusive os mantidos pelo autor.

## Resumo

O item do ROADMAP tem prioridade numérica que ordena o índice. Toda ADR escrita passa por revisor independente (ratifica, complementa ou diverge) e pela reanálise do autor, que informa o que não acatou, antes de seguir para aprovação; decisão vinda do dono pode nascer aceita, com revisão antes do merge. Recusada fica `rejected`. ADR aceita autoriza implementar, sem alcançar o congelado ou adiado. Automação que falha é relatada; contornar exige perguntar. Preparo para a nuvem é script idempotente. Testes podem usar cópias descartáveis de dados reais; não tocam produção nem versionam esses dados, e o `check` independe de rede e cópias locais.
