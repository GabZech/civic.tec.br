# Roadmap

## Onde estamos

O site está no ar, fechado ao público, com 121 projetos conferidos em dezembro de 2026. Já dá para explorá-los por categoria e assunto, buscar por palavras, filtrar a lista e abrir cada projeto. O formulário e a área de aprovação ainda não foram feitos.

### 🔭 Visão

O problema, o público, os limites, as partes do projeto e o visual já estão definidos. As suposições principais ainda não foram testadas com usuários.

- [Proposta](vision/proposition.md): o problema, quem é afetado, a visão, os princípios e o que não é objetivo
- [Métricas](vision/metrics.md): como o uso do site vai mostrar sucesso ou fracasso
- [Personas](vision/personas.md): quem usa o mapa, o que busca e em que situação
- [Jornadas](vision/journeys.md): o que essas pessoas fazem hoje, passo a passo
- [Restrições](vision/constraints.md): os limites que valem para qualquer solução
- [Taxonomia](vision/taxonomy.md): as categorias e os filtros que organizam os projetos
- [Épicos](vision/epics.md): as grandes partes do projeto e o que entra no MVP
- [Telas](vision/screens.md): como devem funcionar a exploração, a página de um projeto e o formulário
- [Arquitetura](technical/architecture.md): as partes do sistema, as ferramentas e o que se ganha e se cede com elas
- [Desenvolvimento](technical/development.md): como rodar, testar e mudar o site
- [Operação](technical/operations.md): publicação, segredos, backup, segurança e limites
- [Guia visual](technical/ui-guidelines.md): o visual aprovado e as regras para telas novas
- [Decisões](decisions/): escolhas caras de desfazer e quando revê-las

## O que vem a seguir

### 🎯 Próximas funcionalidades

O MVP tem sete partes, nesta ordem, detalhadas nos [épicos](vision/epics.md):

- [x] **Abastecer o mapa:** reunir e publicar os projetos que já existem. Os 121 primeiros já estão no mapa
- [x] **Encontrar um projeto:** navegar, filtrar, buscar e ver a página de cada um
- [ ] **Receber, analisar e aprovar projetos e mudanças:** o caminho completo do que as pessoas enviam, sem criar uma conta, até a decisão, inclusive em lotes. Também cobre a correção e a retirada. O primeiro passo é definir o que é uma ferramenta e o que conta como uma
- [ ] **Manter o mapa em dia:** busca semanal por projetos novos e verificação dos publicados
- [ ] **Consultar por agentes de IA:** ler todas as informações do mapa
- [ ] **Aparecer no Google e medir o uso:** ser encontrado por quem busca na internet e saber se o mapa está sendo útil, desde o dia do lançamento
- [ ] **Baixar os dados e completar o site:** levar os projetos publicados em uma planilha, e terminar o que falta no site, como a página "Sobre" e o rodapé

### ⚠️ Questões em aberto

**Suposições não comprovadas**

- Os criadores realmente repetem trabalho por não encontrarem projetos anteriores? Acreditamos que sim, mas não há um caso concreto registrado.
- Os cidadãos deixam de conhecer projetos que usariam? Eles os procurariam em um mapa?
- Os criadores consultariam um mapa antes de começar a construir?
- Os criadores vão adicionar projetos e sugerir mudanças sem que ninguém peça?
- Como os criadores divulgam seus projetos hoje, e o que acontece depois do lançamento? Ainda não há nenhum relato direto de quem lançou um.

**Para as próximas fases**

- Os nomes das categorias são claros para quem não conhece civic tech? Em especial, "Como andam saúde, educação e ambiente" pode surpreender quem espera encontrar só política.
- A pessoa entende o que o projeto faz, quem está por trás e se está ativo? "Ativo" pode passar a ideia de que tudo funciona, quando só a página foi conferida.
- O formulário é simples para quem não tem conhecimento técnico, inclusive em um celular real, com o teclado aberto e a lista de cidades?
- Pedir o e-mail como opcional deixa envios demais sem resposta?
- Como agrupar bandeirinhas próximas no mapa quando houver muitos projetos?
- Quais opções entram nos filtros de formato e quem está por trás? As [telas aprovadas](vision/screens.md#explorar-uma-categoria) usam grupos provisórios.
- **Conferir a base inicial:** feito em dezembro de 2026. Agentes de IA abriram os 133 projetos, e um segundo agente contestou cada conclusão; as provas estão em `checks/2026-12/`. Falta resolver os que ficaram não verificados, a maioria por recusar acesso automatizado, e que costumam se resolver quando alguém os abre no Brasil.
- **Revisar os formatos da base:** falta fazer. Os projetos usam dezenas de descrições de formato diferentes, muitas quase iguais, e os filtros as reúnem em grupos provisórios. Os temas saíram do site por enquanto; é preciso decidir se voltam.
- **Revisar os ícones das categorias:** falta fazer. Rever os oito em conjunto e trocar pelo menos quatro: "Conhecer e monitorar sua região" (hoje um sino), "Escolher em quem votar" (urna), "Preservar cultura e história" (livro) e "Entender direitos e buscar ajuda" (documento). Os mesmos ícones aparecem nas bandeirinhas do mapa.
- A base cobre pouco os projetos locais? Só cerca de um em cada cinco é estadual ou municipal.
- Onde ficam os projetos que se encaixam mal nas categorias? Apareceram indicadores econômicos, doações, vaquinhas e animais perdidos, fóruns e observatórios, software para instituições, plataformas estrangeiras e organizações sem um produto claro.
- Quando o site recusa o acesso automatizado, basta uma prova de uso feita por outras pessoas nos últimos 90 dias? É a regra atual, e ela deixa sem resposta projetos que funcionam, mas pouco citados.
- Quais listas existentes são boas fontes para encontrar os primeiros projetos? Pontos de partida já encontrados:
	- **[Civic Tech Field Guide](https://civictech.guide):** 166 registros do Brasil, dos quais cerca de 48 são ferramentas; o resto são organizações, eventos e publicações. Tem uma [API pública](https://civictech.guide/api/openapi.json) sem cadastro.
	- **Busca na internet por tema:** uma busca rápida sobre eleições trouxe cinco projetos que não estão no guia, entre eles [Politicando](https://politicando.infinitybit.com.br) e [TemMeuVoto](https://temmeuvoto.org.br), este suspenso.
	- **[Fato Carimbado](https://fatocarimbado.com.br):** também não está no guia, o que sugere que há muitos projetos fora das listas.
- Como medir o uso respeitando a privacidade de quem visita o site?
- Como medir o uso feito por agentes de IA? Quem recebe a resposta de um agente pode nunca visitar o site.
- Voltar ao mapa é mesmo sinal de sucesso? Uma pessoa pode encontrar o que queria, gostar e nunca voltar.
- O que é preciso para o site aparecer no Google em buscas como "civic tech" e "mapa civic tech"? Isso influencia as escolhas de arquitetura.
- Como agentes de IA encontram o mapa e consultam todas as suas informações com facilidade, para usá-lo como fonte quando alguém pede projetos sobre um tema?
- Como aprovar muitos projetos novos com uma baixa carga horária semanal? A aprovação será em uma área protegida do site, pensada para o celular e a qualquer momento, com avisos no Telegram. Falta decidir como aprovar em lotes.

**Para receber e aprovar projetos e mudanças**

O que o épico 3 ainda precisa preparar ou provar:

- A estrutura definitiva de um projeto no banco. A atual já cobre segunda categoria, assuntos, vários lugares e formatos, mas não o histórico de mudanças nem os envios.
- A fila de aprovação na área de revisão, com histórico para desfazer mudanças, e os avisos no Telegram.
- A atualização das cópias prontas logo que uma mudança é aprovada, sem esperar uma publicação.
- Como ver a área de revisão nas cópias de teste, onde o login do GitHub não funciona.
- O que as cópias de teste podem conter quando o banco guardar e-mails, porque elas partem de uma cópia do banco real.

**Para manter o mapa em dia**

O que o épico 4 ainda precisa preparar ou provar:

- Como os agentes entregam propostas ao site com segurança, sem permissão para publicar, e o tamanho máximo de cada lote.
- Se a assinatura do Claude dá conta das buscas periódicas, dentro do limite de uso.

**Para baixar os dados e completar o site**

O que o épico 7 ainda precisa preparar ou provar:

- Em quais formatos oferecer os dados, além da planilha.
- A cópia aberta dos projetos publicados no repositório, sem dados pessoais.
- Quais páginas ainda faltam, além de "Sobre", e o que entra no rodapé.

**Antes do lançamento**

- Ligar o domínio civic.tec.br ao site.
- Escolher a licença dos dados, que a [licença do código](decisions/2026-12-27-licenca-agpl.md) não cobre.
- Testar uma restauração de backup no Neon.
- Ligar o bloqueio de robôs e o limite de visitas por pessoa na Vercel.
- Conferir quanto dos limites grátis o site gasta, inclusive com robôs que abrem endereços que não existem.

**Riscos de abuso**

- Como impedir que centenas de envios falsos escondam os projetos bons? Já decidimos que [um envio nunca aciona a IA](decisions/2026-12-27-envios-nunca-acionam-ia.md). As outras ideias são limitar envios por pessoa, fazer checagens baratas antes de usar IA e separar os envios externos do que os agentes encontram.
- Como notar que um projeto aprovado mudou e virou golpe?
- Como evitar que um site engane o agente com instruções escondidas? A triagem não deve ter permissão para publicar.

### 📌 Adiado

- **Pesquisa de projetos com IA:** encontrar projetos pelo significado do que a pessoa escreve, e não só pelas palavras exatas. O MVP já inclui uma busca por palavras, com sinônimos escritos à mão. Retomar quando as pesquisas reais mostrarem o que ela não encontra.
	- **Palavra ou lugar:** "São Paulo" deve trazer todos os projetos de São Paulo. A busca por palavras e os filtros resolvem isso melhor.
	- **Ideia ou frase:** "projetos de proteção ambiental" deve trazer também os que falam de queimadas ou desmatamento sem usar essas palavras. A ideia inicial é representar cada projeto por embeddings (números que aproximam textos de sentido parecido) e comparar com a pesquisa.
	- **Falta decidir:** como escolher entre as duas buscas ou combiná-las sempre; se basta listar os projetos encontrados ou se a IA também escreve uma resposta a partir deles (RAG); e como manter o custo baixo.
- **Revisão automática de mudanças sugeridas:** um agente aplica sozinho as mudanças simples que respeitam diretrizes definidas por nós, e quem mantém o mapa recebe um resumo semanal do que mudou. Quem tem uma sugestão recusada recebe o motivo pelo contato que deixou no envio e pode tentar de novo ou pedir uma revisão humana por um botão, sem que o e-mail de quem mantém o mapa apareça. Retomar depois do MVP, quando houver sugestões suficientes para escrever as diretrizes. Falta decidir quais mudanças, como a troca de um link, sempre exigem aprovação.
- **Assumir um projeto:** quem o criou editaria a página diretamente e teria um selo de verificado. Sugerir mudanças já resolve o caso principal sem exigir conta nem prova de autoria. Retomar se muitos criadores pedirem.
- **Destacar projetos bem feitos e com manutenção:** retomar quando o mapa for tão abrangente que os bons projetos fiquem difíceis de notar.
- **Divulgar por meio do Civic Tech Field Guide:** pedir que o projeto entre no diretório e na newsletter deles. Retomar quando o MVP estiver público.
- **Notícias, eventos, vagas e financiamento:** uma possível seção do site. Retomar depois do MVP, quando o mapa estiver sendo usado e couber no tempo de manutenção.
