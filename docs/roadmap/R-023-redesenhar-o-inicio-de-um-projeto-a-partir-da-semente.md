# R-023 — Redesenhar o início de um projeto a partir da semente

- Estado: planejado
- Versão: v1.1.0
- Prioridade: 2
- Assunto: seed, init, projeto existente, importação, CLAUDE.md, Node, nome

## Objetivo

Qualquer pessoa, em qualquer agente, deve conseguir iniciar um projeto sem rodar comandos, inclusive trazendo o método para um projeto que já existe. Pontos levantados pelo dono em 2026-12-03, depois da primeira versão do `init` (R-021). Prioridade 2: vem depois das melhorias (R-020), das quais depende.

## Escopo

Pedidos do dono:

- O agente roda a inicialização, não a pessoa. Ele confere se o Node existe e o instala se faltar.
- O nome do projeto é o da pasta por padrão, mas precisa ser confirmado: quem usa pode esquecer de renomear e o projeto ficaria com o nome `seed`.
- Se for mais elegante, o que hoje vem pronto em `seed/` pode ser criado por script.
- Perguntar no começo se é projeto do zero ou importação de um existente, por instrução descartável ou na ADR 0001.
- Contemplar a semente num projeto existente sem documentação. Com `CLAUDE.md` existente: analisar a compatibilidade, apontar ajustes e perguntar se o conteúdo vai para o `AGENTS.md`. Alternativa aceita pelo dono se isso ficar complicado: iniciar sempre em pasta vazia e depois importar o projeto, adaptando organização e documentação.
- Depois de iniciado, nada deixado para trás pode levar um agente a "restaurar" o método original sobre uma personalização do usuário.
- Estressar todos os casos possíveis.

Recomendação do autor (não decidida):

- Instrução descartável curta (como o antigo `SCAFFOLD.md`): confere git e Node, pergunta novo ou existente, confirma o nome, chama o script e apaga a si mesma.
- Script gera os arquivos (em vez de entregá-los prontos), nunca sobrescreve e é apagado junto com seu teste ao terminar. Ativar hooks num clone novo continua sendo o comando de git do `AGENTS.md`.
- Projeto existente: trazer o método para dentro do repositório, numa branch, com proposta aprovada antes de escrever. Mover o projeto para uma pasta nova arrisca histórico, remoto, branches abertas, deploy, caminhos e arquivos fora do git.

Sobre as perguntas do início:

- Perguntar "é software?": **decidido pelo dono em 2026-12-03: retirar.** Sai o item inicial `R-004 — O projeto é software?`; o item do objetivo passa a dizer "se envolver código, decidir a stack numa ADR `architecture`". O `check` continua exigindo `scripts/test.mjs` quando há código em `src/`. Implementa-se junto com o novo início, e entra na ADR dele.

Como está hoje (R-021, não mesclado): `scripts/init.mjs` permanece no projeto; rodado de novo num projeto iniciado, ele repõe `core.hooksPath=.githooks`, mesmo que o dono tenha trocado. Os demais scripts permanecem por desenho: `views.mjs` reescreve os documentos gerados, inclusive se alguém passar a editá-los à mão sem retirar o hook.

Casos a estressar: `CLAUDE.md`, `AGENTS.md` ou `README.md` existentes; `docs/` com outro formato; `scripts/` com nomes iguais (`check.mjs`); hooks próprios (husky); `package.json` com `check`; `.gitignore` e fim de linha; branch principal diferente de `main`; `main` protegida (a reserva de números envia direto); tags de versão em outro esquema; monorepo ou subpasta; árvore suja; sem git; outros agentes trabalhando; segredos no disco; Node ausente ou antigo; agente sem permissão para instalar; pasta não renomeada; início interrompido no meio.

## Decidido até agora (2026-12-03)

- O script de início gera os arquivos (a semente deixa de entregá-los prontos) e, depois do primeiro commit dar certo, apaga a si mesmo, o seu teste e a instrução descartável. Se o início falhar, fica tudo para repetir. Os scripts do dia a dia permanecem. Isso substituirá parte da ADR 0022.
- Quem roda é o agente, não a pessoa; ele confere o Node e o instala se faltar; o nome do projeto é sugerido pela pasta e sempre confirmado (pedidos do dono).
- A pergunta "é software?" sai.
- Antes de instalar git ou Node o agente pede permissão. Se não der para instalar, para e explica: não monta os arquivos à mão.
- Projeto existente é importado **dentro dele**: a semente entra como subpasta `easydocs/`; o agente trabalha em branch própria, com tudo commitado e sem outro agente ativo; primeiro só lê e entrega a proposta de origem e destino; no `CLAUDE.md`, cada regra é marcada como compatível, conflitante (as duas e uma recomendação) ou própria da ferramenta; nada é escrito sem aprovação nem sobrescrito (conflito de nomes, como `scripts/check.mjs`, é mostrado e perguntado); revisor independente confere que nada se perdeu; merge e remoção da subpasta.

Proposto pelo autor, ainda sem confirmação própria do dono (ele havia sugerido avaliar uma instrução descartável): um `SCAFFOLD.md` curto, com o usuário pedindo só que o agente siga o `AGENTS.md`; passos: conferir git e Node (18 ou mais novo); perguntar se o projeto é novo ou existente; confirmar o nome (o item inicial de confirmar o nome deixaria de existir); rodar o script; conversar sobre o objetivo.

Entrevista inicial (proposta do dono em 2026-12-03, ver R-024): instrução simples; depois do objetivo, o agente revê com o dono as regras padrão. Com isso o `SCAFFOLD.md` passa a ser apagado pelo agente ao fim da conversa, e não pelo script.

Hipótese do dono em 2026-12-03: entrevistar primeiro e só depois rodar o script, gerando apenas o que foi acordado. Opinião do autor: melhor que gerar tudo e retirar; o script e o `SCAFFOLD.md` voltam a ser apagados juntos. Condições: poucos módulos de ligar e desligar (decisões com PRD; ROADMAP; field-notes; versões e release), com testes de todas as combinações; ajustes finos de texto ficam com o agente depois de gerar; o combinado é gravado num arquivo temporário antes do script, para não se perder se a sessão cair. Exige trabalho nos scripts, que hoje supõem o conjunto inteiro (a verificar).

**Decidido pelo dono em 2026-12-03:** adotar a ordem entrevista primeiro: conferir git e Node; perguntar se é novo ou existente (existente só é lido); entrevistar sobre o objetivo, confirmar o nome e rever o que faz sentido; resumir o combinado e obter o aceite; rodar o script, que gera só as partes escolhidas (decisões com PRD; ROADMAP; field-notes; versões e release; `AGENTS.md` e CHANGELOG sempre) e apaga a si mesmo e o `SCAFFOLD.md`. O combinado fica num arquivo temporário até o script. Substitui o apagamento do `SCAFFOLD.md` pelo agente depois de gerar.

Risco levantado pelo dono: na importação, um `AGENTS.md` na subpasta `easydocs/` concorreria com as regras do projeto (no formato agents.md vale o arquivo mais próximo) e pareceria prompt injection. **Decidido pelo dono em 2026-12-03:** a semente não traz arquivo chamado `AGENTS.md` nem `CLAUDE.md` (o modelo tem outro nome e o script gera o definitivo); o pedido do usuário passa a ser "leia o `SCAFFOLD.md` e siga", igual para projeto novo ou existente; o `SCAFFOLD.md` declara que as regras do projeto continuam valendo até o aceite, que conflito vira pergunta e que ele não autoriza nada por si.

Em análise, caso a estressar: num projeto existente, `scripts/` e hooks costumam já existir. Recomendação do autor (não decidida): os scripts do método moram sempre numa pasta própria, `scripts/docs/`, em projeto novo ou existente; hooks já existentes (inclusive husky) são mantidos, e a chamada do método é acrescentada a eles com aprovação; `scripts/test.mjs` e `check` do projeto não são sobrescritos.

## Importar um projeto existente (detalhe do que foi decidido acima)

O dono perguntou em 2026-12-03 como instruir a portar a documentação e aprovou o caminho; o detalhamento abaixo é do autor. A pasta da semente é copiada para dentro do projeto (ex.: `easydocs/`), sem sobrescrever nada, e o agente segue uma instrução descartável:

1. Proteger: git com árvore limpa, nenhum outro agente trabalhando, branch própria. Sem git: conferir segredos e fazer um commit inicial antes.
2. Inventariar sem alterar: arquivos de agente, README, docs, pendências, histórico, tags, hooks, CI, scripts e testes.
3. Propor, com uma tabela de origem e destino: regra de trabalho para `AGENTS.md`; decisão com porquê para ADR (`accepted` só com confirmação do dono); pendência para item do ROADMAP; histórico para CHANGELOG; evidência para field-notes; o que não encaixa vai intacto para `docs/history/`. Não inventar: lacuna vira pergunta.
4. `CLAUDE.md` e afins: cada regra classificada como compatível, conflitante (mostrar as duas e recomendar) ou própria da ferramenta; ao fim o arquivo só importa o `AGENTS.md`, se o dono aceitar.
5. Executar o aprovado, com `git mv`, em commits por etapa, até o `check` passar.
6. Revisor independente confere que nada se perdeu (cada original tem destino); merge com o dono; apagar a pasta copiada e a instrução.

## Validação

Cada caso acima com resultado decidido e testado, ou declarado fora de suporte; um início feito por agente real em outro harness, em pasta nova e num projeto existente descartável; revisão independente.

## Dependências

R-020 e R-021. Ordem definida pelo dono em 2026-12-03: primeiro terminar este ciclo de análise do início do projeto; depois as revisões externas (outros harnesses); o merge vem depois delas.
