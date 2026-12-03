Modelo Nygard para decisões de arquitetura. *Status · Contexto · Decisão · Consequências*.

# ADR 0005 — Arquitetura do visualizador (núcleo compartilhado + cascas)

- Status: accepted
- Domínio: architecture

## Contexto
O visualizador precisa rodar tanto no VSCode quanto em HTML sem duplicar lógica de parsing/apresentação.

## Decisão
- **Núcleo compartilhado** (`src/core`): parsers e modelo — `discovery` (varre a pasta), `roadmap-parser`, `adr-parser`, `semver`, `markdown`, `fs`/`node-fs` (abstração de sistema de arquivos), `model` (tipos), `index`.
- **UI** (`src/ui`): `render`, `markdown-view`, `style.css` (apresentação renderizada na webview do VSCode).
- **VSCode host** (`src/vscode`): `extension` (entrypoint/customEditor), `webview`, `host-fs` (implementação de fs para o VSCode).
- **Build:** `esbuild` (`build.mjs`) gera `dist/extension.js` (cjs, external vscode), `dist/webview.js` (iife) e `dist/webview.css`.
- **Pontos de entrada VSCode:** customEditor `easydocs.structuredView` para `ROADMAP.md`/`CHANGELOG.md`; view `easydocsView` no explorer; comando `easydocs.showAdrs`.
- **Corpus de teste:** `docs(example)/` — doc real de projeto externo ("Mega Word Challenge": ROADMAP/CHANGELOG SemVer + 28 ADRs + history) usada como fixture.
- **Integração neste repo:** o pacote da extensão vive em `packages/vscode/` (a integrar; histórico via subtree do projeto Planner).

## Consequências
- Lógica de parsing única, reusada pela casca VSCode (webview).
- `node-fs`/`host-fs` isola acesso a arquivos para o ambiente VSCode.
- Código existente (Planner) **não validado em execução** — decidir *reaproveitar vs reescrever* no momento de implementar (ver ROADMAP).

## Resumo

Visualizador (congelado): núcleo compartilhado de parsers e modelo em `src/core`, apresentação em `src/ui` e host VSCode em `src/vscode`, com build por esbuild.
