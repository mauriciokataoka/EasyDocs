# ADR 0019 — Seed: PRD compilado das ADRs, um arquivo por item do ROADMAP, reserva de números

- Status: accepted
- Domínio: protocol

## Contexto
Num projeto derivado do seed, o PRD escrito à mão ficava desatualizado, o ROADMAP único cresceu sem arquivamento ([medições](../field-notes/2026-12-02-evolucao-roadmap-derivado.md)), agentes em paralelo repetiam números, e o seed falhava no Windows e na publicação de tags pela nuvem. Decisão do dono em 2026-12-02.

## Decisão
Vale para o `seed/` (projetos novos):
1. `docs/PRD.md` é gerado inteiro a partir da seção `## Resumo` das ADRs aceitas, agrupado por `product`, `design` e `architecture`. Saem `ARCHITECTURE.md`, `DESIGN.md` e o domínio `protocol`; ADR é só sobre o produto e o fluxo de trabalho mora no `AGENTS.md`.
2. Um arquivo por item em `docs/roadmap/`; índices gerados; item encerrado é arquivado por script. O índice de ADRs também é gerado.
3. Números de ADR e item nascem de `new.mjs`, que reserva por push na `main`.
4. LF em todo lugar; mesmo `check` em todos os ambientes, sem CI; `scripts/test.mjs` obrigatório quando há `src/`.
5. Release: tag recusada no push tenta a API do GitHub; pendente é publicada no release seguinte.

O próprio EasyDocs continua no formato anterior, com cópia dos scripts antigos em `scripts/`, até decisão do dono (R-018). Substitui para o seed as ADRs 0014 (formato do ROADMAP) e 0018 (views).

## Alternativas
Copiar o script do projeto derivado (resume cortando o início da Decisão). Manter ARCHITECTURE/DESIGN (três arquivos para a mesma informação). Scripts que aceitam os dois formatos (mais código e ambiguidade).

## Consequências
Projetos existentes não migram sozinhos. A versão deixa de vir da posição do card e passa a ser o campo `Versão` do item.
