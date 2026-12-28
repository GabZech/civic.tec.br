# civic.tec.br

Um mapa aberto de projetos de civic tech no Brasil, para que cidadãos encontrem o que lhes é útil e criadores descubram o que já existe.

O projeto está no começo. Há uma versão mínima do site, com 133 projetos ainda não conferidos um a um, que ainda não está aberta ao público. Comece pela [proposta](docs/vision/proposition.md) ou veja no [roadmap](docs/roadmap.md) o que vem a seguir.

Para rodar o site no seu computador, veja [Desenvolvimento](docs/technical/development.md).

## Contêiner de desenvolvimento

O repositório traz um contêiner para o VS Code. O login do GitHub e a identidade do git ficam em um volume próprio, então só precisam ser configurados uma vez:

```bash
gh auth login
```

```bash
gh auth setup-git
```

```bash
git config --global user.name "SEU-USUARIO"
```

```bash
git config --global user.email "SEU-NUMERO+SEU-USUARIO@users.noreply.github.com"
```

O endereço `noreply` evita publicar o seu e-mail nos commits. O seu está nas [configurações de e-mail do GitHub](https://github.com/settings/emails).

## Licença

Copyright © 2026 civic.tec.br e colaboradores.

O código usa a [GNU AGPL](LICENSE), versão 3 ou posterior. Você pode usar, modificar e vender, mas, se distribuir uma versão modificada ou a colocar em um site, precisa oferecer o código dela com a mesma licença.

A licença não cobre os logotipos dos projetos listados, que pertencem aos seus donos, nem a skill `web-interface-guidelines`, que tem [licença própria](.claude/skills/web-interface-guidelines/LICENSE).
