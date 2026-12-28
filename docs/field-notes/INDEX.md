Índice de notas de campo: evidências datadas e imutáveis de validação e uso real.

# Notas de campo

Cada nota (`AAAA-MM-DD-assunto.md`) registra ambiente, comandos, resultados, limitações e hipóteses. Não é decisão (ADR) nem arquivo morto (`docs/history/`). Não reescreva uma nota para parecer decisão definitiva: correções entram em nova nota. Quando uma nota gerar decisão, crie ADR; quando gerar trabalho, crie item no [ROADMAP](../ROADMAP.md).

| Data | Nota | Estado |
|---|---|---|
| 2026-12-28 | [Revisão de Delphi nas tags e da ADR de arquitetura (`8f38669`, `76dd926`)](2026-12-28-revisao-delphi-e-adr-de-arquitetura.md) | aprovado; ADR-0012 e ADR-0023: ratifica; sem P1; 2 P2 (código comentado em `{ }` cobrado, `type` na mesma linha ignorado), 4 P3; check passou |
| 2026-12-28 | [Revisão do alinhamento às regras enxutas (`895e5f0`)](2026-12-28-revisao-alinhamento-regras-enxutas.md) | aprovado; sem P1; 1 P2 (volta detalhe de cabeçalho que a ADR-0023 tira, pede ok do dono), 2 P3; check passou |
| 2026-12-28 | [Revisão das regras enxutas (ADR-0023, `ca8cfeb`)](2026-12-28-revisao-regras-enxutas.md) | complementa; sem P1; 3 P2 (critério de pronto da ADR-0014, freio de rodadas da ADR-0021, teste Delphi no `check`), 3 P3; check passou |
| 2026-12-05 | [Revisão da redação aprovada sobre dados em testes](2026-12-05-revisao-redacao-dados-aprovada.md) | ratifica; destaca consistência da ADR-0021 e limites da consulta pública |
| 2026-12-05 | [Revisão da proposta sobre dados em testes](2026-12-05-revisao-regra-dados-teste.md) | complementa; recomenda separar `check` autossuficiente de validação manual com cópias reais |
| 2026-10-15 | [Conformância do `seed/` em vários modelos](2026-10-15-conformancia-seed.md) | 8 ambiguidades corrigidas; Kimi/DeepSeek (2 arquivos) não executados |
| 2026-10-22 | [Guarda do SCAFFOLD mal lida pelo ChatGPT](2026-10-22-guarda-scaffold-chatgpt.md) | guarda corrigida; reteste pendente |
| 2026-12-02 | [Evolução do ROADMAP num projeto derivado](2026-12-02-evolucao-roadmap-derivado.md) | arquivamento parou em 11-09; propostas em R-017 |
| 2026-12-02 | [Revisão independente do seed (`feat/seed-adr-roadmap`)](2026-12-02-revisao-seed-adr-roadmap.md) | reprovado: 4 P1, 9 P2 |
| 2026-12-02 | [Reconferência do seed em `5618ce9`](2026-12-02-reconferencia-seed-adr-roadmap.md) | reprovado: P1 anteriores corrigidos; 1 P1 novo (tags no release) |
| 2026-12-02 | [Terceira revisão do seed em `4fe5316`](2026-12-02-terceira-revisao-seed-adr-roadmap.md) | aprovado com ressalvas P3 |
| 2026-12-02 | [Revisão da migração do EasyDocs (`a3bda43`)](2026-12-02-revisao-migracao-easydocs.md) | reprovado: 1 P1 (anterior à migração), 4 P2 |
| 2026-12-02 | [Reconferência da migração do EasyDocs (`e506e42`)](2026-12-02-reconferencia-migracao-easydocs.md) | aprovado com ressalvas: 1 P2 (testes fora de hook), 5 P3 |
| 2026-12-02 | [Conferência final da migração do EasyDocs (`6e77aae`)](2026-12-02-conferencia-final-migracao-easydocs.md) | aprovado para merge; 2 P3 |
| 2026-12-02 | [Revisão das melhorias do seed e da ADR-0021 (`dceff80`)](2026-12-02-revisao-melhorias-seed.md) | código aprovado (2 P3); ADR-0021: diverge (3 P2, 4 P3) |
| 2026-12-02 | [Reconferência das melhorias do seed e da ADR-0021 (`e35b233`)](2026-12-02-reconferencia-melhorias-seed.md) | código aprovado (1 P3); ADR-0021: complementa; merge depende do dono |
| 2026-12-03 | [Revisão da semente gerada e da ADR-0022 (`c393d6c`)](2026-12-03-revisao-semente-gerada.md) | código: 4 P2, 5 P3; ADR-0022: diverge (itens 3 e 4) |
| 2026-12-03 | [Reconferência da semente gerada (`7264288`)](2026-12-03-reconferencia-semente-gerada.md) | anteriores resolvidos; 1 P2 novo, 2 P3; ADR-0022: ratifica |
| 2026-12-03 | [Conferência final da semente gerada (`90803b6`)](2026-12-03-conferencia-final-semente-gerada.md) | aprovado para merge no escopo; 2 P3; ADR-0022: ratifica |
| 2026-12-03 | [Última checagem da semente gerada (`b27dbd3`)](2026-12-03-ultima-checagem-semente-gerada.md) | aprovado para merge; 1 observação P3; ADR-0022: ratifica |
| 2026-12-03 | [Revisão do início simplificado (`80ff5a5`)](2026-12-03-revisao-inicio-simplificado.md) | 2 P2, 5 P3; ADR-0022: diverge (item 5); ADR-0020: complementa |
| 2026-12-03 | [Reconferência do início simplificado (`0866c8e`)](2026-12-03-reconferencia-inicio-simplificado.md) | 2 P2 corrigidos; 3 P3; ADR-0022 e ADR-0020: ratifica |
| 2026-12-03 | [Última checagem do início simplificado (`e5a7131`)](2026-12-03-ultima-checagem-inicio-simplificado.md) | aprovado para merge; ADR-0022 e ADR-0020: ratifica |
| 2026-12-03 | [Revisão geral — Codex Desktop / GPT-6](2026-12-03-revisao-geral-codex-desktop-gpt-6.md) | 2 P2, 1 P3; check passou; sessão nova bloqueada pelo harness; parecer de todas as ADRs |
| 2026-12-03 | [Revisão geral — OpenCode / Muse Wonder](2026-12-03-revisao-geral-opencode-muse-wonder.md) | sem P1; 2 P2 confirmados, 3 P3; check e build passaram; sessão nova iniciou e perguntou R-001; parecer de todas as ADRs |
| 2026-12-03 | [Reconferência das correções dos achados externos (`5d2f7ef`)](2026-12-03-reconferencia-achados-externos.md) | P2 externos corrigidos; 1 P2 novo, 3 P3; ADRs 0006, 0008 e 0010: ratifica |
| 2026-12-03 | [Última checagem das correções dos achados externos (`c9fc8ba`)](2026-12-03-ultima-checagem-achados-externos.md) | aprovado para merge; só P3 residuais |
