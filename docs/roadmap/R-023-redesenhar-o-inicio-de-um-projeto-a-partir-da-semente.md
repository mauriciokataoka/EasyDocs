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

Como está hoje (R-021, não mesclado): `scripts/init.mjs` permanece no projeto; rodado de novo num projeto iniciado, ele repõe `core.hooksPath=.githooks`, mesmo que o dono tenha trocado. Os demais scripts permanecem por desenho: `views.mjs` reescreve os documentos gerados, inclusive se alguém passar a editá-los à mão sem retirar o hook.

Casos a estressar: `CLAUDE.md`, `AGENTS.md` ou `README.md` existentes; `docs/` com outro formato; `scripts/` com nomes iguais (`check.mjs`); hooks próprios (husky); `package.json` com `check`; `.gitignore` e fim de linha; branch principal diferente de `main`; `main` protegida (a reserva de números envia direto); tags de versão em outro esquema; monorepo ou subpasta; árvore suja; sem git; outros agentes trabalhando; segredos no disco; Node ausente ou antigo; agente sem permissão para instalar; pasta não renomeada; início interrompido no meio.

## Validação

Cada caso acima com resultado decidido e testado, ou declarado fora de suporte; um início feito por agente real em outro harness, em pasta nova e num projeto existente descartável; revisão independente.

## Dependências

R-020 e R-021. O dono quer terminar antes o ciclo de revisões do que já foi feito.
