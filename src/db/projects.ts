import { database } from './index.ts';

export interface Project {
  slug: string;
  name: string;
  /** Null when link_kind is none. */
  url: string | null;
  summary: string;
  why_it_matters: string;
  category: string;
  second_category: string | null;
  /** Identifiers from data/categories.ts */
  subcategories: string[];
  /** Where the address leads: the project or whoever runs it. None when the project has no address of its own any more. */
  link_kind: 'site' | 'organization' | 'none';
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
  /** What stopped, or why the project ended. */
  ending: string;
  /** Day of the last check, YYYY-MM-DD. */
  checked_on: string | null;
  has_icon: boolean;
}

const COLUMNS = 'slug, name, url, summary, why_it_matters, category, second_category, subcategories, link_kind, place, places, format, formats, maker, maker_type, maker_group, status, last_activity, ending, has_icon, to_char(checked_on, \'YYYY-MM-DD\') as checked_on';

export async function listProjects(): Promise<Project[]> {
  return (await database()).query<Project>(`select ${COLUMNS} from projects order by name`);
}

export async function findProject(slug: string): Promise<Project | undefined> {
  return (await (await database()).query<Project>(`select ${COLUMNS} from projects where slug = $1`, [slug]))[0];
}
