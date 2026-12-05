# Revisão da proposta sobre dados em testes

- Data: 2026-12-05
- Revisor: agente independente (Codex)
- Alvo: proposta de substituir a regra de dados de teste em `seed/AGENTS.md`; revisão textual, sem execução de testes.
- Commit avaliado: `6674162` (contexto antes da proposta).

## Veredito

**Complementa.** A proposta melhora a proteção ao proibir acesso a ambientes e arquivos em uso e permite cópias reais descartáveis para conferir fidelidade. Recomendo explicitar a fronteira entre o `check` e a validação manual.

## Achados

- “O `check` DEVE passar somente com o que está no git” pode ser lido como exigir que todos os dados de teste estejam versionados. Isso conflita com “Dado real NÃO entra no git” e com o uso preferencial de cópias reais. Esclarecer que o `check` deve ser autossuficiente, não depender de rede nem de cópias reais locais opcionais; dados sintéticos ou fixtures sem dados reais podem cobrir o `check`, enquanto cópias reais descartáveis são permitidas na validação manual de fidelidade.
- “Respeitando os limites” para fontes públicas é aberto a interpretação. Recomendo explicitar que inclui termos de uso e restrições de acesso, além de limites de requisição.
- A proibição de incluir dados reais em documentos deveria ser entendida como abrangendo evidências derivadas que revelem registros ou valores, como logs e capturas. “Nas docs, só totais” reduz o risco, mas não define se totais devem ser agregados de forma que não permitam identificar registros individuais.

## Limites da revisão

Não examinei uma implementação nem executei `check`; o parecer cobre somente a redação proposta. Nenhum dado real foi acessado.
