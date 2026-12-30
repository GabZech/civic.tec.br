# Épico 3: receber, analisar e aprovar projetos e mudanças

**Tipos de mudança:** visual, comportamento, dados e sistemas externos. É uma mudança grande. Plano aprovado em 30/12/2026.

## O que foi combinado

### Formulário

- Ponto de partida: o formulário do protótipo, descrito em `docs/vision/screens.md`. O site diz "ferramenta", e não "projeto".
- **Só o link é obrigatório.** Todos os outros campos são opcionais, inclusive o novo "Quem fez?". Campo vazio nunca impede o envio; só o que foi preenchido errado mostra erro.
- O formulário avisa que o que ficar em branco, como resumo e autoria, será preenchido por uma ferramenta de IA e revisado por uma pessoa.
- "Faço parte desta ferramenta" fica logo depois do link. Para quem marca, o formulário recomenda preencher os campos à mão.
- Em "Sugerir mudança", é preciso mudar algum campo ou escrever um comentário. Avisar do fim ou pedir a retirada exige uma explicação.
- O campo de e-mail, opcional, já entra na primeira versão.

### Lote da meia-noite (horário de Brasília)

- Um envio nunca aciona a IA. Na chegada, só checagens em código: campos, link repetido, robôs e limite por pessoa.
- **Os 10 envios mais antigos rodam toda noite sem aprovação.** Só o que passa de 10 espera a aprovação de quem mantém o mapa, avisado pelo Telegram assim que a fila passa desse número. O objetivo é impedir que envios em massa gastem os tokens.
- A aprovação do excedente vale só para os envios que já estavam na fila. Sem resposta, eles continuam nela e entram nos 10 das noites seguintes.
- Roda em uma tarefa agendada na assinatura do Claude. No futuro, provavelmente em uma API dedicada: a fila e as propostas não podem depender de quem faz a análise.
- A IA preenche só o que está em branco, não reescreve o que a pessoa enviou e aponta o que parecer errado. O que não confirmar fica sem resposta.
- A tarefa não publica nem vê e-mails. Cada envio é marcado ao ser concluído, para o lote poder parar ou repetir sem perda.

### Decisão

- Aprovar ou recusar um a um ou em lote, corrigir, retirar e desfazer. A revisão mostra se cada texto veio da pessoa ou da IA.
- O que é aprovado aparece no site na hora. Uma ferramenta sem ícone publicado mostra a primeira letra do nome.

### E-mails

- Ficam em uma tabela separada, fora do backup e das cópias de teste.
- São apagados assim que o serviço de e-mail aceita a mensagem com o resultado, tanto na aprovação quanto na recusa.
- Falha no envio: novas tentativas por até 3 dias, e depois são apagados. Sem decisão: apagados em até 90 dias. Propaganda ou envio falso: apagados na recusa, sem mensagem.
- A recusa explica o motivo e traz um link único, válido por 30 dias, para contestar uma vez. A contestação vai direto para quem mantém o mapa, sem IA, e o e-mail pode ser informado de novo.
- O formulário explica essa política. Antes de escolher o serviço de e-mail, conferir por quanto tempo ele guarda registros e qual é o histórico de recuperação do Neon.

### Não muda

As ferramentas já publicadas, a exploração, a busca e o site fechado ao público. A busca semanal é do épico 4.

## Etapas

| Etapa | Situação |
| --- | --- |
| 1. Definição do que é uma ferramenta e do que conta como uma | Escrita, à espera da confirmação da regra de código |
| 2. Formulário, fila no banco e lista simples na revisão | Prévia em andamento |
| 3. Lote da meia-noite, com o aviso no Telegram | Não começou |
| 4. Decisão, publicação, e-mails de resultado, exclusão e contestação | Não começou |

O formulário só pode abrir ao público depois da etapa 4, porque antes dela a resposta prometida não é enviada.

## Próximo passo

A definição está em `docs/vision/proposition.md`: o que decide é o propósito da ferramenta, e não a plataforma. A regra sobre código ainda precisa do sim de quem mantém o mapa. A prévia do formulário foi mostrada em 30/12/2026 e espera aprovação. Ela fica em `preview/`, fora do Git. Depois do sim: construir a etapa 2.
