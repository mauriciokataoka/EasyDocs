# R-020 — Melhorias do seed aprovadas em 2026-12-02

- Estado: concluído
- Data: 2026-12-03
- Versão: v1.1.0
- Prioridade: 1
- Assunto: prioridade, revisão de ADR, rejected, automação, nuvem, testes

## Objetivo

Levar ao `seed/` e ao próprio EasyDocs as melhorias que o dono aprovou em 2026-12-02, depois de comparar o método com outros projetos dele.

## Escopo

1. Campo `Prioridade` no item, usado para ordenar o índice do ROADMAP (a ordem se perdeu com um arquivo por item).
2. Decisão aprovada (ADR `accepted`) já autoriza implementar, sem nova permissão.
3. Automação que falha (release, publicação) vira aviso e pergunta; o agente não faz o passo à mão sem avisar.
4. Status `rejected` para ADR recusada pelo dono.
5. Projeto que precisa de preparo para rodar na nuvem declara um script idempotente, executado no início da sessão.
6. Teste e `check` nunca usam dados reais.
7. Toda ADR escrita é revisada por ao menos um revisor independente (ratifica, complementa ou diverge; concordar não autoriza implementar) e só vai para aprovação depois de o autor reanalisar, mostrando o que discordou da revisão e não modificou.
8. Duas ressalvas P3 da [conferência final da migração](../../field-notes/2026-12-02-conferencia-final-migracao-easydocs.md): a limpeza do ambiente do git preserva a configuração passada por `git -c`; o teste do `new.mjs` com `GIT_DIR` herdado passa a falhar sem a limpeza.

Prioridade 1 porque os demais itens abertos partem das regras que este fixa.

## Fora de escopo

Squash por PR e `release-please`; workflow de CI; preferências de resposta no arquivo de configuração do agente; regra obrigatória de procurar código reaproveitável.

## Validação

`npm run check`; teste para cada comportamento novo dos scripts; revisão independente do código e da [ADR-0021](../../adr/0021-prioridade-revisao-de-adr-e-regras-de-operacao.md).

## Percurso

- 2026-12-03 · feat/semente-gerada@63c1753 · revisões externas (Codex Desktop e OpenCode) · sem P1; P2 tratados no R-023 · [nota 1](../../field-notes/2026-12-03-revisao-geral-codex-desktop-gpt-6.md) · [nota 2](../../field-notes/2026-12-03-revisao-geral-opencode-muse-wonder.md)
- 2026-12-02 · feat/melhorias-seed@dceff80 · agente independente (Claude Sonnet 5.5) · código aprovado; ADR-0021: diverge · [nota](../../field-notes/2026-12-02-revisao-melhorias-seed.md)
- 2026-12-02 · feat/melhorias-seed@e35b233 · mesmo revisor · código aprovado (1 P3); ADR-0021: complementa · [nota](../../field-notes/2026-12-02-reconferencia-melhorias-seed.md)
- 2026-12-02 · correção do P3 (só isolamento do ambiente dos testes, sem comportamento novo): revisor dispensado, verificada por comando.

## Resultado

Em 2026-12-03 o dono aprovou a ADR-0021 com os limites e acréscimos, o merge e o release. Os sete itens e as duas ressalvas P3 estão no `seed/` e no EasyDocs. Evidência: `npm run check` aprovado no Windows 11, Node 24, sobre o conteúdo mesclado (testes dos scripts 51/51; visualizador 1 aprovado, 6 não executados por falta de fixture); revisões independentes no Percurso. Limitações: macOS e nuvem não executados; o preparo para a nuvem é regra, e o seed não traz um script.
