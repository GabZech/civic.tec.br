# Épicos

As grandes partes do projeto, na ordem em que devem ser construídas. O MVP tem os sete primeiros; os dois últimos ficam para depois.

**O MVP cumpre uma promessa:** alguém chega ao mapa, sozinho ou por meio de um agente de IA, encontra um projeto ativo que lhe interessa e vai usá-lo.

**Não há número mínimo de projetos nem prazo para o lançamento.** O mapa é lançado cedo e melhora aos poucos, conforme o uso.

**O primeiro épico é [Abastecer o mapa](#1-abastecer-o-mapa).** Ele não depende de nenhum outro, e sem projetos não há o que encontrar. Ele cobre só a carga inicial: depois dela, o que as pessoas enviam entra pelo [épico 3](#3-receber-analisar-e-aprovar-projetos-e-mudanças), e o que os agentes encontram, pelo [épico 4](#4-manter-o-mapa-em-dia).

## 1. Abastecer o mapa

- **Capacidade:** reunir os projetos que já existem no Brasil e publicá-los com páginas completas.
- **Pronto quando:** a base inicial está conferida e publicada, com uma página para cada projeto.
- **Inclui:** a estrutura das informações de um projeto, seguindo a [taxonomia](taxonomy.md); a busca inicial feita por agentes; páginas preparadas com descrição própria.
- **Não inclui:** envios de pessoas, aprovação em lotes, correção e retirada de projetos publicados (épico 3); a busca semanal (épico 4).
- **Depende de:** nada.
- **Jornadas:** [5](journeys.md#5-manter-o-mapa-completo-e-atualizado).
- **Persona:** [quem mantém o mapa](personas.md#quem-mantém-o-mapa).
- **Quando:** MVP.

## 2. Encontrar um projeto

- **Capacidade:** descobrir projetos navegando ou buscando, e entender cada um antes de usá-lo.
- **Pronto quando:** uma pessoa sem conhecimento técnico chega a um projeto que lhe interessa, sabe se ele está ativo e segue para usá-lo.
- **Inclui:** navegação por categoria, filtros e busca; a página de cada projeto, com o que faz, quem está por trás, a situação e o último sinal de atividade; ativos antes dos inativos.
- **Não inclui:** conta, favoritos e destaque por qualidade; a presença no Google e a medição do uso (épico 6).
- **Depende de:** épico 1.
- **Jornadas:** [1](journeys.md#1-descobrir-um-projeto-por-acaso), [2](journeys.md#2-procurar-projetos-sobre-um-tema) e [3](journeys.md#3-ver-o-que-já-existe-antes-de-construir).
- **Persona:** [cidadão](personas.md#cidadão) e [criador](personas.md#criador), igualmente.
- **Quando:** MVP.

## 3. Receber, analisar e aprovar projetos e mudanças

- **Capacidade:** qualquer pessoa ajuda a completar e corrigir o mapa, sem criar uma conta, e cada envio segue um só caminho, da chegada à decisão.
- **Primeiro passo:** definir o que é uma ferramenta e o que conta como uma, com exemplos do que entra e do que não entra. Sem isso, a análise não tem critério, e cada caso volta para quem mantém o mapa decidir. A busca semanal (épico 4) usa a mesma definição. O ponto de partida é [o que entra no mapa](proposition.md#o-que-entra-no-mapa).
- **Pronto quando:** alguém envia um projeto ou uma mudança, e quem mantém o mapa decide, um a um ou em lotes, sem que envios falsos atrapalhem. O que é aprovado fica publicado sem trabalho manual adicional.
- **Inclui:**
	- **Chegada:** o formulário para adicionar; o botão "Sugerir mudança" em cada página, que também serve para avisar que um projeto acabou ou pedir sua retirada; um contato, pedido na hora do envio para avisar do resultado; a declaração opcional de que a pessoa faz parte do projeto.
	- **Análise:** a triagem automática, a conferência de que é uma ferramenta, conforme a definição, e a preparação de cada projeto enviado para a decisão.
	- **Decisão:** a fila de aprovação, também em lotes; um alerta para revisão de cada mudança sugerida.
	- **Publicação:** a entrada dos projetos aprovados; a correção e a retirada de um projeto publicado.
- **Não inclui:** a busca semanal por projetos novos e a verificação dos já publicados (épico 4); assumir um projeto e aplicar mudanças sem aprovação, ambos [adiados](../roadmap.md#-adiado).
- **Depende de:** épicos 1 e 2.
- **Jornadas:** [4](journeys.md#4-tornar-o-próprio-projeto-conhecido) e [5](journeys.md#5-manter-o-mapa-completo-e-atualizado).
- **Persona:** [criador](personas.md#criador), [cidadão](personas.md#cidadão) e [quem mantém o mapa](personas.md#quem-mantém-o-mapa).
- **Quando:** MVP.

## 4. Manter o mapa em dia

- **Capacidade:** o mapa cresce e continua correto com pouco trabalho humano.
- **Pronto quando:** o mapa passa um mês atualizado com uma baixa carga horária semanal.
- **Inclui:** a busca semanal por projetos novos, que entram na fila de aprovação do épico 3; a verificação semanal dos projetos publicados; a sinalização automática de inativos e a retirada do aviso quando voltam; correções de links e descrições feitas pelos agentes do mapa; o alerta quando um projeto muda muito depois de aprovado.
- **Não inclui:** publicar ou retirar projetos sem aprovação.
- **Depende de:** épicos 1 e 3.
- **Jornadas:** [5](journeys.md#5-manter-o-mapa-completo-e-atualizado).
- **Persona:** [quem mantém o mapa](personas.md#quem-mantém-o-mapa).
- **Quando:** MVP.

## 5. Consultar por agentes de IA

- **Capacidade:** permitir que um agente encontre o mapa e leia todas as suas informações públicas.
- **Pronto quando:** um agente que recebe um pedido como "projetos sobre eleições" responde com projetos atuais do mapa e o cita como fonte.
- **Inclui:** acesso às informações completas em um formato fácil para agentes, com categoria, filtros e situação de cada projeto; instruções de uso para agentes.
- **Não inclui:** um assistente de conversa dentro do site e o envio de projetos por agentes de fora.
- **Depende de:** épico 1.
- **Jornadas:** [2](journeys.md#2-procurar-projetos-sobre-um-tema) e [3](journeys.md#3-ver-o-que-já-existe-antes-de-construir).
- **Persona:** [agente de IA](personas.md#agente-de-ia), em nome de cidadãos e criadores.
- **Quando:** MVP.

## 6. Aparecer no Google e medir o uso

- **Capacidade:** o mapa é encontrado por quem busca na internet, e quem o mantém sabe se ele está sendo útil.
- **Pronto quando:** o site aparece no Google em buscas como "civic tech" e "mapa civic tech", e as medidas de sucesso são registradas desde o dia do lançamento.
- **Inclui:** presença no Google, na página inicial e nas páginas de projetos; medição do uso, conforme as [métricas](metrics.md).
- **Não inclui:** rastreamento invasivo de quem visita.
- **Depende de:** épicos 2 e 3.
- **Jornadas:** [2](journeys.md#2-procurar-projetos-sobre-um-tema) e [3](journeys.md#3-ver-o-que-já-existe-antes-de-construir).
- **Persona:** [cidadão](personas.md#cidadão), [criador](personas.md#criador) e [quem mantém o mapa](personas.md#quem-mantém-o-mapa).
- **Quando:** MVP.

## 7. Baixar os dados e completar o site

- **Capacidade:** qualquer pessoa leva consigo os dados do mapa e entende o que é o site e quem está por trás dele.
- **Pronto quando:** alguém sem conhecimento técnico baixa todos os projetos publicados e sabe como pode usá-los, e nenhuma parte do site leva ao aviso "Esta parte ainda não foi construída".
- **Inclui:** os dados dos projetos publicados para baixar, inclusive em um formato que abre como planilha, com a licença de uso; a página "Sobre"; o rodapé definitivo, no lugar do aviso de versão inicial; as outras páginas e elementos que ainda faltarem no site.
- **Não inclui:** e-mails de quem envia e projetos não aprovados, que ficam sempre fora dos dados; o acesso feito para agentes (épico 5); o formulário para adicionar e sugerir mudanças (épico 3).
- **Depende de:** épicos 1 e 3.
- **Jornadas:** [3](journeys.md#3-ver-o-que-já-existe-antes-de-construir). Baixar os dados ainda não tem uma jornada própria.
- **Persona:** [criador](personas.md#criador) e [cidadão](personas.md#cidadão).
- **Quando:** MVP.

## 8. Destacar projetos bem feitos

- **Capacidade:** ajudar as pessoas a notar projetos de qualidade e com manutenção ativa.
- **Pronto quando:** uma pessoa reconhece os projetos bem cuidados em uma categoria cheia e entende por que estão em destaque.
- **Inclui:** critérios públicos de destaque.
- **Não inclui:** excluir ou esconder os demais.
- **Depende de:** épicos 2 e 4.
- **Jornadas:** [1](journeys.md#1-descobrir-um-projeto-por-acaso) e [2](journeys.md#2-procurar-projetos-sobre-um-tema).
- **Persona:** [cidadão](personas.md#cidadão) e [criador](personas.md#criador).
- **Quando:** depois do MVP.

## 9. Notícias, eventos, vagas e financiamento

- **Capacidade:** acompanhar o que acontece na civic tech do Brasil, além dos projetos.
- **Pronto quando:** uma pessoa encontra uma oportunidade ou notícia atual e segue para a fonte.
- **Inclui:** uma seção própria, separada do mapa.
- **Não inclui:** produzir reportagens próprias.
- **Depende de:** épicos 2 e 4.
- **Jornadas:** nenhuma das atuais. É preciso descrever uma antes de construir.
- **Persona:** [criador](personas.md#criador) e [cidadão](personas.md#cidadão).
- **Quando:** depois do MVP.
