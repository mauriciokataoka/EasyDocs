# 0020 — Objetivo, público e não-objetivos do EasyDocs

- Status: accepted
- Domínio: product

## Contexto
Até 2026-12-02 o objetivo do EasyDocs vivia num PRD escrito à mão. Com o PRD gerado das ADRs ([ADR 0019](0019-seed-prd-compilado-roadmap-por-item.md)), ele precisa ser uma ADR. A Decisão abaixo reorganiza o texto do PRD anterior.

## Decisão
**Nome:** EasyDocs (nome da pasta = nome do projeto).

**Problema:** projetos nascem sem documentação estruturada; agentes de IA perdem contexto entre sessões e duplicam decisões. Templates pesados (geralmente acoplados a frameworks) afugentam quem quer só o essencial.

**Público:** donos de projeto que querem documentação viva mantida por agentes, com baixo atrito inicial.

**Objetivo:** fornecer um scaffold de documentação mínimo e agnóstico, centrado em `AGENTS.md` (protocolo) + `SCAFFOLD.md` (inicializador), que qualquer projeto copie e execute.

**Não-objetivos:** acoplar o gerador `seed/` a framework ou ferramenta de build; exigir que o projeto consumidor adote o plugin VSCode; permitir alteração do `AGENTS.md` nos projetos consumidores (o protocolo é estático; mudanças estruturais vêm do EasyDocs, não do projeto).

**Visualizador (congelado, [ADR 0017](0017-congelar-viewer.md)):** o problema é achar um item ou reordenar prioridades em docs que viraram texto corrido. Não-objetivos dele: edição de conteúdo livre dos docs (fora da estrutura SemVer/cards), colaboração multiusuário e sync em nuvem.

## Alternativas
Manter um PRD escrito à mão só no EasyDocs: seria uma segunda forma de trabalhar, diferente da que o seed entrega.

## Consequências
O PRD deixa de ser editado; mudar objetivo, público ou não-objetivos é mudar esta ADR.

## Emenda de 2026-12-03

O objetivo continua; o inicializador deixa de ser o `SCAFFOLD.md`: o modelo vem gerado e é ligado por `scripts/init.mjs` ([ADR 0022](0022-semente-entregue-ja-gerada-com-init-mjs-no-lugar-do-scaffold.md)).

## Emenda de 2026-12-03 (início simplificado)

Decisão do dono: sai o não-objetivo de permitir alteração do `AGENTS.md` nos projetos consumidores; o dono altera o do seu projeto como quiser, e o agente só com autorização dele (invariante I2). Entra o não-objetivo de instalar o método dentro de um projeto existente ([ADR 0022](0022-semente-entregue-ja-gerada-com-init-mjs-no-lugar-do-scaffold.md)).

## Revisões

- 2026-12-03 · agente independente (Claude Sonnet 5.5) · **complementa** a emenda do início simplificado (frase do Resumo, corrigida) · [parecer](../field-notes/2026-12-03-revisao-inicio-simplificado.md)
- 2026-12-03 · revisor externo (Codex Desktop, GPT-6) · **ratifica** · [parecer](../field-notes/2026-12-03-revisao-geral-codex-desktop-gpt-6.md)
- 2026-12-03 · revisor externo (OpenCode, Muse Wonder) · **ratifica** · [parecer](../field-notes/2026-12-03-revisao-geral-opencode-muse-wonder.md)

## Resumo

**EasyDocs:** modelo de documentação mínimo e agnóstico, centrado em `AGENTS.md` (protocolo): um projeto novo já gerado, que se copia, renomeia e é iniciado pelo agente do dono. **Problema:** projetos nascem sem documentação estruturada e agentes perdem contexto entre sessões. **Público:** donos de projeto que querem documentação viva mantida por agentes, com baixo atrito. **Não-objetivos:** acoplar o seed a framework ou build; exigir o plugin VSCode; instalar o método dentro de projeto existente. O dono altera o `AGENTS.md` do seu projeto como quiser; o agente, só com autorização dele. **Visualizador (congelado):** resolve achar e reordenar itens em docs longos; fora dele: edição livre, multiusuário e nuvem.
