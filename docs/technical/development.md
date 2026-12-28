# Desenvolvimento

Como rodar, testar e mudar o site. Use o Node 24, o mesmo da publicação.

## Rodar

```bash
npm ci
```

```bash
npm run dev
```

O site abre em `http://localhost:4321`, aberto ao público e com um banco temporário que já traz os 133 projetos da pesquisa inicial. Não é preciso instalar o Postgres. A área de revisão pede o login do GitHub, que só funciona no site publicado.

## Testar

```bash
npm run check
```

```bash
npm test
```

```bash
npm run build && npm run test:e2e
```

- **`check`:** confere os tipos.
- **`test`:** confere o login, a conversa com o GitHub e o banco.
- **`test:e2e`:** abre o site já montado em um navegador, em tamanho de celular e de computador, nas situações aberta e fechada ao público. Sempre rode o `build` antes, porque ele testa a versão montada. Na primeira vez, instale o navegador com `npx playwright install chromium`.

Para usar um Postgres de verdade nos testes, defina `TEST_DATABASE_URL` e rode antes `DATABASE_URL=$TEST_DATABASE_URL npm run migrate`. O GitHub faz isso em toda mudança.

## Configuração

Os nomes e o significado de cada configuração estão em [`.env.example`](../../.env.example). Sem `SITE_OPEN=true`, o site fica fechado: esquecer uma configuração nunca o abre.

## Mudar o banco

Crie um arquivo em `migrations/` com o próximo número, como `009_nome.sql`. Cada arquivo roda uma única vez e por inteiro, ou não muda nada. Nunca altere um arquivo que já foi para o ar.

A versão antiga do site continua no ar enquanto a nova é preparada. Por isso, uma mudança no banco precisa funcionar com as duas: retire uma coluna só depois que a versão no ar deixar de usá-la.

## Do pedido ao site no ar

1. A mudança é feita em um branch e vira um pull request.
2. O GitHub roda os testes, e a Vercel cria uma [cópia de teste](operations.md#endereços) só para essa mudança.
3. Quem mantém o mapa abre a cópia no celular.
4. O merge na `main` publica a mudança no site.
