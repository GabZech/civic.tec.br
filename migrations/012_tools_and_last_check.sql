-- The day of the last check, shown on the page of what no longer works.
alter table projects add column checked_on date;
update projects set checked_on = '2026-12-28';
update projects set checked_on = '2026-12-30' where slug in ('chega-de-fiu-fiu', 'cidadera', 'dicionario-de-favelas-marielle-franco', 'fatima', 'geosampa', 'idsc-br', 'informa-br', 'monitorar', 'onde-fui-roubado', 'operacao-serenata-de-amor', 'pauliceia-2-0', 'pegabot', 'politicando', 'santo-andre-e-voce', 'selva', 'sibbr', 'ta-faltando-agua', 'territorio-inventivo', 'wikiparques');

-- Decisions of the maintainer on 30/12/2026: organisations, tools closed to the public and what is not about Brazil leave the map.
delete from projects where slug in ('cruzagrafos', 'monitor-de-whatsapp', 'wikinoticias-em-portugues', 'lupa-mundi', 'votaai', 'bonde', 'meu-rio');

insert into projects
  (slug, name, url, category, second_category, subcategories, link_kind, theme, place, places, maker, maker_type, maker_group, format, formats, status, last_activity, ending, checked_on, has_icon, summary, why_it_matters)
values
  ('informa-br', 'Informa.BR', 'https://informabr.cgu.gov.br/', 'rights', 'politics', '{complaints,research}', 'site', 'Acesso à informação', 'Todo o Brasil', '{br}',
   'CGU', 'Governo federal', 'government', 'Plataforma', '{site}', 'unverified', '14/07/2026 (atualização da página do serviço no GOV.BR)', '', '2026-12-30', false,
   'Permite pedir informações a órgãos do governo federal e buscar o que já é público. O pedido exige conta GOV.BR.',
   'Perguntar ao governo é um direito. A resposta pode revelar como uma decisão foi tomada ou para onde foi o dinheiro.');

update projects set url = null,
  link_kind = 'none',
  status = 'inactive',
  last_activity = '09/2018 (reportagem mostra o mapa em uso)',
  ending = 'O mapa saiu do ar. No endereço dele funciona hoje outro site, sem relação com o original.',
  checked_on = '2026-12-30',
  maker = 'Think Olga',
  maker_type = 'Organização da sociedade civil'
  where slug = 'chega-de-fiu-fiu';

update projects set url = 'https://ciclomapa.app/',
  link_kind = 'site',
  status = 'active',
  last_activity = '26/12/2026 (mudança no código)',
  ending = '',
  checked_on = '2026-12-28',
  maker = 'União de Ciclistas do Brasil e ITDP Brasil',
  maker_type = 'Organizações da sociedade civil',
  maker_group = 'organization',
  summary = 'Mapa de ciclovias, bicicletários e oficinas nas cidades do país, que também sugere rotas de bicicleta.'
  where slug = 'ciclomapa';

update projects set url = null,
  link_kind = 'none',
  status = 'inactive',
  last_activity = '02/2015 (reportagem sobre a ferramenta)',
  ending = 'O site saiu do ar. No endereço dele funciona hoje outro site, sem relação com o original.',
  checked_on = '2026-12-30',
  maker = 'Estudantes e ex-alunos da UFSCar e da USP',
  maker_type = 'Grupo de estudantes que virou startup',
  maker_group = 'people',
  format = 'Site e aplicativo',
  formats = array['site', 'app']::text[],
  summary = 'Mostrava em um mapa problemas urbanos relatados por moradores, como buracos, entulho e falta de iluminação.'
  where slug = 'cidadera';

update projects set url = 'https://ejparticipe.org/conversations/',
  link_kind = 'site',
  status = 'active',
  last_activity = '10/12/2026 (mudança no código)',
  ending = '',
  checked_on = '2026-12-28',
  maker = 'Pencillabs e Instituto Cidade Democrática',
  maker_type = 'Empresa e organização sem fins lucrativos',
  maker_group = 'company',
  summary = 'Permite criar consultas em que cada pessoa vota nas opiniões das outras e mostra os grupos que pensam parecido. Exige conta.'
  where slug = 'empurrando-juntas';

update projects set url = 'https://www.aosfatos.org/fatima/',
  link_kind = 'site',
  status = 'active',
  last_activity = '22/12/2026 (nova sugestão de pergunta no chat)',
  ending = '',
  checked_on = '2026-12-30',
  summary = 'Robô de conversa que responde se uma informação é verdadeira, com base nas checagens do Aos Fatos.'
  where slug = 'fatima';

update projects set url = null,
  link_kind = 'none',
  status = 'inactive',
  last_activity = '05/2016 (reportagem mostra o mapa em uso)',
  ending = 'O mapa saiu do ar. No endereço dele funciona hoje outro site, sem relação com o original.',
  checked_on = '2026-12-30',
  maker = 'Márcio Vicente e Filipe Norton',
  maker_type = 'Estudantes universitários',
  maker_group = 'people',
  summary = 'Mapa em que moradores registravam e viam os lugares onde aconteceram crimes.'
  where slug = 'onde-fui-roubado';

update projects set url = 'https://serenata.ai/',
  link_kind = 'site',
  status = 'inactive',
  last_activity = '31/01/2024 (atualização da apresentação)',
  ending = 'O Jarbas, onde se consultavam os gastos, saiu do ar. O site ainda abre, mas não recebe novidades desde 2024.',
  checked_on = '2026-12-30',
  maker = 'Open Knowledge Brasil e voluntários',
  maker_type = 'Organização sem fins lucrativos',
  maker_group = 'organization',
  summary = 'Usava ciência de dados para analisar os gastos reembolsados a parlamentares, com a robô Rosie apontando casos suspeitos.'
  where slug = 'operacao-serenata-de-amor';

update projects set url = null,
  link_kind = 'none',
  status = 'inactive',
  last_activity = '02/12/2025 (esquema da versão 2.0 publicado)',
  ending = 'O site saiu do ar: o endereço dele deixou de existir em dezembro de 2026.',
  checked_on = '2026-12-30',
  summary = 'Estimava a probabilidade de uma conta do X (antigo Twitter) ser um robô.'
  where slug = 'pegabot';

update projects set url = null,
  link_kind = 'none',
  status = 'inactive',
  last_activity = '24/07/2026 (anúncio de exposição feita com o conteúdo da plataforma)',
  ending = 'A plataforma não abre: deu erro em todas as tentativas.',
  checked_on = '2026-12-30',
  maker = 'Circo Crescer e Viver',
  formats = array['map', 'archive', 'app']::text[],
  summary = 'Enciclopédia que reunia mapa, fotos e cerca de 300 verbetes sobre a história da Cidade Nova, no Rio, e arredores, desde 1811.'
  where slug = 'territorio-inventivo';

update projects set url = null,
  link_kind = 'none',
  status = 'inactive',
  last_activity = '18/12/2017 (denúncias passam a chegar à CGU)',
  ending = 'O aplicativo não está mais no site da organização nem na Google Play.',
  checked_on = '2026-12-28',
  format = 'Aplicativo',
  formats = array['app']::text[],
  summary = 'Aplicativo em que pessoas LGBTI+ denunciavam agressões e discriminação e encontravam organizações de apoio.'
  where slug = 'todxs';

update projects set url = null,
  link_kind = 'none',
  status = 'inactive',
  last_activity = 'Não encontrado',
  ending = 'A plataforma saiu do ar. No endereço dela funciona hoje um blog de notícias sem relação com a original.',
  checked_on = '2026-12-28',
  maker = 'Webcitizen',
  maker_type = 'Empresa',
  summary = 'Apresentava projetos de lei em linguagem simples para debate e voto simbólico.'
  where slug = 'votenaweb';

update projects set url = null,
  link_kind = 'none',
  status = 'inactive',
  last_activity = '09/06/2015 (palestra organizada pela equipe)',
  ending = 'O site não abre: o servidor não respondeu em nenhuma tentativa.',
  checked_on = '2026-12-30',
  maker = '((o))eco',
  maker_type = 'Jornalismo ambiental',
  maker_group = 'press',
  summary = 'Enciclopédia colaborativa em que se escrevia e lia sobre parques e áreas protegidas.'
  where slug = 'wikiparques';
