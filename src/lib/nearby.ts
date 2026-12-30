/** Where a visit seems to come from. */
export interface Location {
  /** Empty when not known. */
  city: string;
  state: string;
}

export const STATES: Record<string, string> = {
  AC: 'Acre', AL: 'Alagoas', AP: 'Amapá', AM: 'Amazonas', BA: 'Bahia', CE: 'Ceará', DF: 'Distrito Federal', ES: 'Espírito Santo',
  GO: 'Goiás', MA: 'Maranhão', MT: 'Mato Grosso', MS: 'Mato Grosso do Sul', MG: 'Minas Gerais', PA: 'Pará', PB: 'Paraíba',
  PR: 'Paraná', PE: 'Pernambuco', PI: 'Piauí', RJ: 'Rio de Janeiro', RN: 'Rio Grande do Norte', RS: 'Rio Grande do Sul',
  RO: 'Rondônia', RR: 'Roraima', SC: 'Santa Catarina', SP: 'São Paulo', SE: 'Sergipe', TO: 'Tocantins',
};

/** Vercel estimates it from the connection and adds it to each request. Nothing here is stored or passed on. */
export function locate(headers: Headers): Location | null {
  const state = STATES[headers.get('x-vercel-ip-country-region') ?? ''];
  if (headers.get('x-vercel-ip-country') !== 'BR' || !state) return null;
  let city = '';
  try {
    city = decodeURIComponent(headers.get('x-vercel-ip-city') ?? '');
  } catch { /* the state is enough */ }
  return { city, state };
}

export const plain = (name: string) => name.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

/** 0 for the same city, 1 for the whole of the same state, 2 for the whole country and 3 for other places, such as another city of the state. */
export function nearness(places: string[], here: Location): number {
  const has = (kind: string, name: string) => name !== '' && places.some(place => plain(place) === plain(`${kind}:${name}`));
  if (has('city', here.city)) return 0;
  const isLocal = places.some(place => place.startsWith('city:')); // its state is listed too, only for the filter
  if (!isLocal && has('state', here.state)) return 1;
  return places.includes('br') ? 2 : 3;
}
