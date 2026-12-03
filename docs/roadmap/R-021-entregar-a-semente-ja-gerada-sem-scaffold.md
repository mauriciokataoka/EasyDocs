# R-021 — Entregar a semente já gerada, sem SCAFFOLD

- Estado: planejado
- Versão: v1.2.0
- Assunto: seed, scaffold, init, determinismo

## Objetivo

Agentes de provedores diferentes interpretam cada um a seu modo os passos do `SCAFFOLD.md`. Como a semente é usada copiando a pasta inteira e renomeando, e o dono informou em 2026-12-02 que ela não precisa mais ser só dois arquivos, ela pode vir já gerada.

## Escopo

**Aguardando decisão do dono.** Proposta: `seed/` traz as docs prontas (ADR do objetivo em `proposed`, itens iniciais, índices); o `SCAFFOLD.md` dá lugar a um `scripts/init.mjs` curto que faz o que não se copia (repositório git, ativação e permissão dos hooks, primeiro commit); o `AGENTS.md` manda rodá-lo quando a pasta não tem git.

## Validação

Teste que copia `seed/` para uma pasta vazia, roda o `init` e o `check`; execução em Windows, macOS e nuvem; revisão independente.
