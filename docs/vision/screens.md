# Telas

Como devem funcionar as telas principais. Todas já estão no site, menos **o formulário, que ainda não foi construído**. Nenhuma foi testada com usuários. O visual está no [guia visual](../technical/ui-guidelines.md).

## Explorar uma categoria

Tocar em uma categoria não abre outra página: as outras somem, aparece acima dela o link "Ver todas as categorias", discreto e com uma seta de voltar em pixels, e os projetos surgem logo abaixo. Isso serve a quem tem uma curiosidade, mas não sabe o que procura. Os projetos já aparecem, misturando os assuntos, e uma pergunta própria de cada categoria, como "O que você quer acompanhar?", ajuda a reduzir a lista. A lista começa com 12 projetos ativos, e "Mostrar mais" traz os próximos. O endereço guarda a categoria, o assunto e os filtros, para não se perderem ao recarregar.

A pergunta e o assunto escolhido usam a cor da categoria. Cada assunto mostra quantos projetos tem, só com o número, à direita. O número acompanha a opção de incluir os que não estão ativos.

Os filtros ficam sempre à vista, depois dos assuntos e menores que eles: lugar, formato, quem fez e "Incluir as que não estão ativas". Essa opção começa desligada e traz os projetos desatualizados, não verificados e inativos. Se um assunto não tiver nenhum projeto ativo, os outros já aparecem. Não há filtro de tema, porque os assuntos já fazem esse papel. Lugar não é o foco, porque estado é uma ideia distante para a maioria das pessoas: elas pensam em soluções gerais ou bem próximas. Cada filtro lista só as opções que ainda levam a algum projeto, de acordo com o assunto e os outros filtros escolhidos. O assunto tem prioridade: ao trocá-lo, um filtro que deixaria a lista vazia volta para "Todos". Um filtro some quando não ajudaria a reduzir a lista da categoria. "Remover filtros" fica abaixo do título da lista e limpa os filtros e também o assunto.

A base tem formatos e autores descritos com muitas palavras diferentes, então os filtros usam grupos maiores:

- **Formato:** site ou plataforma, aplicativo, mapa, painel ou indicadores, dados ou código aberto, robô, acervo ou wiki, rede social ou fórum. Um projeto pode ter mais de um, e "site ou plataforma" reúne mais da metade da base inicial.
- **Quem fez:** pessoas e comunidades, organizações sociais, imprensa, empresas, universidades e pesquisa, poder público, autoria a conferir.

Os assuntos de cada categoria estão na [taxonomia](taxonomy.md#subcategorias). Um projeto pode estar em mais de um.

**Cada projeto** mostra o ícone oficial ou a primeira letra do nome, quem fez, a descrição e duas etiquetas: o lugar e a situação. Sem o nome de quem fez, aparece o tipo de responsável ou "Autoria a conferir".

**A ordem da lista** segue primeiro a situação: ativos, desatualizados, não verificados e inativos. Dentro de cada uma, vêm antes os projetos da cidade de quem visita, depois os que valem para o estado inteiro, os de todo o Brasil e os de outros lugares, como outra cidade do mesmo estado. O site nunca pede a localização: usa uma estimativa feita a partir da conexão, que muda só a ordem e pode errar.

## Buscar

O campo de busca fica na página inicial, abaixo das categorias. Os resultados aparecem abaixo dele, e as categorias continuam na página. Dentro de uma categoria não há campo de busca.

- **Onde procura:** nome, resumo, "Por que importa?", quem fez, lugar, formato e as [palavras de cada assunto](taxonomy.md#subcategorias).
- **O que entende:** acentos, maiúsculas, plurais, sinônimos comuns e erros de digitação. Uma ideia fora da lista de sinônimos pode não ser encontrada, porque a [busca pelo significado](../roadmap.md#-adiado) foi adiada.
- **Lugar e tema juntos:** "dengue Curitiba" traz também os projetos de todo o Brasil sobre dengue, porque eles servem a quem mora lá.
- **Resultados:** primeiro os "Assuntos relacionados", que levam à lista de cada um, e depois as "Ferramentas relacionadas". Os filtros são os mesmos das categorias e só aparecem a partir de quatro resultados.
- **Projetos que não estão ativos:** já vêm incluídos, porque quem busca algo específico precisa saber que ele existiu.
- **Ordem:** quem tem a busca no nome, depois a situação e, em cada uma, quem combina mais com as palavras. A localização de quem visita não conta.
- **Avisos:** um texto diz quando uma palavra foi corrigida, quando nenhum projeto combina com todas elas e quando não há resultado.
- **Endereço próprio:** a busca e os filtros ficam em `/busca?q=…`, que pode ser compartilhado. O site pede ao Google para ignorar essas páginas.

## Ver um projeto

Nos textos do site, o projeto é sempre chamado de ferramenta, e a situação concorda com essa palavra: ativa, desatualizada, não verificada ou inativa. Os endereços começam com `/ferramentas/`.

Tocar em um projeto abre um painel sobre a lista, para ninguém perder o lugar em que estava. Ele fecha no X, com Esc, tocando fora ou com o botão voltar do navegador. Fica sempre no centro da tela, no celular e no computador.

- **Mostra:** situação, o que faz, por que importa, quem fez, onde, categorias, cada uma em uma caixa, formato e último sinal de atividade, com a data antes do que ela significa.
- **Por que importa?:** uma ou duas frases sobre como aquele tipo de ferramenta ajuda a participar da vida pública. Os textos não elogiam os projetos, porque [endossar não é um objetivo](proposition.md#-o-que-não-é-objetivo).
- **Avisos:** um texto em amarelo explica quando o projeto acabou, parou de ser atualizado, não foi verificado ou perdeu o endereço. Também aparece em um projeto ativo quando só uma parte dele parou. Em um inativo, termina com a data da última checagem, entre parênteses.
- **Botões:** o principal, em amarelo claro e à direita, leva ao site do projeto; "Sugerir mudança" abre o [formulário](#adicionar-um-projeto-ou-sugerir-uma-mudança). Quando o projeto não tem mais um endereço próprio, não há botão, porque o mapa não leva a reportagens.
- **Endereço próprio:** cada projeto tem um link que pode ser compartilhado. Ele também precisa funcionar como página completa, porque o [MVP](epics.md) inclui aparecer no Google.

## Adicionar um projeto ou sugerir uma mudança

Os dois casos usam o mesmo formulário, em um painel igual ao dos projetos e sem pedir uma conta.

- **Adicionar ferramenta:** o botão do topo diz só "Adicionar", para caber no celular. O formulário pede o link, o nome, o que ele faz e onde funciona. "Por que importa?", categoria e e-mail são opcionais, e a categoria começa em "Não sei". Quem fez e formato não são perguntados, então ficam para a triagem.
- **Destino de cada informação:** cada campo diz onde o texto vai aparecer no site, ou avisa que só quem avalia o envio vai ver.
- **Limite de 140 caracteres:** vale para o resumo e para "Por que importa?". A tela conta os caracteres e deixa passar do limite enquanto a pessoa escreve, mas não envia.
- **Por que importa?:** se ficar em branco e o projeto for aprovado, um texto será gerado por IA, e o formulário avisa isso.
- **Onde funciona?:** todo o Brasil, só um estado, só uma cidade, vários estados ou cidades, ou uma região. A pergunta seguinte depende da resposta.
	- **Estados e cidades:** só entram nomes da lista oficial de municípios do IBGE. Para vários, a pessoa monta uma lista com pelo menos dois.
	- **Região:** um dos seis biomas ou uma das cinco grandes regiões. "Outra região" abre o único texto livre sobre lugar, de até 60 caracteres, e avisa que o nome será revisado antes de aparecer no site.
	- **No filtro de lugar:** regiões têm um grupo próprio. Um projeto da Amazônia não aparece ao filtrar por Pará, porque um bioma pode cobrir só parte de um estado. Rever quando houver mais projetos regionais.
- **Projeto repetido:** se o link já está no mapa, um aviso diz qual é o projeto e sugere propor uma mudança nele.
- **Sugerir mudança:** começa com "O que aconteceu?". Para corrigir uma informação, os campos já vêm preenchidos. Para avisar que o projeto acabou ou pedir que ele saia do mapa, restam uma pergunta obrigatória e o e-mail.
- **E-mail:** opcional, só para avisar do resultado. Sem ele, a pessoa não recebe resposta.
- **Faço parte deste projeto:** uma declaração opcional, que não aparece no site.
- **Erros:** aparecem junto do campo, e a tela leva ao primeiro deles.
- **Rascunho:** fechar o formulário não apaga o que foi escrito, enquanto a página estiver aberta.
