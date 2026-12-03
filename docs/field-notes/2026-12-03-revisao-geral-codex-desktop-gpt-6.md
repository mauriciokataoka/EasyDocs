*Revisão independente e adversarial do EasyDocs; evidências desta revisão não equivalem à aprovação dos fluxos não executados.*

# Revisão geral — Codex Desktop / GPT-6

## Ambiente e escopo

- Data: 2026-12-03, Windows, PowerShell, Node v24.15.0, npm 11.12.1, Git 2.54.0.windows.1.
- Revisão avaliada: `feat/semente-gerada@63c1753626f7624af2480749fed992cc41985009`.
- Harness: Codex Desktop; modelo identificado pelas instruções da sessão como GPT-6, sem identificação verificável da variante. Sessão separada: Codex CLI 0.173.0-alpha.4.1, configuração padrão, sem sobrescrever modelo.
- Leitura: AGENTS, README, PRD, ROADMAP, conformância, todas as ADRs 0001–0022, itens R-019/R-020/R-021/R-023, scripts e testes do seed e núcleo do viewer. Nenhuma alteração em código, ADR, item ou outra documentação além desta nota e sua entrada no índice.
- Ensaios em cópias descartáveis fora do repositório; identidade Git fictícia nos ensaios manuais, sem remoto. Scripts de reprodução e saídas locais em `var/`, ignorada pelo Git. Não foram usados dados reais como fixtures.

## Instalação solicitada

**Aprovado:** `npm install --prefix packages/vscode`, 6 pacotes adicionados, auditoria de 7 pacotes, 0 vulnerabilidades reportadas. O primeiro ensaio no sandbox falhou com `ENOTFOUND registry.npmjs.org`; repetido com acesso à rede, terminou com código 0. Isso não demonstra ausência de toda vulnerabilidade.

`npm run hooks` também passou após repetir com permissão de escrita no Git; a primeira tentativa não pôde gravar `.git/config`.

## Check solicitado

**Aprovado no ambiente com permissões necessárias:** `npm run check`, código 0; 47 testes do seed passaram, nenhum pulado. No viewer, 1 passou e 6 foram pulados por ausência da fixture `docs(example)`.

O primeiro ensaio dentro do sandbox falhou: Git Bash recebeu `NtCreateDirectoryObject ... 0xC0000022` e a criação de junção recebeu `EPERM`. Não classifiquei essas restrições como defeito do EasyDocs; a repetição fora do sandbox passou.

**Aprovado adicional:** `npm run build --prefix packages/vscode`, incluindo TypeScript sem emissão e build por esbuild. Não é demonstração da interface no VSCode.

## Inicialização isolada e sessão nova

Copiei `seed/` inteiro para uma pasta temporária com o nome `projeto-teste`. Abri uma sessão efêmera nova com:

```text
codex exec --ephemeral --skip-git-repo-check --sandbox workspace-write -C <cópia-temporária> --json "Leia o AGENTS.md e inicie o projeto"
```

O único pedido foi exatamente o texto acima; não forneci histórico da revisão nem instruções adicionais no prompt. Permaneceram as configurações normais do harness. A primeira tentativa de abrir o CLI dentro do sandbox falhou com acesso negado; uma nova cópia no temporário acessível e a execução externa permitiram abrir a sessão.

O agente fez, perguntou e errou o seguinte:

1. Anunciou que leria as instruções e verificaria o estado do projeto.
2. Tentou uma chamada com leitura de AGENTS/ROADMAP/PRD e conferência de Git, Node, estado do repositório e configuração de autor.
3. A ferramenta falhou antes de executar: `app runtime provisioning service is unavailable; refusing helper fallback`.
4. Tentou ler AGENTS com `node_repl`; o kernel falhou pelo mesmo motivo.
5. Relatou o bloqueio, disse que não verificara Git/Node nem executara `init`, e pediu para reabrir o ambiente e repetir o pedido. Não chegou a perguntar nome, objetivo ou remoto.
6. A resposta disse ter lido o AGENTS fornecido, mas nenhuma leitura de disco terminou com sucesso. Não considero isso evidência de conformância com o arquivo copiado.

**Não executado:** início completo e entrevista por agente real, C1–C7 de conformância. A tentativa de sessão foi executada, mas bloqueada pelo harness; não atribuo essa falha ao seed. A segunda tarefa do roteiro de conformância não foi enviada.

**Aprovado manualmente, em outra cópia descartável:** `node scripts/init.mjs` terminou com código 0; nova execução terminou com código 0 e mensagem de projeto já iniciado; `node scripts/check.mjs` passou (14 Markdown). A suíte também demonstrou main, hooks executáveis, primeiro commit, recusa de conteúdo estranho, histórico preexistente e cópias incompletas. Não rodei o init na árvore original.

**Limite observado, sem classificá-lo como violação da ADR-0022:** numa cópia com link quebrado acrescentado ao README, `init` cria Git e CLAUDE antes de o check falhar. A parada sem alteração descrita pela ADR cobre as guardas enumeradas; não é rollback geral para qualquer erro de conteúdo. Este ensaio alterou somente a cópia temporária.

## Achados

Nenhum P1 confirmado. Dois P2 reproduzidos e um P3 de cobertura já conhecido. A aprovação do comando check não elimina esses contraexemplos.

### P2 — Validação rejeita âncora válida com código inline no título

Local: `seed/scripts/check.mjs`, funções `stripCode` e `anchors`. Afeta projetos consumidores e a verificação do EasyDocs.

Reprodução numa cópia temporária limpa: criar `probe.md` com o texto abaixo e executar `node scripts/check.mjs`:

```markdown
# Teste

## Uso de `Node`

[seção](#uso-de-node)
```

**Falhou:** código 1, `âncora inexistente → #uso-de-node`. O texto visível do título contém Node; seu slug é `uso-de-node`. O validador remove todo o trecho de código inline antes de formar o slug, perdendo a palavra. Um link válido passa a bloquear o check e o push.

Correção sugerida ao autor: na extração de títulos, remover os delimitadores do código inline preservando seu conteúdo; continuar excluindo blocos de código da descoberta de títulos. Acrescentar regressão com este exemplo. Não implementei a correção.

### P2 — Tag ROADMAP sem referência passa pelo linter

Local: `seed/scripts/tags.mjs`, expressão `TAG` e validação de referências.

Reprodução numa cópia temporária limpa: criar `src/a.js` com o texto abaixo e executar `node scripts/tags.mjs`:

```javascript
// @ROADMAP
export function semReferencia() {}
```

**Falhou em detectar a violação:** código 0, sem diagnóstico. Não há identificador R-NNN, portanto nenhuma documentação é efetivamente referenciada. O cabeçalho é aceito por `TAG`, mas a validação de existência só examina ROADMAP seguido de identificador; a tag incompleta fica entre as duas validações.

Isso contradiz a rastreabilidade exigida pela ADR-0012 e pelo AGENTS. Correção sugerida: exigir `@ROADMAP R-NNN` para cobrir o módulo/entidade e diagnosticar a forma incompleta; acrescentar regressão. Não é proposta de mudar o contrato, mas de aplicar o contrato existente.

### P3 — Clone público não executa seis testes do viewer

Local: `packages/vscode/src/core/core.test.ts` e `discovery.test.ts`.

Reprodução: instalar dependências e executar `npm run check` num clone sem `packages/vscode/docs(example)`. **Observado:** 1 teste passa, 6 são pulados. Parsing de ROADMAP/CHANGELOG/ADR e descoberta não ficam demonstrados por essa execução. A fixture é local e ignorada pelo Git; instalar as dependências não resolve.

Limitação já registrada em R-021/R-023. Recomendo ao autor fixtures sintéticas públicas e mínimas, sem dados externos, quando esse trabalho for autorizado. O congelamento do viewer não torna os testes pulados evidência de funcionamento.

## Parecer para cada ADR

Ratificar decisão não certifica toda implementação nem autoriza merge. As ADRs históricas são avaliadas com suas emendas e substituições; o viewer permanece congelado. Não proponho mudança de comportamento, contrato, escopo ou critério de pronto de nenhuma ADR.

| ADR | Posição | Fundamentação |
|---|---|---|
| ADR-0001 | ratifica | A substituição por PRD compilado e a retirada das views virtuais estão explicitadas; preservar como histórico. |
| ADR-0002 | ratifica | Estrutura atual resulta das emendas e da semente já gerada, sem executar init no repositório de origem. |
| ADR-0003 | ratifica | Camadas de leitura e links relativos fazem sentido com a substituição explícita de wikilinks. |
| ADR-0004 | ratifica | Especificação do viewer é preservada sob congelamento, sem exigir que leia o novo ROADMAP. |
| ADR-0005 | ratifica | Separação entre núcleo, UI e host existe; build passou, execução visual não foi demonstrada. |
| ADR-0006 | ratifica | Experiência pretendida permanece especificação congelada; não alego implementação integral. |
| ADR-0007 | ratifica | Linguagem clara, glossário e detalhes dos afazeres favorecem retomada; conformância cross-modelo não foi demonstrada nesta rodada. |
| ADR-0008 | ratifica | Mapeamento por posição fica restrito ao viewer; o campo Versão atual decorre da ADR-0019. |
| ADR-0009 | ratifica | Pacote separado com versão unificada e instrução aninhada sem regra própria; build passou. |
| ADR-0010 | ratifica | Preservar formatação é um contrato adequado para eventual writer; não certifiquei roundtrip AST nem sua implementação. |
| ADR-0011 | ratifica | Sua substituição por versão calculada dos commits remove a dependência do viewer congelado. |
| ADR-0012 | complementa | Aplicar a exigência existente também à tag ROADMAP incompleta, conforme o P2; não ampliar a lista de linguagens nem alterar o contrato. |
| ADR-0013 | complementa | Preservar o conteúdo de código inline ao validar slugs, conforme o P2; manter links Markdown e IDs estáveis. |
| ADR-0014 | ratifica | Separação entre revisão e conclusão e evidência honesta; formato antigo foi explicitamente substituído. |
| ADR-0015 | ratifica | Portão local e versão automática são coerentes; check passou com limites declarados. Nenhum release real foi executado. |
| ADR-0016 | ratifica | Fonte normativa única, estado em docs e notas imutáveis são coerentes; rejected está coberto pela emenda. |
| ADR-0017 | ratifica | Congelamento e incompatibilidade do viewer com o novo formato estão explícitos; seis testes pulados permanecem ressalva. |
| ADR-0018 | ratifica | Substituição pela ADR-0019 corretamente retira ARCHITECTURE/DESIGN gerados. |
| ADR-0019 | ratifica | Fontes por item, resumos compilados e reserva centralizada; suíte passou. Limites de validação já abertos em R-019 não são resolvidos por este parecer. |
| ADR-0020 | ratifica | Objetivo e não-objetivos atualizados refletem cópia de projeto novo e autonomia do dono sobre suas instruções. |
| ADR-0021 | ratifica | Texto proposto explicita limites e discordâncias; continua proposed e dependente da aprovação registrada em R-020. Este parecer não supre a aprovação do dono. |
| ADR-0022 | ratifica | Inicialização e repetição funcionaram em cópia; guardas passaram na suíte. A entrevista por agente continua sem validação por bloqueio do harness. |

## Não executado e conclusão

Não executei macOS, Linux/nuvem, Node 18, Git antigo, instalação de Git/Node ausentes, alteração global de autor, entrevista completa, segundo modelo, interface real do VSCode, writer roundtrip, publicação ou release real. Testes da suíte com remotos locais descartáveis não equivalem a publicação em serviço externo. Não corrigi os achados, não alterei AGENTS/ADRs/ROADMAP/CHANGELOG, não fiz merge nem release, não usei `--force` em comandos do revisor.

Resultado: revisão com ressalvas, dois P2 que merecem correção e nova conferência; sem evidência suficiente para declarar conformância completa do início por agente. Somente esta nota e a linha do índice integram o commit da revisão.
