export interface Category {
  id: string;
  name: string;
  /** Ends the title "Encontre projetos que te ajudam a …" */
  verb: string;
}

/** In the order of the home page. Colours live in global.css, by data-category. */
export const categories: Category[] = [
  { id: 'politics', name: 'Acompanhar política e governo', verb: 'acompanhar' },
  { id: 'decisions', name: 'Participar de decisões', verb: 'participar' },
  { id: 'voting', name: 'Escolher em quem votar', verb: 'votar' },
  { id: 'fact-check', name: 'Verificar informações', verb: 'verificar' },
  { id: 'rights', name: 'Entender direitos e acessar serviços', verb: 'acessar' },
  { id: 'region', name: 'Monitorar sua região', verb: 'monitorar' },
  { id: 'care', name: 'Contribuir para o lugar onde vive', verb: 'contribuir' },
  { id: 'culture', name: 'Preservar cultura e história', verb: 'preservar' },
];

export const categoryName = (id: string) => categories.find(category => category.id === id)?.name ?? id;

export const statusName = { active: 'Ativo', unverified: 'Não verificado', inactive: 'Inativo' } as const;
