-- Real projects, only to prove the path from the database to the screen.
-- The first epic removes them before publishing approved ones.
insert into projects
  (slug, name, url, category, theme, place, maker, status, last_activity, has_icon, summary, why_it_matters)
values
  ('voto-de-verdade', 'Voto de Verdade', 'https://votodeverdade.com.br/', 'politics', 'Votações no Congresso',
   'Todo o Brasil', 'Renato Pina (rpferreira)', 'active', '21/12/2026 (data exibida no site)', true,
   'Mostra como cada deputado federal votou, por projeto e assunto, em linguagem simples e sem notas.',
   'Saber como cada pessoa eleita votou é a base para cobrá-la. A linguagem simples abre essa informação a quem não acompanha o Congresso.'),
  ('querido-diario', 'Querido Diário', 'https://queridodiario.org.br/', 'politics', 'Diários oficiais',
   'Todo o Brasil', 'Open Knowledge Brasil', 'active', '27/12/2026 (site no ar)', true,
   'Reúne os diários oficiais de municípios em formato aberto para pesquisa.',
   'Decisões da prefeitura saem no diário oficial, mas pouca gente consegue ler tudo. A busca aproxima moradores do que afeta a cidade.'),
  ('merepresenta', 'MeRepresenta', 'https://merepresenta.org.br/', 'voting', 'Eleições e direitos humanos',
   'Todo o Brasil', 'Coletivo', 'active', '27/12/2026 (site no ar)', true,
   'Aproxima eleitores de candidaturas comprometidas com pautas de direitos humanos.',
   'Ajuda quem vota pensando em direitos humanos a encontrar candidaturas que assumiram esses compromissos, inclusive as menos conhecidas.'),
  ('pegabot', 'Pegabot', 'https://pegabot.com.br/', 'fact-check', 'Robôs em redes sociais',
   'Todo o Brasil', 'ITS Rio e Instituto Tecnologia & Equidade', 'active', '27/12/2026 (site no ar)', true,
   'Estima a probabilidade de uma conta em rede social ser um robô.',
   'Contas automáticas podem fazer uma opinião parecer maior do que é. Reconhecê-las ajuda a avaliar o debate nas redes.'),
  ('mapa-do-acolhimento', 'Mapa do Acolhimento', 'https://www.mapadoacolhimento.org/', 'rights', 'Violência contra a mulher',
   'Todo o Brasil', 'Organização da sociedade civil', 'active', '27/12/2026 (site no ar)', true,
   'Conecta mulheres que sofreram violência a atendimento psicológico e jurídico gratuito.',
   'Organiza a solidariedade: liga quem precisa de atendimento a profissionais dispostas a ajudar.'),
  ('colab', 'Colab', 'https://www.colab.com.br/sou-cidadao/', 'care', 'Zeladoria urbana',
   'Todo o Brasil', 'Colab', 'active', '27/12/2026 (site no ar)', true,
   'Aplicativo para pedir serviços à prefeitura, relatar problemas e participar de consultas.',
   'Encurta o caminho entre ver um problema na rua e avisar a prefeitura, e abre espaço para opinar em consultas.');
