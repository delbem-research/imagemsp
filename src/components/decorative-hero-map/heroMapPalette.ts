// Exception: imports directly from `themeGeovis.ts` instead of going through `theme.ts`.
// This is acceptable only because DecorativeHeroMap is a purely decorative SVG on the
// homepage hero — it consumes raw hex arrays for SVG `fill` attributes, not Chakra tokens.
// Do not replicate this import pattern elsewhere in the app.
import { geovisTokens } from '../../config/themeGeovis';

/**
 * The hero map's one palette: the sequential blue ramp, matching the site's
 * layout. 14 stops; `district.dataClass` 0–13 maps directly to index 0–13.
 * Source: `geovisTokens.core.dataviz.color.data.sequential.blue`.
 *
 * @example
 * const fill = HERO_MAP_FILLS[district.dataClass] ?? HERO_MAP_FILLS[0];
 */
export const HERO_MAP_FILLS =
  geovisTokens.core.dataviz.color.data.sequential.blue;
