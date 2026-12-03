# 0022 — Semente entregue já gerada, com init.mjs no lugar do SCAFFOLD

- Status: accepted
- Domínio: product

## Contexto
O `SCAFFOLD.md` pedia a cada agente que escrevesse a estrutura do projeto novo, e agentes de provedores diferentes interpretavam os passos cada um a seu modo. A semente é usada copiando a pasta inteira e renomeando, e o dono informou em 2026-12-02 que ela não precisa mais ser só dois arquivos. Em 2026-12-03 ele aprovou a troca.

## Decisão
1. `seed/` é um projeto novo já gerado: `AGENTS.md`, `README.md`, `docs/` (modelo de ADR, ADR 0001 do objetivo em `proposed`, itens iniciais, CHANGELOG, field-notes e documentos gerados), `.gitignore`, `.gitattributes`, `.editorconfig`, `assets/`, hooks e scripts.
2. `SCAFFOLD.md` deixa de existir.
3. `scripts/init.mjs` faz só o que a cópia não leva: cria o repositório (`main`), ativa os hooks e lhes dá permissão de execução, põe o nome da pasta no `README.md`, cria o `CLAUDE.md` com a importação, roda o `check` e faz o primeiro commit. Pode ser rodado de novo.
4. Ele para sem alterar nada quando a pasta está dentro de outro repositório ou, antes do primeiro commit, quando a raiz tem conteúdo que não veio da semente.
5. O `AGENTS.md` manda rodá-lo quando a pasta ainda não é um repositório com commit.

## Alternativas
- Manter o `SCAFFOLD.md`: continua dependendo da interpretação de cada agente.
- Pacote publicado (`npx`): exige publicar e manter um pacote.
- `CLAUDE.md` dentro de `seed/`: um agente trabalhando no EasyDocs o carregaria e tomaria as regras da semente como suas. Por isso o `init` o cria.

## Consequências
A estrutura do projeto novo é a mesma para qualquer agente e é testada pelo `check` do EasyDocs. Mudar o modelo é editar os arquivos de `seed/` e regenerar os índices. A semente passa a exigir Node para começar. Arquivo novo na raiz da semente precisa entrar na lista do `init`. Projetos já criados não mudam.

## Revisões

## Resumo

A semente é um projeto novo já gerado: copia-se a pasta `seed/`, renomeia-se e roda-se `node scripts/init.mjs`, que cria o repositório git, ativa os hooks, nomeia o `README`, cria o `CLAUDE.md` e faz o primeiro commit; ele para sem alterar nada dentro de outro repositório ou diante de conteúdo estranho. Não há mais `SCAFFOLD.md`.
