Modelo Nygard para decisões de arquitetura. *Status · Contexto · Decisão · Consequências*.

# ADR 0012 — Validação automática de tags de rastreabilidade

- Status: accepted
- Domínio: architecture

## Contexto
O AGENTS.md define que toda entidade pública (classe, função, módulo) DEVE ter pelo menos uma referência a doc (@ADR, @PRD ou @ROADMAP) via comentários inline. Sem validação automática, essa regra pode ser esquecida, resultando em código sem rastreabilidade para as docs. O ROADMAP tem um item pendente para exercitar o fluxo de ADRs `proposed`.

## Decisão
Criar um linter/script que valida se toda entidade pública tem pelo menos uma tag de referência a doc:

- **Linter**: script que varre arquivos de código e verifica presença de tags `@ADR`, `@PRD` ou `@ROADMAP` antes de definições de classe/função/módulo
- **Integração**: pre-commit hook para rodar automaticamente antes de cada commit
- **Linguagem-agnóstico**: usar regex para detectar comentários `// @` em qualquer arquivo de código (JavaScript, TypeScript, Python, Go, etc.)
- **Configuração**: arquivo `.taglintrc` (JSON) para definir padrões e exceções

Alternativas rejeitadas:
- **Validação manual**: frágil e inconsistente
- **Linter específico de linguagem** (ex: ESLint plugin): não cobre todas as linguagens

## Emenda de 2026-10-15 (aceita pelo dono; implementada em `seed/scripts/tags.mjs`)
- Roda dentro do **`check`** (que o hook `pre-push` já executa), não como pre-commit separado.
- Escopo padrão: `src/`; `.taglintrc` (JSON) ajusta `include`/`exclude`. Arquivos de teste ficam de fora.
- Entidades públicas reconhecidas: `export` (JS/TS), `def`/`class` no nível do módulo (Python), identificadores maiúsculos (Go), `pub` (Rust).
- **Um `@ADR-NNNN`, `@PRD` ou `@ROADMAP R-NNN` nas 15 primeiras linhas do arquivo cobre o módulo e suas entidades**; senão, a tag vai no comentário logo acima da entidade (Python: ou no docstring logo abaixo). Escolha pragmática do dono: satisfatório para os agentes que ele usa, sem tentar prever todo agente/situação.
- Valida também que a referência **existe**: `@ADR-NNNN` ⇒ arquivo em `docs/adr/`; `@ROADMAP R-NNN` ⇒ item no ROADMAP ou em `docs/history/roadmap/`.

## Consequências
- Regra de rastreabilidade é enforceável automaticamente
- Pre-commit hook garante que commits não violam a convenção
- Linter leve e universal (regex)
- Requer configuração de pre-commit hook nos projetos

## Emenda de 2026-12-28 (Delphi)

Decisão do dono: o `tags.mjs` passa a conferir Delphi. Numa unit `.pas`, é pública a declaração da seção `interface` (classe, record, interface, enumeração e rotina no início da linha); declaração antecipada e `class of` não contam. Valem como comentário `//`, `{ }` e `(* *)`, menos as diretivas `{$...}`; atributo `[Assim]` pode ficar entre a tag e a declaração. Arquivo `.dpr` não tem seção `interface`, então não tem entidade pública.

## Revisões

- 2026-12-28 · agente independente (Claude Opus 5.5) · emenda Delphi: **ratifica**, 2 P2 e 4 P3 · [parecer](../field-notes/2026-12-28-revisao-delphi-e-adr-de-arquitetura.md). Reanálise do autor: os dois P2 (código comentado em bloco cobrado; `type` e declaração na mesma linha) e o P3 de `interface` com comentário foram corrigidos, com teste. Mantidos, por serem raros: constante entre parênteses cobrada como enumeração e genérico aninhado não reconhecido.

- 2026-12-03 · revisor externo (Codex Desktop, GPT-6) · **complementa** · [parecer](../field-notes/2026-12-03-revisao-geral-codex-desktop-gpt-6.md)
- 2026-12-03 · revisor externo (OpenCode, Muse Wonder) · **complementa** · [parecer](../field-notes/2026-12-03-revisao-geral-opencode-muse-wonder.md)
- Reanálise do autor: aceito; o `tags.mjs` só aceita a tag completa e em comentário, sem mudar a decisão · [reconferência](../field-notes/2026-12-03-ultima-checagem-achados-externos.md).

## Resumo

O `check` valida a rastreabilidade código↔docs: toda entidade pública tem uma tag `@ADR`, `@PRD` ou `@ROADMAP` (no cabeçalho do arquivo ou acima dela) e a referência tem de existir. Escopo padrão `src/`, ajustável em `.taglintrc`. Linguagens conferidas: JavaScript e TypeScript, Python, Go, Rust e Delphi (seção `interface` da unit).
