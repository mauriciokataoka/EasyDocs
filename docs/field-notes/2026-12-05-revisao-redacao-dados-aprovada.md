# Revisão da redação aprovada sobre dados em testes

- Data: 2026-12-05
- Revisor: agente independente (Codex)
- Alvo: redação apresentada pelo autor e aprovada pelo dono para os dois arquivos `AGENTS.md`, e adequação da ADR-0021.
- Base: `3fe5493`, com o diff não commitado dos dois arquivos `AGENTS.md` e da ADR-0021.

## Veredito

**Ratifica.** Os dois arquivos reproduzem a redação aprovada. A ADR-0021 e seu resumo refletem a nova decisão sem alterar os demais itens. A regra permite cópias descartáveis para validação, preserva produção, impede versionar dados reais e torna explícito que o `check` não depende dessas cópias nem de rede.

## Observações

- Consultas a fontes públicas devem respeitar a proibição de tocar serviços de produção durante testes e `check`; a permissão de consulta não altera essa proteção.
- A ADR-0021 identifica a aplicação ao seed e ao próprio EasyDocs, preservando os demais itens da decisão.
- O texto “arquivos versionados” pressupõe as ferramentas e dependências necessárias já disponíveis no ambiente; o `check` não deve depender de dados externos ou rede para passar.

## Limites

Revisão textual do diff indicado; não executei testes nem examinei eventuais alterações posteriores.
