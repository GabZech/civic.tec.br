/** What agents write down about one project. The status is not here: decide.ts works it out. */
export interface Proof {
  url: string;
  /** What was seen there, in a few words or as a short quote. */
  seen: string;
}

/** How fast the content a visitor comes for gets old. */
export const RHYTHMS = {
  live: 'alerts, weather, transport, air: useless within weeks',
  regular: 'news, fact checks, laws, spending: new content through the year',
  community: 'what visitors send, such as reports, petitions or sightings',
  yearly: 'official figures published once a year or less',
  election: 'tied to an election',
  timeless: 'archives, guides, tools and services that do not depend on dated content',
} as const;

export interface CheckRecord {
  slug: string;
  /** YYYY-MM-DD */
  checked: string;
  identity: {
    /** Whether the address on the map leads to the project itself. */
    answer: 'yes' | 'no' | 'unknown';
    /** The best address known now, even when it is the same. */
    url: string;
    link_kind: 'site' | 'organization' | 'none';
    proof: Proof[];
  };
  works: {
    answer: 'yes' | 'no' | 'unknown';
    /** What was tried. */
    tried: string;
    /**
     * Only when the answer is no. permanent: independent proof that it is gone, such as an address that no longer
     * exists, another site in its place, or an app removed from the store. repeated: it failed on two different days or
     * more, and the failure is of its own server, not a block. temporary: it failed on one day only.
     */
    failure: 'permanent' | 'repeated' | 'temporary' | null;
    proof: Proof[];
  };
  freshness: {
    rhythm: keyof typeof RHYTHMS;
    /** Newest date in the content: YYYY, YYYY-MM or YYYY-MM-DD. For an election, its year. Null when not found. */
    until: string | null;
    proof: Proof[];
  };
  care: {
    /** Newest sign of work by its makers, and what it was: a short phrase in Portuguese, for the project's page. */
    last_sign: string | null;
    what: string;
    /** The makers said it ended, or suspended it. */
    ended: boolean;
    proof: Proof[];
  };
  belongs: {
    answer: 'yes' | 'no' | 'doubt';
    /** In Portuguese. Empty when yes. */
    reason: string;
    /** Slug of the project it repeats. */
    repeats: string | null;
  };
  /** New values for columns of the projects table, only for what changes. */
  changes: Partial<Record<'name' | 'category' | 'second_category' | 'subcategories' | 'place' | 'places' | 'format' | 'formats'
    | 'maker' | 'maker_type' | 'maker_group', { value: string | string[] | null; why: string; proof: Proof[] }>>;
  /** Null keeps the current text. */
  texts: {
    summary: { value: string; why: string } | null;
    why_it_matters: { value: string; why: string } | null;
  };
  /** In Portuguese, shown on the project's page: what stopped, in one short sentence. Required when outdated or inactive. */
  notice: string;
  /** One plain question in Portuguese that only a person can settle. */
  for_maintainer: string | null;
  challenge: { agrees: boolean; corrections: string[] } | null;
}
