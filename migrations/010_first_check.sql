-- Result of the check of December 2026, made by scripts/check-projects/to-sql.ts. The proof for each value is in checks/2026-12/.
-- cidades-sustentaveis is left out: replacing it with another project of the same institute waits for the maintainer.

update projects set url = 'https://play.google.com/store/apps/details?id=br.org.curitiba.ici.curitiba156',
  link_kind = 'site',
  status = 'active',
  last_activity = '20/10/2026 (atualização do aplicativo)',
  ending = '',
  name = 'Curitiba 156'
  where slug = '156-curitiba';

update projects set url = 'https://prefeitura.poa.br/smtc/aplicativo-156poa',
  link_kind = 'site',
  status = 'active',
  last_activity = '14/12/2026 (atualização do aplicativo na Google Play)',
  ending = ''
  where slug = '156-poa';

update projects set url = 'https://www.achadosepedidos.org.br/',
  link_kind = 'site',
  status = 'inactive',
  last_activity = '31/01/2026 (anúncio do encerramento da plataforma)',
  ending = 'A plataforma foi desativada em 31 de janeiro de 2026, e os pedidos não podem mais ser consultados.',
  summary = 'Reunia pedidos de informação feitos pela Lei de Acesso à Informação e suas respostas. Hoje o site só leva a relatórios e guias.',
  why_it_matters = 'Uma resposta dada a uma pessoa pode servir a muitas. O acervo evitava pedidos repetidos, e os guias ainda ensinam a cobrar respostas.'
  where slug = 'achados-e-pedidos';

update projects set url = 'https://www.agencialupa.org/',
  link_kind = 'site',
  status = 'active',
  last_activity = '28/12/2026 (reportagem sobre gastos de campanha com inteligência artificial)',
  ending = '',
  summary = 'Publica checagens de vídeos, mensagens e golpes que circulam nas redes, além de cursos e materiais de educação midiática.'
  where slug = 'agencia-lupa';

update projects set url = 'https://armazemmemoria.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '13/02/2025 (atualização da página de publicações)',
  ending = '',
  maker = 'Armazém Memória',
  maker_type = 'Iniciativa da sociedade civil',
  maker_group = 'organization',
  summary = 'Acervo com milhões de páginas digitalizadas sobre povos indígenas, ditadura, luta pela terra e outras lutas sociais.'
  where slug = 'armazem-memoria';

update projects set url = 'https://balneabilidade.inema.ba.gov.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '21/12/2026 (boletim novo)',
  ending = '',
  formats = array['site', 'map']::text[],
  format = 'Site e mapa'
  where slug = 'balneabilidade-inema';

update projects set url = 'https://bancadadasbigtechs.org/',
  link_kind = 'site',
  status = 'active',
  last_activity = '16/12/2026 (votos de dezembro e dos eleitos incluídos)',
  ending = '',
  maker = 'CTRL+Z',
  maker_type = 'Organização sem fins lucrativos',
  maker_group = 'organization',
  second_category = null,
  subcategories = array['politicians']::text[],
  summary = 'Mostra como deputados e senadores votaram e atuaram em projetos sobre redes sociais, inteligência artificial e data centers.',
  why_it_matters = 'Leis sobre a internet afetam a vida de todos. Ver o voto de cada parlamentar permite cobrá-lo. Confira também os critérios da pontuação.'
  where slug = 'bancada-das-big-techs';

update projects set url = 'https://banlegis-curitiba-2026.netlify.app/',
  link_kind = 'site',
  status = 'active',
  last_activity = '27/12/2026 (edição 12 publicada)',
  ending = '',
  maker = 'Thiago Perez Bernardes de Moraes',
  maker_type = 'Pessoa'
  where slug = 'banlegis-curitiba-capiban';

update projects set url = 'https://basedosdados.org/',
  link_kind = 'site',
  status = 'active',
  last_activity = '08/12/2026 (texto novo no blog)',
  ending = ''
  where slug = 'base-dos-dados';

update projects set url = 'https://biofaces.com/',
  link_kind = 'site',
  status = 'active',
  last_activity = 'Não encontrado',
  ending = '',
  maker = 'Leonardo Avelino Duarte',
  maker_type = 'Pessoa',
  maker_group = 'people'
  where slug = 'biofaces';

update projects set url = 'https://bloqueios.info/pt/linha-do-tempo/',
  link_kind = 'site',
  status = 'outdated',
  last_activity = '19/09/2024 (caso mais recente incluído)',
  ending = 'A linha do tempo não recebe casos novos desde setembro de 2024.'
  where slug = 'bloqueios-info';

update projects set url = 'https://www.boatos.org/',
  link_kind = 'site',
  status = 'active',
  last_activity = '27/12/2026 (checagem de um vídeo sobre a ceia de Natal)',
  ending = ''
  where slug = 'boatos-org';

update projects set url = 'https://bonde.org/',
  link_kind = 'site',
  status = 'active',
  last_activity = '16/12/2026 (atualização da página de cursos)',
  ending = '',
  maker = 'BONDE (antigo NOSSAS)',
  maker_type = 'Organização sem fins lucrativos',
  summary = 'Cursos de formação política por assinatura e campanhas abertas, como a petição por limites às apostas online.',
  why_it_matters = 'Quem quer mudar algo aprende com quem já fez campanhas e pode somar forças a uma que está em andamento.'
  where slug = 'bonde';

update projects set url = 'https://brasil.io/home/',
  link_kind = 'site',
  status = 'outdated',
  last_activity = '28/03/2022 (texto no blog sobre o fim do boletim da covid-19)',
  ending = 'As bases não são atualizadas desde março de 2022, e algumas são de 2018.',
  maker = 'Álvaro Justen e colaboradores',
  maker_type = 'Pessoa e comunidade',
  maker_group = 'people',
  summary = 'Reúne bases públicas para consultar com filtros, como gastos federais, sócios de empresas e eleições. As mais novas são de 2022.'
  where slug = 'brasil-io';

update projects set url = 'https://brasilparticipativo.presidencia.gov.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '03/12/2026 (consulta sobre o Plano Aeroviário Nacional)',
  ending = '',
  summary = 'Reúne consultas públicas do governo federal, em que qualquer pessoa pode opinar, propor ideias e votar.'
  where slug = 'brasil-participativo';

update projects set url = 'https://www.gov.br/mds/pt-br/privados/cadunico/app-cadunico',
  link_kind = 'site',
  status = 'active',
  last_activity = '15/12/2026 (versão 2.0.0 do aplicativo)',
  ending = ''
  where slug = 'cadastro-unico-app';

update projects set url = 'https://www.cataki.org/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '19/12/2026 (atualização do aplicativo na Google Play)',
  ending = '',
  maker = 'Pimp My Carroça',
  maker_type = 'Organização sem fins lucrativos'
  where slug = 'cataki';

update projects set url = 'https://www.change.org/pt-BR',
  link_kind = 'site',
  status = 'active',
  last_activity = 'Não encontrado',
  ending = ''
  where slug = 'change-org-brasil';

update projects set url = 'https://www.ihu.unisinos.br/noticias/530568-um-mapa-aponta-os-lugares-mais-perigosos-para-as-mulheres-no-brasil',
  link_kind = 'news',
  status = 'inactive',
  last_activity = '09/2018 (reportagem mostra o mapa em uso)',
  ending = 'O mapa saiu do ar, e o endereço original hoje mostra outro site.',
  maker = 'Think Olga',
  maker_type = 'Organização da sociedade civil'
  where slug = 'chega-de-fiu-fiu';

update projects set url = 'https://ciclomapa.app/',
  link_kind = 'site',
  status = 'active',
  last_activity = '26/12/2026 (mudança no código do projeto)',
  ending = '',
  maker = 'União de Ciclistas do Brasil e ITDP Brasil',
  maker_type = 'Organizações da sociedade civil',
  maker_group = 'organization',
  summary = 'Mapa de ciclovias, bicicletários e oficinas nas cidades do país, que também sugere rotas de bicicleta.'
  where slug = 'ciclomapa';

update projects set url = 'https://agencia.fapesp.br/aplicativo-ajuda-a-monitorar-problemas-urbanos/17905',
  link_kind = 'news',
  status = 'inactive',
  last_activity = '02/2015 (reportagem sobre a ferramenta)',
  ending = 'O endereço do projeto hoje abriga outro site, sem relação com ele.',
  maker = 'Estudantes e ex-alunos da UFSCar e da USP',
  maker_type = 'Grupo de estudantes que virou startup',
  maker_group = 'people',
  format = 'Site e aplicativo',
  formats = array['site', 'app']::text[],
  summary = 'Mostrava em um mapa problemas urbanos relatados por moradores, como buracos, entulho e falta de iluminação.'
  where slug = 'cidadera';

update projects set url = 'https://www.cittamobi.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '11/12/2026 (atualização do aplicativo na loja do Google)',
  ending = '',
  format = 'Aplicativo e site',
  formats = array['app', 'site']::text[]
  where slug = 'cittamobi';

update projects set url = 'https://www.colab.com.br/sou-cidadao/',
  link_kind = 'site',
  status = 'active',
  last_activity = '16/12/2026 (nova versão do aplicativo (7.9.10) na App Store)',
  ending = ''
  where slug = 'colab';

update projects set url = 'https://comovotam.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '26/12/2026 (texto de divulgação da própria equipe)',
  ending = '',
  summary = 'Mostra como deputados e senadores votaram e, em um quiz, quais deles votaram de modo mais próximo das suas respostas.'
  where slug = 'como-votam';

update projects set url = 'https://compararcandidatos.com.br/',
  link_kind = 'none',
  status = 'inactive',
  last_activity = '01/10/2026 (reportagem mostra o site em uso)',
  ending = 'O site ajudou a comparar candidatos nas eleições de 2026 e depois saiu do ar.'
  where slug = 'comparar-candidatos';

update projects set url = 'https://projetocomprova.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '06/11/2026 (fim da nona fase anual)',
  ending = '',
  maker = 'Abraji e veículos parceiros',
  formats = array['site', 'app']::text[],
  summary = 'Coalizão de redações que investiga conteúdos suspeitos sobre políticas públicas, eleições, saúde, clima e golpes virtuais.'
  where slug = 'comprova';

update projects set url = 'https://consultapopular.rs.gov.br/inicial',
  link_kind = 'site',
  status = 'active',
  last_activity = '12/2026 (valores de cada município publicados)',
  ending = ''
  where slug = 'consulta-popular-rs';

update projects set url = 'https://www.consumidor.gov.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '28/12/2026 (reclamações recebidas e publicadas no dia da checagem)',
  ending = '',
  maker = 'Senacon',
  maker_type = 'Governo federal'
  where slug = 'consumidor-gov-br';

update projects set url = 'https://cor.rio/',
  link_kind = 'site',
  status = 'active',
  last_activity = '28/12/2026 (aviso novo no site)',
  ending = '',
  second_category = 'care',
  subcategories = array['water', 'getting-around', 'report-problem']::text[]
  where slug = 'cor-rio';

update projects set url = 'https://coronacidades.org/',
  link_kind = 'site',
  status = 'outdated',
  last_activity = '05/08/2021 (notícia mais recente publicada no site)',
  ending = 'O site não recebe novidades desde agosto de 2021. Os guias ainda abrem, mas os painéis Farol Covid e Escola Segura não responderam.',
  maker = 'Impulso, Instituto Arapyaú e IEPS',
  maker_type = 'Organizações sem fins lucrativos',
  maker_group = 'organization'
  where slug = 'coronacidades';

update projects set url = 'https://covid19br.wcota.me/',
  link_kind = 'site',
  status = 'inactive',
  last_activity = '31/03/2023 (aviso de que os dados não seriam mais atualizados)',
  ending = 'Os dados pararam em março de 2023, quando o Ministério da Saúde mudou a forma de divulgá-los.',
  summary = 'Guarda a série de casos e mortes por covid-19 em cada município e estado, além da vacinação, até março de 2023.'
  where slug = 'covid-19-no-brasil-wcota';

update projects set url = 'https://crimebrasil.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '24/12/2026 (análise publicada na página de Porto Alegre)',
  ending = '',
  format = 'Site com indicadores',
  formats = array['site', 'dashboard']::text[],
  summary = 'Mostra registros de crimes por cidade e bairro, com dados oficiais, rankings e comparações. Relatórios por endereço são pagos.'
  where slug = 'crime-brasil';

update projects set url = 'https://cruzagrafos.abraji.org.br/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '2026 (reportagens feitas com a ferramenta)',
  ending = '',
  maker = 'Abraji e Brasil.IO',
  summary = 'Mostra em grafos os vínculos entre empresas, sócios, candidatos e multas ambientais. Só associados da Abraji podem usar.'
  where slug = 'cruzagrafos';

update projects set url = 'https://www.ctrlx.org.br/',
  link_kind = 'site',
  status = 'outdated',
  last_activity = '21/12/2023 (relatório sobre as eleições de 2022)',
  ending = 'Os processos vão só até 2023, e a última notícia do site é de dezembro daquele ano.',
  second_category = null,
  subcategories = array['politicians', 'research']::text[],
  summary = 'Reúne processos, registrados até 2023, que pedem para tirar conteúdos do ar ou miram jornalistas, com filtro por político.',
  why_it_matters = 'Pedidos para tirar conteúdo do ar podem limitar o que o público sabe. Reunir os processos mostra quem pede e com que argumento.'
  where slug = 'ctrl-x';

update projects set url = 'https://educacao.cemaden.gov.br/qr-code-do-aplicativo/',
  link_kind = 'site',
  status = 'active',
  last_activity = '03/12/2026 (atualização do aplicativo na loja do Google)',
  ending = '',
  maker = 'FGV, Cemaden e universidades de Glasgow, Warwick e Heidelberg',
  maker_type = 'Universidades e instituto público de pesquisa',
  format = 'Aplicativo e mapa',
  formats = array['app', 'map']::text[]
  where slug = 'dados-a-prova-d-agua';

update projects set url = 'https://dadosabertos.social/',
  link_kind = 'site',
  status = 'inactive',
  last_activity = '16/03/2026 (aviso de que o fórum passou a ser só para leitura)',
  ending = 'O responsável suspendeu novas mensagens e logins em março de 2026, por causa da lei que exige verificar a idade dos usuários.',
  summary = 'Fórum brasileiro sobre dados abertos. Dá para ler e pesquisar as conversas, mas não aceita novas mensagens desde março de 2026.',
  why_it_matters = 'As perguntas e os guias já publicados ajudam quem tenta encontrar ou usar dados públicos no Brasil.'
  where slug = 'dadosabertos-social';

update projects set url = 'https://dadosjusbr.org/',
  link_kind = 'site',
  status = 'active',
  last_activity = '23/10/2026 (nova coleta de contracheques)',
  ending = '',
  format = 'Site e base de dados',
  formats = array['site', 'data']::text[],
  summary = 'Permite consultar e baixar os salários e benefícios de juízes e membros do Ministério Público desde 2018.'
  where slug = 'dadosjusbr';

update projects set url = 'https://dataviva.info/',
  link_kind = 'site',
  status = 'active',
  last_activity = '28/12/2026 (atualização do site)',
  ending = ''
  where slug = 'dataviva';

update projects set url = 'https://deolhonosruralistas.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '19/12/2026 (novo vídeo no canal do observatório)',
  ending = '',
  summary = 'Observatório do agronegócio com reportagens, relatórios e vídeos.'
  where slug = 'de-olho-nos-ruralistas';

update projects set url = 'https://wikifavelas.com.br/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '09/12/2026 (novo verbete)',
  ending = ''
  where slug = 'dicionario-de-favelas-marielle-franco';

update projects set url = 'https://www.e-farsas.com/',
  link_kind = 'site',
  status = 'active',
  last_activity = '22/12/2026 (checagem publicada por Gilmar Lopes)',
  ending = ''
  where slug = 'e-farsas';

update projects set url = 'https://www.ecycle.com.br/postos/reciclagem',
  link_kind = 'site',
  status = 'active',
  last_activity = 'Não encontrado',
  ending = ''
  where slug = 'ecycle-postos';

update projects set url = 'https://eleicoes.dev/',
  link_kind = 'site',
  status = 'active',
  last_activity = '05/10/2026 (reportagem sobre o lançamento da plataforma, com o criador)',
  ending = '',
  maker = 'Pedro Stanzani',
  maker_group = 'people',
  summary = 'Oferece dados do TSE sobre candidatos, partidos e bens declarados para uso em programas e assistentes de IA. Exige criar uma conta.'
  where slug = 'eleicoes-dev';

update projects set url = 'https://ejparticipe.org/conversations/',
  link_kind = 'site',
  status = 'active',
  last_activity = '10/12/2026 (mudança no código do projeto)',
  ending = '',
  maker = 'Pencillabs e Instituto Cidade Democrática',
  maker_type = 'Empresa e organização sem fins lucrativos',
  maker_group = 'company',
  summary = 'Permite criar consultas em que cada pessoa vota nas opiniões das outras e mostra os grupos que pensam parecido. Exige conta.'
  where slug = 'empurrando-juntas';

update projects set url = 'https://falabr.cgu.gov.br/web/home',
  link_kind = 'site',
  status = 'active',
  last_activity = '30/06/2026 (pedidos de informação passam para o Informa.BR)',
  ending = 'Os pedidos de acesso à informação passaram para outra plataforma, o Informa.BR.',
  summary = 'Recebe denúncias, reclamações, sugestões e elogios sobre órgãos e serviços públicos.',
  why_it_matters = 'Quem usa um serviço público pode apontar o que não funciona. Um canal único atende vários órgãos e permite acompanhar a resposta.'
  where slug = 'fala-br';

update projects set url = 'https://www.aosfatos.org/fatima/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '22/12/2026 (nova sugestão de pergunta no chat)',
  ending = '',
  summary = 'Robô de conversa que responde se uma informação é verdadeira, com base nas checagens do Aos Fatos.'
  where slug = 'fatima';

update projects set url = 'https://fatocarimbado.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '21/12/2026 (inclusão das votações mais recentes do Congresso)',
  ending = '',
  maker = 'Gabriel Ecard',
  maker_type = 'Pessoa',
  maker_group = 'people',
  format = 'Site e aplicativo',
  formats = array['site', 'app']::text[]
  where slug = 'fato-carimbado';

update projects set url = 'https://www.justicaeleitoral.jus.br/fato-ou-boato/',
  link_kind = 'site',
  status = 'active',
  last_activity = '10/2026 (checagens publicadas sobre as eleições de 2026)',
  ending = '',
  subcategories = array['news', 'protection']::text[]
  where slug = 'fato-ou-boato';

update projects set url = 'https://g1.globo.com/fato-ou-fake/',
  link_kind = 'site',
  status = 'active',
  last_activity = '28/12/2026 (checagem publicada pela redação do g1)',
  ending = ''
  where slug = 'fato-ou-fake';

update projects set url = 'https://www.fiscalizaminas.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '25/09/2026 (conferência das emendas com os dados oficiais)',
  ending = 'A última conferência das emendas é de 25/09/2026, embora o site diga que ela é diária.',
  subcategories = array['city', 'money']::text[]
  where slug = 'fiscaliza-minas';

update projects set url = 'https://fogocruzado.org.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '18/12/2026 (balanço sobre Salvador e região divulgado à imprensa)',
  ending = '',
  second_category = 'care',
  subcategories = array['safety', 'risk-alerts']::text[]
  where slug = 'fogo-cruzado';

update projects set url = 'https://geosampa.prefeitura.sp.gov.br/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '14/12/2026 (inclusão de uma camada com os investimentos do Fundurb)',
  ending = ''
  where slug = 'geosampa';

update projects set url = 'https://www.gov.br/pt-br',
  link_kind = 'site',
  status = 'active',
  last_activity = '12/2026 (notícias novas em destaque na página inicial)',
  ending = '',
  summary = 'Reúne serviços públicos federais e estaduais, como tirar documentos, com busca por tema e por perfil.'
  where slug = 'gov-br';

update projects set url = 'https://guardioesdospolinizadores.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '05/2025 (mudança para a Universidade Federal de Sergipe)',
  ending = '',
  name = 'Guardiões dos Polinizadores',
  maker = 'Universidade Federal de Sergipe (UFS)',
  maker_type = 'Universidade',
  format = 'Site',
  formats = array['site']::text[],
  summary = 'Site para enviar fotos de abelhas e outros animais em plantas e consultar os registros, conferidos por especialistas.'
  where slug = 'guardioes-da-biodiversidade';

update projects set url = 'https://imneli.github.io/holofote/',
  link_kind = 'site',
  status = 'active',
  last_activity = '25/12/2026 (nova versão do programa)',
  ending = '',
  format = 'Site e código aberto',
  formats = array['site', 'data']::text[],
  summary = 'Mostra quantos contratos de cinco prefeituras merecem conferência, e por quê. Com o programa, dá para vigiar outras cidades.'
  where slug = 'holofote';

update projects set url = 'https://www.senado.leg.br/institucional/transparencia/itpl/',
  link_kind = 'site',
  status = 'active',
  last_activity = '27/05/2025 (nova versão da planilha para baixar)',
  ending = '',
  format = 'Manual e planilha',
  formats = array['site']::text[],
  maker = 'Senado Federal e Câmara dos Deputados',
  summary = 'Manual e planilha para avaliar a transparência do site de uma câmara, assembleia ou do Congresso.',
  why_it_matters = 'Com um roteiro pronto, um grupo de moradores pode checar o site da câmara da sua cidade e cobrar o que falta.'
  where slug = 'indice-de-transparencia-dos-portais-legislativos';

update projects set url = 'https://info.dengue.mat.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '21/12/2026 (novo cálculo dos alertas semanais)',
  ending = '',
  format = 'Painel, relatórios e base de dados',
  formats = array['dashboard', 'data']::text[],
  summary = 'Mostra o nível de alerta e os casos de dengue, chikungunya e zika em cada cidade, com relatórios semanais.'
  where slug = 'infodengue';

update projects set url = 'https://cidadedemocratica.org.br/',
  link_kind = 'organization',
  status = 'active',
  last_activity = '16/09/2026 (alteração em uma página do site)',
  ending = '',
  summary = 'Organização que ajuda governos e grupos a fazer consultas à população, com plataformas digitais e encontros.'
  where slug = 'instituto-cidade-democratica';

update projects set url = 'https://laudelina.com.br/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '20/04/2026 (atualização do aplicativo no Google Play)',
  ending = '',
  maker = 'Themis e Fenatrad'
  where slug = 'laudelina';

update projects set url = 'https://legisla.tech/',
  link_kind = 'site',
  status = 'active',
  last_activity = '08/12/2026 (atualização da lista de fontes monitoradas)',
  ending = '',
  format = 'Serviço de alertas com plano gratuito',
  summary = 'Envia relatórios por e-mail quando as palavras escolhidas aparecem em publicações oficiais ou na imprensa. Há plano gratuito.'
  where slug = 'legislatech';

update projects set url = 'https://www.lexml.gov.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '22/10/2026 (acervo com documento dessa data)',
  ending = '',
  summary = 'Busca leis, projetos de lei e decisões da Justiça em um só lugar.'
  where slug = 'lexml';

update projects set url = 'https://localpatas.com/',
  link_kind = 'site',
  status = 'active',
  last_activity = '02/12/2026 (reportagem de O Liberal com o criador sobre a plataforma)',
  ending = ''
  where slug = 'local-patas';

update projects set url = 'https://www.agencialupa.org/lupa-mundi/',
  link_kind = 'site',
  status = 'outdated',
  last_activity = '23/11/2023 (última alteração na página do mapa)',
  ending = 'As leis mostradas no mapa vão só até 2023.',
  summary = 'Mapa interativo das leis sobre desinformação em vários países, com informações reunidas até 2023.'
  where slug = 'lupa-mundi';

update projects set url = 'https://www.mapadadesigualdade.org.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '23/06/2026 (divulgação da edição 2026)',
  ending = '',
  maker = 'Rede Nossa São Paulo e Instituto Cidades Sustentáveis',
  format = 'Mapa e painel',
  formats = array['map', 'dashboard']::text[],
  summary = 'Compara os 96 distritos de São Paulo em temas como saúde, educação e moradia, com mapas, tabelas e um ranking geral.'
  where slug = 'mapa-da-desigualdade';

update projects set url = 'https://amaview.org/',
  link_kind = 'site',
  status = 'active',
  last_activity = '15/12/2026 (lançamento noticiado pela universidade)',
  ending = '',
  name = 'AmaView',
  place = 'Amazônia',
  places = array['region:Amazônia', 'state:Pará']::text[],
  summary = 'Mapa da Amazônia com queimadas, fumaça, chuva e nível dos rios. Também ajuda a denunciar focos de fogo ao MPF.'
  where slug = 'mapa-de-queimadas-da-ufopa';

update projects set url = 'https://www.mapadoacolhimento.org/',
  link_kind = 'site',
  status = 'active',
  last_activity = '19/11/2026 (mudança na página “Como atuamos”)',
  ending = 'O atendimento com voluntárias não aceita novos pedidos por enquanto. O mapa de serviços públicos continua funcionando.',
  maker = 'Mapa do Acolhimento',
  summary = 'Mapa de serviços públicos para mulheres que sofreram violência. O atendimento com voluntárias não aceita novos pedidos por enquanto.',
  why_it_matters = 'Quem sofre violência nem sempre sabe a que serviço recorrer. Reunir endereços e tipos de ajuda em um só lugar encurta esse caminho.'
  where slug = 'mapa-do-acolhimento';

update projects set url = 'https://www.mpdft.mp.br/portal/mapa-social-do-df',
  link_kind = 'site',
  status = 'active',
  last_activity = '10/12/2026 (atualização do painel de acolhimento)',
  ending = 'A atualização da fila do SUS está suspensa: os dados vão até 23/11/2026.',
  name = 'Mapa Social do DF',
  summary = 'Mostra em mapas e painéis dados de creches, fila do SUS, UPAs, acolhimento e assistência social no Distrito Federal.'
  where slug = 'mapas-sociais-do-df';

update projects set url = 'https://alerta.mapbiomas.org/',
  link_kind = 'site',
  status = 'active',
  last_activity = '19/12/2026 (publicação de 1.853 alertas validados)',
  ending = ''
  where slug = 'mapbiomas-alerta';

update projects set url = 'https://plataforma.mapbiomas.org/',
  link_kind = 'site',
  status = 'active',
  last_activity = '08/2026 (lançamento da Coleção 11 na plataforma)',
  ending = ''
  where slug = 'mapbiomas-plataforma';

update projects set url = 'https://memoriasdaditadura.org.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '17/11/2026 (atualização de um texto do site)',
  ending = '',
  maker = 'Instituto Vladimir Herzog',
  maker_type = 'Organização sem fins lucrativos',
  maker_group = 'organization',
  summary = 'Textos, documentos, fotos, vídeos e biografias sobre a ditadura militar no Brasil, com material de apoio para educadores.'
  where slug = 'memorias-da-ditadura';

update projects set url = 'https://mepaenergia.org/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '19/12/2026 (mudança no código do projeto)',
  ending = '',
  maker = 'Universidade de Brasília (UnB)'
  where slug = 'mepa';

update projects set url = 'https://merepresenta.org.br/',
  link_kind = 'site',
  status = 'outdated',
  last_activity = '2022 (busca de candidaturas das eleições de 2022)',
  ending = 'As candidaturas são das eleições de 2022; não há busca para as eleições de 2024 nem de 2026.',
  maker = 'MeRepresenta',
  maker_type = 'Organização da sociedade civil',
  maker_group = 'organization',
  format = 'Site com filtros',
  summary = 'Lista 33 candidaturas de 2022, com filtros por estado, partido, identidade e prioridades em direitos humanos.'
  where slug = 'merepresenta';

update projects set url = 'https://meumunicipio.org.br/',
  link_kind = 'site',
  status = 'outdated',
  last_activity = '01/2023 (mudança de responsável pelo portal)',
  ending = 'Os dados param em 2021.',
  maker = 'Bright Cities',
  maker_type = 'Empresa',
  maker_group = 'company',
  summary = 'Permite ver as receitas e despesas de um município, de 2013 a 2021, e compará-las com as de outros.'
  where slug = 'meu-municipio';

update projects set url = 'https://www.meurio.org.br/',
  link_kind = 'site',
  status = 'outdated',
  last_activity = '14/12/2026 (campanha por tarifa zero no Enem)',
  ending = 'O site não mostra campanhas novas desde 2020, mas a rede continua atuando na cidade.',
  summary = 'Rede que faz campanhas sobre o Rio de Janeiro. O site conta campanhas passadas e convida a receber alertas por WhatsApp.'
  where slug = 'meu-rio';

update projects set url = 'https://www.meuvoto.org.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '22/11/2026 (última sincronização com as fontes oficiais)',
  ending = '',
  maker = 'OurWorld Ltda',
  maker_type = 'Empresa',
  maker_group = 'company',
  summary = 'Reúne bens, financiamento e votações de candidatos de 2026, com dados do TSE até 9 de outubro. Não mostra quem foi eleito.'
  where slug = 'meuvoto';

update projects set url = 'https://monitor.semfake.org/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '14/10/2024 (artigo da equipe sobre a versão 2.0 do sistema)',
  ending = '',
  summary = 'Reúne os conteúdos mais compartilhados em grupos públicos de WhatsApp, para apoiar jornalistas e pesquisadores.'
  where slug = 'monitor-de-whatsapp';

update projects set url = 'https://monitorar.mma.gov.br/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '16/12/2026 (nova versão do aplicativo na loja da Apple)',
  ending = ''
  where slug = 'monitorar';

update projects set url = 'https://votoconsciente.org.br/',
  link_kind = 'organization',
  status = 'active',
  last_activity = '17/08/2026 (notícia sobre uma entrevista do Legis-Ativo-Educa)',
  ending = '',
  second_category = null,
  subcategories = array['how-elections-work']::text[],
  summary = 'Reúne livros e podcasts gratuitos de educação política, além de avaliações antigas de vereadores e deputados de São Paulo.',
  why_it_matters = 'Entender como funcionam o voto e o legislativo ajuda a escolher melhor e a cobrar quem foi eleito.'
  where slug = 'movimento-voto-consciente';

update projects set url = 'https://www.mudamos.org/',
  link_kind = 'site',
  status = 'inactive',
  last_activity = '2023 (anúncio da abertura do código e da suspensão do aplicativo)',
  ending = 'O aplicativo foi suspenso em setembro de 2023. O código continua aberto para quem quiser criar outra versão.',
  summary = 'Aplicativo que coletava assinaturas digitais para projetos de lei de iniciativa popular. O código continua aberto para novas versões.'
  where slug = 'mudamos';

update projects set url = 'https://museudapessoa.org/',
  link_kind = 'site',
  status = 'active',
  last_activity = '05/12/2026 (lançamento da exposição virtual Memória Pajubá)',
  ending = ''
  where slug = 'museu-da-pessoa';

update projects set url = 'https://www.museudasfavelas.org.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '19/12/2026 (atualização da programação de dezembro)',
  ending = '',
  summary = 'Site do museu no centro de São Paulo, com a programação, as exposições e publicações para baixar sobre favelas e periferias.'
  where slug = 'museu-das-favelas';

update projects set url = 'https://nohssomos.com.br/mapa-lgbti/',
  link_kind = 'site',
  status = 'inactive',
  last_activity = '04/09/2023 (último texto no blog da empresa)',
  ending = 'O mapa saiu do ar. O site da empresa continua aberto.',
  summary = 'Mostrava lugares acolhedores para a comunidade LGBTI+, avaliados por pessoas da própria comunidade.'
  where slug = 'nohs-somos';

update projects set url = 'https://observatorioprivacidade.com.br/',
  link_kind = 'site',
  status = 'outdated',
  last_activity = '13/10/2022 (publicação do último boletim)',
  ending = 'Os boletins param em outubro de 2022, e o banco de propostas aparece vazio.',
  summary = 'Reúne um estudo sobre propostas de privacidade e proteção de dados no Congresso, de 1980 a 2021, e boletins até 2022.',
  why_it_matters = 'Regras sobre dados pessoais afetam todo mundo, mas o debate é técnico. Conhecer o que já foi proposto ajuda a avaliar novas leis.'
  where slug = 'observatorio-privacidade';

update projects set url = 'https://acontecendoaqui.com.br/tech/site-colaborativo-onde-fui-roubado-mapeia-o-crime-nas-cidades-brasileiras/',
  link_kind = 'news',
  status = 'inactive',
  last_activity = '05/2016 (reportagem mostra o mapa em uso)',
  ending = 'O mapa de crimes saiu do ar, e o endereço original hoje mostra outro site.',
  maker = 'Márcio Vicente e Filipe Norton',
  maker_type = 'Estudantes universitários',
  maker_group = 'people',
  summary = 'Mapa em que moradores registravam e viam os lugares onde aconteceram crimes.'
  where slug = 'onde-fui-roubado';

update projects set url = 'https://www.openstreetmap.org.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '28/12/2026 (conversas no fórum da comunidade brasileira)',
  ending = ''
  where slug = 'openstreetmap-brasil';

update projects set url = 'https://serenata.ai/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '31/01/2024 (atualização da apresentação do projeto)',
  ending = 'O Jarbas, onde se consultam os gastos, não respondeu em 28/12/2026.',
  maker = 'Open Knowledge Brasil e voluntários',
  maker_type = 'Organização sem fins lucrativos',
  maker_group = 'organization'
  where slug = 'operacao-serenata-de-amor';

update projects set url = 'https://ops.org.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '18/11/2026 (nova importação dos gastos de parlamentares)',
  ending = 'Os gastos da Câmara vão até junho de 2026 e os do Senado, até julho.',
  maker = 'Instituto OPS',
  maker_type = 'Organização sem fins lucrativos',
  maker_group = 'organization',
  summary = 'Permite pesquisar os gastos da cota de deputados federais, estaduais e senadores, por político, partido ou fornecedor.'
  where slug = 'ops-operacao-politica-supervisionada';

update projects set url = 'https://opa.pi.gov.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '26/06/2026 (resultado da votação de 2026-2027)',
  ending = '',
  place = 'Teresina, Parnaíba, Picos, Piripiri e Floriano, PI',
  places = array['city:Teresina', 'city:Parnaíba', 'city:Picos', 'city:Piripiri', 'city:Floriano', 'state:Piauí']::text[],
  summary = 'Moradores de cinco cidades do Piauí votam em propostas de associações locais para receber parte do orçamento do estado.'
  where slug = 'orcamento-participativo-digital-do-piaui';

update projects set url = 'https://orcamentometro.agenciamural.org.br/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '09/09/2026 (reportagem da Agência Mural com dados da ferramenta)',
  ending = '',
  format = 'Site com mapa interativo',
  formats = array['site', 'map']::text[],
  summary = 'Mostra quanto do orçamento de São Paulo foi gasto em cada subprefeitura e secretaria. Dá para buscar por CEP e ver no mapa.'
  where slug = 'orcamentometro';

update projects set url = 'https://ondetemtiroteio.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '14/10/2026 (atualização do aplicativo na loja do Google)',
  ending = '',
  second_category = 'care',
  subcategories = array['safety', 'risk-alerts']::text[]
  where slug = 'ott-onde-tem-tiroteio';

update projects set url = 'https://www.paraquemdoar.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '01/12/2026 (novos artigos na seção Radar)',
  ending = '',
  summary = 'Reúne organizações sociais por causa e região para você escolher e doar. As doações são auditadas.'
  where slug = 'para-quem-doar';

update projects set url = 'https://participemais.prefeitura.sp.gov.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '17/11/2026 (nova consulta pública aberta)',
  ending = '',
  summary = 'Moradores de São Paulo opinam em consultas da prefeitura, enviam propostas para o orçamento da cidade e votam nas prioridades.'
  where slug = 'participe';

update projects set url = 'https://pataachada.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '27/12/2026 (nova versão do site)',
  ending = '',
  maker = 'Jovino Oliveira (IHIA)',
  maker_type = 'Pessoa',
  summary = 'Site para publicar e procurar animais perdidos, encontrados ou para adoção em todo o Brasil, com busca por foto.'
  where slug = 'pataachada';

update projects set url = 'https://pauliceia.unifesp.br/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '01/12/2026 (mudança no código da plataforma)',
  ending = '',
  summary = 'Mapas de São Paulo entre 1870 e 1940, em que se buscam endereços antigos e se acrescentam novas informações.'
  where slug = 'pauliceia-2-0';

update projects set url = 'https://pegabot.com.br/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '02/12/2025 (esquema da versão 2.0 publicado)',
  ending = '',
  summary = 'Estima a probabilidade de uma conta do X (antigo Twitter) ser um robô.'
  where slug = 'pegabot';

update projects set url = 'https://azmina.com.br/projetos/penhas/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '23/11/2026 (reportagem da AzMina que indica o aplicativo)',
  ending = '',
  summary = 'Aplicativo para mulheres em situação de violência avisarem pessoas de confiança, acharem serviços públicos e pedirem orientação.'
  where slug = 'penhas';

update projects set url = 'https://perfilpolitico.serenata.ai/',
  link_kind = 'site',
  status = 'inactive',
  last_activity = '26/09/2024 (arquivamento do código do site e da API pelos responsáveis)',
  ending = 'Os responsáveis arquivaram o código em setembro de 2024, e a lista de candidatos não carrega mais.',
  summary = 'Comparava a trajetória, o patrimônio e o perfil de candidaturas até as eleições de 2022.'
  where slug = 'perfil-politico';

update projects set url = 'https://juntas.geledes.org.br/juntas-app/',
  link_kind = 'site',
  status = 'inactive',
  last_activity = 'Não encontrado',
  ending = 'O aplicativo não está mais disponível no Google Play nem na App Store.',
  name = 'Juntas (PLP 2.0)',
  maker = 'Geledés e Themis',
  summary = 'Aplicativo em que mulheres em perigo avisavam até três pessoas de confiança. Não está mais nas lojas.'
  where slug = 'plp-2-0';

update projects set url = 'https://www.politicando.site/',
  link_kind = 'site',
  status = 'active',
  last_activity = '10/2026 (resultado final do 2º turno publicado)',
  ending = '',
  summary = 'Mostra os candidatos de 2026 e o resultado do 1º e do 2º turno, com dados do TSE. Parte dos resultados exige conta.'
  where slug = 'politicando-apuracao';

update projects set url = 'https://politicando.infinitybit.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '02/10/2026 (atualização da página de notícias e checagens)',
  ending = '',
  subcategories = array['affinity', 'candidates']::text[]
  where slug = 'politicando';

update projects set url = 'https://portaldatransparencia.gov.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '23/12/2026 (nova versão do portal)',
  ending = '',
  formats = array['site', 'data']::text[],
  summary = 'Consulta de gastos, contratos, benefícios, emendas e salários de servidores do governo federal, com dados para baixar.'
  where slug = 'portal-da-transparencia';

update projects set url = 'https://www12.senado.leg.br/ecidadania',
  link_kind = 'site',
  status = 'active',
  last_activity = '18/12/2026 (audiência pública com perguntas do público)',
  ending = ''
  where slug = 'portal-e-cidadania';

update projects set url = 'https://povodb.org/',
  link_kind = 'site',
  status = 'active',
  last_activity = '21/12/2026 (notícia sobre uma votação)',
  ending = '',
  maker = 'Waldir Bertazzi Junior'
  where slug = 'povodb';

update projects set url = 'https://praialimpa.net/',
  link_kind = 'site',
  status = 'active',
  last_activity = '25/12/2026 (atualização dos dados das praias)',
  ending = ''
  where slug = 'praialimpa-net';

update projects set url = 'https://qedu.org.br/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '07/08/2026 (inclusão dos dados do Ideb 2025)',
  ending = ''
  where slug = 'qedu';

update projects set url = 'https://queridodiario.org.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '24/12/2026 (coleta de novos diários)',
  ending = ''
  where slug = 'querido-diario';

update projects set url = 'https://play.google.com/store/apps/details?id=br.mp.mpap.radarambiental&hl=pt_BR',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '19/06/2026 (versão 3.1.5 do aplicativo, com correção de erros)',
  ending = '',
  place = 'Todo o Brasil',
  places = array['br']::text[],
  maker = 'CNMP e MPAP',
  summary = 'Aplicativo para denunciar crimes ambientais com localização e acompanhar o andamento da denúncia.'
  where slug = 'radar-ambiental';

update projects set url = 'https://www.aosfatos.org/radar/',
  link_kind = 'site',
  status = 'active',
  last_activity = '11/08/2026 (atualização de um dos temas acompanhados)',
  ending = '',
  summary = 'Mostra quanto conteúdo de baixa qualidade sobre política e eleições circula no WhatsApp, no Telegram e no YouTube.'
  where slug = 'radar-aos-fatos';

update projects set url = 'https://radarparlamentar.org/',
  link_kind = 'site',
  status = 'active',
  last_activity = '08/09/2026 (atualização dos dados)',
  ending = ''
  where slug = 'radar-parlamentar';

update projects set url = 'https://ranking.org.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '24/12/2026 (publicação de artigos)',
  ending = ''
  where slug = 'ranking-dos-politicos';

update projects set url = 'https://www.rotadareciclagem.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = 'Não encontrado',
  ending = '',
  summary = 'Mapa de cooperativas, comércios e pontos de entrega que recebem recicláveis, com busca por endereço.'
  where slug = 'rota-da-reciclagem';

update projects set url = 'https://www3.santoandre.sp.gov.br/cultura/acervosculturais/santoandreevc/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '31/05/2025 (lançamento do site)',
  ending = ''
  where slug = 'santo-andre-e-voce';

update projects set url = 'https://appselva.com.br/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '07/12/2026 (versão 3.0.1 do aplicativo)',
  ending = '',
  maker = 'Programa EducAIR, da Universidade do Estado do Amazonas (UEA)'
  where slug = 'selva';

update projects set url = 'https://www.sibbr.gov.br/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '23/12/2026 (atualização de uma coleção de dados)',
  ending = '',
  summary = 'Reúne milhões de registros de plantas e animais do Brasil, vindos de museus, centros de pesquisa e ciência cidadã.'
  where slug = 'sibbr';

update projects set url = 'https://www12.senado.leg.br/orcamento/sigabrasil',
  link_kind = 'site',
  status = 'active',
  last_activity = '27/07/2026 (atualização da plataforma de relatórios)',
  ending = '',
  formats = array['site', 'dashboard']::text[],
  summary = 'Painéis do Senado para pesquisar o orçamento federal por assunto, por emenda ou por quem recebeu o dinheiro.'
  where slug = 'siga-brasil';

update projects set url = 'https://sissgeo.fiocruz.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '24/12/2026 (versão 5.1.0 do aplicativo na App Store)',
  ending = '',
  format = 'Aplicativo e site',
  formats = array['app', 'site']::text[],
  summary = 'Aplicativo para registrar animais silvestres com foto e localização. Os registros ajudam na vigilância de doenças.'
  where slug = 'siss-geo';

update projects set url = 'https://idec.org.br/em-acao/em-foco/ta-faltando-agua-aplicativo-registra-casos-e-evidencia-crise-hidrica-em-sp',
  link_kind = 'news',
  status = 'inactive',
  last_activity = '11/2015 (primeiro relatório com as denúncias recebidas)',
  ending = 'O aplicativo não está mais disponível para baixar.',
  place = 'Todo o Brasil',
  places = array['br']::text[]
  where slug = 'ta-faltando-agua';

update projects set url = 'https://tainacan.org/',
  link_kind = 'site',
  status = 'active',
  last_activity = '15/12/2026 (nova versão do programa)',
  ending = ''
  where slug = 'tainacan';

update projects set url = 'https://www.taxeus.com.br/',
  link_kind = 'site',
  status = 'inactive',
  last_activity = '2025 (aviso de encerramento no site)',
  ending = 'Os responsáveis encerraram a plataforma após 14 anos no ar.',
  summary = 'Permitia criar, manter e consultar listas de espécies de cada lugar. Encerrada após 14 anos no ar.'
  where slug = 'taxeus';

update projects set url = 'https://temmeuvoto.org.br/',
  link_kind = 'site',
  status = 'inactive',
  last_activity = '30/09/2026 (nota oficial de suspensão da plataforma)',
  ending = 'A plataforma foi suspensa em 30 de setembro de 2026, porque poucas candidaturas participaram.'
  where slug = 'temmeuvoto';

update projects set url = 'https://circocrescereviver.org.br/territorio-inventivo/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '24/07/2026 (anúncio de exposição feita com o conteúdo da plataforma)',
  ending = '',
  maker = 'Circo Crescer e Viver',
  formats = array['map', 'archive', 'app']::text[],
  summary = 'Enciclopédia com mapa, fotos e cerca de 300 verbetes sobre a história da Cidade Nova, no Rio, e arredores, desde 1811.'
  where slug = 'territorio-inventivo';

update projects set url = 'https://todxs.org/',
  link_kind = 'organization',
  status = 'active',
  last_activity = '23/12/2026 (texto novo no blog)',
  ending = '',
  formats = array['site']::text[],
  format = 'Site',
  summary = 'Reúne guias, cartilhas e pesquisas sobre direitos, saúde e inclusão de pessoas LGBTI+.'
  where slug = 'todxs';

update projects set url = 'https://www.vakinha.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '28/12/2026 (publicação no blog)',
  ending = '',
  formats = array['site', 'app']::text[]
  where slug = 'vakinha';

update projects set url = 'https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras/vlibras',
  link_kind = 'site',
  status = 'active',
  last_activity = '08/2026 (atualização do aplicativo no Google Play e na App Store)',
  ending = '',
  maker = 'Governo Federal e UFPB'
  where slug = 'vlibras';

update projects set url = 'https://nova.voaa.me/',
  link_kind = 'site',
  status = 'outdated',
  last_activity = '21/08/2026 (lançamento da vaquinha mais recente)',
  ending = 'Em 28 de dezembro de 2026, não havia nenhuma vaquinha aberta para doação. As últimas foram encerradas em outubro.',
  summary = 'Vaquinhas escolhidas pela equipe, para causas como saúde e moradia. A Voaa afirma verificar cada história antes de publicar.'
  where slug = 'voaa';

update projects set url = 'https://votaai.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '08/2026 (enquete mais recente, sobre a eleição para presidente)',
  ending = '',
  format = 'Site de enquetes',
  formats = array['site']::text[],
  summary = 'Publica enquetes abertas sobre o BBB e a eleição para presidente, com resultado na hora. Não são pesquisas eleitorais.'
  where slug = 'votaai';

update projects set url = 'https://votae.org/',
  link_kind = 'site',
  status = 'active',
  last_activity = '27/10/2026 (atualização dos resultados do 2º turno)',
  ending = '',
  summary = 'Explica o que faz cada cargo e como nasce uma lei, e mostra os candidatos, os eleitos e os resultados das eleições de 2026.'
  where slug = 'votae';

update projects set url = 'https://www.votenaweb.com.br/',
  link_kind = 'none',
  status = 'inactive',
  last_activity = 'Não encontrado',
  ending = 'O projeto saiu do ar. No endereço dele funciona hoje um blog de notícias sem relação com o original.',
  maker = 'Webcitizen',
  maker_type = 'Empresa',
  summary = 'Apresentava projetos de lei em linguagem simples para debate e voto simbólico.'
  where slug = 'votenaweb';

update projects set url = 'https://votodeverdade.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '27/12/2026 (atualização diária do site)',
  ending = ''
  where slug = 'voto-de-verdade';

update projects set url = 'https://www.wikiaves.com.br/',
  link_kind = 'site',
  status = 'active',
  last_activity = '27/12/2026 (novas fotos enviadas pela comunidade)',
  ending = ''
  where slug = 'wikiaves';

update projects set url = 'https://pt.wikinews.org/wiki/P%C3%A1gina_principal',
  link_kind = 'site',
  status = 'inactive',
  last_activity = '04/05/2026 (encerramento do projeto pela Fundação Wikimedia)',
  ending = 'A Fundação Wikimedia encerrou o projeto em maio de 2026, e o acervo ficou só para consulta.',
  summary = 'Site em que voluntários escreviam e revisavam notícias livres. Hoje só dá para consultar o acervo.',
  why_it_matters = 'Qualquer pessoa podia escrever e revisar notícias. Era uma forma de participar da informação, e não só de consumi-la.'
  where slug = 'wikinoticias-em-portugues';

update projects set url = 'https://www.wikiparques.org/',
  link_kind = 'site',
  status = 'unverified',
  last_activity = '09/06/2015 (palestra organizada pelo projeto)',
  ending = '',
  maker = '((o))eco',
  maker_type = 'Jornalismo ambiental',
  maker_group = 'press'
  where slug = 'wikiparques';
