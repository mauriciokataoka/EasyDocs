# Reconferência do início simplificado (R-023, ADRs 0022 e 0020, `0866c8e`)

- Data: 2026-12-03
- Revisor: Claude Sonnet 5.5, o mesmo agente independente da [revisão anterior](2026-12-03-revisao-inicio-simplificado.md); só revisão.
- Alvo: `git diff 0866c8e~1 0866c8e`.
- Ambiente: Windows 11, Node 24.15.0, git 2.54.0. Cópias descartáveis de `seed/` no temporário do sistema, configuração global do git isolada.

## Veredito

- **Código e textos:** os 2 P2 estão corrigidos; nenhum P1 ou P2 novo. **Aprovado para merge** quanto a este diff, com 3 P3 residuais.
- **ADR-0022:** **ratifica**. Aceito o P3 mantido (subpasta de repositório com `AGENTS.md`): fica fora do método, e o `init`, se rodado, para sem alterar.
- **ADR-0020:** **ratifica**.

## Verificações

- `npm run check`: **aprovado** (saída 0; 46/46 dos scripts; visualizador 1 passou e 6 pulados por falta de fixture).
- **Aprovado:** sem identidade, só com nome ou com nome vazio, o `init` para sem alterar (inclusive com `.git` vazio, que continua vazio); configurada a identidade, a nova execução conclui; identidade só por variáveis de ambiente é aceita; o `README.md` iniciado (também a partir de CRLF) e o do clone não pedem mais o início; a mensagem final manda entrevistar; o `check` passa no projeto iniciado e `new.mjs item` cria o item que o R-003 agora pede; textos desatualizados apontados antes foram ajustados.
- **Não executado:** agente real recebendo só o pedido (a Validação do R-023 o exige), instalação de git ou Node, Node 18, macOS, nuvem.

## Achados (P3, não impedem o merge)

### P3-1. Identidade deduzida pelo git passa na conferência

Com só `user.email` configurado, `git var` tem sucesso porque o git deduz o nome da conta do sistema: o `init` conclui e o primeiro commit leva esse nome. Em macOS e Linux o git também pode deduzir o e-mail (não executado). A regra 1 manda o agente conferir `git config`, o que cobre quem a segue; o `init` sozinho não garante o item 4. Sugestão: `git -c user.useConfigOnly=true var ...` (conferido: recusa o nome deduzido e ainda aceita variáveis de ambiente).

### P3-2. Identidade vinda de `includeIf "gitdir:..."`

Quem define o autor só por pasta ainda não tem repositório quando o `init` confere: com `useConfigOnly`, ele para; depois de um `git init` à mão, conclui. A regra levaria o agente a perguntar e gravar uma identidade global que o dono evita de propósito (ela exige autorização). Caso raro; basta citar o contorno na mensagem ou aceitar.

### P3-3. Entrevista interrompida e clone

"Enquanto estiverem abertos, a entrevista segue pendente" ficou dentro da regra 1, cuja condição é falsa depois do `init`; um agente pode não aplicar a frase na sessão seguinte. E o R-002 "pode ser adiado": aberto, deixaria a entrevista pendente sem prazo. O clone de projeto iniciado continua sem conferir git, Node e autor (a regra 2 só ativa os hooks). Sugestão: levar a frase para a regra 2 ("R-001 e R-003 abertos: retome a entrevista").

Também sem tratamento, por escolha possível do autor: se o dono não autorizar a configuração global, a regra não oferece caminho local antes do `init`; o resultado é parar, como o Resumo da ADR diz.
