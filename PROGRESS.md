# Busca na página inicial (épico 2)

**Tipos de mudança:** visual e comportamento. É uma mudança grande.

## O que foi combinado

- Os resultados abrem abaixo do campo de busca. As categorias continuam na página, acima dele.
- Mesmos cartões, filtros e "Mostrar mais" das categorias. Endereço: `/busca?q=…`, sem entrar no Google.
- A busca é a mais inteligente possível sem embeddings nem custo adicional: tudo roda no próprio site.
- "transporte" precisa trazer os projetos de "Como me locomover": cada assunto ganha palavras de busca que não aparecem na tela.
- Ordem: primeiro quem tem a busca no nome, depois a situação, depois a relevância.

**Fica como está:** o banco, os textos dos projetos, as telas de categoria (sem campo de busca) e as ferramentas externas.

## Etapas

1. Regras da busca (`src/lib/search.ts`), com testes sobre os projetos reais: feita
2. Tela de resultados: prévia aprovada, depois campo, endereço, filtros e botão voltar: não iniciada
3. Casos difíceis: sem resultado, busca vazia, texto longo, símbolos, link aberto direto: não iniciada

## Próximo passo

Aprovação da prévia da tela, com e sem resultados. Depois, a etapa 2.
