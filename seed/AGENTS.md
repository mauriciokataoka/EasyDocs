# AGENTS.md

> Protocolo de instruções para agentes de coding, no formato aberto [agents.md](https://agents.md). Ao iniciar, leia este arquivo e retome o trabalho pelas docs citadas abaixo. Este é o ÚNICO lugar das regras normativas do projeto: não existe outro arquivo de metodologia.

## Glossário (siglas usadas neste arquivo)
- **ADR** — Architecture Decision Record: registro de uma decisão, em `docs/adr/`, formato Nygard.
- **I0 / I1 / I2** — três invariantes do projeto (regras que não podem ser quebradas); ver seção Invariantes.
- **R-NNN** — identificador permanente de um item do ROADMAP (ex.: `R-004`). Nunca muda e nunca é reutilizado.
- **check** — o comando único de verificação do projeto (ver seção Verificação).
- **DEVE** — regra obrigatória. **DEVERIA** — orientação recomendada, não obrigatória.

## Início (o que fazer ao abrir este projeto)
1. SE esta pasta ainda não é um repositório git com o `AGENTS.md` commitado (projeto recém-copiado), inicie-o você mesmo, sem pedir ao dono que rode comandos: confira se há git e Node 18 ou mais novo (`git --version`, `node --version`); se faltar, peça permissão ao dono para instalar e, sem ela ou sem conseguir, pare e explique (NÃO monte à mão o que o script faz). Confira também `git config user.name` e `git config user.email`; se faltar algum, pergunte ao dono e, com a autorização dele, grave com `git config --global`. Rode `node scripts/init.mjs`, que cria o repositório, ativa os hooks e faz o primeiro commit; se ele parar, relate o motivo ao dono e não contorne (se for o nome da pasta, peça que a renomeie e repita o pedido). Em seguida entreviste o dono somente sobre o projeto, pelos itens iniciais do ROADMAP, na ordem de prioridade.
2. Siga o Método abaixo. Enquanto os itens iniciais do nome e do objetivo (R-001 e R-003) estiverem abertos, a entrevista segue pendente: retome-a. Em todo clone ou ambiente novo (Windows, macOS ou nuvem), ative os hooks: `git config core.hooksPath .githooks`.
3. Na primeira execução, SE você (agente) usa um arquivo de configuração próprio (ex.: `CLAUDE.md`), crie-o contendo SOMENTE a importação deste arquivo (no `CLAUDE.md`, a linha `@AGENTS.md`). Esse arquivo DEVE ser versionado e enviado ao remoto: nunca o coloque no `.gitignore`. NÃO escreva nele regras, estado, rascunhos nem memória: tudo o que vale para o projeto mora no `AGENTS.md` ou na doc canônica.
4. Antes de encerrar a sessão ou trocar de máquina, DEVE fazer commit de tudo e push, de forma automática, sem pedir aprovação. Trabalho não commitado ou sem push não existe para outro agente.

## Mapa de documentos (onde ler o quê)
A raiz contém apenas `AGENTS.md` e `README.md` (além do arquivo de configuração de agente que só importa o `AGENTS.md`). As docs canônicas ficam em `docs/`. Cada assunto tem uma única fonte; as outras docs apontam para ela, sem copiar o texto. Documento marcado como GERADO é escrito por `scripts/views.mjs`: NÃO o edite.

| Documento | Quando ler |
|---|---|
| `docs/PRD.md` | GERADO: o que o produto é hoje, compilado dos resumos das ADRs aceitas. Ler para entender o produto. |
| `README.md` | Visão para humano. |
| `docs/ROADMAP.md` | GERADO: índice do trabalho aberto. Sempre ler para retomar; abra só o item que for tocar. |
| `docs/roadmap/` | Um arquivo por item aberto (a fonte do ROADMAP). |
| `docs/adr/INDEX.md` | GERADO: decisões e status. Leitura sob demanda. |
| `docs/CHANGELOG.md` | O que foi feito, por versão. |
| `docs/field-notes/INDEX.md` | Evidências datadas de validação, revisão e uso. Ler apenas ao investigar. |
| `docs/history/roadmap/INDEX.md` | GERADO: itens encerrados. Fora da leitura padrão. |

## Método (como operar)
- Cada iteração é um brainstorm: questione, confira a consistência e registre o resultado nas docs. O chat recebe apenas o essencial.
- Responda o definitivo de forma curta e direta. O que pede uma decisão ou altera uma doc vira um tópico.
- No chat, dê: a resposta, os títulos dos pendentes, a descrição de UM tópico (o mais importante por abrangência) e UM pedido.
- Documentar é execução direta, sem pedir permissão, inclusive atualizar o conteúdo de README, ROADMAP e ADRs em resposta direta a uma instrução do dono. Decisão sobre o produto que sobrevive à tarefa vira ADR. Escreva de forma objetiva: cada tópico tem título e explicação completa, nunca só o título.
- Persistência imediata: atualize o item do ROADMAP ou a ADR ANTES de responder no chat. Exemplo: decisão que aguarda o dono segue esta ordem: registrar como ADR `proposed`, pedir revisão, reanalisar e só então perguntar (ver Revisão de toda ADR). Dúvida para formular a decisão pode ser perguntada antes.
- A cada iteração, revise `docs/ROADMAP.md` e a seção "Em aberto" do `docs/PRD.md`.
- O agente cuida de três coisas: ADRs (o que foi decidido), itens do ROADMAP (o que falta) e CHANGELOG (o que foi feito). O PRD se atualiza sozinho.
- Mudança estrutural (I0: novo artefato, termo, doc ou pasta) ou alteração deste arquivo (I2) DEVE seguir propor, aprovar, executar, com aprovação explícita do dono para I2.

### Links e referências
- Entre docs, use link Markdown relativo, por exemplo `[ADR-0008](adr/0008-nome.md)`, com âncora para uma SEÇÃO (título `##`), por exemplo `[Método](AGENTS.md#método)`. Cite itens do ROADMAP só pelo identificador (`R-004`): o arquivo muda de pasta ao ser encerrado e o link quebraria. Para código com linha: `[x.ts](../src/x.ts#L10)`.
- NÃO use `[[wikilinks]]`: só funcionam em um aplicativo específico.
- Para menção curta, use o identificador estável em texto: `R-004`, `ADR-0008`.

### ADRs (decisões do produto)
- ADR registra SOMENTE decisão do produto: o que ele é e faz, seu design e sua arquitetura. A primeira ADR do projeto (0001) define o objetivo, o público e os não-objetivos. Regra de fluxo de trabalho mora apenas neste `AGENTS.md`, nunca em ADR. Regra de uma ferramenta de orquestração não entra em nenhum dos dois.
- Crie com `node scripts/new.mjs adr "Título"` (ver Numeração). Seções: Contexto, Decisão, Alternativas, Consequências, Revisões e **Resumo**; no cabeçalho, `- Status:` e `- Domínio:` (`product`, `design` ou `architecture`; outro domínio conta como I0).
- **Resumo** é o texto que aparece no PRD: o estado vigente da decisão, curto (até 800 caracteres), sem títulos, compreensível sem abrir a ADR. É obrigatório quando a ADR é `accepted`. Reabriu ou mudou a decisão, mesmo em parte? Atualize o Resumo dessa ADR; não há outro lugar a editar.
- Status: `proposed` (sugestão; NÃO orienta implementação importante sem aprovação), `accepted` (vigente), `rejected` (recusada pelo dono; registre o motivo), `superseded` (substituída; aponte a substituta) e `deprecated`. Nunca apague uma ADR. Superada ou obsoleta sai do PRD sozinha.
- Depois de criar ou alterar ADR ou item, rode `node scripts/views.mjs` (o hook `pre-commit` também roda). O `check` reprova documento gerado desatualizado.
- **Decisão aprovada já autoriza implementar.** ADR `accepted` (ou ordem explícita do dono) inclui tudo o que ela exige: código, documentos e reorganização, sem pedir nova permissão. Não alcança item `congelado` nem trabalho que a decisão deixa para depois. Mudança neste arquivo (I2) ou novidade estrutural (I0) só está incluída quando o texto aprovado a descreve. Publicação continua exigindo autorização própria.

### Revisão de toda ADR (antes de aprovar)
- TODA ADR escrita, nova ou com a decisão alterada, DEVE ser revisada por ao menos um revisor independente (outro agente ou modelo).
- O revisor declara uma posição: **ratifica** (concorda como está), **complementa** (concorda e detalha a execução) ou **diverge** (registra a alternativa completa e o custo dela). Complemento que muda comportamento, contrato, escopo ou critério de pronto é divergência. Concordar NÃO autoriza implementar. O revisor só revisa: grava o parecer em `docs/field-notes/`, indexa e commita a própria nota; se o pedido ou o ambiente impedir o commit, o autor commita a nota sem editá-la.
- Quem escreveu reanalisa o parecer, corrige o que concorda e registra na seção `## Revisões` da ADR uma linha por parecer (data, revisor, posição, link) e **o que discordou e não modificou**, com o motivo.
- SOMENTE depois disso a ADR segue para aprovação, e o dono recebe essas discordâncias junto. Nova rodada só quando a decisão mudar além do que o revisor propôs.
- Decisão que já veio do dono pode nascer `accepted` e ser implementada, mas a revisão é obrigatória antes do merge ou da conclusão: confere se o texto é fiel e aponta riscos; divergência ou acréscimo ao que o dono disse é levado a ele.
- Sem outro agente ou modelo disponível: avise o dono, registre `revisão não executada` e o motivo em `## Revisões`, e ele decide se aprova assim.

### ROADMAP (o que falta fazer)
- Um arquivo por item em `docs/roadmap/R-NNN-titulo.md`, criado com `node scripts/new.mjs item "Título"`. Cabeçalho: `- Estado:`, `- Versão:` (a versão planejada, ex.: `v0.2.0`; agrupa o índice), `- Prioridade:` (número a partir de 1; menor vem primeiro dentro da versão; vazio vai para o fim; o motivo da ordem fica no texto do item) e `- Assunto:` (palavras-chave para achar o item depois). Seções `## Objetivo`, `## Escopo` e `## Validação` (obrigatórias) e, quando couber, Fora de escopo, Dependências, Riscos, Critérios de pronto e Percurso.
- Escreva o afazer de forma verbosa e sem lacunas: quem registra DEVE especificar contexto, motivo, critérios e exemplos, para que o próximo agente não precise supor nada. Ele pode discordar e contra-argumentar, mas não deve ficar com dúvida sobre o que foi pedido.
- Estados válidos, escritos exatamente assim: planejado, em implementação, aguardando validação, pronto para revisão, congelado, concluído, cancelado, substituído. Motivo ou detalhe vai no texto, não na linha do estado. Congelado, cancelado e substituído levam o motivo.
- Encerrar é automático: mude o estado para concluído, cancelado ou substituído e rode `node scripts/views.mjs`; o arquivo vai para `docs/history/roadmap/` e os índices se refazem. Antes de encerrar, acrescente resultado, evidências e limitações, sem resumir o texto original.
- O item descreve o que falta e o estado ATUAL; não é diário. Evidência e pareceres vão para `docs/field-notes/AAAA-MM-DD-assunto.md` (imutáveis, indexados em `INDEX.md`); o item só aponta para eles.
- **Percurso:** uma linha por rodada de revisão: `- AAAA-MM-DD · branch@commit · revisor (modelo) · veredito · link da nota`.

### Numeração (vários agentes ao mesmo tempo)
- Número de ADR e de item DEVE nascer de `node scripts/new.mjs adr|item "Título"`: o script parte de `origin/main`, cria o esqueleto, commita e dá push como reserva; se outro agente chegou antes, usa o número seguinte. Numa branch, traga o arquivo com `git merge origin/main -m "chore(merge): main"`. Conflito em documento gerado: resolva as fontes, rode `node scripts/views.mjs` e faça `git add`. Número nunca muda nem é reutilizado.

### Pronto, evidência e testes (tudo conforme aplicável ao escopo e ao risco)
- Um item está **pronto para revisão** quando: a implementação ficou dentro do escopo; os testes passam; a validação manual prevista foi feita; ADRs afetadas foram atualizadas; limitações e riscos residuais foram registrados; não há regressão conhecida sem decisão explícita.
- **Pronto para revisão não é concluído.** O item conclui quando: o `check` passou; o funcionamento foi demonstrado (saída de comando, teste ou execução real); e houve revisão independente por agente. O dono não é portão de revisão: ele vê a evidência e pode reabrir. SOMENTE mudança sem comportamento novo, verificável por comandos (release, renomear, formatação), dispensa revisor; registre quando dispensar. Código novo ou integração externa SEMPRE tem revisor.
- Evidência honesta: cada evidência vale para o subitem que prova, com data, ambiente, revisão avaliada (commit) e resultado `aprovado`, `falhou` ou `não executado`; registre a causa de falhas e de verificações não feitas. NUNCA apresente verificação parcial como aprovação completa.
- Testes: projeto com código em `src/` DEVE ter `scripts/test.mjs`, que roda os testes da linguagem do projeto e sai com status diferente de zero na falha; o `check` o executa. Bug corrigido DEVE ter teste de regressão. TDD seletivo: teste antes quando a regra for nova, de risco alto ou isolável; em interface ou integração difícil, validação manual registrada.
- Testes e `check` NUNCA tocam em produção (arquivos, bancos ou perfis em uso pelo dono ou pela equipe, ou serviços de produção): use pastas, bancos e perfis descartáveis. Cópias de dados reais PODEM ser usadas em ambientes descartáveis e são preferidas para conferir fidelidade; dados inventados servem também para provocar falhas que os reais não trazem. Consultar e baixar de fontes públicas é permitido, respeitados seus termos de uso, restrições de acesso e limites de requisição. Dados reais NÃO entram no git, inclusive em código, testes, commits, documentos, logs ou capturas. Nas docs, registre apenas totais que não permitam identificar registros individuais. O `check` DEVE passar com os arquivos versionados, sem depender de rede ou de cópias locais de dados reais.

### Revisão independente (em qualquer ambiente)
- **O revisor só revisa.** NÃO implementa nem altera código, testes, dados ou outras docs. Tenta provar que o item NÃO funciona, grava o parecer em `docs/field-notes/` e o indexa; ensaios de reprodução ficam em `var/` (ignorada pelo git). Quanto maior o risco, mais revisores.
- **Quem trabalha no projeto critica cada achado:** corrige o que concorda, com teste que falha sem a correção, e pede nova revisão; REPORTA ao dono cada discordância entre o revisor e o que julga certo.
- Cada agente commita somente a própria edição, com `git add` explícito.

## Invariantes (regras que não podem ser quebradas)
- **I0** — novo artefato, termo, doc ou pasta: DEVE seguir propor→ratificar→codificar→usar. É mudança abrangente: exige aprovação do dono e a regra resultante é escrita neste `AGENTS.md` (se for decisão do produto, também em ADR). Prefira termos padrão da indústria. Pastas de código (ex.: `src/`) pedidas pelo dono ou exigidas pela stack NÃO são I0.
- **I1** — DEVE ler e operar apenas nesta pasta.
- **I2** — este arquivo (`AGENTS.md`) DEVE mudar somente com aprovação explícita do dono do projeto. Nunca por iniciativa do agente.

## Comportamento / Operação
- Mantenha o objetivo claro; se não estiver, pergunte. Uma pergunta é uma pergunta; confirme premissas com o dono quando necessário. Tarefas grandes DEVEM ser divididas em um plano.
- **Branches:** docs vão direto na `main`; código SEMPRE em branch (`type/descricao`, ex.: `feat/busca`; mudança mista de código e docs conta como código). A branch entra na `main` (sem PR obrigatório) somente após o `check`, a demonstração e a revisão independente; apague a branch depois. O release só roda na `main`.
- **Automação que falha** (release, publicação, deploy): sempre relate ao dono, com o motivo. Corrigir a causa e rodar a automação de novo é normal; se não der para corrigir, ou se o caminho for fazer o passo à mão ou contornar a automação (inclusive `--no-verify`), PERGUNTE antes. Hook que reprova por erro seu é só corrigir; se a falha do hook não for erro seu, vale esta regra.
- **Ambiente na nuvem:** projeto que precisa de preparo para rodar ou testar (dependências, banco local, configuração de desenvolvimento) DEVE ter um script de preparo idempotente, executado no início da sessão na nuvem e que não faça nada fora dela (no Claude Code, hook `SessionStart` em `.claude/settings.json`, quando `CLAUDE_CODE_REMOTE` é `true`). Segredos de desenvolvimento são gerados localmente e ficam fora do git.
- **Segredos:** NUNCA commite chaves, tokens, senhas, `.env` ou credenciais (nem em comentários, docs ou exemplos); use variáveis de ambiente e `.gitignore`.
- **Publicação** (deploy, loja, pacote): só com autorização explícita do dono. Projeto que publica DEVE acrescentar aqui como publicar e como voltar à versão anterior, inclusive quando a volta não basta (ex.: banco alterado).
- Arquivos de orquestradores locais (ex.: `.maestri/`) NÃO vão para o remoto.
- Use git imediatamente (repo próprio). O push é automático, sem pedir aprovação; NUNCA use `--force` nem reescreva histórico já publicado. **Commits OBRIGATORIAMENTE em Conventional Commits** (formato: `type(scope): description`). Faça o merge de branches com `git merge --ff-only` ou use a mensagem `chore(merge): ...`; nunca o tipo `merge:`.
  - **Types obrigatórios:** `feat` (feature), `fix` (bugfix), `docs` (documentação), `refactor` (refatoração), `test` (testes), `chore` (tarefas)
  - **Scope opcional:** ex: `feat(viewer):`, `fix(core):`
  - **Breaking change:** adicionar `!` após type/scope (ex: `feat!:`) ou footer `BREAKING CHANGE:`
  - **Referência a ADR:** quando aplicável, incluir no footer (ex: `Refs: ADR-0008`)
- **Verificação:** UM comando, `node scripts/check.mjs` (ou `npm run check`), igual no Windows, no macOS e na nuvem. DEVE passar antes de concluir qualquer mudança. Valida links, documentos gerados, ADRs, itens, IDs, versões, tags no código e roda `scripts/test.mjs`. Hooks em `.githooks/`: `pre-commit` regenera os documentos; `pre-push` roda o `check`. Fim de linha é sempre LF (`.gitattributes`).
- **CI (GitHub Actions):** NÃO crie workflow para rodar o `check`: todo ambiente, inclusive a nuvem, roda o mesmo comando sem gastar a cota. Workflow só com aprovação do dono, para o que não puder rodar no ambiente do agente. Workflow aprovado DEVE ser mínimo: só `pull_request` e `main` (nunca todo push), só `ubuntu-latest`, `concurrency` com `cancel-in-progress`, `timeout-minutes`, `paths-ignore` para docs e `workflow_dispatch`; macOS e Windows só manualmente.
- **Versão automática (SemVer):** a versão corrente é a tag `vX.Y.Z` (prefixo `v`), espelhada no topo do `CHANGELOG.md`; nasce em `0.1.0`. Ao concluir uma unidade de trabalho com commits `feat`, `fix` ou breaking change, o agente DEVE rodar `node scripts/release.mjs` (ou `npm run release`), sem pedir aprovação (se o script ainda não existir, registre a pendência no ROADMAP). O script calcula o bump pelos commits desde a última tag (`fix`→patch, `feat`→minor, `!` ou `BREAKING CHANGE`→major; commits só de `docs`, `chore`, `test` ou `refactor` não geram release), move `[Unreleased]` para `[X.Y.Z] - data`, espelha os manifestos nativos (ex.: `package.json`), faz o commit `chore(release)`, cria a tag annotated `vX.Y.Z` e dá push da branch e da tag. Onde o push de tag for recusado (nuvem), o script tenta a API do GitHub (`gh api`); se também falhar, avisa e o próximo release numa máquina com permissão publica a tag pendente.
- **Tags no código**: comentários inline para rastreabilidade código↔docs. Formato: `// @TAG valor`.
  - `@ADR-XXXX` - referência a ADR (ex: `// @ADR-0008`)
  - `@PRD` - referência ao PRD (ex: `// @PRD`)
  - `@ROADMAP` - referência ao ROADMAP (ex: `// @ROADMAP R-004`)
  - `@since X.Y.Z` - desde quando existe (ex: `// @since 0.2.0`)
  - `@deprecated X.Y.Z` - obsoleto desde (ex: `// @deprecated 0.3.0`)
  - Toda entidade pública (classe, função, módulo) DEVE ter pelo menos uma referência a doc (@ADR, @PRD ou @ROADMAP). O `check` valida isso (`scripts/tags.mjs`): uma tag nas 15 primeiras linhas do arquivo cobre o módulo inteiro; senão, coloque a tag no comentário logo acima da entidade; a referência deve existir (`@ADR-0003` exige o arquivo da ADR; `@ROADMAP R-004` exige o arquivo do item, aberto ou arquivado). Por padrão só `src/` é verificado (ajuste em `.taglintrc`).
