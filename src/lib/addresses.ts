import { categories, type Category } from '../data/categories.ts';

/** "Que candidato pensa como eu" → "que-candidato-pensa-como-eu" */
export const slugOf = (name: string) => name.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const categoryPath = (category: Category) => `/categorias/${slugOf(category.name)}`;

export const categoryAt = (slug: string | undefined) => categories.find(({ name }) => slugOf(name) === slug);
