import { expect, test } from 'vitest';
import { locate, nearness } from '../../src/lib/nearby.ts';

const from = (country?: string, region?: string, city?: string) => locate(new Headers(Object.entries({
  'x-vercel-ip-country': country, 'x-vercel-ip-country-region': region, 'x-vercel-ip-city': city,
}).filter((entry): entry is [string, string] => entry[1] !== undefined)));

test('the location is the city and the state, and nothing else', () => {
  expect(from('BR', 'SP', 'S%C3%A3o%20Paulo')).toEqual({ city: 'São Paulo', state: 'São Paulo' });
  expect(from('BR', 'BA')).toEqual({ city: '', state: 'Bahia' });
});

test('without a usable location there is none', () => {
  expect(from()).toBeNull();
  expect(from('PT', '11', 'Lisbon')).toBeNull();
  expect(from('BR', 'XX', 'Lugar')).toBeNull();
  expect(from('BR', 'SP', '%E0%A4%A')).toEqual({ city: '', state: 'São Paulo' }); // broken encoding
});

test('the order is city, whole state, whole country and then other places', () => {
  const here = { city: 'Sao Paulo', state: 'São Paulo' }; // the provider may leave accents out
  expect([
    ['city:São Paulo', 'state:São Paulo'],
    ['state:São Paulo'],
    ['br'],
    ['city:Curitiba', 'state:Paraná'],
  ].map(places => nearness(places, here))).toEqual([0, 1, 2, 3]);
  // Another city's project is of no use here, even in the same state.
  expect(nearness(['city:Santo André', 'state:São Paulo'], here)).toBe(3);
  expect(nearness(['city:Santo André', 'state:São Paulo'], { city: '', state: 'São Paulo' })).toBe(3);
  // The state of São Paulo is not the city, and Rio de Janeiro has both too.
  expect(nearness(['state:São Paulo'], here)).toBe(1);
  expect(nearness(['state:Bahia', 'state:São Paulo'], here)).toBe(1);
});
