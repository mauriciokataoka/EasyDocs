# 0023 — Regras enxutas e esqueleto antes da primeira funcionalidade

- Status: accepted
- Domínio: product

## Contexto
Em 2026-12-28, numa chamada de voz, o dono disse que as regras do EasyDocs já não estão otimizadas: há regras demais, os modelos estão mais capazes, e elas geram comportamentos inesperados. Disse também que, no código, os projetos sempre começam do jeito errado: ele não quer que o código cresça solto e precise ser reorganizado depois; quer que o projeto nasça estruturado e, quando possível, orientado a objeto. Perguntou se o CodeGraph, ou um equivalente do Google, ajudaria. Na mesma chamada respondeu "Sim" à proposta de revisar as regras do EasyDocs com isso em mente.

Os dois `AGENTS.md` (raiz e `seed/`) tinham cerca de 20 KB e 3 mil palavras cada, carregados em toda sessão. Parte do texto repetia o que os scripts já garantem (formato de ADR e de item, o que o `release.mjs` faz, o formato das tags) e parte dava formato rígido ao chat ("dê a resposta, os pendentes, UM tópico e UM pedido"), que é uma fonte provável dos comportamentos inesperados.

## Decisão
1. **Regras enxutas.** O `AGENTS.md` da raiz e o do seed passam a ter só o que o agente não descobre sozinho. O que um script valida ou faz (`check`, hooks, `new.mjs`, `views.mjs`, `release.mjs`) é citado em uma linha, sem repetir o detalhe. Saem: o formato obrigatório da resposta no chat; "cada iteração é um brainstorm"; rever ROADMAP e "Em aberto" do PRD a cada iteração; o glossário das invariantes I0, I1 e I2 (viram regras escritas por extenso); o formato da linha de Percurso; a descrição passo a passo do `release.mjs`; os detalhes do formato das tags e do cabeçalho de ADR e item. A revisão de ADR (seis parágrafos) vira um parágrafo, com o mesmo conteúdo da [ADR 0021](0021-prioridade-revisao-de-adr-e-regras-de-operacao.md). A regra de dados em teste aprovada em 2026-12-05 fica, encurtada sem mudar o sentido.
2. **Revisão leve durante o desenvolvimento.** A revisão independente de código em andamento confere só se funciona e se há bloqueio real; a revisão completa fica para a entrega, com a funcionalidade pronta e testada. O critério de concluído da [ADR 0014](0014-roadmap-aberto-ids-criterios-de-pronto.md) não muda.
3. **Esqueleto antes da primeira funcionalidade.** Em todo projeto com código, o primeiro trabalho é o esqueleto: as camadas (domínio, aplicação, infraestrutura e interface, com os nomes da convenção da linguagem), as classes e interfaces base de cada uma, um caso de uso de exemplo que atravessa todas as camadas, com teste, e a ADR `architecture` da stack com as camadas, a regra de dependência e, se a stack só compila em certas máquinas, o que o teste faz onde falta o compilador. Orientação a objeto sempre que a linguagem permitir; dependência num só sentido, com o domínio isolado de tela, banco e framework; regra de negócio nunca em tela, formulário ou handler; toda funcionalidade nova copia o padrão do exemplo, e mudar o padrão exige mudar antes a ADR de arquitetura. O dono pode dispensar o esqueleto para script pequeno ou projeto sem código. No seed, o item R-003 manda registrar esse item quando houver código.
4. **Índice de código fica fora das regras.** Ferramentas como o CodeGraph e o SpannerCG não entram no seed: ajudam a navegar código que já existe, não fazem o projeto nascer estruturado. Cada projeto pode adotá-las por conta própria.

## Alternativas
- **Manter as regras e só acrescentar o esqueleto:** o arquivo cresceria mais, contra o pedido do dono e contra a [ADR 0007](0007-instruction-style-verbose.md), que já pedia o `AGENTS.md` enxuto.
- **Usar um índice de código (CodeGraph, SpannerCG) como parte do método:** o CodeGraph (`@colbymchenry/codegraph`) indexa o código com tree-sitter num SQLite local e responde por MCP; o autor mede menos chamadas de ferramenta numa amostra pequena, e ele suporta Pascal/Delphi com arquivos DFM/FMX. O SpannerCG (`@google-cloud/spannercg`, lançado pelo Google em 2026-12-19) faz o mesmo sobre o Spanner, na nuvem com cobrança ou local em Docker; o Google cita até 50% menos tokens em testes internos não publicados. Nenhum dos dois cria estrutura: precisam de código existente para indexar. Ficam como opção do projeto, não do método.
- **Esqueleto como gerador de código no seed:** o seed é agnóstico de linguagem ([ADR 0020](0020-objetivo-do-easydocs.md)); um gerador por stack seria acoplamento. A regra em texto vale para qualquer linguagem e o agente monta o esqueleto na stack escolhida.

## Consequências
O `AGENTS.md` cai de cerca de 3 mil para 1,9 mil palavras nos dois arquivos. O primeiro trabalho de código de um projeto novo fica maior (camadas, base, exemplo e teste antes da primeira funcionalidade), em troca de não reorganizar depois. Projetos já criados não mudam; levar a mudança a eles é o R-022, congelado. A revisão leve pode deixar passar problemas de desenho até a entrega; a revisão completa na entrega continua obrigatória. Precisa ser validada num projeto novo real, com mais de um modelo, como pede a ADR 0007.

## Emenda de 2026-12-28 (alinhamento)

Na conferência depois do merge, o texto enxuto dizia que o `check` valida todo o cabeçalho e as seções de ADR e item, o que não é verdade: ele confere Status, Domínio e Resumo da ADR e Estado, Prioridade e as seções Objetivo, Escopo e Validação do item. O `AGENTS.md` volta a dizer, em uma linha cada, quais campos preencher e o que o `check` confere. O resto do item 1 da Decisão continua.

## Emenda de 2026-12-28 (conferência do esqueleto)

Decisão do dono: o `check` passa a reprovar código em `src/` quando não há ADR `accepted` com `Domínio: architecture`. Não confere as camadas em si, que variam por linguagem; confere que a estrutura foi decidida antes do código crescer. A dispensa do esqueleto também é registrada nessa ADR, então vale a mesma conferência.

## Revisões

- 2026-12-28 · agente independente (Claude Opus 5.5) · **complementa** (3 P2, 3 P3) · [parecer](../field-notes/2026-12-28-revisao-regras-enxutas.md). Reanálise do autor: os seis achados foram aceitos e corrigidos no `AGENTS.md` da raiz e do seed (critério de pronto completo de novo, nova rodada e commit da nota de volta, teste do esqueleto onde falta o compilador, construtor fora do formulário, uma só ADR de arquitetura, mudança mista conta como código). Nada discordado.
- 2026-12-28 · dono do projeto · **aprovou** a proposta inteira, na chamada de voz, junto com o merge do PR #1.
- 2026-12-28 · agente independente (Claude Opus 5.5) · emenda do alinhamento: **aprovado**, 1 P2 e 1 P3 · [parecer](../field-notes/2026-12-28-revisao-alinhamento-regras-enxutas.md). Reanálise do autor: P2 aceito (esta emenda registra a volta do detalhe; ela entra com o ok do dono no merge); P3 aceito ("exatamente" trocado por "de fato").
- 2026-12-28 · agente independente (Claude Opus 5.5) · emenda da conferência do esqueleto: **ratifica** · [parecer](../field-notes/2026-12-28-revisao-delphi-e-adr-de-arquitetura.md). Reanálise do autor: o P3 de que projetos já gerados podem passar a reprovar ao receber o `check` novo fica registrado; levar mudanças a eles é o R-022, congelado.

## Resumo

O `AGENTS.md` da raiz e o do seed têm só o que o agente não descobre sozinho; o que um script valida ou faz é citado em uma linha. Não há formato fixo de resposta no chat. Durante o desenvolvimento, a revisão é leve (funciona, bloqueio real) e a completa fica para a entrega. Em todo projeto com código, antes da primeira funcionalidade o agente monta o esqueleto: camadas (domínio, aplicação, infraestrutura, interface), classes e interfaces base, um caso de uso de exemplo com teste e a ADR `architecture` da stack. Orientação a objeto quando a linguagem permitir, domínio isolado de tela, banco e framework, regra de negócio nunca em tela ou formulário. O `check` reprova código em `src/` sem essa ADR aceita. Índices de código como o CodeGraph ficam fora do seed.
