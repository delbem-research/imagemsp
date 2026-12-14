/**
 * @jest-environment node
 */
import { renderToStaticMarkup } from 'react-dom/server';

import { DecorativeHeroMap } from '@/components/decorative-hero-map/DecorativeHeroMap';
import { HERO_SAO_PAULO_DISTRICTS } from '@/components/decorative-hero-map/sp-district-map.generated';
import { geovisTokens } from '@/config/themeGeovis';

const BLUE = geovisTokens.core.dataviz.color.data.sequential
  .blue as readonly string[];

// The hero map is decoration: a choropleth that changes colour reads as data
// that is not there, so it paints one blue surface and never another palette.
describe('DecorativeHeroMap', () => {
  test.each([true, false])(
    'paints each district once, in the blue ramp (animated: %s)',
    (animated) => {
      const markup = renderToStaticMarkup(
        <DecorativeHeroMap animated={animated} />
      );
      const fills = [...markup.matchAll(/<path[^>]* fill="([^"]+)"/g)].map(
        (match) => {
          return match[1];
        }
      );

      expect(fills).toHaveLength(HERO_SAO_PAULO_DISTRICTS.length);
      for (const fill of fills) {
        expect(BLUE).toContain(fill);
      }
    }
  );
});
