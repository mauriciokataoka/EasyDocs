# Guarda do SCAFFOLD mal lida pelo ChatGPT — 2026-10-22

**Ambiente:** pasta `GitHub/RedesSociais` criada pelo dono copiando o seed (v0.4.0) pelo Finder; agente: ChatGPT (aplicativo), instruído só com "@agents.md".

**O que aconteceu:** o agente respondeu que o `SCAFFOLD.md` "encontrou arquivos além dos arquivos-base (`scripts/`)", **apagou o `SCAFFOLD.md`** (a ação que a guarda mandava em caso de projeto existente) e parou, alegando que a pasta não tinha repositório Git — embora o `git init` seja justamente o passo 1 do scaffold.

**Verificação (2026-10-22):** a pasta é idêntica ao seed atual (`diff -rq`), exceto pela ausência do `SCAFFOLD.md`. Não havia projeto existente; `scripts/` e `.githooks/` são arquivos do seed, que a guarda já listava como opcionais.

**Causa:** leitura errada da guarda (tratou `scripts/` como "outra coisa" e a falta de `.git` como sinal de projeto), agravada por a guarda mandar **apagar** o `SCAFFOLD.md` na dúvida — ação destrutiva num falso positivo. Os testes de 2026-10-15 não pegaram porque os modelos testados leram a guarda corretamente.

**Correção:** guarda reescrita para listar explicitamente o que é esperado (inclusive `scripts/` com qualquer conteúdo e a ausência de `.git`) e, em caso de dúvida real, **não apagar nada: avisar e perguntar**. `SCAFFOLD.md` restaurado na pasta do dono.

**Limitação:** não reexecutado no ChatGPT após a correção (resultado: não executado).
