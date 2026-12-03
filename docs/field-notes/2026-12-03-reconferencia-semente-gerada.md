# Reconferência da semente gerada (R-021, ADR-0022, `7264288`)

- Data: 2026-12-03
- Revisor: Claude Sonnet 5.5, o mesmo agente independente da [revisão anterior](2026-12-03-revisao-semente-gerada.md); só revisão.
- Alvo: branch `feat/semente-gerada`, commit `7264288`.
- Ambiente: Windows 11, Node 24.15.0, git 2.54.0. Ensaios em pastas descartáveis no temporário do sistema, com configuração global do git isolada e remotos `--bare` locais.

## Veredito

- **Achados anteriores:** os 4 P2 e os P3-1 a P3-4 estão resolvidos (P3-3 em parte mantido pelo autor); do P3-5, a ADR 0001, o `README.md` da semente e o texto da ADR foram ajustados, e a pasta sem renomear agora para.
- **Regressão nova:** 1 P2. Corrigir antes do merge, com teste. Restam 2 P3.
- **ADR-0022:** **ratifica** o texto atual. Aceito a discordância mantida (o `init` cria o `CLAUDE.md` seja qual for o agente): o arquivo só importa o `AGENTS.md`, e um `CLAUDE.md` com conteúdo próprio agora para. O achado P2 é o código não cumprir o item 4, não um problema do texto.

## Verificações

- `npm run check`: **aprovado** (saída 0; 39/39 dos scripts; visualizador 1 passou e 6 pulados por falta de fixture).
- **Aprovado:** repositório com commit alheio para sem alterar; `git init` manual em `master` nasce em `main`, hooks `100755`, `new.mjs item` reserva em `origin/main`; `init.test.mjs` no projeto iniciado é pulado (16 pulados, nenhuma falha); extras em `assets/` e `scripts/` param; `cp seed/*` para sem criar `.git` e lista o que falta; `.git` vazio dentro de outro repositório não toca no pai; caminho com acento, execução por junção e nova execução; falha sem identidade git e nova execução.
- **Não executado:** macOS, nuvem, agente real, "dubious ownership".

## Achados

### P2 (novo). HEAD sem commit em repositório que tem commits: o `init` escreve por cima

A conferência usa só `HEAD`. Com `HEAD` ainda sem commit, mas com commits em outras referências, o `init` prossegue.

1. `git init -b main`, commitar `app.js`, `git switch --orphan nova`, copiar `seed/.` e rodar o `init`. Saída 0. O `git symbolic-ref HEAD refs/heads/main` volta para a `main` existente, o `read-tree --empty` esvazia o índice, e o commit "docs: inicia o projeto" entra **sobre o histórico da `main` removendo `app.js`**. O arquivo continua no commit anterior, mas, com o push automático, a remoção seria publicada. Antes desta correção o commit ficaria na branch órfã, sem tocar na `main`.
2. Clonar um remoto cujo `HEAD` aponta para branch inexistente (há `origin/main`), copiar a semente e rodar o `init`. Saída 0, com um commit raiz sem relação com `origin/main`; o push será recusado.

Contraria o item 4 ("o repositório tem commits e não nasceu da semente"). Os gatilhos são raros. Sugestão: parar quando `git rev-list -n 1 --all` devolver algo e o projeto não for reconhecido como iniciado.

### P3. Commit manual antes do `init` conta como projeto iniciado

`git init`, `git add -A`, commit e só então `init`: "projeto já iniciado", sem `CLAUDE.md`, sem nome no `README.md`, hooks `100644` no Windows. O reconhecimento olha apenas `AGENTS.md` e `scripts/init.mjs` em `HEAD`. Sugestão: exigir também o `CLAUDE.md` ou o título do `README.md` já trocado, e parar caso contrário.

### P3. `.git` vazio fora de qualquer repositório

O `init` para sem alterar nada, mas com a mensagem crua do git ("not a git repository").
