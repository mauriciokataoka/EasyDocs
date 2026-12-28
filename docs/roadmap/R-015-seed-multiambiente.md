# R-015 — Seed multiambiente (Windows, macOS, nuvem Linux)

- Estado: aguardando validação
- Versão: v1.1.0
- Assunto: seed, nuvem, macOS, tag, release

## Objetivo

o mesmo repositório funciona nas três máquinas, com tag de release em todas. Aprovado pelo dono em 2026-12-02 e implementado no `seed/` (LF por `.gitattributes`, testes portáveis, hooks, `scripts/test.mjs`, sem CI, tag por git ou API com pendência publicada no release seguinte).

## Escopo

o que falta é validar fora do Windows. (1) Numa sessão de nuvem, num repositório descartável ou privado do dono, criar uma tag pela API: `gh api repos/{owner}/{repo}/git/tags` (annotated) e depois `git/refs`, e conferir com `git ls-remote --tags origin`. A mesma chamada funcionou a partir do Windows em 2026-12-02 (tag `teste-api-tag` criada e apagada), o que não prova a nuvem. (2) Se a nuvem recusar, criar `tag.yml` cujo job só roda em commit `chore(release)`. (3) Rodar `npm run check` no macOS e na nuvem.

**Achado de 2026-12-03, observado fora deste repositório, num ambiente de agente na nuvem (não reproduzido aqui):** o proxy recusou o push de tag pelo git, a criação da referência pela API (`git/refs`) e a criação de release; só o disparo manual de um workflow (`workflow_dispatch`) criou a tag. Se valer aqui, o caminho alternativo do `release.mjs` pela API não publica a tag nesse ambiente. **Decisão do dono em 2026-12-03:** a semente continua sem CI e não passa a depender dele; publicar a tag na nuvem fica para ser resolvido no futuro de outro modo.

**Repetido neste repositório em 2026-12-28 (nuvem do Claude Code):** o `npm run release` da v1.2.0 enviou o commit `chore(release)` para a `main`, mas o push da tag e o caminho pela API foram recusados; o script avisou e deixou a tag `v1.2.0` local, para o próximo release numa máquina com permissão publicá-la.

## Validação

`check` aprovado nos três ambientes e um release real em cada um com a tag no remoto.
