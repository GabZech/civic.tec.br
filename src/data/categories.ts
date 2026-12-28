export interface Subcategory {
  /** Stored with each project, so it never changes. Unique across all categories. */
  id: string;
  name: string;
  /** What it covers, in a few words. */
  hint: string;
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

const KNOW = 'O que você quer saber?';
const DO = 'O que você quer fazer?';

/** In the order of the home page. Colours live in global.css, by data-category. */
export const categories: Category[] = [
  {
    id: 'politics', name: 'Acompanhar política e governo', verb: 'acompanhar', question: KNOW,
    subcategories: [
      { id: 'politicians', name: 'O que os políticos fazem', hint: 'Votos, presença e promessas' },
      { id: 'money', name: 'Para onde vai o dinheiro', hint: 'Gastos, salários e contratos' },
      { id: 'laws', name: 'O que muda nas leis', hint: 'Projetos de lei e leis em vigor' },
      { id: 'city', name: 'O que acontece na minha cidade', hint: 'Prefeitura, câmara e diário oficial' },
      { id: 'services', name: 'Como andam saúde, educação e ambiente', hint: 'Dados sobre a vida no país' },
      { id: 'research', name: 'Investigar por conta própria', hint: 'Dados abertos e pedidos de informação' },
    ],
  },
  {
    id: 'decisions', name: 'Participar de decisões', verb: 'participar', question: DO,
    subcategories: [
      { id: 'law-proposals', name: 'Opinar sobre leis e propor novas', hint: 'Projetos de lei e iniciativa popular' },
      { id: 'budget', name: 'Decidir como gastar o dinheiro público', hint: 'Orçamento participativo' },
      { id: 'consultations', name: 'Responder a consultas do governo', hint: 'Planos e políticas públicas' },
      { id: 'campaigns', name: 'Apoiar ou criar uma campanha', hint: 'Abaixo-assinados e mobilização' },
      { id: 'contact-officials', name: 'Falar com quem governa', hint: 'Ouvidorias e avaliações' },
      { id: 'community', name: 'Ouvir a minha comunidade', hint: 'Ferramentas para fazer uma consulta' },
    ],
  },
  {
    id: 'voting', name: 'Escolher em quem votar', verb: 'votar', question: KNOW,
    subcategories: [
      { id: 'affinity', name: 'Que candidato pensa como eu', hint: 'Questionários de afinidade' },
      { id: 'candidates', name: 'Quem são os candidatos', hint: 'Histórico, bens e propostas' },
      { id: 'funding', name: 'Quem financia cada candidato', hint: 'Doações e gastos de campanha' },
      { id: 'track-record', name: 'O que já fez quem tenta se reeleger', hint: 'Votos, gastos e atuação' },
      { id: 'how-elections-work', name: 'Como funciona a eleição', hint: 'Cargos e regras' },
    ],
  },
  {
    id: 'fact-check', name: 'Verificar informações', verb: 'verificar', question: KNOW,
    subcategories: [
      { id: 'news', name: 'Se uma notícia é verdade', hint: 'Checagens e robôs que respondem' },
      { id: 'election-claims', name: 'Se o que dizem da eleição é verdade', hint: 'Urnas, candidatos e votação' },
      { id: 'authenticity', name: 'Se uma conta, foto ou vídeo é real', hint: 'Robôs, montagens e IA' },
      { id: 'circulating', name: 'O que está circulando nas redes', hint: 'Conteúdos mais compartilhados' },
      { id: 'protection', name: 'Como se proteger da desinformação', hint: 'Educação e leis' },
    ],
  },
  {
    id: 'rights', name: 'Entender direitos e acessar serviços', verb: 'acessar', question: 'Do que você precisa?',
    subcategories: [
      { id: 'violence', name: 'Buscar ajuda contra a violência', hint: 'Apoio jurídico e psicológico' },
      { id: 'my-rights', name: 'Saber quais são os meus direitos', hint: 'Trabalho, leis e internet' },
      { id: 'public-services', name: 'Usar um serviço do governo', hint: 'Documentos, benefícios e prefeitura' },
      { id: 'complaints', name: 'Reclamar ou pedir uma informação', hint: 'Empresas e órgãos públicos' },
      { id: 'nearby', name: 'Encontrar um serviço perto de mim', hint: 'Saúde, escola, ônibus e reciclagem' },
      { id: 'accessibility', name: 'Encontrar acessibilidade e acolhimento', hint: 'Libras e comunidade LGBTI+' },
    ],
  },
  {
    id: 'region', name: 'Monitorar sua região', verb: 'monitorar', question: KNOW,
    subcategories: [
      { id: 'safety', name: 'Se a região é segura', hint: 'Tiroteios, roubos e assédio' },
      { id: 'water', name: 'Se vai alagar ou faltar água', hint: 'Chuva, rios e abastecimento' },
      { id: 'air-forests', name: 'Como estão o ar e as florestas', hint: 'Fumaça, queimadas e desmatamento' },
      { id: 'health', name: 'O que pode afetar a minha saúde', hint: 'Dengue, praias e poluição' },
      { id: 'getting-around', name: 'Como me locomover', hint: 'Ônibus, bicicleta e trânsito' },
      { id: 'neighbourhood', name: 'Como é a vida no meu bairro', hint: 'Território e desigualdade' },
    ],
  },
  {
    id: 'care', name: 'Contribuir para o lugar onde vive', verb: 'contribuir', question: DO,
    subcategories: [
      { id: 'report-problem', name: 'Avisar de um problema na rua', hint: 'Buracos, iluminação e água' },
      { id: 'risk-alerts', name: 'Alertar sobre um risco', hint: 'Crimes, assédio, queimadas e enchentes' },
      { id: 'recycling', name: 'Reciclar e descartar', hint: 'Pontos de coleta e catadores' },
      { id: 'nature', name: 'Registrar plantas e animais', hint: 'Fotos e sons para a ciência' },
      { id: 'help', name: 'Ajudar pessoas e animais', hint: 'Doações, adoção e animais perdidos' },
      { id: 'city-map', name: 'Completar o mapa da cidade', hint: 'Ruas, ciclovias e lugares acolhedores' },
    ],
  },
  {
    id: 'culture', name: 'Preservar cultura e história', verb: 'preservar', question: 'O que você quer explorar?',
    subcategories: [
      { id: 'city-history', name: 'A história da minha cidade', hint: 'Bairros, ruas e memórias locais' },
      { id: 'life-stories', name: 'Histórias de vida', hint: 'Relatos de pessoas comuns' },
      { id: 'dictatorship', name: 'Ditadura e lutas sociais', hint: 'Documentos e testemunhos' },
      { id: 'peripheries', name: 'Favelas, periferias e povos indígenas', hint: 'Saberes e memória' },
      { id: 'parks', name: 'Natureza e parques', hint: 'Aves e áreas protegidas' },
      { id: 'keep-memory', name: 'Guardar uma memória', hint: 'Enviar um relato ou montar um acervo' },
    ],
  },
];

export const categoryName = (id: string) => categories.find(category => category.id === id)?.name ?? id;

export const statusName = { active: 'Ativo', unverified: 'Não verificado', inactive: 'Inativo' } as const;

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
