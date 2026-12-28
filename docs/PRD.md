# PRD

> Arquivo gerado por `seed/scripts/views.mjs` a partir das fontes: resumos das ADRs aceitas. **Não edite**: altere a fonte e rode `node seed/scripts/views.mjs`.

## Produto

### ADR-0004 — EasyDocs: visualizador estruturado de ROADMAP/CHANGELOG/ADRs

EasyDocs é o gerador de documentação orientada a agente (`seed/`) mais um visualizador estruturado de ROADMAP, CHANGELOG e ADRs, em extensão VSCode. O visualizador está congelado ([ADR 0017](adr/0017-congelar-viewer.md)).

Decisão completa: [ADR-0004](adr/0004-easydocs-viewer-product.md)

### ADR-0007 — Estilo das instruções do agente: verboso, sem símbolos ambíguos, com exemplos

As instruções entregues ao agente são enxutas, em linguagem natural sem símbolos ambíguos, distinguem DEVE de DEVERIA, trazem glossário e poucos exemplos. Quem registra um afazer escreve de forma verbosa e sem lacunas, para o próximo agente não precisar supor. Idioma canônico: português do Brasil.

Decisão completa: [ADR-0007](adr/0007-instruction-style-verbose.md)

### ADR-0014 — ROADMAP só aberto, IDs permanentes, critérios de pronto e evidência

O ROADMAP guarda só trabalho aberto; item encerrado é arquivado íntegro, com resultado e evidências. IDs `R-NNN` são permanentes e nunca reutilizados. Pronto para revisão não é concluído: concluir exige `check`, demonstração e revisão independente por agente, sem o dono como portão. Evidência é honesta: parcial nunca conta como aprovação. O formato atual do item está na [ADR 0019](adr/0019-seed-prd-compilado-roadmap-por-item.md).

Decisão completa: [ADR-0014](adr/0014-roadmap-aberto-ids-criterios-de-pronto.md)

### ADR-0015 — Verificação local-first, política de CI e fonte única de versão

A verificação é local: um comando por projeto, rodado também pelo hook `pre-push`, igual em todos os ambientes. Sem workflow de CI para o `check`; workflow só com aprovação do dono, para o que não puder rodar no ambiente do agente, e então mínimo (`pull_request` e `main`, só `ubuntu-latest`, cancelamento do anterior, tempo limite, docs ignoradas, disparo manual; macOS e Windows só manual). Versão SemVer calculada pelos commits, com tag e push automáticos, nunca com `--force`.

Decisão completa: [ADR-0015](adr/0015-verificacao-local-first-ci-versao.md)

### ADR-0016 — `AGENTS.md` como fonte normativa única, `field-notes/` e status de ADR

`AGENTS.md` é a única fonte das regras. Evidências datadas e imutáveis ficam em `docs/field-notes/`. ADR tem status `proposed`, `accepted`, `rejected`, `superseded` ou `deprecated` e nunca é apagada. O estado vive nas docs: antes de trocar de sessão ou máquina, commit e push.

Decisão completa: [ADR-0016](adr/0016-agents-fonte-unica-field-notes-status-adr.md)

### ADR-0017 — Congelar o visualizador (packages/vscode)

O visualizador (`packages/vscode`) está congelado desde 2026-10-15: o código é mantido e seus testes rodam no `check`, sem desenvolvimento novo até decisão do dono.

Decisão completa: [ADR-0017](adr/0017-congelar-viewer.md)

### ADR-0019 — Seed: PRD compilado das ADRs, um arquivo por item do ROADMAP, reserva de números

O seed gera `docs/PRD.md` a partir do Resumo das ADRs aceitas (domínios `product`, `design`, `architecture`; ADR só sobre o produto), mantém um arquivo por item do ROADMAP com índices gerados e arquivamento automático, reserva números com `new.mjs`, usa LF e o mesmo `check` em todo ambiente, exige `scripts/test.mjs` quando há código e tenta a API do GitHub quando o push de tag é recusado. O EasyDocs usa o mesmo formato.

Decisão completa: [ADR-0019](adr/0019-seed-prd-compilado-roadmap-por-item.md)

### ADR-0020 — Objetivo, público e não-objetivos do EasyDocs

**EasyDocs:** modelo de documentação mínimo e agnóstico, centrado em `AGENTS.md` (protocolo): um projeto novo já gerado, que se copia, renomeia e é iniciado pelo agente do dono. **Problema:** projetos nascem sem documentação estruturada e agentes perdem contexto entre sessões. **Público:** donos de projeto que querem documentação viva mantida por agentes, com baixo atrito. **Não-objetivos:** acoplar o seed a framework ou build; exigir o plugin VSCode; instalar o método dentro de projeto existente. O dono altera o `AGENTS.md` do seu projeto como quiser; o agente, só com autorização dele. **Visualizador (congelado):** resolve achar e reordenar itens em docs longos; fora dele: edição livre, multiusuário e nuvem.

Decisão completa: [ADR-0020](adr/0020-objetivo-do-easydocs.md)

### ADR-0021 — Prioridade no ROADMAP, revisão de toda ADR, status rejected e regras de operação

O item do ROADMAP tem prioridade numérica que ordena o índice. Toda ADR escrita passa por revisor independente (ratifica, complementa ou diverge) e pela reanálise do autor, que informa o que não acatou, antes de seguir para aprovação; decisão vinda do dono pode nascer aceita, com revisão antes do merge. Recusada fica `rejected`. ADR aceita autoriza implementar, sem alcançar o congelado ou adiado. Automação que falha é relatada; contornar exige perguntar. Preparo para a nuvem é script idempotente. Testes podem usar cópias descartáveis de dados reais; não tocam produção nem versionam esses dados, e o `check` independe de rede e cópias locais.

Decisão completa: [ADR-0021](adr/0021-prioridade-revisao-de-adr-e-regras-de-operacao.md)

### ADR-0022 — Semente entregue já gerada, com init.mjs no lugar do SCAFFOLD

A semente é um projeto novo já gerado: copia-se a pasta `seed/`, renomeia-se e pede-se ao agente *Leia o AGENTS.md e inicie o projeto*. Ele confere git, Node e o autor dos commits (pede permissão para instalar ou configurar; sem isso, para), roda `scripts/init.mjs` e entrevista o dono só sobre o projeto. O script garante o git em `main`, ativa os hooks, nomeia o `README`, cria o `CLAUDE.md` e commita só os arquivos da semente; para sem alterar nada diante de qualquer coisa alheia. Não há instalação dentro de projeto existente.

Decisão completa: [ADR-0022](adr/0022-semente-entregue-ja-gerada-com-init-mjs-no-lugar-do-scaffold.md)

### ADR-0023 — Regras enxutas e esqueleto antes da primeira funcionalidade

O `AGENTS.md` da raiz e o do seed têm só o que o agente não descobre sozinho; o que um script valida ou faz é citado em uma linha. Não há formato fixo de resposta no chat. Durante o desenvolvimento, a revisão é leve (funciona, bloqueio real) e a completa fica para a entrega. Em todo projeto com código, antes da primeira funcionalidade o agente monta o esqueleto: camadas (domínio, aplicação, infraestrutura, interface), classes e interfaces base, um caso de uso de exemplo com teste e a ADR `architecture` da stack. Orientação a objeto quando a linguagem permitir, domínio isolado de tela, banco e framework, regra de negócio nunca em tela ou formulário. O `check` reprova código em `src/` sem essa ADR aceita. Índices de código como o CodeGraph ficam fora do seed.

Decisão completa: [ADR-0023](adr/0023-regras-enxutas-e-esqueleto-antes-da-primeira-funcionalidade.md)

## Design

### ADR-0003 — Camadas de leitura e apresentação

Três camadas de leitura: README para humano, sem jargão; `docs/` densas para o agente, ligadas por links Markdown relativos; ADRs para o porquê das decisões. Doc de agente abre com uma introdução em itálico; nomes em kebab-case; `docs/history/` fica fora da leitura padrão. O chat recebe o essencial; o que muda doc é registrado antes da resposta.

Decisão completa: [ADR-0003](adr/0003-reading-layers-presentation.md)

### ADR-0006 — Experiência de visualização (design do viewer)

Visualizador (congelado): descobre os docs na pasta, organiza por versão em cards com busca e árvore, e expõe ADRs por status; ROADMAP editável por arraste (a edição ainda não está implementada). Casca única: plugin VSCode.

Decisão completa: [ADR-0006](adr/0006-viewer-experience-design.md)

### ADR-0008 — Mapeamento ROADMAP ↔ SemVer por posição (arraste reordena)

Visualizador (congelado; especificação ainda não implementada): arrastar um card recalcula a versão pela posição, e item sem versão recebe a da posição; subitens não têm versão. No formato atual dos documentos a versão planejada vem do campo `Versão` de cada item.

Decisão completa: [ADR-0008](adr/0008-roadmap-semver-reorder.md)

### ADR-0013 — Links Markdown relativos e referências por ID (fim dos wikilinks)

Referências usam link Markdown relativo entre documentos (com âncora de seção), link para código com linha quando útil, e identificadores estáveis em texto (`R-004`, `ADR-0008`). Sem `[[wikilinks]]`. O `check` valida links e âncoras.

Decisão completa: [ADR-0013](adr/0013-links-markdown-relativos.md)

## Arquitetura

### ADR-0002 — Estrutura de artefatos do repositório (EasyDocs)

O repositório é o próprio gerador: `seed/` é o entregável, um projeto novo já gerado que se copia e renomeia (não se executa aqui); a raiz usa o mesmo método, com os scripts de `seed/scripts/`. Docs canônicas em `docs/` (PRD e índices gerados, ADRs, um arquivo por item do ROADMAP, CHANGELOG, field-notes, history). Na raiz, `README.md` é a entrada para humano e `assets/` guarda mídias e referências.

Decisão completa: [ADR-0002](adr/0002-repo-artifact-structure.md)

### ADR-0005 — Arquitetura do visualizador (núcleo compartilhado + cascas)

Visualizador (congelado): núcleo compartilhado de parsers e modelo em `src/core`, apresentação em `src/ui` e host VSCode em `src/vscode`, com build por esbuild.

Decisão completa: [ADR-0005](adr/0005-viewer-architecture.md)

### ADR-0009 — Integração do visualizador (Planner) no EasyDocs

O visualizador vive em `packages/vscode/`, no mesmo repositório do gerador, com versão única para o produto e histórico de versões em um só CHANGELOG. O `AGENTS.md` do pacote só marca o escopo e aponta para o da raiz.

Decisão completa: [ADR-0009](adr/0009-integration-planner.md)

### ADR-0010 — Writer roundtrip com AST (preservação de formatação)

Visualizador (congelado; especificação ainda não implementada): a escrita de volta no Markdown é feita por AST (`remark`/`unified`), alterando só os nós necessários para preservar a formatação.

Decisão completa: [ADR-0010](adr/0010-writer-roundtrip-ast.md)

### ADR-0012 — Validação automática de tags de rastreabilidade

O `check` valida a rastreabilidade código↔docs: toda entidade pública tem uma tag `@ADR`, `@PRD` ou `@ROADMAP` (no cabeçalho do arquivo ou acima dela) e a referência tem de existir. Escopo padrão `src/`, ajustável em `.taglintrc`. Linguagens conferidas: JavaScript e TypeScript, Python, Go, Rust e Delphi (seção `interface` da unit).

Decisão completa: [ADR-0012](adr/0012-validacao-automatica-tags.md)

## Em aberto

_Nenhuma ADR aguardando decisão._
