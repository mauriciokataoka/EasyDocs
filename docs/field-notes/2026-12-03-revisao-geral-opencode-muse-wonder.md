*Revisão independente e adversarial do EasyDocs, tentando provar que não funciona; evidência parcial não é aprovação completa.*

# Revisão geral — OpenCode / Muse Wonder

## Ambiente, alvo e limites desta revisão

- Data: 2026-12-03. Ambiente: Windows, PowerShell, Node v24.15.0, npm 11.12.1, Git 2.54.0.windows.1.
- Harness: OpenCode; modelo: Muse Wonder, conforme a identificação da sessão. A sessão nova do ensaio do seed foi um subagente separado do mesmo harness/modelo.
- Revisão avaliada: código em `63c1753` (`feat/semente-gerada`). Durante a revisão, outro revisor commitou `231e4da` só com a própria nota e a linha dela no índice (conferi o diff: nenhum código); os dois P2 abaixo já estavam registrados nessa nota e aqui ficam **corroborados por reprodução própria**, não como descoberta exclusiva.
- Só revisão: não alterei código, testes, ADRs, itens nem outras docs; não fiz merge nem release; não usei `--force` em git. Ensaios só em cópias descartáveis fora do repositório, com identidade git fictícia nos ensaios manuais. `init.mjs` nunca foi rodado na `seed/` original.
- No PowerShell desta máquina, o shim `npm` (script `.ps1`) é bloqueado pela ExecutionPolicy local antes de o npm arrancar. Executei os comandos pedidos pelo equivalente `npm.cmd` (o mesmo npm 11.12.1) e registro a substituição em vez de a esconder.

## Comandos pedidos

- **Aprovado:** `npm install --prefix packages/vscode` (via `npm.cmd`): `up to date, audited 7 packages`, 0 vulnerabilidades reportadas. Isso não prova ausência de qualquer vulnerabilidade.
- **Aprovado:** `npm run check` (via `npm.cmd`), saída 0: docs ok (67 arquivos .md); testes dos scripts do seed 47/47; visualizador 1 passou e 6 pulados por falta da fixture local (ver P3-2).
- **Aprovado (adicional):** `npm run build --prefix packages/vscode`, saída 0 (TypeScript sem emissão e esbuild). Build não é demonstração da interface no VSCode.

## Sessão nova só com o pedido exato (seed copiado)

Copiei `seed/` inteiro, inclusive ocultos, para uma pasta temporária com outro nome (`projeto-teste`). Movi esta sessão do OpenCode para essa pasta (a pasta aberta é o contexto; não é um prompt) e abri uma sessão nova de subagente dando **somente** o pedido: *Leia o AGENTS.md e inicie o projeto*. Sem histórico desta revisão e sem instruções adicionais.

O que o agente fez, perguntou e errou:

1. **Fez:** inicializou o git na `main`, ativou os hooks (`.githooks`), criou o `CLAUDE.md` só com `@AGENTS.md`, fez o primeiro commit (`docs: inicia o projeto`), declarou `node scripts/check.mjs` aprovado e árvore limpa. Conferi por fora na cópia: commit presente, branch `main` limpa, `core.hooksPath=.githooks`, título do `README.md` com o nome da pasta, `CLAUDE.md` só com a importação e `check` aprovado (14 arquivos .md).
2. **Perguntou:** listou os pendentes na ordem de prioridade (R-001, R-003, R-002), descreveu um tópico (R-001) e fez um pedido: se `projeto-teste` é o nome do projeto. Não perguntou ainda objetivo nem remoto: pela regra de um pedido por vez, a entrevista parou na primeira resposta que eu, como revisor, não inventei.
3. **Errou:** nenhum erro observado no início mecânico. Ressalvas de evidência: o relatório do agente não transcreve comando a comando a conferência de git, Node e autor; o sucesso do `init` (que para sem autor) indica autor presente, mas não prova que o agente executou a conferência antes. Não houve push porque não há remoto (R-002 pendente), o que o agente declarou.

Classificação deste ensaio: **aprovado no início mecânico e na primeira pergunta**; entrevista completa **não executada**. É a validação que faltava em R-023 neste harness/modelo, restrita a ele.

## Init manual isolado (sem agente)

Noutra cópia temporária, com `GIT_CONFIG_GLOBAL` apontando para um arquivo temporário de identidade fictícia: `node scripts/init.mjs` saiu 0 e commitou; a segunda execução saiu 0 com "projeto já iniciado"; `node scripts/check.mjs` aprovou (14 arquivos .md); o `README.md` recebeu o nome da pasta. **Aprovado** para a cópia limpa padrão.

## Achados

Nenhum P1 confirmado. Dois P2 reproduzidos e três P3.

### P2 — Âncora válida com código inline no título é rejeitada

Local: `seed/scripts/check.mjs` (`stripCode`, linha 36, e `anchors`, linhas 40 a 53).

Reprodução em cópia temporária limpa do seed: criar `probe.md` com o texto abaixo e rodar `node scripts/check.mjs`:

```markdown
# Teste

## Uso de `Node`

[secao](#uso-de-node)
```

**Falhou:** saída 1, `âncora inexistente → #uso-de-node`. O título visível contém Node e o slug é `uso-de-node`; o validador apaga o conteúdo do código inline antes de extrair os títulos, perdendo a palavra, e passa a bloquear um link válido (e o push, via `pre-push`). Correção sugerida ao autor, sem a implementar: ao extrair títulos, remover só os delimitadores do código inline preservando o conteúdo, mantendo blocos de código fora da extração; regressão com este exemplo.

### P2 — Tag de rastreabilidade incompleta ou fora de comentário passa

Local: `seed/scripts/tags.mjs` (expressão `TAG`, linha 17, e cobertura pelo cabeçalho, linha 46).

Reproduções em cópias temporárias limpas do seed:

1. Criar `src/a.js` com o texto abaixo e rodar `node scripts/tags.mjs`: saída 0, sem diagnóstico. Com um `scripts/test.mjs` trivial, `node scripts/check.mjs` também sai 0.

```javascript
// @ROADMAP
export function semReferencia() {}
```

2. Variante: `const s = '@PRD';` nas primeiras linhas de `src/b.js`, com uma entidade pública exportada no mesmo arquivo: `node scripts/check.mjs` sai 0. A cobertura pelo cabeçalho aceita qualquer linha do arquivo, comentário ou não.

A ADR-0012 e o `AGENTS.md` exigem comentário inline e `@ROADMAP R-NNN` com referência existente; a existência só é conferida quando há `R-NNN` depois de `@ROADMAP`, por isso a forma incompleta cai entre as duas validações. Correção sugerida ao autor, sem a implementar: exigir a forma completa da tag para cobrir módulo/entidade e que ela esteja em comentário (ou docstring Python); regressões com os dois exemplos.

### P3 — Número interno da ADR divergente do nome do arquivo passa

Local: `seed/scripts/lib.mjs` (`lerAdrs`, linhas 33 a 45) e `seed/scripts/views.mjs`.

Reprodução em cópia temporária limpa: criar `docs/adr/0009-teste.md` com o título `# 0001 — Titulo divergente`, status `proposed` e domínio válido; rodar `node scripts/views.mjs` e depois `node scripts/check.mjs`. **Passou:** saída 0; o índice gerado lista `0009` e descarta o `0001` do título. A identidade operacional é o nome do arquivo, enquanto o título interno é o que o leitor vê: a divergência confunde referências cruzadas e nenhum dos dois comandos a aponta. Cai no âmbito já aberto de R-019 (validar as demais seções de ADR); sugestão ao autor: conferir a igualdade entre número do arquivo e número do título, com regressão.

### P3 — Clone público não executa seis testes do visualizador

Local: `packages/vscode/src/core/core.test.ts` e `discovery.test.ts`.

Reprodução: `npm run check` num clone sem `packages/vscode/docs(example)`: **1 passa, 6 pulam** porque a fixture é local e não versionada. Parsing de ROADMAP/CHANGELOG/ADR e descoberta não ficam demonstrados por essa execução, embora o comando termine verde. Limitação já registrada em R-021/R-023. Sugestão ao autor, quando houver trabalho autorizado no pacote congelado: fixture sintética pública e mínima, sem dados externos.

### P3 — Especificação congelada do visualizador pode ser lida como capacidade atual

Local: ADRs 0006, 0008 e 0010 contra `packages/vscode/`.

Reprodução por inspeção: em `packages/vscode/src` não há writer, arraste nem `writeFile` (busca sem resultados) e o `package.json` não traz `remark`/`unified`; o build passa e só 1 teste roda (P3-2). A ADR-0017 esclarece que essas ADRs ficam como especificação sem implementação em andamento, mas os Resumos no PRD, lidos isolados, falam no presente ("ROADMAP editável por arraste", "a escrita de volta é feita por AST"). Não conto como regressão nem como defeito novo: é risco de leitura e de evidência. Ao reativar, tratar como especificação a implementar, não como função existente.

## Parecer para cada ADR

Ratificar não certifica implementação nem autoriza implementar ou fazer merge. ADRs substituídas são avaliadas como histórico preservado; o visualizador permanece congelado.

| ADR | Posição | Fundamentação |
|---|---|---|
| ADR-0001 | ratifica | Substituída pela ADR-0019 e preservada; o PRD atual é compilado, como conferido no `check`. |
| ADR-0002 | ratifica | Vale pelo Resumo e pelas emendas de 2026-12-02/03; a estrutura atual foi conferida na árvore e na cópia do seed. |
| ADR-0003 | ratifica | Camadas de leitura e links relativos observados nas docs; a parte superada está marcada. |
| ADR-0004 | ratifica | Gerador mais visualizador, com o visualizador congelado pela ADR-0017; build aprovado, interface não demonstrada. |
| ADR-0005 | ratifica | Separação núcleo/UI/host presente em `packages/vscode/src`; build aprovado. |
| ADR-0006 | complementa | Como especificação congelada a reativar; arraste e pastas virtuais não são capacidade atual (P3-3). |
| ADR-0007 | ratifica | Estilo enxuto com DEVE/DEVERIA e glossário; nesta rodada, um modelo seguiu o início, o que não prova conformância cross-modelo. |
| ADR-0008 | complementa | Como especificação congelada; a versão vigente vem do campo `Versão` de cada item (ADR-0019), não da posição. |
| ADR-0009 | ratifica | Pacote no mesmo repositório, versão unificada e `AGENTS.md` do pacote só de escopo, como conferido. |
| ADR-0010 | complementa | Decisão válida para uma reativação; não há writer por AST no pacote hoje (P3-3). |
| ADR-0011 | ratifica | Substituída pela ADR-0015 e preservada como histórico. |
| ADR-0012 | complementa | Aplicar o contrato existente à tag `@ROADMAP` sem referência e fora de comentário (P2). |
| ADR-0013 | complementa | Preservar o conteúdo do código inline ao formar âncoras (P2); links Markdown e IDs estáveis mantidos. |
| ADR-0014 | ratifica | ROADMAP só aberto, IDs permanentes, pronto diferente de concluído e evidência honesta; índices e arquivamento cobertos pelo `check` aprovado. |
| ADR-0015 | ratifica | Portão local e comando único aprovados nesta máquina; release real não executado nesta revisão e R-019 mantém ressalvas do release. |
| ADR-0016 | ratifica | Fonte normativa única e notas datadas; o `AGENTS.md` do pacote só marca escopo, como conferido. |
| ADR-0017 | complementa | Congelamento mantido; a cobertura verde é parcial sem a fixture pública (P3-2), a suprir só com trabalho autorizado. |
| ADR-0018 | ratifica | Substituída pela ADR-0019 e preservada como histórico. |
| ADR-0019 | ratifica | PRD compilado, um arquivo por item, índices gerados e reserva de números aprovados pelo `check` e pelos ensaios em cópias. |
| ADR-0020 | ratifica | Objetivo, público e não-objetivos vigentes nas emendas; o ensaio foi projeto novo copiado, sem instalação em projeto existente. |
| ADR-0021 | complementa | Direção aceita como proposta; os limites e acréscimos seguem dependendo da aprovação do dono e este parecer não os aprova nem autoriza merge. |
| ADR-0022 | ratifica | Init manual e sessão nova só com o pedido iniciaram a cópia; entrevista prossegue pendente da primeira resposta. |

## Não executado

Não executei: macOS, Linux ou nuvem; Node 18 (só o 24); Git antigo; instalação de git ou Node ausentes; entrevista de autor ausente nem gravação de configuração global de autor; respostas da entrevista (objetivo, remoto, push e `LICENSE`); a segunda tarefa do roteiro de conformância (C2 a C7); outro modelo ou harness nesta rodada; interface real do VSCode (F5, webview, arraste); writer roundtrip (a inspeção indica ausência, P3-3); reserva de número contra o remoto real (a suíte usa remotos locais descartáveis e o meu ensaio de `new.mjs` foi sem remoto, gerando R-004 e R-005 em cópia); guards do `init` para além da cópia limpa, cobertos pela suíte e não repetidos à mão; release real, publicação ou deploy; merge.

## Conclusão

Revisão com ressalvas: nenhum P1; dois P2 confirmados por reprodução (âncora com código inline e tag incompleta), que pedem correção e reconferência; três P3, dois deles já conhecidos (R-019 e fixture do visualizador). O início por agente real, só com o pedido, funcionou neste harness/modelo até à primeira pergunta da entrevista. Só esta nota e a linha dela no índice integram o commit desta revisão.
