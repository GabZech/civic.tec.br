import { database } from './index.ts';

export interface Project {
  slug: string;
  name: string;
  url: string;
  summary: string;
  why_it_matters: string;
  category: string;
  second_category: string | null;
  /** Identifiers from data/categories.ts */
  subcategories: string[];
  /** Where the address leads: the project, whoever runs it, a story about it, or nowhere useful any more. */
  link_kind: 'site' | 'organization' | 'news' | 'none';
  place: string;
  /** For the filter: 'br', or 'city:…', 'state:…' and 'region:…' */
  places: string[];
  /** In the project's own words, while formats holds the groups of the filter. */
  format: string;
  formats: string[];
  maker: string;
  maker_type: string;
  maker_group: string;
  status: 'active' | 'outdated' | 'unverified' | 'inactive';
  last_activity: string;
  /** What stopped in an outdated project, or why an inactive one ended. */
  ending: string;
  has_icon: boolean;
}

const COLUMNS = 'slug, name, url, summary, why_it_matters, category, second_category, subcategories, link_kind, place, places, format, formats, maker, maker_type, maker_group, status, last_activity, ending, has_icon';

export async function listProjects(): Promise<Project[]> {
  return (await database()).query<Project>(`select ${COLUMNS} from projects order by name`);
}

export async function findProject(slug: string): Promise<Project | undefined> {
  return (await (await database()).query<Project>(`select ${COLUMNS} from projects where slug = $1`, [slug]))[0];
}
