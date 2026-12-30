# Busca na página inicial (épico 2)

**Tipos de mudança:** visual e comportamento. É uma mudança grande.

## O que foi combinado

- Os resultados abrem abaixo do campo de busca. As categorias continuam na página, acima dele.
- Mesmos cartões, filtros e "Mostrar mais" das categorias. Endereço: `/busca?q=…`, sem entrar no Google.
- A busca é a mais inteligente possível sem embeddings nem custo adicional: tudo roda no próprio site.
- "transporte" precisa trazer os projetos de "Como me locomover": cada assunto ganha palavras de busca que não aparecem na tela.
- Ordem: primeiro quem tem a busca no nome, depois a situação, depois a relevância.

**Pedidos depois da prévia, no mesmo PR:**

- Listas só com ferramentas ativas por padrão, com a opção "Incluir as que não estão ativas" (`?inativas=1`): feito
- "Remover filtros" abaixo do título da lista, e sem o aviso sobre a localização: feito
- Ferramenta de outra cidade do mesmo estado vem depois das nacionais: feito
- Uma pergunta própria para cada categoria (a de "Preservar" ficou como estava): feito
- Subtítulo da página inicial termina em "e organizadas por propósito": feito
- A busca inclui as ferramentas não ativas, depois das ativas: feito

**Fica como está:** o banco, os textos dos projetos, as telas de categoria (sem campo de busca) e as ferramentas externas.

## Etapas

1. Regras da busca (`src/lib/search.ts`), com testes sobre os projetos reais: feita
2. Tela de resultados, com endereço, filtros e botão voltar: feita
3. Casos difíceis: feita

## Próximo passo

Quem mantém o mapa testa a cópia do PR. Depois da aprovação: atualizar `docs/vision/screens.md`, `docs/vision/taxonomy.md`, `docs/technical/architecture.md` e o roadmap, e apagar este arquivo.
