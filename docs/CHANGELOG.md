Histórico de versões. Formato Keep a Changelog (keepachangelog.com); versionamento SemVer (semver.org).

# Changelog

Todas as versões significativas documentadas aqui. O formato segue [Keep a Changelog](https://keepachangelog.com) e o versionamento [SemVer](https://semver.org).

## [Unreleased]

## [1.2.0] - 2026-12-28

### Added
- O `check` reprova código em `src/` sem ADR de arquitetura aceita ([ADR 0023](adr/0023-regras-enxutas-e-esqueleto-antes-da-primeira-funcionalidade.md)).
- O `check` confere as tags no código Delphi: declarações da seção `interface` das units `.pas`, com comentário `//`, `{ }` ou `(* *)` ([ADR 0012](adr/0012-validacao-automatica-tags.md)).

### Changed
- `AGENTS.md` da raiz e do seed: diz o que o `check` de fato valida em ADR e item (a versão enxuta dizia que validava todo o cabeçalho e as seções) e volta a explicar `Versão`, `Prioridade` e `Assunto` do item.
- Seed: o modelo de item criado por `new.mjs` não traz mais a seção Percurso, que saiu das regras.
- `CONFORMANCE.md` alinhado às regras novas: resposta curta (C5), aprovação do dono para mudar o `AGENTS.md` (C6) e esqueleto antes da funcionalidade (C8, com tarefa de código).
- `AGENTS.md` da raiz e do seed enxutos: cerca de um terço menos texto; sai o que os scripts já garantem e o formato fixo da resposta no chat; revisão leve durante o desenvolvimento ([ADR 0023](adr/0023-regras-enxutas-e-esqueleto-antes-da-primeira-funcionalidade.md)).
- Seed: todo projeto com código monta o esqueleto (camadas, classes base, caso de uso de exemplo com teste, ADR de arquitetura) antes da primeira funcionalidade, orientado a objeto quando a linguagem permitir.
- Regra de dados em testes aplicada à raiz e à seed: `check` independente de rede e de cópias locais; totais em docs não podem identificar registros individuais.
- Seed: testes e `check` não tocam em produção; cópias de dados reais podem ser usadas fora do git para conferir fidelidade, e o `check` passa com o conteúdo versionado.

## [1.1.0] - 2026-12-03

### Changed
- Seed já gerada: copiar a pasta e renomear; o `SCAFFOLD.md` deixa de existir ([ADR 0022](adr/0022-semente-entregue-ja-gerada-com-init-mjs-no-lugar-do-scaffold.md)).
- Início feito pelo agente, a partir do pedido *Leia o AGENTS.md e inicie o projeto*: confere git, Node e o autor do git, roda `scripts/init.mjs` e entrevista só sobre o projeto; sai o item "O projeto é software?"; o método não prevê instalação em projeto existente.

### Fixed
- A página inicial (`index.html`) mandava rodar `npx easydocs init`, um pacote que este projeto não publica.

### Added
- Seed: `Prioridade` no item do ROADMAP; status `rejected`; revisão independente de toda ADR antes da aprovação; ADR aceita autoriza implementar; automação que falha vira aviso; script de preparo para a nuvem; testes sem dados reais ([ADR 0021](adr/0021-prioridade-revisao-de-adr-e-regras-de-operacao.md)).

### Fixed
- A limpeza do ambiente do git preserva a configuração passada por `git -c`, nos scripts e nos hooks.
- Item encerrado com erro não é mais arquivado.
- O `check` aceita âncora de título com código inline; só vale como rastreabilidade a tag completa e dentro de comentário.

## [1.0.1] - 2026-12-02

### Changed
- O próprio EasyDocs usa o formato do seed (R-018): PRD gerado das ADRs, um arquivo por item do ROADMAP, scripts rodados de `seed/scripts/`; os documentos gerados citam o caminho real do script.

### Fixed
- `git push` a partir de um worktree ligado, com os hooks ativos, fazia os testes escreverem no repositório real (variáveis `GIT_DIR` herdadas pelo `pre-push`).
- `new.mjs` sem hooks ativos enviava documentos gerados com o caminho errado do script quando ele não está em `scripts/`.
- Fora de hook (alias do git, `rebase -x`), `check`, `new.mjs` e os testes também deixam de herdar `GIT_DIR`; a reserva repete quando o remoto falha ao migrar objetos e funciona de subpasta; o `check` por atalho de pasta não acusa gerado desatualizado.

## [1.0.0] - 2026-12-02

### Changed
- **Seed (ADR 0019), com quebra de formato para projetos novos:** `docs/PRD.md` gerado dos resumos das ADRs; um arquivo por item do ROADMAP com índice e arquivamento automáticos; saem `ARCHITECTURE.md`, `DESIGN.md` e o domínio `protocol`; `CLAUDE.md` versionado só importa o `AGENTS.md`; regras de revisão independente e de publicação.

### Added
- `new.mjs` (reserva de números), hook `pre-commit`, `.gitattributes`, `scripts/test.mjs` obrigatório quando há código.

### Fixed
- Seed no Windows (fim de linha, testes, `npm` no release); títulos de seção com sufixo; release com tag recusada, clone raso, remoto adiantado ou ausente.

## [0.4.0] - 2026-10-15

## [0.3.3] - 2026-10-15

### Fixed
- **Conformância (R-007, 1ª rodada, 2026-10-15):** `SCAFFOLD` funciona só com `AGENTS.md`+`SCAFFOLD.md` (scripts opcionais, R-006 semeado); `AGENTS.md` esclarece domínios de ADR, que pastas de código não são I0, quando o revisor pode ser dispensado e o tipo de commit de merge; `check` aceita INDEX de ADR com link; docs não devem linkar `SCAFFOLD.md`.
- Nota: o release `0.3.1` deveria ter sido `0.4.0` (bug do `release.mjs`, corrigido em `0.3.2`, que só olhava o commit mais recente). Tags publicadas não são reescritas; a próxima `feat` segue normalmente.

## [0.3.2] - 2026-10-15

## [0.3.1] - 2026-10-15

### Changed
- **Regras novas no `AGENTS.md` (raiz e seed):** docs direto na `main`, código sempre em branch; nunca commitar segredos; estado `congelado`. Release só roda na `main`; primeiro release = `0.1.0`.
- **Viewer (`packages/vscode`) congelado** ([ADR 0017](adr/0017-congelar-viewer.md)); ADR 0011 superseded pela 0015.
- **`seed/SCAFFOLD.md`** atualizado: guarda aceita `scripts/`, `.githooks/`, `.vscode/`; ADR `INDEX`; ROADMAP semeado no novo formato; `release.mjs`.

## [0.3.0] - 2026-10-15

### Changed
- **Metodologia importada da documentação do ArchiveGuard, generalizada (ADRs 0013–0016):** `AGENTS.md` (raiz e `seed/`) reescrito como fonte normativa única; ROADMAP passa a conter só trabalho aberto, com IDs `R-NNN` permanentes, estados e critérios de pronto "conforme aplicável"; concluídos vão íntegros para `docs/history/roadmap/`; evidência honesta e testes de regressão como regra.
- **Fim dos wikilinks/Obsidian (ADR 0013):** links Markdown relativos com âncora, IDs estáveis em texto; ADR 0003 superada nessa parte.
- **`history/` movido para `docs/history/`** (espelha a estrutura dos projetos gerados); índice do roadmap arquivado ganha coluna de palavras-chave.
- **Tag e push deixam de exigir aval do dono; conclusão deixa de exigir aceite do dono** — passa a exigir `check` + demonstração + revisão independente por agente (ADR 0014, emendada). **ADR 0007 (estilo verboso) aceita.**
- **Status de ADR padronizado** (`proposed | accepted | superseded | deprecated`; `active` abolido); modelo de ADR ganha `Alternativas`.

### Added
- **`scripts/views.mjs`:** gera `docs/ARCHITECTURE.md` e `docs/DESIGN.md` a partir das ADRs aceitas (ADR 0018); o `check` reprova view desatualizada.
- **`scripts/tags.mjs`:** o `check` valida tags `@ADR/@PRD/@ROADMAP` e a existência da referência (ADR 0012, agora `accepted`; `.taglintrc`).
- **Release automático** (`seed/scripts/release.mjs`, `npm run release`): bump SemVer pelos Conventional Commits, `[Unreleased]`→versão, espelho de manifestos, commit `chore(release)`, tag annotated e push, sem aprovação do dono (ADR 0015, emendada).
- `docs/field-notes/` (evidências datadas e imutáveis).
- `check` local: `seed/scripts/check.mjs` (links, âncoras, wikilinks, ADRs × INDEX, IDs únicos, versão × CHANGELOG), `npm run check`, hook `.githooks/pre-push` (`npm run hooks`). Política de CI mínima/opt-in (ADR 0015); nenhum workflow criado.

## [0.2.0] - 2026-07-13

### Added
- **Integração do visualizador (ADR 0009):** código do projeto Planner copiado em `packages/vscode/` (extensão VSCode); monorepo com gerador na raiz + plugin. Versionamento **unificado** (produto combinado em `0.2.0`).
- **ADR 0008 (proposed):** mapeamento ROADMAP ↔ SemVer por posição — cards arrastáveis reordenam e reenumeram a versão automaticamente; features órfãs recebem versão pela posição (especifica a regra subjacente à ADR 0006).
- **Fix (viewer):** F5 agora builda via `preLaunchTask` (`tasks.json`) — `dist/` é gitignorado e o webview o lê em runtime, então sem build o editor quebrava ao abrir.
- **`docs/adr/INDEX.md` criado** — faltava, embora referenciado por `AGENTS.md` e ADR 0001; indexa os ADRs 0001–0008.
- **ROADMAP:** seção "Visualizador (herdado do Planner)" com as tarefas de implementação do plugin VSCode trazidas do Planner (writer roundtrip, órfãs por posição, busca por versão/treeview, arraste+auto-renumeração SemVer, build esbuild, custom editor, painel, testes, VSIX).
- **PRD:** âncora do visualizador (problema de reordenar prioridades + não-objetivos: sem edição livre, sem multi-usuário, sem nuvem).

### Changed
- PRD/ARCHITECTURE: esclarecem que EasyDocs é um **gerador de projetos** e `seed/` é a semente copiável (não executada no próprio repo).
- **ADR 0001 ativa:** `PRD.md` vira âncora mínima; `ARCHITECTURE`/`DESIGN` são **views virtuais** (plugin, sem arquivo físico) montadas de ADRs por domínio. Aplicado em `AGENTS.md` (raiz+seed), `seed/SCAFFOLD.md`; stubs físicos removidos.
- Novos ADRs: 0002 (estrutura de artefatos) e 0003 (camadas de leitura/apresentação).

### Added
- **ADRs 0004/0005/0006** trazem as especificações do projeto Planner (EasyDocs): produto visualizador, arquitetura do núcleo compartilhado + plugin VSCode, e experiência de visualização (SemVer/cards/busca/pastas virtuais `decisions`/`Project`/`architecture`/`design`).
- `seed/SCAFFOLD.md`: seção de convenções agora cita a spec **AGENTS.md** (https://agents.md), alinhada a ADR/Changelog/SemVer.
- `seed/AGENTS.md` reescrito no estilo "conciso porém desambiguado" (ADR 0007): linguagem natural, sem setas `->`, glossário de siglas, regras DEVE/DEVERIA, exemplos pontuais.
- `docs/CONFORMANCE.md`: roteiro de validação cross-modelo do `seed/AGENTS.md` (tarefa fixa + critérios C1–C7).

## [0.1.0] - 2026-07-13

### Added
- Scaffold inicial: `AGENTS.md`, `README.md`, `docs/` (PRD, ARCHITECTURE, DESIGN, ROADMAP, CHANGELOG), `docs/adr/` (índice + template Nygard), `docs/history/`, `assets/`, `.editorconfig`, `.gitignore`.
- `LICENSE` MIT; convenções baseline (ADR Nygard, Keep a Changelog, SemVer, Conventional Commits, wikilinks Obsidian).
