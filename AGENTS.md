# AGENTS.md

> Regras para agentes de código, no formato aberto [agents.md](https://agents.md). No EasyDocs o produto é o próprio método: `seed/` é o entregável copiado para projetos novos, e este repositório segue o mesmo método rodando os scripts de `seed/scripts/`. Mudou uma regra que vale para os dois? Altere `seed/AGENTS.md` e este arquivo. Este é o ÚNICO lugar das regras do projeto. Elas são poucas e curtas de propósito: o que um script já garante (o `check`, os hooks, `new.mjs`, `views.mjs`, `release.mjs`) não é repetido aqui. Rode o script e siga a mensagem dele.

## Termos
- **ADR**: registro de uma decisão do produto, em `docs/adr/`.
- **R-NNN**: identificador permanente de um item do ROADMAP (ex.: `R-004`). Nunca muda e nunca é reutilizado.
- **DEVE**: obrigatório. **DEVERIA**: recomendado.

## Início
1. NÃO execute `seed/scripts/init.mjs` aqui nem trate `seed/` como projeto: ele só roda na cópia. As docs em `seed/docs/` são o modelo entregue, não o estado do EasyDocs.
2. Em todo clone ou ambiente novo, ative os hooks: `npm run hooks`.
3. SE você usa um arquivo de configuração próprio (ex.: `CLAUDE.md`), ele contém SOMENTE a importação deste arquivo (`@AGENTS.md`), é versionado e nunca guarda regra, estado ou memória.
4. Antes de encerrar a sessão ou trocar de máquina, DEVE fazer commit e push de tudo, sem pedir aprovação. O que não foi enviado não existe para outro agente.

## Onde está cada coisa
Na raiz ficam só `AGENTS.md` e `README.md`; as docs ficam em `docs/`. Cada assunto tem uma única fonte, e as outras docs apontam para ela. Documento GERADO é escrito por `seed/scripts/views.mjs`: NÃO o edite.

| Documento | Para quê |
|---|---|
| `seed/` | O produto: o projeto novo já gerado (`AGENTS.md`, docs iniciais, scripts e hooks). |
| `packages/vscode/` | Visualizador congelado (ADR-0017). |
| `docs/CONFORMANCE.md` | Roteiro para testar o seed em vários modelos. |
| `docs/ROADMAP.md` | GERADO: trabalho aberto. Leia ao retomar e abra só o item que for tocar. |
| `docs/roadmap/` | Um arquivo por item aberto (a fonte do ROADMAP). |
| `docs/PRD.md` | GERADO: o que o produto é hoje, a partir dos resumos das ADRs aceitas. |
| `docs/adr/INDEX.md` | GERADO: decisões e status. |
| `docs/CHANGELOG.md` | O que foi feito, por versão. |
| `docs/field-notes/INDEX.md` | Evidências e pareceres datados. Só ao investigar. |
| `docs/history/INDEX.md` | Arquivado; `history/roadmap/INDEX.md` (GERADO) lista os itens encerrados. Fora da leitura padrão. |

## Como trabalhar
- Responda no chat de forma curta e direta. O detalhe vai para as docs, e ANTES de responder: decisão do produto vira ADR, o que falta vira item do ROADMAP, o que foi feito entra no CHANGELOG. O PRD se atualiza sozinho.
- Documentar é execução direta, sem pedir permissão, inclusive quando o dono manda mudar README, ROADMAP ou ADR.
- Objetivo pouco claro: pergunte. Tarefa grande: divida num plano antes.
- Opere apenas nesta pasta.
- Mudar este arquivo, ou criar um tipo novo de documento, termo ou pasta de documentação: proponha e espere a aprovação explícita do dono. Pastas de código não precisam de aprovação.
- Links entre docs: Markdown relativo (`[ADR-0008](adr/0008-nome.md)`, âncora só para título `##`). Item do ROADMAP é citado só pelo identificador (`R-004`), porque o arquivo muda de pasta ao ser encerrado. Não use `[[wikilinks]]`.

## Código: estrutura antes de funcionalidade
Esta seção é o que o seed manda fazer em todo projeto novo ([ADR-0023](docs/adr/0023-regras-enxutas-e-esqueleto-antes-da-primeira-funcionalidade.md)). No EasyDocs, os scripts de `seed/scripts/` são utilitários de um arquivo, sem dependências, e ficam dispensados do esqueleto. O projeto DEVE nascer estruturado, para não precisar ser reorganizado depois. Antes da primeira funcionalidade, monte o esqueleto:
1. **Camadas**, cada uma em sua pasta: domínio (entidades e regras), aplicação (casos de uso), infraestrutura (banco, rede, arquivos, serviços externos) e interface (telas, CLI ou API). Os nomes podem seguir a convenção da linguagem.
2. **Classes e interfaces base** de cada camada. Exemplo: o repositório é uma interface no domínio e uma classe na infraestrutura.
3. **Um caso de uso de exemplo** que atravessa todas as camadas, com teste. Ele é o modelo que as próximas funcionalidades copiam.
4. **A ADR `architecture` da stack** (uma só ADR) com as camadas, a regra de dependência e onde cada tipo de código mora. Se a stack só compila em certas máquinas (ex.: Delphi no Windows), ela diz o que `scripts/test.mjs` faz onde falta o compilador, para o `check` não reprovar ali; o teste não rodado é registrado como `não executado`. O `check` reprova código em `src/` enquanto não houver essa ADR `accepted`.

Regras do código:
- Orientação a objeto sempre que a linguagem permitir: regra de negócio mora em classes do domínio.
- Dependência num só sentido: interface chama aplicação, aplicação usa o domínio, infraestrutura implementa as interfaces do domínio. O domínio não conhece tela, banco nem framework. Nas classes das camadas, as dependências chegam pelo construtor; o formulário criado pelo framework recebe o caso de uso por propriedade ou método.
- Regra de negócio NUNCA fica em tela, formulário, evento, handler ou controller. Exemplo: no Delphi, o evento do botão só chama o caso de uso.
- Cada funcionalidade nova segue o padrão do exemplo. Para mudar o padrão, mude antes a ADR de arquitetura.
- Script pequeno de um arquivo, ou projeto sem código: o dono pode dispensar o esqueleto; registre a dispensa na ADR `architecture` da stack.

## ADRs (decisões do produto)
- ADR registra SOMENTE decisão do produto: o que ele é e faz, design e arquitetura. A [ADR-0020](docs/adr/0020-objetivo-do-easydocs.md) define objetivo, público e não-objetivos. Como o produto do EasyDocs é o método entregue pelo seed, decisão sobre o que o seed manda fazer é decisão do produto. Regra de como trabalhar mora neste arquivo, nunca em ADR.
- Crie com `node seed/scripts/new.mjs adr "Título"`, que reserva o número no remoto e já traz o cabeçalho (`- Status:`, `- Domínio:` com `product`, `design` ou `architecture`) e as seções Contexto, Decisão, Alternativas, Consequências, Revisões e Resumo. O `check` valida Status, Domínio e Resumo.
- O **Resumo** (até 800 caracteres, sem títulos) é o que aparece no PRD: o estado vigente da decisão. É obrigatório em ADR `accepted`. Mudou a decisão, mesmo em parte? Atualize o Resumo.
- Status: `proposed` (não orienta implementação importante), `accepted` (vigente), `rejected` (recusada pelo dono, com o motivo), `superseded` (aponte a substituta) e `deprecated`. Nunca apague uma ADR.
- ADR `accepted`, ou ordem explícita do dono, já autoriza implementar o que ela exige, sem nova permissão. Não alcança item congelado, trabalho que a decisão adia, mudança neste arquivo que o texto não descreve, nem publicação.
- **Revisão:** toda ADR nova, ou com a decisão alterada, passa por ao menos um revisor independente (outro agente ou modelo) antes de ir ao dono. O revisor declara se **ratifica**, **complementa** ou **diverge** (complemento que muda comportamento, escopo ou critério de pronto é divergência) e grava o parecer em `docs/field-notes/`. O autor corrige o que concorda e registra em `## Revisões` uma linha por parecer e o que não acatou, com o motivo; o dono recebe essas discordâncias. Decisão que veio do dono pode nascer `accepted`, com a revisão antes do merge. Nova rodada só quando a decisão mudar além do que o revisor propôs. O revisor commita a própria nota; se não puder, o autor a commita sem editar. Sem revisor disponível: registre `revisão não executada` e o dono decide.

## ROADMAP (o que falta fazer)
- Crie com `node seed/scripts/new.mjs item "Título"`. Preencha o cabeçalho: `Versão` (a planejada, ex.: `v0.2.0`; agrupa o índice), `Prioridade` (inteiro a partir de 1; menor vem primeiro; vazio vai para o fim) e `Assunto` (palavras-chave para achar o item). O `check` valida `Estado`, `Prioridade` e as seções `Objetivo`, `Escopo` e `Validação`.
- Escreva o item sem lacunas: contexto, motivo, critérios e exemplos, para o próximo agente não precisar supor nada.
- Estados, escritos exatamente assim: planejado, em implementação, aguardando validação, pronto para revisão, congelado, concluído, cancelado, substituído. Congelado, cancelado e substituído levam o motivo no texto.
- O item descreve o que falta e o estado atual; não é diário. Evidências e pareceres vão para `docs/field-notes/AAAA-MM-DD-assunto.md` (imutáveis e indexados); o item aponta para eles.
- Para encerrar: acrescente resultado, evidências e limitações, mude o estado e rode `node seed/scripts/views.mjs`, que arquiva o item.
- Numa branch, traga números novos com `git merge origin/main -m "chore(merge): main"`. Conflito em documento gerado: resolva as fontes e rode `node seed/scripts/views.mjs`.

## Pronto, revisão e testes
- **Pronto para revisão:** escopo cumprido, testes passando, validação manual prevista feita, ADRs afetadas atualizadas, limitações registradas e nenhuma regressão conhecida sem decisão explícita. Em tela ou integração difícil de testar, a validação manual fica registrada.
- **Concluído:** o `check` passou, o funcionamento foi demonstrado (saída de comando, teste ou execução real) e houve revisão independente por agente. Só mudança sem comportamento novo (release, renomear, formatação) dispensa revisor; registre a dispensa.
- Durante o desenvolvimento, a revisão é leve: funciona? há bloqueio real? A revisão completa fica para a entrega, com a funcionalidade pronta e testada.
- O revisor só revisa: tenta provar que não funciona, grava o parecer em `docs/field-notes/` e deixa ensaios em `var/` (fora do git). Quem trabalha corrige o que concorda, com teste que falha sem a correção, e leva ao dono cada discordância.
- Evidência honesta: data, commit e resultado `aprovado`, `falhou` ou `não executado`, com a causa. NUNCA apresente verificação parcial como completa.
- O `npm run check` roda os testes dos scripts do seed e do visualizador (nos projetos gerados, código em `src/` exige `scripts/test.mjs`). Bug corrigido DEVE ganhar teste de regressão. Regra nova ou de risco: teste antes.
- Testes e `check` NUNCA tocam em produção (arquivos, bancos, perfis ou serviços em uso). Cópias de dados reais podem ser usadas em ambiente descartável, mas NÃO entram no git (código, testes, commits, docs, logs ou capturas); nas docs, só totais que não identifiquem registros. Fontes públicas podem ser consultadas, respeitados termos e limites. O `check` passa só com os arquivos versionados, sem rede.

## Git, verificação e versão
- Docs vão direto na `main`. Código vai SEMPRE numa branch `type/descricao` (ex.: `feat/busca`) (mudança mista de código e docs conta como código) e entra na `main` depois do `check`, da demonstração e da revisão; apague a branch depois.
- Commits em Conventional Commits: `type(scope): descrição`, com `feat`, `fix`, `docs`, `refactor`, `test` ou `chore`; `!` ou `BREAKING CHANGE:` para quebra; `Refs: ADR-0008` quando couber. Merge com `git merge --ff-only` ou mensagem `chore(merge): ...`.
- Push automático, sem pedir aprovação. NUNCA use `--force` nem reescreva histórico publicado. Cada agente commita só a própria edição, com `git add` explícito.
- **Verificação:** `npm run check` DEVE passar antes de concluir qualquer mudança. Os hooks em `.githooks/` regeneram os documentos no commit e rodam o `check` no push.
- **Versão:** ao concluir trabalho com commits `feat`, `fix` ou quebra, rode `npm run release` na `main`, sem pedir aprovação. O script calcula a versão SemVer, atualiza o CHANGELOG e publica a tag.
- **Tags no código:** toda entidade pública tem uma referência a doc, `// @ADR-0008`, `// @PRD` ou `// @ROADMAP R-004`; uma tag nas 15 primeiras linhas cobre o arquivo. `@since` e `@deprecated` são opcionais. Em Delphi, o comentário pode ser `//`, `{ }` ou `(* *)`. O `check` confere JavaScript e TypeScript, Python, Go, Rust e Delphi, e valida; aqui o `.taglintrc` verifica `seed/scripts`.
- **CI:** NÃO crie workflow para rodar o `check`. Workflow só com aprovação do dono, para o que não roda no ambiente do agente, e mínimo: só `pull_request` e `main`, `ubuntu-latest`, `concurrency` com cancelamento, `timeout-minutes`, docs ignoradas e `workflow_dispatch`.

## Segurança e operação
- NUNCA commite chaves, tokens, senhas, `.env` ou credenciais, nem em exemplos. Use variáveis de ambiente e `.gitignore`.
- Publicação (deploy, loja, pacote) só com autorização explícita do dono. Projeto que publica DEVE escrever aqui como publicar e como voltar à versão anterior.
- Automação que falha (release, publicação, deploy): relate ao dono com o motivo. Corrigir a causa e rodar de novo é normal; fazer o passo à mão ou contornar (inclusive `--no-verify`) exige perguntar antes.
- Projeto que precisa de preparo para rodar na nuvem DEVE ter um script de preparo idempotente, executado no início da sessão e que não faz nada fora da nuvem (no Claude Code, hook `SessionStart` em `.claude/settings.json` quando `CLAUDE_CODE_REMOTE` é `true`). Segredos de desenvolvimento são gerados localmente.
- Arquivos de orquestradores locais (ex.: `.maestri/`) NÃO vão para o remoto.
