# Última checagem das correções dos achados externos (`c9fc8ba`)

- Data: 2026-12-03
- Revisor: Claude Sonnet 5.5, o mesmo agente independente da [reconferência](2026-12-03-reconferencia-achados-externos.md); só revisão.
- Alvo: somente `git diff d4c571f c9fc8ba`. Ambiente: Windows 11, Node 24.15.0, git 2.54.0.

## Veredito

**Aprovado para merge** quanto a este diff. O P2 está corrigido; os P3-1 e P3-3 foram tratados; o P3-2 fica como limite aceito. Nenhum P1 ou P2.

## Verificações

- `npm run check`: **aprovado** (saída 0; 51/51 dos scripts; visualizador 1 passou e 6 pulados por falta de fixture).
- Em pasta descartável: tag em linha de comentário própria ou em JSDoc passa depois de regex com crases, crase escapada, template aberto, `/*` em string ou texto JSX, divisão, aspas soltas, raw string de Go e de Rust e aspas triplas de Python. Não encontrei caso plausível novo que barre entidade marcada dessa forma.
- Âncoras: sublinhado sem par, link dentro de código, emoji no começo e no fim e os casos anteriores conferem com a regra do GitHub, pelo conhecimento do revisor (**não executado** contra o GitHub).
- **Não executado:** macOS, nuvem.

## P3 residuais (não impedem o merge)

- Só em construções artificiais, com a tag em comentário no fim de uma linha de código do cabeçalho: fim de template seguido de comentário com crases; `{} / 2; // @PRD`; apóstrofo em texto JSX e outro dentro de `{/* */}` na mesma linha.
- Bloco `/* */` sem asteriscos, longe do cabeçalho, com texto depois da linha da tag: reprova. O código anterior a `5d2f7ef` também reprovava.
- Âncoras: ênfase com sublinhado em volta de código (`` _`x`_ ``, aceito em `d4c571f` e recusado agora) e `___x___`. Raros; `**` em volta de código funciona.
