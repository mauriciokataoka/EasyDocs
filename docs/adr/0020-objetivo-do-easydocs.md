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

## Resumo

**EasyDocs:** scaffold de documentação mínimo e agnóstico, centrado em `AGENTS.md` (protocolo) e `SCAFFOLD.md` (inicializador), que qualquer projeto copia e executa. **Problema:** projetos nascem sem documentação estruturada e agentes perdem contexto entre sessões. **Público:** donos de projeto que querem documentação viva mantida por agentes, com baixo atrito. **Não-objetivos:** acoplar o seed a framework ou build; exigir o plugin VSCode; permitir alteração do `AGENTS.md` nos projetos consumidores. **Visualizador (congelado):** resolve achar e reordenar itens em docs longos; fora dele: edição livre, multiusuário e nuvem.
