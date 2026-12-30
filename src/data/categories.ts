export interface Subcategory {
  /** Stored with each project, so it never changes. Unique across all categories. */
  id: string;
  name: string;
  /** What it covers, in a few words. */
  hint: string;
  /** Words people may type for it. They must hold for every project in it, and are never shown. */
  search: string;
}

export interface Category {
  id: string;
  name: string;
  /** Ends the title "Encontre projetos que te ajudam a …" */
  verb: string;
  /** Asked above the subcategories, which answer it. */
  question: string;
  subcategories: Subcategory[];
}

/** In the order of the home page. Colours live in global.css, by data-category. */
export const categories: Category[] = [
  {
    id: 'politics', name: 'Acompanhar política e governo', verb: 'acompanhar', question: 'O que você quer acompanhar?',
    subcategories: [
      { id: 'politicians', name: 'O que os políticos fazem', hint: 'Votos, presença e promessas',
        search: 'político parlamentar deputado senador vereador congresso câmara senado votação mandato' },
      { id: 'money', name: 'Para onde vai o dinheiro', hint: 'Gastos, salários e contratos',
        search: 'dinheiro público gasto despesa orçamento verba transparência corrupção fiscalizar imposto' },
      { id: 'laws', name: 'O que muda nas leis', hint: 'Projetos de lei e leis em vigor',
        search: 'lei legislação legislativo projeto de lei congresso' },
      { id: 'city', name: 'O que acontece na minha cidade', hint: 'Prefeitura, câmara e diário oficial',
        search: 'cidade município prefeitura prefeito vereador câmara municipal' },
      { id: 'services', name: 'Como andam saúde, educação e ambiente', hint: 'Dados sobre a vida no país',
        search: 'dados indicadores estatísticas' },
      { id: 'research', name: 'Investigar por conta própria', hint: 'Dados abertos e pedidos de informação',
        search: 'dados abertos investigação jornalismo pesquisa transparência LAI' },
    ],
  },
  {
    id: 'decisions', name: 'Participar de decisões', verb: 'participar', question: 'Como você quer participar?',
    subcategories: [
      { id: 'consultations', name: 'Opinar sobre leis e planos do governo', hint: 'Projetos de lei e consultas públicas',
        search: 'consulta pública participação opinar proposta democracia' },
      { id: 'budget', name: 'Decidir como gastar o dinheiro público', hint: 'Orçamento participativo',
        search: 'orçamento participativo participação votar proposta' },
      { id: 'campaigns', name: 'Apoiar ou criar uma campanha', hint: 'Abaixo-assinados e leis de iniciativa popular',
        search: 'petição abaixo-assinado mobilização ativismo campanha assinatura' },
      { id: 'community', name: 'Ouvir a minha comunidade', hint: 'Ferramentas para fazer uma consulta',
        search: 'consulta participação debate opinião enquete' },
    ],
  },
  {
    id: 'voting', name: 'Escolher em quem votar', verb: 'votar', question: 'O que você quer saber antes de votar?',
    subcategories: [
      { id: 'candidates', name: 'Quem são os candidatos', hint: 'Histórico, bens e propostas',
        search: 'candidato eleição política voto TSE' },
      { id: 'affinity', name: 'Que candidato pensa como eu', hint: 'Questionários de afinidade',
        search: 'candidato eleição voto afinidade quiz questionário teste' },
      { id: 'funding', name: 'Quem financia cada candidato', hint: 'Doações e gastos de campanha',
        search: 'candidato eleição campanha doação financiamento dinheiro' },
      { id: 'track-record', name: 'O que já fez quem tenta se reeleger', hint: 'Votos, gastos e atuação',
        search: 'candidato eleição reeleição político histórico' },
      { id: 'how-elections-work', name: 'Como funciona a eleição', hint: 'Cargos e regras',
        search: 'eleição voto urna cargo regras democracia' },
    ],
  },
  {
    id: 'fact-check', name: 'Verificar informações', verb: 'verificar', question: 'O que você quer verificar?',
    subcategories: [
      { id: 'news', name: 'Se uma informação ou notícia é verdade', hint: 'Checagens, inclusive sobre eleições',
        search: 'fake news notícia falsa mentira boato checagem desinformação fato verdade' },
      { id: 'circulating', name: 'O que está circulando nas redes', hint: 'Conteúdos mais compartilhados e robôs',
        search: 'fake news desinformação redes sociais WhatsApp robô' },
      { id: 'protection', name: 'Como se proteger da desinformação', hint: 'Educação e leis',
        search: 'fake news desinformação educação midiática golpe' },
    ],
  },
  {
    id: 'rights', name: 'Entender direitos e buscar ajuda', verb: 'entender', question: 'Do que você precisa?',
    subcategories: [
      { id: 'violence', name: 'Buscar ajuda contra a violência', hint: 'Apoio jurídico e psicológico',
        search: 'violência doméstica contra a mulher feminismo agressão assédio ajuda Maria da Penha' },
      { id: 'my-rights', name: 'Saber quais são os meus direitos', hint: 'Trabalho, leis e internet',
        search: 'direitos cidadania justiça advogado' },
      { id: 'public-services', name: 'Usar um serviço do governo', hint: 'Documentos, benefícios e prefeitura',
        search: 'serviço público governo atendimento documento' },
      { id: 'complaints', name: 'Reclamar ou pedir uma informação', hint: 'Empresas e órgãos públicos',
        search: 'reclamação denúncia ouvidoria informação LAI' },
      { id: 'accessibility', name: 'Encontrar acessibilidade e acolhimento', hint: 'Libras e comunidade LGBTI+',
        search: 'acessibilidade inclusão diversidade' },
    ],
  },
  {
    id: 'region', name: 'Conhecer e monitorar sua região', verb: 'monitorar', question: 'O que você quer saber sobre a sua região?',
    subcategories: [
      { id: 'safety', name: 'Se a região é segura', hint: 'Tiroteios, roubos e assédio',
        search: 'segurança pública crime violência polícia perigo' },
      { id: 'water', name: 'Se vai alagar ou faltar água', hint: 'Chuva, rios e abastecimento',
        search: 'água chuva enchente alagamento inundação rio clima' },
      { id: 'air-forests', name: 'Como estão o ar e as florestas', hint: 'Fumaça, queimadas e desmatamento',
        search: 'meio ambiente proteção ambiental natureza floresta clima ecologia sustentabilidade' },
      { id: 'health', name: 'O que pode afetar a minha saúde', hint: 'Dengue, praias e poluição',
        search: 'saúde saúde pública' },
      { id: 'getting-around', name: 'Como me locomover', hint: 'Ônibus, bicicleta e trânsito',
        search: 'transporte público mobilidade urbana trânsito locomoção deslocamento ônibus metrô trem' },
      { id: 'nearby', name: 'O que existe perto de mim', hint: 'Escolas, saúde, reciclagem e dados do bairro',
        search: 'bairro região perto mapa' },
    ],
  },
  {
    id: 'care', name: 'Contribuir para o lugar onde vive', verb: 'contribuir', question: 'Como você quer contribuir?',
    subcategories: [
      { id: 'report-problem', name: 'Avisar de um problema na rua', hint: 'Buracos, iluminação e água',
        search: 'problema urbano zeladoria rua buraco iluminação prefeitura' },
      { id: 'risk-alerts', name: 'Alertar sobre um risco', hint: 'Crimes, assédio, queimadas e enchentes',
        search: 'alerta risco denúncia perigo' },
      { id: 'nature', name: 'Registrar plantas e animais', hint: 'Fotos e sons para a ciência',
        search: 'natureza animais plantas biodiversidade fauna flora espécies ciência cidadã meio ambiente' },
      { id: 'help', name: 'Ajudar pessoas e animais', hint: 'Doações, adoção e animais perdidos',
        search: 'solidariedade ajuda doação voluntariado caridade' },
      { id: 'city-map', name: 'Completar o mapa da cidade', hint: 'Ruas, ciclovias e lugares acolhedores',
        search: 'mapa colaborativo cartografia cidade ruas' },
    ],
  },
  {
    id: 'culture', name: 'Preservar cultura e história', verb: 'preservar', question: 'O que você quer explorar?',
    subcategories: [
      { id: 'city-history', name: 'A história da minha cidade', hint: 'Bairros, ruas e memórias locais',
        search: 'história memória bairro cidade patrimônio' },
      { id: 'life-stories', name: 'Histórias de vida', hint: 'Relatos de pessoas comuns',
        search: 'história memória relato biografia depoimento' },
      { id: 'dictatorship', name: 'Ditadura e lutas sociais', hint: 'Documentos e testemunhos',
        search: 'ditadura militar história memória direitos humanos golpe de 1964' },
      { id: 'peripheries', name: 'Favelas, periferias e povos indígenas', hint: 'Saberes e memória',
        search: 'favela periferia história memória cultura' },
      { id: 'parks', name: 'Natureza e parques', hint: 'Aves e áreas protegidas',
        search: 'natureza parque área protegida unidade de conservação aves turismo meio ambiente' },
      { id: 'keep-memory', name: 'Guardar uma memória', hint: 'Enviar um relato ou montar um acervo',
        search: 'memória acervo arquivo museu patrimônio cultura' },
    ],
  },
];

export const categoryName = (id: string) => categories.find(category => category.id === id)?.name ?? id;

/** In the order of the lists. */
export const statusName = { active: 'Ativa', outdated: 'Desatualizada', unverified: 'Não verificada', inactive: 'Inativa' } as const;

/** Groups of the filters, in the order they are listed. */
export const formatName = {
  site: 'Site ou plataforma',
  app: 'Aplicativo',
  map: 'Mapa',
  dashboard: 'Painel ou indicadores',
  data: 'Dados ou código aberto',
  bot: 'Robô',
  archive: 'Acervo ou wiki',
  community: 'Rede social ou fórum',
} as const;

export const makerName = {
  people: 'Pessoas e comunidades',
  organization: 'Organizações sociais',
  press: 'Imprensa',
  company: 'Empresas',
  university: 'Universidades e pesquisa',
  government: 'Poder público',
  unknown: 'Autoria a conferir',
} as const;
