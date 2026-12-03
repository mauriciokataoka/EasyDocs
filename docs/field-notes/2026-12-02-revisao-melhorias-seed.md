# Revisão independente das melhorias do seed (R-020) e da ADR-0021

- Data: 2026-12-02. Revisor: agente independente (Claude Sonnet 5.5). Só revisão.
- Alvo: `feat/melhorias-seed` em `dceff80`, comparada com `main` (`3c7a6bf`).
- Ambiente: Windows 11, Git Bash, Node v24.15.0, git 2.54.0. Ensaios em pastas descartáveis com remoto bare local; nenhum push ou tag no remoto real.
- **Veredito do código: aprovado**, com 2 P3.
- **Posição sobre a [ADR-0021](../adr/0021-prioridade-revisao-de-adr-e-regras-de-operacao.md): diverge** (3 P2 e 4 P3). A direção dos 7 itens é boa; a divergência é sobre limites que o texto não fixa e uma decisão anterior que ficou contraditória.

## Parte 1: código

| Verificação | Resultado |
|---|---|
| `npm run check` no checkout | aprovado: status 0; scripts do seed 22/22; visualizador 1 aprovado e 6 pulados, logo não é aprovação do visualizador |
| Prioridade: ordem numérica, vazia ou ausente no fim, congelados, item com CRLF, `prioridade` em minúscula | aprovado |
| `rejected`, inclusive com motivo na linha do status | aprovado: aparece no índice, fica fora do PRD e de "Em aberto" |
| Esqueletos do `new.mjs` com remoto | aprovado: item com `Prioridade`, ADR com `## Revisões`, `check` ok |
| `git -c url...insteadOf` por alias e `GIT_CONFIG_COUNT`, no `new.mjs` | aprovado: reservou nos dois casos |
| Worktree ligado, alias com `git -c` rodando `npm run check` | aprovado: status 0; configuração, refs, `HEAD` e estado inalterados |
| Contraprovas: desfazer a preservação do `git -c`, a limpeza no `new.mjs`, a ordenação, a validação e o status `rejected` | aprovado: o teste correspondente falha em cada caso |
| SCAFFOLD num projeto vazio (passos 1 a 9 seguidos à mão por este revisor), depois push e `new.mjs` | aprovado: `check` ok, hooks 100755. Não prova que outro modelo interpreta o texto do mesmo modo |

### P3 do código
1. **Os hooks `pre-push` ainda apagam a configuração do `git -c`.** Os dois continuam com `unset $(git rev-parse --local-env-vars)`. Ensaio: `git -c url...insteadOf=... push` com `scripts/test.mjs` imprimindo o ambiente mostra `GIT_CONFIG_PARAMETERS` e `GIT_CONFIG_COUNT` ausentes. O item 8 do R-020 só vale para os scripts. Correção: excluir as duas variáveis também no hook, ou registrar a diferença.
2. **Item encerrado com `Prioridade` inválida é arquivado assim mesmo.** `views.mjs` acusa o erro e sai com 1, mas já moveu o arquivo; a execução seguinte e o `check` passam. O arquivamento com erro já ocorria com outras validações do item. Correção: não arquivar item com erro.

## Parte 2: ADR-0021

### Fidelidade aos 7 itens do R-020
O texto das regras é o mesmo nos dois `AGENTS.md`, salvo caminhos. A ADR reproduz os 7 itens.

| Item | Texto do `AGENTS.md` |
|---|---|
| 1 Prioridade | fiel; acrescenta que o motivo da ordem fica no texto do item |
| 2 ADR aceita autoriza | acrescenta "ordem explícita do dono", "reorganização" e as exceções (publicação e o reservado ao dono) |
| 3 Automação que falha | estende a lista aprovada (release, publicação) a deploy e **hook** |
| 4 `rejected` | fiel; acrescenta registrar o motivo |
| 5 Preparo na nuvem | acrescenta "ou testar", não agir fora da nuvem, o hook `SessionStart` e segredos locais |
| 6 Sem dados reais | fiel, com exemplos |
| 7 Revisão de toda ADR | fiel no núcleo; acrescenta ADR com decisão alterada, complemento que vira divergência e o caso da decisão vinda do dono |

Pela própria regra nova, os acréscimos que mudam comportamento ou escopo (itens 2, 3 e 5) devem chegar ao dono como tais.

### P2
1. **"ADR aceita autoriza implementar" não tem limite contra o restante.** Pelo texto, ADR `accepted` inclui "tudo o que ela exige: código, documentos e reorganização". Há ADRs aceitas cujo trabalho está em itens `congelado` (por exemplo, a ADR-0008 e o R-005): a regra pode ser lida como autorização para retomá-los. Também não diz se aprovar uma ADR vale como a aprovação explícita de I2 para mudar o `AGENTS.md`, ou a de I0; "o que este arquivo reserva ao dono" não é enumerado.
   - Alternativa: "não alcança item congelado nem trabalho que a ADR deixa para depois; mudança no `AGENTS.md` (I2) ou novidade estrutural (I0) só está incluída quando o texto aprovado a descreve".
   - Custo: ADRs precisam dizer o que mudam no método; descongelar exige uma frase do dono.
2. **O fluxo de revisão colide com a persistência imediata e não tem saída sem revisor.**
   - "Registre como ADR `proposed` antes de perguntar" convive com "SOMENTE depois [da revisão e da reanálise] a ADR segue para aprovação", sem dizer que perguntar sobre a decisão espera a revisão.
   - Para decisão já tomada pelo dono, não diz se a ADR pode nascer `accepted` e ser implementada enquanto a revisão corre. A própria ADR-0021 está `accepted`, implementada, com `## Revisões` vazia.
   - Num ambiente sem outro agente ou modelo disponível, nenhuma ADR pode ser aprovada, inclusive a ADR-0001 do SCAFFOLD (passo 6).
   - Alternativa: ordem explícita "registrar `proposed`, pedir revisão, reanalisar, perguntar"; decisão vinda do dono entra `accepted`, com revisão obrigatória antes do merge ou da conclusão; sem revisor disponível, o agente diz isso, registra `não executada` em `## Revisões` e o dono decide se aprova assim.
   - Custo: abre uma exceção a "toda ADR é revisada", que o dono precisa aceitar.
3. **A ADR-0016 ficou contraditória.** A Decisão (item 3) e o Resumo dão como status `proposed`, `accepted`, `superseded` ou `deprecated`. O PRD gerado traz esse Resumo junto com a ADR-0021, que cria `rejected`. O `AGENTS.md` manda atualizar o Resumo de ADR mudada mesmo em parte. Correção: emenda na ADR-0016 e Resumo atualizado.

### P3
1. **"Hook" em "Automação que falha".** Lido ao pé da letra, todo `pre-push` reprovado por um teste exige avisar e perguntar, contra o push automático e o dever de corrigir a falha. "Corrigir a causa e rodar de novo é normal" não diz se dispensa a pergunta. Alternativa: perguntar só quando não der para corrigir a causa, ou quando o caminho for contornar a automação (inclusive `--no-verify`); sempre relatar.
2. **Quem indexa e commita o parecer.** A seção nova manda só gravar em `docs/field-notes/`; "Revisão independente" manda gravar e indexar; "cada agente commita somente a própria edição" faz o revisor commitar. Neste repositório há revisão pedida sem commit pelo revisor, com o autor commitando a nota. Falta dizer: o revisor commita a nota e a linha do índice; se o pedido ou o ambiente impedir, o autor commita sem editar a nota.
3. **Nova revisão sem critério de parada.** "ADR com a decisão alterada DEVE ser revisada" alcança a correção feita por causa do parecer. Alternativa: nova rodada só se a mudança na decisão for além do que o revisor propôs.
4. **O R-020 tem `Prioridade: 1` sem o motivo no texto**, exigido pela regra que ele introduz.

### Para a aprovação
Falta ao autor reanalisar este parecer, preencher `## Revisões` na ADR-0021 e levar ao dono o que não acatar.

## Não executado
macOS, Linux, nuvem (inclusive o hook `SessionStart`), servidor remoto real, `npm run release`, `gh api` real, `git rebase -x` nesta rodada, interface do visualizador, 6 testes do visualizador, conformância do texto com outros modelos.
