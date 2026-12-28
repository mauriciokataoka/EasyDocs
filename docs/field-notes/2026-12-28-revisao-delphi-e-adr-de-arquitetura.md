# Revisão de Delphi nas tags e da ADR de arquitetura no `check` (`8f38669`, `76dd926`)

- Data: 2026-12-28
- Revisor: agente independente (Claude Opus 5.5), revisão leve
- Commits avaliados: `8f38669` (`feat(tags): confere as tags no código Delphi`) e `76dd926` (`feat(check): código em src/ exige ADR de arquitetura aceita`), branch `claude/project-thread-ynonfw`
- Veredito: **aprovado**; emendas das ADRs 0012 e 0023 e texto do `AGENTS.md` (raiz e seed): **ratifica** (sem P1; 2 P2 e 4 P3)

## O que foi conferido

Ensaios em `var/rd/` (fora do git), cada um num diretório descartável com `src/<arquivo>`, tag a mais de 15 linhas do topo para não valer o cabeçalho.

- Aprovado: `interface` com `uses` na linha seguinte; `class sealed(TObject)`, `class abstract`, `TLista<T> = class(TObject)`, `IRepositorio<T: class> = interface` com GUID; tag em `{ }` de várias linhas com texto livre; `(* *)` com atributo `[X]` entre a tag e a declaração; `procedure Register;` na interface; `implementation` seguido de `uses` e classe privada (não cobrada); string com `{` não abre comentário.
- Sem a tag, as quatro classes e a interface são cobradas. Unit de formulário FMX gerada pelo IDE, sem tag, é cobrada em `TForm1 = class(TForm)` (esperado; a tag no cabeçalho resolve).
- Ignorados, como deve: `.fmx`, `.dfm` e `.inc`.
- `check.mjs`: lê Status e Domínio pelo mesmo `lerAdrs` que valida as ADRs; `src/` só com arquivo oculto não dispara a regra; o seed não traz `src/`.
- `npm run check`: aprovado (docs ok, 75 arquivos; 53/53 testes do seed; visualizador 1 aprovado e 6 pulados, já registrado no R-019).

## Achados

- **P2 — comentário de várias linhas com código comentado gera falso positivo.** O padrão de entidade é testado na linha crua, não só no que está fora de comentário. Uma declaração comentada em bloco (`{` numa linha, `TFalsa = class` na seguinte, `}` depois), hábito comum no Delphi, é cobrada como entidade pública. O `codigo[i]` já calculado resolve: no Delphi, exigir que a linha tenha código. (O mesmo vale para `/* */` nas outras linguagens, já existente.)
- **P2 — `type` na mesma linha não é visto.** `type TCor = (cAzul, cVerde);` e `type TFoo = class` passam sem tag (falso negativo). Aceitar um `type\s+` opcional no início do padrão.
- **P3 — `interface // comentário` desliga a unit inteira.** `secaoPublica` exige `interface` sozinho na linha; com comentário ao lado, nada é cobrado. Bastaria tirar o comentário antes do teste (ou usar `nota`/`codigo`).
- **P3 — constante entre parênteses vira enumeração.** `Limite = (10 * 2);` na seção `const` da interface é cobrada. Raro; registrar como limitação ou restringir ao bloco `type`.
- **P3 — genérico aninhado** (`TMapa<K; V: TList<K>> = class`) não é reconhecido; tag acima de `type` não cobre a classe da linha seguinte; comentário de documentação com mais de 8 linhas acima da entidade não alcança a tag (limite herdado das outras linguagens). Limitações aceitáveis; vale uma linha na ADR 0012.
- **P3 — regra nova do `check` pode reprovar projeto já gerado.** Projeto existente com `src/` e sem ADR `architecture` aceita passa a falhar ao receber os scripts novos. O commit é `feat`, sem `!`; ver se o CHANGELOG deve avisar. A regra também só olha `src/` (Delphi às vezes usa `Source/` ou a raiz), coerente com a regra do `scripts/test.mjs`.

## Posição sobre as emendas

ADR 0012 (Delphi) e ADR 0023 (conferência do esqueleto): **ratifica**. O texto bate com o código; o Resumo de ambas foi atualizado; `AGENTS.md` da raiz e do seed dizem o mesmo e não contradizem as ADRs. Os P2 acima são do código, não da decisão.
