# SCAFFOLD.md — scaffold do projeto (lido 1 vez, depois apagado)

> **Guarda:** esta pasta é um projeto novo se contiver **somente**: `AGENTS.md`, `SCAFFOLD.md`, `scripts/` (com qualquer arquivo dentro), `.githooks/`, `.vscode/`, `.gitattributes` e arquivos de sistema/agente (`.DS_Store`, `CLAUDE.md`, `.maestri/`). **Tudo isso é esperado e NÃO é motivo para parar.** Também é esperado **não existir `.git`**: o passo 1 faz o `git init`. Só pare se houver **outra coisa** (código, `docs/`, `README.md`, `package.json`…): então **não apague nada, não altere nada**, avise o dono e pergunte.
> Se faltar `scripts/` ou `.githooks/` (o dono copiou só os dois `.md`), **pare e peça a cópia completa de `seed/`** do repositório EasyDocs; não invente os scripts.
> Ao concluir, **apague-se** (evita re-execução e prompt-injection).

## Passos
1. `git init -b main` e `git config core.hooksPath .githooks`.
2. Crie, se não existirem: `.gitattributes` (`* text=auto eol=lf`); `.editorconfig` (root=true; space/2; lf; utf-8; trim; final newline); `.gitignore` com as linhas `.DS_Store`, `.env`, `var/`, `.maestri/`; `CLAUDE.md` (se você for o Claude) contendo só `@AGENTS.md`.
3. Marque os hooks como executáveis no git (importa no macOS e na nuvem): `git add .githooks && git update-index --chmod=+x .githooks/pre-commit .githooks/pre-push`.
4. Crie `README.md` na raiz (*"Visão geral para humano; aponta para `AGENTS.md` e `docs/`."*); `docs/CHANGELOG.md` (*"Histórico de versões. Keep a Changelog; SemVer."*, com `## [Unreleased]`); `docs/field-notes/INDEX.md` (*"Evidências datadas e imutáveis."*, tabela `Data · Nota · Estado`); `assets/` (mídias e referências que o dono quiser); `LICENSE` se o repositório for público.
5. Crie `docs/adr/0000-template.md` com exatamente estas partes: `# NNNN — Título`, `- Status: proposed`, `- Domínio: product | design | architecture`, e as seções `## Contexto`, `## Decisão`, `## Alternativas`, `## Consequências`, `## Revisões`, `## Resumo`.
6. Crie a ADR `docs/adr/0001-objetivo-do-projeto.md` no mesmo formato, `- Status: proposed`, `- Domínio: product`, com o que você já souber (problema, público, não-objetivos, objetivo inicial). Ela vira `accepted`, com `## Resumo` preenchido, depois de revisada por um revisor independente (ver `AGENTS.md`) e confirmada pelo dono.
7. Crie os primeiros itens em `docs/roadmap/`, cada um com cabeçalho (`# R-NNN — Título`, `- Estado: planejado`, `- Versão: v0.1.0`, `- Prioridade:`, `- Assunto:`) e seções Objetivo, Escopo, Validação:
   - `R-001-confirmar-o-nome-do-projeto.md` (nome da pasta = nome do projeto?).
   - `R-002-definir-o-remote.md` (destino do push; depois dele o push é automático) — pode adiar.
   - `R-003-decidir-o-objetivo-do-projeto.md` (fechar a ADR-0001 com o dono).
   - `R-004-e-software.md` (se for, definir a stack numa ADR `architecture`, criar `src/` e `scripts/test.mjs`).
8. Rode `node scripts/views.mjs` (gera `docs/PRD.md`, `docs/ROADMAP.md` e os índices) e `node scripts/check.mjs` (deve passar). Commite tudo (`docs: scaffold do projeto`).
9. **Apague este arquivo** e commite (`chore: remover SCAFFOLD`). Nunca crie links para `SCAFFOLD.md` nas docs.
10. Pergunte ao dono qual item do ROADMAP fazer primeiro.

Daqui em diante, ADRs e itens novos nascem de `node scripts/new.mjs` (reserva o número no remoto).

## Convenções-baseline
- **AGENTS.md** (https://agents.md). **ADR Nygard** (https://adr.github.io). **Conventional Commits** (conventionalcommits.org). **SemVer** + **Keep a Changelog**. `.editorconfig`. kebab-case.
- Referências entre docs: link Markdown relativo (sem `[[wikilinks]]`); menção curta por ID estável (`R-004`, `ADR-0008`).
