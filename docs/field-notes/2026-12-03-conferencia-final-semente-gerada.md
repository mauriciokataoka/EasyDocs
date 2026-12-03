# Conferência final da semente gerada (R-021, ADR-0022, `90803b6`)

- Data: 2026-12-03
- Revisor: Claude Sonnet 5.5, o mesmo agente independente da [reconferência](2026-12-03-reconferencia-semente-gerada.md); só revisão.
- Alvo: `90803b6`, apenas as correções do P2 e dos 2 P3 da reconferência e regressões ligadas a elas.
- Ambiente: Windows 11, Node 24.15.0, git 2.54.0. Pastas descartáveis no temporário do sistema, configuração global do git isolada, remotos `--bare` locais.

## Veredito

- **Código:** aprovado para merge quanto a este escopo. O P2 e os 2 P3 estão corrigidos. Restam 2 P3 novos, de gatilho muito improvável.
- **ADR-0022:** **ratifica**, inclusive o novo texto do item 4.

## Verificações

- `npm run check`: **aprovado** (saída 0; 42/42 dos scripts; visualizador 1 passou e 6 pulados por falta de fixture).
- **Aprovado:** `HEAD` órfão com `main` existente para sem alterar; clone com `HEAD` remoto inexistente para sem alterar; commit feito à mão antes do `init` para; `.git` vazio fora de repositório é completado; clone de remoto vazio com padrão `master` nasce em `main`; projeto iniciado e seu clone, inclusive com o título do `README.md` trocado depois, seguem reconhecidos; "dono diferente" (simulado com `GIT_TEST_ASSUME_DIFFERENT_OWNER`) falha com a mensagem do git, sem commit nem mudança de `core.hooksPath`.
- **Não executado:** macOS, nuvem, agente real.

## Achados

### P3. `.git` corrompido (sem `HEAD`) com histórico é "completado" e recebe o commit

Como o `git init` agora roda sempre que o git não reconhece a pasta, e a conferência de commits acontece antes dele: apagar `.git/HEAD` de um repositório com `main`, deixar no disco só os arquivos da semente e rodar o `init` dá saída 0, com "docs: inicia o projeto" sobre a `main`, sem o `app.js` na árvore (continua no commit anterior). Em `7264288` o `init` parava com erro. Com algum arquivo estranho no disco, continua parando. Sugestão: completar só `.git` ausente ou diretório vazio, ou repetir a conferência de commits depois do `git init`.

### P3. Pasta chamada literalmente "Nome do projeto"

O título fica igual ao do modelo, e a segunda execução (ou a de um clone) para com "já tem commits". Sem dano; basta registrar ou recusar esse nome.
