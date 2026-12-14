/**
 * Generates `public/municipio-sp.geojson`: the outline of the city of São
 * Paulo, drawn on the map under the "Indicador" menu's "Nenhum".
 *
 * It is the project's 96 districts dissolved into one polygon, so the outline
 * follows the same borders as every level of the map. Only the outer ring is
 * kept: the inner rings the dissolve leaves are slivers between neighbouring
 * districts, gaps the simplification of the district mesh opened along shared
 * borders — the city itself has no holes.
 *
 * Run it whenever the district mesh changes:
 *
 * ```bash
 * node scripts/generateCityOutline.ts
 * ```
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

import polygonClipping from 'polygon-clipping';

import type { PolygonGeometry } from './lib/simplifyGeometry.ts';

/** Repository root, resolved from this script's own location. */
const ROOT = path.resolve(import.meta.dirname, '..');

const DISTRICTS = path.join(ROOT, 'public/distrito-municipal-v2.geojson');
const OUT_GEOJSON = path.join(ROOT, 'public/municipio-sp.geojson');

const { features } = JSON.parse(readFileSync(DISTRICTS, 'utf8')) as {
  features: { geometry: PolygonGeometry }[];
};

const [first, ...rest] = features.map((feature) => {
  return feature.geometry.coordinates as polygonClipping.Geom;
});
const dissolved = polygonClipping.union(first, ...rest);

// One polygon, or the district mesh has a part detached from the rest.
if (dissolved.length !== 1) {
  throw new Error(
    `[generateCityOutline] expected one polygon, got ${dissolved.length}`
  );
}

const [outerRing] = dissolved[0];

writeFileSync(
  OUT_GEOJSON,
  `${JSON.stringify({
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { nome: 'São Paulo' },
        geometry: { type: 'Polygon', coordinates: [outerRing] },
      },
    ],
  })}\n`,
  'utf8'
);

console.log(
  `[generateCityOutline] wrote ${outerRing.length} vertices to ${path.relative(ROOT, OUT_GEOJSON)}`
);
