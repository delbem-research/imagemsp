import { legendReference } from './mapLegend';

const CITY_LEGEND_ID = 'city-legend';

/**
 * What the map draws under the "Indicador" menu's "Nenhum" in place of the
 * area layer: the city's outline, so the basemap still shows where São Paulo
 * ends. Its source joins the spec only then, so a painted map never downloads
 * it (see `scripts/generateCityOutline.ts`).
 *
 * Its legend stands in for the area legend's footer, the only place the map
 * credits its sources — the basemap's ODbL attribution among them (see
 * `legendReference`).
 *
 * @param overlays - Whether any overlay is on, for the legend footer.
 * @returns The outline's entries for the spec's `sources`, `layers` and
 * `mapData`.
 */
export const buildCityOutline = (overlays: boolean) => {
  return {
    sources: [
      {
        id: 'sp-municipio',
        type: 'geojson' as const,
        data: '/municipio-sp.geojson',
      },
    ],
    layers: [
      {
        id: 'sp-municipio-outline',
        sourceId: 'sp-municipio',
        geometry: 'line' as const,
        // The darkest step of the default blue ramp, as the areas' darkest class.
        paint: { lineColor: '#08306B', lineWidth: 2 },
        activeLegendId: CITY_LEGEND_ID,
        legends: [
          {
            id: CITY_LEGEND_ID,
            title: 'MUNICÍPIO DE SÃO PAULO',
            // A legend with no swatches renders only when it has a subtitle.
            subtitle:
              'Limite do município, sem indicador: o mapa mostra só as camadas ligadas.',
            // Where the area legend sits (see `buildLegend` in `mapSpec`).
            position: 'bottom-right' as const,
            offset: 12,
            reference: legendReference({
              level: 'distrito',
              overlays,
              offer: false,
            }),
          },
        ],
      },
    ],
    mapData: [],
  };
};
