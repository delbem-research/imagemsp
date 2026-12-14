/**
 * @jest-environment node
 */
import { ELDERLY_DISTRIBUTION_HREF } from '@/app/(default)/_data/revealQuestions';
import { defaultSelection } from '@/app/(features)/mapas/_components/mapSelection';
import { mapUrlStateFromSearch } from '@/app/(features)/mapas/_components/mapUrlState';

// See mapUrlState.test.ts: `icons.ts` reaches an ESM-only package.
jest.mock('@/components/map/lib/icons', () => {
  return {
    ICONS: new Proxy(
      {},
      {
        get: (_, name) => {
          return String(name);
        },
      }
    ),
  };
});

// The card asks where older people live; the link must open the map on the
// 65+ as a share of every resident, whatever the map's defaults become.
test('"Onde vivem as pessoas idosas?" opens the 65+ share of the population', () => {
  const url = new URL(ELDERLY_DISTRIBUTION_HREF, 'https://example.org');
  const years = [2025];
  const fallback = {
    ...defaultSelection(years),
    category: '5year-65plus' as const,
    age: '75' as const,
  };

  const { selection } = mapUrlStateFromSearch({
    search: url.search,
    defaults: fallback,
    years,
  });

  expect(url.pathname).toBe('/mapas');
  expect(selection.category).toBe('cumulative-total');
  expect(selection.age).toBe('65');
});
