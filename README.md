Visão geral p/ humano; aponta p/ as docs de agente.

# EasyDocs

Modelo mínimo de documentação orientada a agente (IA): a pasta `seed/` é um projeto novo já gerado, com `AGENTS.md`, docs canônicas, ADRs e versionamento — só precisa de git e Node 18 ou mais novo.

## O que é
Copie a pasta `seed/` inteira (inclusive os arquivos ocultos) para fora deste repositório e renomeie-a com o nome do projeto. Abra a pasta no seu agente e peça:

```
Leia o AGENTS.md e inicie o projeto
```

O agente confere git e Node, roda `scripts/init.mjs` e entrevista você sobre o projeto. O script cria o repositório git, ativa os hooks, dá o nome ao `README.md`, cria o `CLAUDE.md` e faz o primeiro commit. As docs (PRD e índices gerados, ADR do objetivo, itens iniciais do ROADMAP, CHANGELOG, field-notes) já vêm prontas. Em projeto com código, o agente monta primeiro o esqueleto (camadas, classes base e um caso de uso de exemplo com teste), orientado a objeto quando a linguagem permitir, e só depois a primeira funcionalidade ([ADR 0023](docs/adr/0023-regras-enxutas-e-esqueleto-antes-da-primeira-funcionalidade.md)). O método não prevê instalação dentro de um projeto existente: para trazer um projeto em andamento, peça ao seu agente que avalie e adapte. O próprio EasyDocs usa o mesmo formato.

## Documentação do agente
As docs canônicas vivem em [`docs/`](docs/); as regras do protocolo, em [AGENTS.md](AGENTS.md):
- [PRD](docs/PRD.md) — o que o produto é hoje (gerado das ADRs)
- [ROADMAP](docs/ROADMAP.md) — somente trabalho aberto
- [CHANGELOG](docs/CHANGELOG.md) — versões
- [ADRs](docs/adr/INDEX.md) — decisões e porquês
- [Notas de campo](docs/field-notes/INDEX.md) — evidências de validação

## Verificação
`npm run check` valida as docs (links, âncoras, ADRs, IDs, versão) e roda os testes do viewer; `npm run hooks` ativa os hooks `pre-commit` e `pre-push`. Não há GitHub Actions por padrão (ver [ADR 0015](docs/adr/0015-verificacao-local-first-ci-versao.md)).
