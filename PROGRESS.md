# Checagem dos projetos

Tipos de mudança: comportamento, dados, sistema externo.

## Combinado

- Agentes abrem os 133 projetos em um navegador, usam a função principal e registram provas. Um segundo agente tenta derrubar cada conclusão. Regras no código decidem a situação.
- Situação nova, "Desatualizado": funciona, mas os dados pararam. Muda a regra da proposta.
- Na mesma passada, revisar o resumo e o "Por que importa?". Quem mantém o mapa gosta dos textos atuais: só muda o que estiver errado, vago ou fora das regras.
- Quem mantém o mapa só vê discordâncias, retiradas e uma amostra.
- Não se burla captcha.
- Fica igual: categorias, assuntos e visual, fora a etiqueta nova. Volta atrás: uma migração nova com os valores anteriores.

## Pedido durante a checagem

- Transições suaves ao abrir categoria (1,5 a 2 segundos) e projeto (mais rápido): feitas, falta quem mantém o mapa ver.
- Palavras do título: trocam sempre, começam em uma palavra aleatória e não se pausam mais com um toque, a pedido.
- Movimento travando no iPhone: tudo passou a andar junto, sem rolagem passo a passo. Falta confirmar no iPhone.

- Cabeçalho em uma linha: feito.
- Projetos perto de quem visita primeiro, pela conexão, dentro de cada situação: feito, falta quem mantém o mapa ver. Sem perguntar e sem guardar nada.

## Partes

1. Ferramenta, regras e instruções: feito
2. Checagem dos 133 e contestação: feita, menos a contestação do lote 11 (Voaa, Museu da Pessoa, WikiParques e outros)
3. Migração `010_first_check.sql` com `to-sql.ts`: ensaiada, falta gerar com os 133. `cidades-sustentaveis` fica de fora até a resposta sobre a troca pelo IDSC-BR. Um teste de lista exata muda porque o Ctrl+X saiu de "Verificar informações"
4. Documentos: feitos
5. Levar a quem mantém o mapa: mudanças, perguntas (`for_maintainer` nos registros) e uma amostra. Depois, retiradas e PR

## Ainda fora do ar em 28/12/2026

- Querido Diário: a busca falha com 503; funcionou na primeira checagem do mesmo dia.
- Jarbas, da Serenata de Amor: 522. SELVA: 521.
