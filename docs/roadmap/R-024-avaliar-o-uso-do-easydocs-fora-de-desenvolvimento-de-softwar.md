# R-024 — Avaliar o uso do EasyDocs fora de desenvolvimento de software

- Estado: planejado
- Versão: v1.2.0
- Prioridade:
- Assunto: público, objetivo, não-software, perfil enxuto

## Objetivo

A ideia inicial era servir a vários fins. Em 2026-12-03 o dono perguntou se, na prática, usaria em outra coisa, e pediu ajuda para pensar em quais casos. A resposta pode mudar o objetivo (ADR 0020).

## Escopo

Hipótese do autor, a testar: vale onde o trabalho dura meses, tem decisões que voltam à mesa, passa por várias sessões ou agentes e cabe em texto. Candidatos: reforma ou obra; evento grande ou viagem longa; pesquisa ou dissertação; livro ou curso; abertura de um negócio; diário de decisões. Não vale para tarefa de uma sessão, dado que pede planilha ou banco, ou quem não quer lidar com git.

O que hoje é só de software e pesaria: SemVer e release, Conventional Commits, branches, tags no código, testes, publicação, e a exigência de git e Node.

Recomendação do autor (não decidida): não generalizar agora; experimentar um caso real não-software e anotar o que atrapalhou antes de criar um perfil enxuto.

## Análise de 2026-12-03 (o dono quis analisar já)

Leitura do `seed/AGENTS.md`: várias regras de software já só disparam quando há código ou publicação (branches só para código; release só com commits `feat`/`fix`; testes e tags só em `src/`; publicação e preparo na nuvem só se houver). O que atrapalha de fato sem código:

1. Concluir um item exige `check`, demonstração e revisor independente; a única dispensa é para mudança verificável por comandos.
2. O CHANGELOG é "por versão"; sem release nada sai de `[Unreleased]`.
3. O texto fala em "produto".
4. Não há prazo no item, só prioridade; projetos fora de software costumam ter datas.
5. git e Node continuam obrigatórios; dinheiro, quantidades e muitos arquivos não textuais ficam melhor fora.

Recomendação revista do autor (não decidida): um só `AGENTS.md`, sem perfil separado e sem perguntar se é software; ajustar: item sem código conclui com evidência e confirmação do dono (revisor opcional; ADR continua revisada); sem release, o CHANGELOG registra por data; "projeto" onde hoje se diz "produto" no sentido geral. Prazo só depois de um caso real. Substitui a recomendação anterior de esperar um caso real antes de mexer.

Não executado: nenhum caso real sem software.

## Posição do dono em 2026-12-03

Suprimir a pergunta "é software?" (confirmado). Se o usuário disser, ao descrever o projeto, que é outra coisa (um livro, por exemplo), o agente pode propor ajustes na documentação. Isso toma o lugar de um perfil separado e dos ajustes fixos recomendados acima, que passam a ser exemplos do que o agente proporia.

Ponto que estava a decidir (resolvido na emenda de 2026-12-03 da ADR 0020): a ADR 0020 tem como não-objetivo permitir alterar o `AGENTS.md` nos projetos consumidores; a ideia exige mudar isso. Recomendação do autor: o texto base fica intacto e as adaptações aprovadas pelo dono vão numa seção própria do `AGENTS.md`, que prevalece sobre a base.

## Proposta final do dono em 2026-12-03

Sem seção editável separada: um texto base intocável engessaria o projeto. O dono altera o que quiser; o agente só com autorização dele. A semente traz uma instrução simples de início: depois de entrevistar o dono sobre o objetivo, o agente revê as regras do `AGENTS.md` (ADRs, ROADMAP, field-notes etc.) e, onde achar que não fazem sentido, pergunta. O resto sai da entrevista entre o dono e o agente que ele escolheu. Substitui a recomendação de seção própria.

Autor: concorda. A detalhar na ADR do novo início: perguntar só sobre o que parecer não servir, dizendo o que se perde; mudança aceita ajusta junto `AGENTS.md`, scripts, hooks e documentos até o `check` passar; a instrução descartável só é apagada depois dessa conversa; o não-objetivo da ADR 0020 sobre alterar o `AGENTS.md` precisa mudar.

## Simplificação de 2026-12-03

O dono decidiu depois que a entrevista inicial é só sobre o projeto (R-023). A instrução de rever as regras na entrevista sai do início; este item segue para depois e não bloqueia o ciclo atual.

## Validação

Um caso real usado por algumas semanas, com notas do que foi seguido, ignorado ou atrapalhou; decisão do dono sobre o objetivo.
