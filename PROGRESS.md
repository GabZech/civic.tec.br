# Andamento

## Mudança

Primeira parte do épico 1: subcategorias em todas as categorias e os 133 primeiros projetos no banco. Tipos: dados, comportamento e visual.

## Combinado

- Sai o tema dos cartões, da página do projeto e de `/projetos.json`. A coluna `theme` fica no banco.
- Tocar em uma categoria mostra as subcategorias e os projetos, como nas telas aprovadas. "Acompanhar política e governo" mantém os seis assuntos que já tinha.
- Os 133 projetos entram como estão, por decisão de quem mantém o mapa em 28/12/2026, e serão revisados depois. As notas internas da pesquisa ficam de fora.
- Os seis exemplos são substituídos, e a lista de exemplos sai da página inicial.
- Categorias, resultados e projetos abrem na própria página inicial, como no protótipo. Cada categoria, assunto e projeto tem endereço próprio, que também funciona aberto direto.
- Filtros do protótipo: lugar, formato, quem fez e "Só projetos ativos". "Remover filtros" limpa também o assunto.
- A pergunta e o assunto escolhido usam a cor da categoria. O texto da caixa escolhida é sempre branco. A contagem é só o número, à direita.
- "Participar de decisões" passa de seis para quatro assuntos (`006`): leis e consultas viram um só, e "Falar com quem governa" sai.
- "Verificar informações" passa de cinco para três assuntos, e Vakinha e Voaa vão para "Ajudar pessoas e animais" (`007`).
- "Monitorar sua região" vira "Conhecer e monitorar sua região" e fica com o que é para receber informação; "Contribuir para o lugar onde vive", só com o que pede uma ação (`008`). A regra está em `taxonomy.md`.
- A conferência dos projetos, inclusive dos erros já encontrados, fica para uma fase própria.
- Fora desta mudança: busca, formulário, fila de aprovação e agentes.

## Partes

- Retirada dos temas: feita
- Subcategorias e projetos no banco (`003` e `004`): feita
- Telas de categoria e avisos na página do projeto: feita
- Filtros (`005`), abertura na página inicial, painel do projeto e cores: feita, falta o aceite

## Próximo passo

Quem mantém o mapa aprova as telas e as subcategorias na cópia de teste.

Para mudar projetos, crie uma migração nova: a cópia de teste não roda de novo as migrações já aplicadas.

Depois do aceite: atualizar `taxonomy.md`, `screens.md`, `ui-guidelines.md`, `architecture.md`, `development.md` e `roadmap.md`, e rodar o `Backup` logo antes do merge.
