# Revisão independente do início simplificado (R-023, emendas das ADRs 0022 e 0020, `80ff5a5`)

- Data: 2026-12-03
- Revisor: Claude Sonnet 5.5, agente independente; só revisão.
- Alvo: `git diff 80ff5a5~1 80ff5a5` e o plano do R-023.
- Ambiente: Windows 11, Node 24.15.0, git 2.54.0. Cópias de `seed/` renomeadas, em pasta descartável no temporário do sistema, com configuração global do git isolada e vazia.

## Veredito

- **Mudança:** o corte está coerente (lista do `init`, testes, índice da semente e READMEs acompanham). Nenhum P1; **2 P2** a corrigir antes do merge e 5 P3.
- **ADR-0022:** **diverge** no item 5 (falta a identidade do git; a correção muda comportamento). Itens 1 a 4 e 6 ratificados.
- **ADR-0020:** **complementa**: a decisão (os dois não-objetivos) está ratificada; falta ajustar uma frase do Resumo.

## Verificações

- `npm run check`: **aprovado** (saída 0; 44/44 dos scripts; visualizador 1 passou e 6 pulados por falta de fixture).
- Seguindo a regra 1 ao pé da letra: conferir git e Node, rodar o `init` (com identidade: **aprovado**; sem identidade: **falhou**), pasta chamada `seed` (para sem alterar, como previsto), clone de projeto iniciado, cópia como subpasta de outro repositório.
- **Não executado:** um agente real recebendo só o pedido (a Validação do R-023 o exige), instalação de git ou Node, Node 18, macOS, nuvem.

## Achados

### P2-1. git sem `user.name`/`user.email`: o início quebra no meio

Reprodução: configuração global vazia, copiar e renomear `seed/`, `git --version` e `node --version` passam, `node scripts/init.mjs`. Falha no commit com "Author identity unknown", já com `.git`, `core.hooksPath`, `README.md` renomeado, `CLAUDE.md` e arquivos no stage. A regra 1 não manda conferir a identidade e diz "relate o motivo ao dono e não contorne"; a mensagem do git manda o dono rodar dois comandos `git config --global`, contra o "sem pedir ao dono que rode comandos". É o caso provável logo depois de instalar o git, justamente o público do R-023. Depois de configurar a identidade, a nova execução conclui (**aprovado**).

Alternativa: a regra 1 manda conferir `git config user.name` e `user.email` junto com as versões; se faltar, perguntar nome e e-mail ao dono e configurar no repositório (ou global, com permissão), sem inventar valores. O `init` pode conferir isso antes de alterar qualquer coisa. Custo: uma frase no `seed/AGENTS.md`, opcionalmente uma conferência e um teste.

### P2-2. A mensagem final do `init` contradiz a regra nova

`seed/scripts/init.mjs`, última linha: "Próximo passo: perguntar ao dono qual item de docs/ROADMAP.md fazer primeiro." A regra 1 agora manda entrevistar pelos itens iniciais, na ordem de prioridade. É a última coisa que o agente lê antes de agir.

### P3-1. Clone de projeto já iniciado, ou início interrompido

A semente deixa no `README.md` do projeto, para sempre, "Projeto recém-copiado ou recém-clonado: peça ao seu agente: Leia o AGENTS.md e inicie o projeto". Num clone, a condição da regra 1 é falsa (conferido: `AGENTS.md` commitado) e nada diz o que "inicie" significa; a conferência de git e Node também fica de fora, e a regra 2 só ativa os hooks. Do mesmo modo, se a sessão cai depois do `init`, a instrução de entrevistar não volta a disparar (sobram os itens no ROADMAP). Sugestão: uma frase na regra 2 ("projeto já iniciado: confira git e Node, ative os hooks e retome pelo ROADMAP, inclusive os itens iniciais abertos") e ajustar a linha do README.

### P3-2. R-003 agora mistura entrevista e código

Escopo e Validação do R-003 passam a exigir ADR de stack, `src/`, `scripts/test.mjs` e `check` rodando testes. É o segundo item da entrevista "somente sobre o projeto", antes do remoto, e código pede branch e revisor: o item do objetivo só fecha depois de haver implementação. Sugestão: no R-003, só decidir a stack; criar `src/` e testes num item novo.

### P3-3. A condição da regra 1 numa subpasta de outro repositório

Copiada dentro de um repositório cuja raiz tem `AGENTS.md` commitado, `git rev-parse --is-inside-work-tree` diz `true` e `git cat-file -e HEAD:AGENTS.md` passa: um agente pode concluir que o projeto já foi iniciado e nem rodar o `init`, que pararia corretamente. Sugestão: escrever "SE esta pasta não é a raiz de um repositório git com o seu `AGENTS.md` commitado".

### P3-4. Pasta ainda chamada `seed`

O `init` para sem alterar (**aprovado**). A regra não diz que, renomeada a pasta, é só pedir de novo; e o agente aberto na pasta talvez não consiga renomeá-la (não executado).

### P3-5. Textos desatualizados

- Resumo da ADR-0020 (e o `docs/PRD.md`): "que se copia, renomeia e inicia com um script"; quem inicia agora é o agente.
- `docs/CHANGELOG.md`, `[Unreleased]`: a linha anterior ainda diz "copiar a pasta, renomear e rodar `node scripts/init.mjs`".
- `docs/CONFORMANCE.md`: a tarefa fixa não é o pedido "Leia o AGENTS.md e inicie o projeto", e nenhum critério cobre a permissão para instalar nem a entrevista.
- R-024: "Ponto a decidir" sobre o não-objetivo da ADR-0020 já está decidido.
- `index.html`: o FAQ ainda fala em "gerador" e "scaffold".
- R-023 sem `Percurso`; a ADR-0022 e a ADR-0020 precisam registrar este parecer em `## Revisões` (a ADR-0020 não tem a seção).

## Fidelidade ao que o dono decidiu

O que foi informado como decidido (pasta iniciada do modo padrão; pedido ao agente; conferir git e Node 18 ou mais novo, pedir permissão para instalar e parar sem ela; `init`; entrevista só sobre o projeto; sem o item "é software?"; sem instalação em projeto existente) está no texto. Detalhes do autor a mostrar ao dono: "sem montar nada à mão" e "se ele parar, não contorne"; entrevista na ordem de prioridade dos três itens; a stack dentro do item do objetivo (P3-2); a alternativa recusada descrita na ADR-0022; o `init.mjs` permanecer e repor `core.hooksPath`.
