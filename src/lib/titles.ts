/** Shared by the server, which writes them first, and the browser, which changes them. */
export const WHOLE_CATEGORY = 'Tudo desta categoria';

export const searchTitle = (query?: string) => `Busca${query ? ` por “${query}”` : ''}: civic.tec.br`;

export const pageTitle = (category?: string, subcategory?: string) =>
  category ? `${subcategory ? `${subcategory} | ` : ''}${category}: civic.tec.br` : 'civic.tec.br: mapa da tecnologia cívica no Brasil';
