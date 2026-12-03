Modelo Nygard para decisões de arquitetura. *Status · Contexto · Decisão · Alternativas · Consequências*.

# ADR 0014 — ROADMAP só aberto, IDs permanentes, critérios de pronto e evidência

- Status: accepted
- Domínio: product

## Contexto
O ROADMAP do EasyDocs era um checklist que acumulava `[x]`, misturando feito e aberto, sem identificadores estáveis. A documentação do ArchiveGuard (2026-10, `docs/DOCUMENTATION.md`) resolveu isso com roadmap só de trabalho aberto, arquivo de concluídos, IDs `R-XXX`, critérios de pronto e regras de evidência — mas ficou pesada (a própria auditoria dele aponta metodologia maior que PRD+API+ARCHITECTURE) e deixou itens virarem diário. O EasyDocs é genérico: adota o mecanismo, com rigor **conforme aplicável** ao escopo e risco de cada item (decisão do dono, 2026-10-15).

## Decisão
1. **ROADMAP = só trabalho aberto.** Concluído/cancelado vai **íntegro** para `docs/history/roadmap/R-NNN-titulo.md` (+ linha com palavras-chave em `docs/history/roadmap/INDEX.md`, p/ achar sem abrir arquivos grandes), com data, resultado, evidências e limitações acrescentados sem resumir o original.
2. **Formato compatível com o viewer (ADR 0008):** seções `## vX.Y.Z`; item = bullet `- **R-NNN — Título** · Estado: <estado>` com linhas indentadas `**Objetivo:**`, `**Escopo:**`, `**Validação:**` (obrigatórios) e, quando couber, `**Fora de escopo:**`, `**Dependências:**`, `**Riscos:**`, `**Critérios de pronto:**`. A **versão é a posição** do card; o **ID é a identidade** e nunca muda.
3. **IDs `R-NNN` permanentes, nunca reutilizados** (nem após concluir/cancelar). Antes de criar, consultar o ROADMAP e `docs/history/roadmap/INDEX.md`; o `check` falha em duplicata.
4. **Estados:** planejado · em implementação · aguardando validação · pronto para revisão · concluído · cancelado · substituído (cancelado/substituído levam motivo e link da decisão).
5. **Critérios de pronto (conforme aplicável):** implementação dentro do escopo; testes relevantes passam; validação manual prevista feita; docs, contratos e ADRs afetados atualizados; limitações e riscos residuais registrados; nenhuma regressão conhecida sem decisão explícita.
6. **Dois passos, sem o dono como portão** (emenda de 2026-10-15): "pronto para revisão" ≠ "concluído". Conclui quando o `check` passou, o funcionamento foi **demonstrado** (o agente mostra o trabalho funcionando) e houve **revisão independente por agente** (outro agente/modelo que tenta provar que não funciona; mais risco ⇒ mais revisores; falha ⇒ o próprio agente corrige e repete). O dono vê a evidência e pode reabrir; não revisa código. Tarefa mecânica verificável por comandos dispensa revisor (registrar).
7. **Evidência honesta:** cada evidência vale para o subitem que prova, com data, ambiente/revisão e resultado `aprovado | falhou | não executado`; registrar a causa de falhas e de verificações não feitas; nunca apresentar verificação parcial como aprovação completa. O detalhe vive em `docs/field-notes/`; o item só linka (não vira diário).
8. **Testes:** correção de bug exige teste de regressão; TDD seletivo (teste primeiro para regra nova, de risco alto ou isolável; UI/integração difícil → validação manual registrada); um comando de verificação por projeto (ADR 0015).

## Alternativas
- **Manter o checklist com `[x]`:** simples, mas cresce sem fim e não dá chave estável ao viewer/arraste. Rejeitada.
- **Copiar o modelo do ArchiveGuard inteiro** (todos os campos sempre; `DOCUMENTATION.md` separado): rigor desproporcional para projetos pequenos. Rejeitada; campos extras só "quando couber".
- **Aceite do dono como portão de conclusão (versão original desta ADR):** o dono deixou de revisar código; agentes provam e se revisam. Substituída por esta emenda.
- **Rigor fixo por nível de risco no PRD:** mais uma estrutura a manter. Rejeitada pelo dono; fica "conforme aplicável".

## Consequências
- Retomada mais rápida: só o aberto é lido.
- IDs estáveis sobrevivem a reordenação por arraste (a versão muda, o ID não).
- Custo: disciplina de arquivar a cada conclusão; o arquivo cresce em **muitos arquivos pequenos, indexados** (sem arquivos grandes).
- O viewer lê o novo ROADMAP sem mudança de código (bullets de topo = cards; linhas indentadas = corpo).

## Emenda de 2026-12-02

O formato do item, o lugar da versão e a compatibilidade com o viewer descritos no item 2 e nas Consequências foram substituídos pela [ADR 0019](0019-seed-prd-compilado-roadmap-por-item.md): um arquivo por item, versão no campo `Versão`, e o viewer congelado não lê esse formato. Continuam valendo o roadmap só aberto, os IDs permanentes, os estados (com o acréscimo de `congelado`), os critérios de pronto, a evidência e as regras de teste.

## Resumo

O ROADMAP guarda só trabalho aberto; item encerrado é arquivado íntegro, com resultado e evidências. IDs `R-NNN` são permanentes e nunca reutilizados. Pronto para revisão não é concluído: concluir exige `check`, demonstração e revisão independente por agente, sem o dono como portão. Evidência é honesta: parcial nunca conta como aprovação. O formato atual do item está na [ADR 0019](0019-seed-prd-compilado-roadmap-por-item.md).
