# Arquitetura

O civic.tec.br é um único programa ligado a um banco de dados, os dois em São Paulo. Este documento separa o que já existe na versão mínima do que está decidido, mas ainda não foi construído.

## Partes que já existem

| Parte | O que faz | Onde fica |
| --- | --- | --- |
| **Páginas** | Página inicial, uma lista por categoria e assunto e uma página por projeto, montadas no servidor para que o Google e os agentes leiam o conteúdo sem depender de JavaScript | `src/pages/`, `src/components/`, `src/layouts/`, `src/styles/` |
| **Exploração** | Abre categorias, filtros e projetos sem sair da página inicial. O endereço sempre diz o que está aberto | `src/scripts/explore.ts` |
| **Busca** | Encontra projetos por palavras, sinônimos e assuntos. Roda no navegador de quem visita, sobre os projetos que a página já traz, sem IA nem serviço externo. Os sinônimos gerais ficam no código da busca, e as palavras de cada assunto, junto das categorias | `src/lib/search.ts`, `src/data/categories.ts` |
| **Categorias** | Nomes, perguntas, assuntos e as palavras de busca de cada um. O banco guarda só os identificadores | `src/data/categories.ts` |
| **Dados para agentes** | Os mesmos projetos das páginas, em `/ferramentas.json` | `src/pages/ferramentas.json.ts` |
| **Localização** | Estima a cidade e o estado de quem visita, em `/perto.json`, para mostrar antes os projetos próximos. Usa só o que a Vercel informa em cada acesso e não guarda nada, nem a cópia pronta | `src/pages/perto.json.ts`, `src/lib/nearby.ts` |
| **Entrada** | Login com o GitHub. Só uma conta é aceita, a de quem mantém o mapa | `src/pages/entrar/`, `src/lib/` |
| **Proteção** | Decide quem vê o quê, fecha o site antes do lançamento e define as regras de segurança do navegador e das cópias prontas | `src/middleware.ts` |
| **Área de revisão** | Página que só quem mantém o mapa abre. Ainda não tem fila de aprovação | `src/pages/revisao.astro` |
| **Banco de dados** | Guarda os projetos. Hoje tem 121, conferidos em dezembro de 2026 | `migrations/`, `src/db/` |
| **Checagem** | Regras em código decidem a situação de cada projeto a partir das provas que agentes de IA registram, e transformam o resultado em uma migração. Roda fora do site, quando alguém pede | `.claude/skills/check-projects/`, `scripts/check-projects/`, `checks/` |

## Como os dados circulam

1. Uma pessoa ou um agente abre um endereço.
2. Com o site aberto, a Vercel responde com uma cópia pronta da página, se tiver uma.
3. Sem cópia pronta, o site confere quem pode ver a página, lê os projetos no banco e responde. A Vercel guarda essa resposta por até um dia.

As cópias prontas são descartadas a cada publicação. Elas só existem para páginas públicas: antes do lançamento, nenhuma página é guardada.

Nenhuma página altera o banco nesta versão. As mudanças de estrutura e os projetos entram pelos arquivos de `migrations/`, aplicados em cada publicação.

## Ferramentas

- **Astro e TypeScript:** páginas e servidor no mesmo código.
- **Vercel:** roda o site e cria uma cópia de teste para cada pull request.
- **Neon:** hospeda o Postgres, um banco padrão que existe em muitos provedores. Ele também aceita a extensão usada em buscas por significado, um dos [itens adiados](../roadmap.md#-adiado).
- **PGlite:** um Postgres temporário dentro do programa, usado no desenvolvimento e nos testes.
- **Fontes:** servidas pelo próprio site, para que nenhuma visita seja informada a terceiros.

## Decidido, mas não construído

Estas partes pertencem aos [épicos](../vision/epics.md):

- **Envios:** o formulário só cria itens em uma fila, depois de uma verificação contra robôs e de um limite por pessoa. Nada muda no mapa sem aprovação.
- **Avisos:** uma mensagem chega no Telegram quando há algo para revisar. Muitos envios seguidos viram um só aviso.
- **Agentes de IA:** ficam fora do site, rodam em horários fixos e com um número máximo de itens por vez. Eles criam propostas e [nunca são acionados por um envio](../decisions/2026-12-27-envios-nunca-acionam-ia.md).
- **Dados abertos:** os projetos publicados serão copiados para o repositório. E-mails de quem envia e itens não aprovados ficam sempre fora dessa cópia.

## ❗ O que se ganha e o que se cede

- **Plano grátis:** um ataque não gera cobrança. Em troca, passar de um limite pode pausar o site por até 30 dias. As cópias prontas e o bloqueio de robôs reduzem esse risco, mas não o eliminam.
- **Cópias prontas:** o site responde rápido, gasta pouco e continua no ar se o banco parar. Em troca, uma mudança feita direto no banco pode levar um dia para aparecer.
- **Tudo em São Paulo:** o site, o banco e o original das páginas ficam no Brasil, e a Vercel guarda cópias pelo mundo. Em troca, uma falha na região afeta os dois.
- **Dois provedores:** cada um pode falhar ou mudar as regras. O Postgres sai do Neon com um backup comum, e trocar a Vercel exige outro adaptador do Astro e refazer a publicação. A [decisão de hospedagem](../decisions/2026-12-27-hospedar-na-vercel.md) explica a escolha.
