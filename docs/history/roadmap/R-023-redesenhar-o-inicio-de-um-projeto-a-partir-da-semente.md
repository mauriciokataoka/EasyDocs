# R-023 — Redesenhar o início de um projeto a partir da semente

- Estado: concluído
- Data: 2026-12-03
- Versão: v1.1.0
- Prioridade: 2
- Assunto: seed, init, simplificação, entrevista, Node

## Objetivo

Qualquer pessoa, em qualquer agente, inicia um projeto sem rodar comandos, do modo mais simples possível, e este ciclo termina logo.

## Escopo

**Decidido pelo dono em 2026-12-03 (simplificação):** a pasta é sempre inicializada do modo padrão e a entrevista é só sobre o projeto. O método não prevê instalação dentro de um projeto existente: quem quiser trazer um projeto em andamento pede ao próprio agente que avalie e adapte, e resolve com ele. A análise anterior (importação, módulos, geração por script) está no histórico do git deste arquivo.

**Plano aprovado pelo dono em 2026-12-03:**

1. Manter a semente como está na R-021 (já gerada, com `scripts/init.mjs`, revisada).
2. Regra de início do `seed/AGENTS.md`: o agente confere git e Node (18 ou mais novo); se faltar, pede permissão para instalar e, sem ela, para e explica; roda o `init`; entrevista o dono sobre o projeto (itens iniciais de nome, objetivo e remoto).
3. `seed/README.md`: no lugar do comando, o pedido a fazer ao agente: "Leia o AGENTS.md e inicie o projeto".
4. Retirar o item inicial "O projeto é software?" (já decidido); o item do objetivo passa a dizer "se envolver código, decidir a stack numa ADR `architecture`". Ajustar a lista de arquivos do `init` e os testes.
5. Emendar a ADR 0022 e a ADR 0020: sem instalação em projeto existente; o não-objetivo sobre alterar o `AGENTS.md` passa a "o dono altera o que quiser; o agente, só com autorização dele".

**Saiu do escopo com o plano**, inclusive decisões anteriores do mesmo dia, revogadas pela aprovação: importação para dentro do projeto e subpasta `easydocs/`; `SCAFFOLD.md` e semente sem `AGENTS.md`; script que gera os arquivos e apaga a si mesmo; módulos opcionais; revisão das regras padrão na entrevista; pasta `scripts/docs/`.

Consequências aceitas: `scripts/init.mjs` fica no projeto (rodado de novo num projeto iniciado, só reativa os hooks, repondo `core.hooksPath=.githooks`); a semente copiada para dentro de outro repositório não inicia (o `init` para sem alterar nada); trazer um projeto existente fica sem roteiro e sem garantia do método.

**Para encerrar:** implementar em branch; uma revisão independente; revisões externas do dono; merge (que depende da aprovação da ADR 0021, R-020); release.

## Situação em 2026-12-03

Plano implementado na branch `feat/semente-gerada` e aprovado pela revisão independente; `npm run check` aprovado no Windows (scripts 47/47; visualizador 1 passou, 6 pulados por falta de fixture) e um início em pasta temporária demonstrado. Não executado: agente real recebendo só o pedido, instalação de git ou Node, Node 18, macOS e nuvem. Limitações aceitas: identidade do git definida só por `includeIf "gitdir:"`, ou e-mail só na variável `EMAIL`, faz o `init` parar. Depois vieram duas revisões externas: numa delas um agente novo, só com o pedido, iniciou a cópia e fez a primeira pergunta (entrevista completa não executada); na outra a sessão não abriu os arquivos por falha do harness. Os dois P2 que ambas apontaram (âncora com código inline e tag incompleta ou fora de comentário) foram corrigidos e reconferidos. Limite aceito: o `init` não desfaz nada se o `check` final falhar por conteúdo; rodar de novo conclui. Faltam: aprovação do dono (ADR 0021), merge e release.

## Validação

`npm run check`; um início feito por agente real em pasta nova, a partir só do pedido do item 3; revisão independente.

## Dependências

R-020 e R-021. Ordem definida pelo dono em 2026-12-03: terminar a análise do início; depois as revisões externas (outros harnesses); o merge vem depois delas.

## Resultado

Em 2026-12-03 o dono aprovou a ADR-0021, o merge e o release; o início simplificado entra na `main`. Continuam sem execução, como limitações: entrevista completa por agente real, instalação de git ou Node ausentes, Node 18, macOS e nuvem.

## Percurso

- 2026-12-03 · feat/semente-gerada@80ff5a5 · agente independente (Claude Sonnet 5.5) · 2 P2, 5 P3; ADR-0022: diverge; ADR-0020: complementa · [nota](../../field-notes/2026-12-03-revisao-inicio-simplificado.md)
- 2026-12-03 · feat/semente-gerada@0866c8e · mesmo revisor · aprovado, 3 P3; ADRs 0022 e 0020: ratifica · [nota](../../field-notes/2026-12-03-reconferencia-inicio-simplificado.md)
- 2026-12-03 · feat/semente-gerada@e5a7131 · mesmo revisor · aprovado para merge; ADRs 0022 e 0020: ratifica · [nota](../../field-notes/2026-12-03-ultima-checagem-inicio-simplificado.md)
- 2026-12-03 · feat/semente-gerada@63c1753 · Codex Desktop (GPT-6) · sem P1; 2 P2, 1 P3 · [nota](../../field-notes/2026-12-03-revisao-geral-codex-desktop-gpt-6.md)
- 2026-12-03 · feat/semente-gerada@63c1753 · OpenCode (Muse Wonder) · sem P1; 2 P2, 3 P3 · [nota](../../field-notes/2026-12-03-revisao-geral-opencode-muse-wonder.md)
- 2026-12-03 · feat/semente-gerada@5d2f7ef · agente independente (Claude Sonnet 5.5) · P2 externos corrigidos; 1 P2 novo · [nota](../../field-notes/2026-12-03-reconferencia-achados-externos.md)
- 2026-12-03 · feat/semente-gerada@c9fc8ba · mesmo revisor · aprovado para merge, sem P1 ou P2 · [nota](../../field-notes/2026-12-03-ultima-checagem-achados-externos.md)
