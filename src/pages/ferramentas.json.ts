import type { APIRoute } from 'astro';
import { categories, categoryName, statusName } from '../data/categories.ts';
import { listProjects } from '../db/projects.ts';
import { siteUrl } from '../lib/access.ts';

/** The same information as the pages, for AI agents and other programs. */
export const GET: APIRoute = async () => {
  const address = siteUrl();
  const projects = (await listProjects()).map(project => ({
    nome: project.name,
    pagina: `${address}/ferramentas/${project.slug}`,
    site: project.url,
    resumo: project.summary,
    por_que_importa: project.why_it_matters,
    categoria: categoryName(project.category),
    segunda_categoria: project.second_category && categoryName(project.second_category),
    subcategorias: categories.flatMap(category => category.subcategories).filter(({ id }) => project.subcategories.includes(id)).map(({ name }) => name),
    lugar: project.place,
    quem_fez: project.maker,
    situacao: statusName[project.status],
    ultimo_sinal_de_atividade: project.last_activity,
    ultima_checagem: project.checked_on,
  }));
  return Response.json({ aviso: 'Versão inicial: as informações das ferramentas ainda serão revisadas.', ferramentas: projects });
};
