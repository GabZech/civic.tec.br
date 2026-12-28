# Operação

Como o site é publicado, protegido, copiado e recuperado. O site está no ar desde 27/12/2026, fechado ao público.

## Endereços

- **Site:** `https://civic-tec-br.vercel.app`, fechado ao público. O domínio civic.tec.br será ligado depois.
- **Cópias de teste:** cada pull request ganha a sua, com o link em um comentário da Vercel. Só abre para quem entra com a conta da Vercel. O login do GitHub não funciona nelas, então a área de revisão só pode ser vista no site. Quando o pull request é fechado, o GitHub apaga o banco dela, e a cópia para de funcionar. Se essa limpeza falhar, a Vercel apaga os dois alguns dias depois.

## Primeira configuração

Só precisa ser feita uma vez.

1. **Vercel:** crie uma conta grátis com o GitHub e importe este repositório com o nome `civic-tec-br`. O repositório precisa ser público, porque o plano grátis recusa commits de outros autores em repositórios privados.
2. **Neon:** no projeto da Vercel, em Storage, crie um banco Neon no plano grátis, em São Paulo, com Postgres 18. Ao ligá-lo ao projeto, marque a criação de um banco separado para Preview, para que as cópias de teste nunca usem o banco real.
	Depois, na Vercel, em Settings → Build and Deployment → Deployment Retention Policy, escolha o menor prazo para Pre-Production. O Neon grátis aceita só 10 bancos, contando o real, e cada branch com cópia de teste ocupa um. **Sem espaço, novas cópias de teste podem falhar.**
3. **GitHub App:** crie um aplicativo sem nenhuma permissão, usado só para o login, com estes endereços de retorno:
	- `https://civic-tec-br.vercel.app/entrar/retorno`
	- `https://civic.tec.br/entrar/retorno`
4. **Configurações do site:** na Vercel, em Settings → Environment Variables, cadastre as da primeira tabela.
5. **Segredos do backup e da limpeza:** no GitHub, em Settings → Secrets and variables → Actions, cadastre os da segunda.
6. **Proteção da `main`:** no GitHub, em Settings → Rules, exija pull request e a verificação `test`. **Sem isso, a Vercel publica até uma versão que falhou nos testes.**
7. **Aviso de queda:** crie o monitor descrito em [Avisos de queda](#avisos-de-queda).

| Configuração na Vercel | Onde vale | O que é |
| --- | --- | --- |
| `LOGIN_CLIENT_ID` | Production | Client ID do GitHub App |
| `LOGIN_CLIENT_SECRET` | Production | Client secret do GitHub App |
| `SESSION_SECRET` | Production e Preview | Senha aleatória com pelo menos 32 caracteres, que assina o login |
| `MAINTAINER_GITHUB_ID` | Production | Número da conta do GitHub que pode entrar |
| `SITE_OPEN` | Preview | `true`, porque a Vercel já protege as cópias de teste. **Não cadastre em Production antes do lançamento** |

| Segredo no GitHub | O que é |
| --- | --- |
| `BACKUP_DATABASE_URL` | Endereço direto do banco, igual ao `DATABASE_URL_UNPOOLED` da Vercel |
| `BACKUP_PASSPHRASE` | Senha longa que protege os backups. **Guarde-a também fora do GitHub:** sem ela, nenhum backup abre, e o GitHub não a mostra de novo |
| `NEON_API_KEY` | Chave do Neon do tipo Project-scoped, que só alcança este projeto. Ela apaga os bancos das cópias de teste |
| `NEON_PROJECT_ID` | Identificador do projeto no Neon, em Settings |

## Publicar e desfazer

- **Publicar:** o merge na `main` faz a Vercel atualizar o banco e publicar o site. Se a montagem falhar, a versão anterior continua no ar.
- **Desfazer:** o agente que fez o merge confere o site e, se a mudança o quebrou, publica sozinho um pull request que a desfaz. Se o problema aparecer depois, basta pedir a um agente para arrumar. O banco não volta atrás sozinho.
- **Sem um agente por perto:** na Vercel, em Deployments, o Instant Rollback volta à versão anterior. **⚠️ Depois dele, a Vercel para de publicar os merges** até alguém usar Promote em uma publicação nova.

## Conferir o site

O teste abaixo confirma que o site responde, alcança o banco, roda em São Paulo e está fechado ao público. O GitHub o executa depois de cada publicação e manda um e-mail se ele falhar.

```bash
scripts/smoke-test.sh https://civic-tec-br.vercel.app
```

No lançamento, `SITE_OPEN` passa a `true` em Production, e o teste precisa mudar junto.

## Avisos de queda

O [UptimeRobot](https://uptimerobot.com), no plano grátis, visita `https://civic-tec-br.vercel.app/entrar` a cada 5 minutos e avisa se o site não responder. Não use `/saude` para isso: esse endereço acorda o banco, e visitas constantes esgotariam o plano grátis do Neon. O backup diário já avisa se o banco parar.

## Backup

Todo dia, às 3h23, o GitHub guarda uma cópia protegida por senha durante 30 dias, na aba Actions, em Backup. Se a cópia sair incompleta, a tarefa falha. **Em um repositório público, qualquer pessoa com conta no GitHub pode baixar o arquivo:** só a senha protege o conteúdo.

O GitHub pode pausar tarefas agendadas em um repositório público sem atividade por 60 dias.

**Para restaurar**, baixe a cópia, extraia o arquivo e envie para um banco vazio, com um `psql` 18 ou mais novo. O comando pede a senha:

```bash
openssl enc -d -aes-256-cbc -pbkdf2 -iter 600000 -in backup.sql.gz.enc | gunzip | psql -v ON_ERROR_STOP=1 "$DATABASE_URL"
```

Essa restauração foi testada com um Postgres 18 local, e ainda não com o Neon.

## Segurança

- **Login:** o site guarda só o número da conta do GitHub, em um cookie assinado que vale 30 dias. Para encerrar todos os logins, troque `SESSION_SECRET` na Vercel e publique de novo.
- **Ataques e robôs:** a Vercel filtra ataques de volume. Antes do lançamento, falta ligar o bloqueio de robôs e o limite de visitas por pessoa.
- **Segredos:** ficam na Vercel e no GitHub, nunca no código.

## Limites e custo

O custo inicial é só o domínio, cerca de R$ 40 por ano. O plano grátis da Vercel exige uso não comercial.

| Limite grátis por mês | O que acontece ao passar |
| --- | --- |
| **Vercel:** 1 milhão de requisições, 100 GB de tráfego e 4 horas de processamento | O site pode ficar pausado por até 30 dias |
| **Neon:** cerca de 400 horas de banco acordado, 5 GB de tráfego e 1 GB guardado | O banco para até o mês seguinte. No caso do espaço, só para de aceitar dados novos |

Se o site for pausado, a saída mais rápida é assinar o plano pago da Vercel, de US$ 20 por mês. O Neon também tem um plano pago, cobrado pelo uso.
