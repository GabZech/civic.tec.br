import { database } from './index.ts';

export interface Project {
  slug: string;
  name: string;
  url: string;
  summary: string;
  why_it_matters: string;
  category: string;
  theme: string;
  place: string;
  maker: string;
  status: 'active' | 'unverified' | 'inactive';
  last_activity: string;
  has_icon: boolean;
}

const COLUMNS = 'slug, name, url, summary, why_it_matters, category, theme, place, maker, status, last_activity, has_icon';

export async function listProjects(): Promise<Project[]> {
  return (await database()).query<Project>(`select ${COLUMNS} from projects order by name`);
}

export async function findProject(slug: string): Promise<Project | undefined> {
  return (await (await database()).query<Project>(`select ${COLUMNS} from projects where slug = $1`, [slug]))[0];
}
