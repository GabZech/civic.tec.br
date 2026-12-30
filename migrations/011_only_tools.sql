-- Decisions of the maintainer after the check of December 2026, and what was tested again on the 30th.
-- Only digital tools for the public stay, and no link leads to a story about a project.
alter table projects alter column url drop not null;
update projects set url = null where link_kind = 'none';

-- Organisations, tools for public managers, the site of a physical museum, and a page that repeated another.
delete from projects where slug in ('instituto-cidade-democratica', 'movimento-voto-consciente', 'mepa', 'coronacidades', 'museu-das-favelas', 'politicando-apuracao');

-- Replaced by the index of the same institute, which anyone can consult.
update projects set slug = 'idsc-br' where slug = 'cidades-sustentaveis';

update projects set url = null,
  link_kind = 'none',
  status = 'inactive',
  last_activity = '09/2018 (reportagem mostra o mapa em uso)',
  ending = 'O mapa saiu do ar. No endereço dele funciona hoje outro site, sem relação com o projeto.',
  maker = 'Think Olga',
  maker_type = 'Organização da sociedade civil'
  where slug = 'chega-de-fiu-fiu';

update projects set url = null,
  link_kind = 'none',
  status = 'inactive',
  last_activity = '02/2015 (reportagem sobre a ferramenta)',
  ending = 'O site saiu do ar. No endereço dele funciona hoje outro site, sem relação com o projeto.',
  maker = 'Estudantes e ex-alunos da UFSCar e da USP',
  maker_type = 'Grupo de estudantes que virou startup',
  maker_group = 'people',
  format = 'Site e aplicativo',
  formats = array['site', 'app']::text[],
  summary = 'Mostrava em um mapa problemas urbanos relatados por moradores, como buracos, entulho e falta de iluminação.'
  where slug = 'cidadera';

update projects set url = 'https://wikifavelas.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '09/12/2026 (novo verbete)',
  ending = ''
  where slug = 'dicionario-de-favelas-marielle-franco';

update projects set url = 'https://geosampa.prefeitura.sp.gov.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '14/12/2026 (inclusão de uma camada com os investimentos do Fundurb)',
  ending = ''
  where slug = 'geosampa';

update projects set url = 'https://idsc.cidadessustentaveis.org.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '2026 (edição de 2026 do índice)',
  ending = '',
  name = 'Índice de Desenvolvimento Sustentável das Cidades (IDSC-BR)',
  maker = 'Instituto Cidades Sustentáveis',
  format = 'Painel e mapa',
  formats = array['dashboard', 'map']::text[],
  summary = 'Dá uma nota a cada um dos 5.570 municípios em áreas como saúde, educação e saneamento, com ranking, mapa e evolução.'
  where slug = 'idsc-br';

update projects set url = 'https://monitorar.mma.gov.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '16/12/2026 (nova versão do aplicativo na loja da Apple)',
  ending = ''
  where slug = 'monitorar';

update projects set url = null,
  link_kind = 'none',
  status = 'inactive',
  last_activity = '05/2016 (reportagem mostra o mapa em uso)',
  ending = 'O mapa saiu do ar. No endereço dele funciona hoje outro site, sem relação com o projeto.',
  maker = 'Márcio Vicente e Filipe Norton',
  maker_type = 'Estudantes universitários',
  maker_group = 'people',
  summary = 'Mapa em que moradores registravam e viam os lugares onde aconteceram crimes.'
  where slug = 'onde-fui-roubado';

update projects set url = 'https://serenata.ai/',
  link_kind = 'site',
  status = 'inactive',
  last_activity = '31/01/2024 (atualização da apresentação do projeto)',
  ending = 'O Jarbas, onde se consultavam os gastos, saiu do ar. O site do projeto ainda abre, mas não recebe novidades desde 2024.',
  maker = 'Open Knowledge Brasil e voluntários',
  maker_type = 'Organização sem fins lucrativos',
  maker_group = 'organization'
  where slug = 'operacao-serenata-de-amor';

update projects set url = 'https://pauliceia.unifesp.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '01/12/2026 (mudança no código da plataforma)',
  ending = '',
  summary = 'Mapas de São Paulo entre 1870 e 1940, em que se buscam endereços antigos e se acrescentam novas informações.'
  where slug = 'pauliceia-2-0';

update projects set url = 'https://www.politicando.site/',
  link_kind = 'site',
  status = 'active',
  last_activity = '10/2026 (resultado final do 2º turno publicado)',
  ending = '',
  subcategories = array['affinity', 'candidates']::text[],
  format = 'Site',
  summary = 'Compara candidatos de 2026 por tema e mostra o resultado da eleição, com dados do TSE. Parte dos resultados exige conta.'
  where slug = 'politicando';

update projects set url = 'https://www3.santoandre.sp.gov.br/cultura/acervosculturais/santoandreevc/',
  link_kind = 'site',
  status = 'active',
  last_activity = '04/06/2025 (lista de notícias sobre o lançamento)',
  ending = ''
  where slug = 'santo-andre-e-voce';

update projects set url = 'https://appselva.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '07/12/2026 (versão 3.0.1 do aplicativo)',
  ending = '',
  maker = 'Programa EducAIR, da Universidade do Estado do Amazonas (UEA)'
  where slug = 'selva';

update projects set url = 'https://www.sibbr.gov.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '23/12/2026 (atualização de uma coleção de dados)',
  ending = '',
  summary = 'Reúne milhões de registros de plantas e animais do Brasil, vindos de museus, centros de pesquisa e ciência cidadã.'
  where slug = 'sibbr';

update projects set url = null,
  link_kind = 'none',
  status = 'inactive',
  last_activity = '11/2015 (primeiro relatório com as denúncias recebidas)',
  ending = 'O aplicativo saiu das lojas e não pode mais ser baixado.',
  place = 'Todo o Brasil',
  places = array['br']::text[]
  where slug = 'ta-faltando-agua';

update projects set url = null,
  link_kind = 'none',
  status = 'inactive',
  last_activity = '24/07/2026 (anúncio de exposição feita com o conteúdo da plataforma)',
  ending = 'A plataforma não abre: deu erro em todas as tentativas, em dois dias diferentes de dezembro de 2026.',
  maker = 'Circo Crescer e Viver',
  formats = array['map', 'archive', 'app']::text[],
  summary = 'Enciclopédia que reunia mapa, fotos e cerca de 300 verbetes sobre a história da Cidade Nova, no Rio, e arredores, desde 1811.'
  where slug = 'territorio-inventivo';

update projects set url = null,
  link_kind = 'none',
  status = 'inactive',
  last_activity = '09/06/2015 (palestra organizada pelo projeto)',
  ending = 'O site não abre: o servidor não respondeu em nenhuma tentativa, em dois dias diferentes de dezembro de 2026.',
  maker = '((o))eco',
  maker_type = 'Jornalismo ambiental',
  maker_group = 'press',
  summary = 'Enciclopédia colaborativa em que se escrevia e lia sobre parques e áreas protegidas.'
  where slug = 'wikiparques';
