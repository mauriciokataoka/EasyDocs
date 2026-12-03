# Reconferência das correções dos achados externos (`5d2f7ef`)

- Data: 2026-12-03
- Revisor: Claude Sonnet 5.5, agente independente; só revisão.
- Alvo: `git diff 5d2f7ef~1 5d2f7ef` e os dois P2 das notas [Codex](2026-12-03-revisao-geral-codex-desktop-gpt-6.md) e [OpenCode](2026-12-03-revisao-geral-opencode-muse-wonder.md).
- Ambiente: Windows 11, Node 24.15.0, git 2.54.0. Ensaios em pasta descartável no temporário do sistema.

## Veredito

- Os **dois P2 externos estão corrigidos** nos exemplos relatados.
- **1 P2 novo**, regressão desta correção no leitor de comentários: barra código legítimo. Corrigir antes do merge, com teste. 3 P3.
- **ADRs 0006, 0008 e 0010 (Resumos):** conferem com o código; **ratifica** as três alterações.

## Verificações

- `npm run check`: **aprovado** (saída 0; 49/49 dos scripts; visualizador 1 passou e 6 pulados por falta de fixture).
- `tags.mjs` anterior e novo sobre uma cópia de `packages/vscode/src`: **os mesmos 43 diagnósticos** (essa pasta não é verificada pelo `.taglintrc`).
- Resumos: não há escrita, arraste nem `remark`/`unified` no pacote; há descoberta, cards por versão, busca por texto, árvore e ADRs por status; órfãs são só listadas.
- Âncoras: comparadas com a regra do `github-slugger` pelo conhecimento do revisor; **não executado** contra o GitHub.
- **Não executado:** macOS, nuvem.

## Achados

### P2. Uma crase mal lida cega o leitor até o fim do arquivo

`seed/scripts/tags.mjs`, `comentarios`. Quando o leitor acha que abriu um template, todo comentário seguinte deixa de existir, e entidades com a tag logo acima passam a reprovar o `check` e o `pre-push`. Reproduzido (mais de 15 linhas entre o gatilho e a entidade, para o cabeçalho não cobrir):

1. Regex com crase depois de `=>` ou de `)`: `const isFence = (l) => /^```/.test(l);`. O anterior saía 0; o novo sai 1. É código comum em ferramentas de Markdown.
2. Crase escapada em número ímpar dentro de template: ``const s = `a \` b`;``. A busca do fechamento usa `indexOf` e ignora a barra. Pelo mesmo defeito, texto de template passa como comentário (``const s = `\` // @PRD`;`` aprova).

Sugestão: dentro de string aberta, pular `\x`; reconhecer regex depois de `=>` (e dos demais operadores); e, como rede de segurança, se o arquivo terminar com template aberto, tratar aquela crase como texto comum em vez de descartar os comentários.

### P3. Outros falsos positivos, mais raros

- Rust: string de várias linhas com uma crase solta (Rust não tem template; o estado vale para toda linguagem que não é Python). `pub fn f<T: 'static>() {} // @PRD it's`: o par de apóstrofos engole o comentário.
- TSX: crase solta em texto JSX.
- Python: docstring na mesma linha do `def` (`def g(): """@PRD"""`) deixou de contar.

Sugestão: o estado de crase só em JS/TS e Go.

### P3. Tag fora de comentário que ainda passa

String de várias linhas em Rust (comum ou `r#"..."#`) ou continuada com barra em JS; string tripla Python sozinha na linha como argumento; texto JSX com URL antes da tag; regex com `\/\/` depois de `=>`. Casos deliberados ou improváveis; basta aceitar como limite.

### P3. Âncoras que o GitHub aceita e o `check` recusa

`## _private`, `## Campo _id` e `## snake_case_` (o sublinhado sem par fica no GitHub); `` ## Sintaxe `[a](b)` `` (link dentro de código é tratado como link); título começado por emoji (`#-festa`). O código anterior também os recusava: não é regressão. Os demais casos testados conferem, inclusive o relatado, `user_name`, `` `__init__` `` e título dentro de bloco.

## Registro

As ADRs com Resumo alterado devem apontar este parecer (a ADR-0006 não tem a seção `## Revisões`).
