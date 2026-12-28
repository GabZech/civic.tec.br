# Guia visual

O visual aprovado, como está no site. O funcionamento das telas está em [Telas](../vision/screens.md). As regras valem para toda tela nova; mudar uma delas exige a aprovação de quem mantém o mapa.

## 🎯 Ideia

Tecnologia retrô sem exagero: o mapa do Brasil parece um mapa de videogame, e o resto é limpo e confortável de ler. Celular e computador têm o mesmo peso.

## Letras

- **Figtree:** títulos, textos e botões.
- **Jersey 15:** letra em estilo de pixel, usada só na marca, em amarelo com contorno escuro.

## Cores

| Uso | Cor |
| --- | --- |
| Fundo da página | `#8fd6f2` |
| Painéis | `#ffffff` |
| Texto e bordas dos painéis | `#0b1744` |
| Texto secundário | `#4a5478` |
| Botão principal | `#c4e8cc` |
| Botão secundário e marca | `#ffc400` |
| Botão que leva ao site de um projeto | `#ffe78f` |
| Contorno da marca e dos botões | `#222222` |
| Foco do teclado e destaque de "Por que importa?" | `#1f4fd1` |

Cada categoria tem uma cor e um ícone. A cor nunca é a única pista.

| Categoria | Cor |
| --- | --- |
| Acompanhar política e governo | `#1f4fd1` |
| Participar de decisões | `#e8650a` |
| Escolher em quem votar | `#8b2fc9` |
| Verificar informações | `#00858a` |
| Entender direitos e buscar ajuda | `#d3122e` |
| Conhecer e monitorar sua região | `#e0338c` |
| Contribuir para o lugar onde vive | `#0b5d2a` |
| Preservar cultura e história | `#ffc400`, ou `#a07000` em palavras sobre branco |

## Peças

- **Mapa:** pixels grandes, cores do relevo, contorno de areia e bandeirinhas com o ícone da categoria. No celular, ele é pequeno, para que as categorias apareçam logo.
- **Título da página inicial:** a última palavra troca a cada 3 segundos, um verbo por categoria, e começa em uma palavra aleatória a cada visita.
- **Cartão de projeto:** ícone oficial ou primeira letra, nome, quem fez, resumo e etiquetas de lugar e situação. O cartão inteiro é clicável.
- **Projeto:** situação, resumo, "Por que importa?" em uma caixa azul-clara, lista de informações e, no fim, "Sugerir mudança" à esquerda e "Abrir o site" à direita.
- **Assunto de uma categoria:** nome, descrição curta e número de projetos à direita. O escolhido fica com o fundo na cor da categoria e o texto sempre branco. A pergunta acima deles usa a mesma cor.
- **Botões:** pelo menos 44 pixels de altura, com contorno escuro.

## Movimento

- **Abrir uma categoria:** leva cerca de 1,8 segundo. As outras somem, a escolhida cresce enquanto a página desce até ela, e então aparecem a pergunta, os assuntos e os projetos. Voltar é mais rápido.
- **Abrir um projeto:** o painel surge em meio segundo.
- **Trocar assunto ou filtro:** a lista nova aparece aos poucos, sem atrasar o uso.
- **Quem pediu menos animação no aparelho:** nada se desloca nem rola. As partes e as palavras do título só surgem e somem.
- **Interrupções:** rolar a página ou voltar no meio de uma transição sempre tem prioridade.

## Regras para o código

- As cores e as peças ficam em `src/styles/global.css`. A cor da categoria vem do atributo `data-category`.
- Estilos e scripts dentro do HTML são bloqueados pelo navegador, por segurança. Use os arquivos.
- Os textos ficam em português, só com a primeira letra maiúscula nos títulos.
