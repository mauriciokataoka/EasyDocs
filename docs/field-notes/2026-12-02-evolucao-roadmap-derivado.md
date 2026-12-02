# Evolução do ROADMAP num projeto derivado do seed

- Data: 2026-12-02. Fonte: histórico Git (somente leitura, após `git fetch`), medido no último commit de cada dia que tocou o ROADMAP ou o arquivo.

## Linha do tempo no EasyDocs
- 2026-07-13: ROADMAP em checklist `[x]`, que acumulava o feito.
- 2026-10-15: [ADR 0014](../adr/0014-roadmap-aberto-ids-criterios-de-pronto.md): só trabalho aberto, IDs `R-NNN`, um arquivo por item **arquivado** e índice com palavras-chave **do arquivo**. Os itens ativos nunca tiveram arquivo próprio nem índice.

## Medições no projeto derivado

| Data | Tamanho do ROADMAP | Itens no ROADMAP | Itens arquivados |
|---|---|---|---|
| 2026-10-15 | 6 KB | 10 | 2 |
| 2026-10-21 | 8 KB | 5 | 21 |
| 2026-10-29 | 25 KB | 9 | 33 |
| 2026-11-03 | 52 KB | 14 | 34 |
| 2026-11-09 | 76 KB | 15 | 39 |
| 2026-11-17 | 145 KB | 32 | 39 |
| 2026-11-25 | 355 KB | 72 | 39 |
| 2026-12-02 | 676 KB | 124 | 39 |

## Observações
- Até 11-09 o arquivamento acompanhava o trabalho. O último item arquivado é de 2026-11-09.
- 11-03: houve uma limpeza manual (pareceres colados nos itens foram movidos para field-notes); o crescimento voltou.
- 11-29: surgiu um bloco de retomada no topo, que acumulou estados antigos.

## Hipóteses (não verificadas)
- Nada automatiza nem cobra o arquivamento: o `check` não olha estado nem tamanho.
- Concluir exige revisão e demonstração; itens publicados ficaram em estados intermediários.
- Vários agentes escrevendo no mesmo arquivo favorecem anexar em vez de reescrever.
