import {
  DEFAULT_COLOR_RAMP,
  DEFAULT_FILL_OPACITY,
} from '@/components/map/lib/colorRamps';
import type {
  AgeGroup,
  Category,
  Group,
} from '@/components/map/lib/indicators';
import { isMapLevel, type MapLevel } from '@/components/map/lib/mapLevels';
import {
  OPACITY_MENU_ID,
  RAMP_MENU_ID,
} from '@/components/map/lib/settingsSection';
import {
  BEARING_MENU_ID,
  DEFAULT_BEARING,
  DEFAULT_EXTRUSION_SCALE,
  DEFAULT_PITCH,
  DEFAULT_VIEW,
  EXTRUSION_SCALE_MENU_ID,
  HEIGHT_MENU_ID,
  HEIGHT_TOTAL_POPULATION,
  isMapView,
  type MapView,
  PITCH_MENU_ID,
  VIEW_MENU_ID,
} from '@/components/map/lib/viewMode';
import {
  AGE_MENU_ID,
  AGE_OPTIONS,
  ageFor,
  CATEGORY_MENU_ID,
  CUMULATIVE_AGE_OPTIONS,
  DEFAULT_AGE,
  getDefaultService,
  GROUP_MENU_ID,
  LEVEL_MENU_ID,
  NO_INDICATOR,
  YEAR_MENU_ID,
} from '@/components/map/lib/workspaceConfig';
import { isOfferCategory, OFFER_YEAR } from '@/config/offer';

/*
 * The map's selection — what the sidebar picks — and how it moves: the year it
 * opens on, how the sidebar's reports update it, and the year it paints.
 * Pure, so `MapsView` only holds it in state.
 */

/**
 * Projection year the map opens on: the present-day one when the series carries
 * it, otherwise the first year available. Chosen over `years[0]` so the first
 * paint describes the city as it is now rather than as it was in 2000, and the
 * timeline can be played in either direction from there.
 */
const INITIAL_YEAR = 2025;

/**
 * Resolves the year the map opens on from the years the snapshot carries.
 *
 * @param years - Projection years, ascending.
 * @returns {@link INITIAL_YEAR} when present, else the earliest year.
 *
 * @example
 * initialYear([2000, 2025, 2050]); // 2025
 * initialYear([2010, 2020]); // 2010
 */
export const initialYear = (years: number[]): number => {
  return years.includes(INITIAL_YEAR) ? INITIAL_YEAR : (years[0] ?? 0);
};

/**
 * What the sidebar selects: level, indicator, the offer indicators' service
 * (`group`), year, age group, and the choropleth's view, ramp and opacity (the
 * "Configurações" tab). The age group is every indicator's: the share
 * indicators read it as their numerator, the offer ones as the population
 * their rate is set against (see {@link seriesGroupOf}).
 *
 * `ramp` and `opacity` are kept exactly as their controls publish them. Those
 * controls hold their own value and republish whenever `variables` differs
 * from it, so a normalised echo would make the two correct each other forever.
 */
export type Selection = {
  level: MapLevel;
  category: Category;
  /**
   * Whether `category` paints the areas — `false` under the "Indicador" menu's
   * "Nenhum", which keeps `category` as the indicator the reader comes back to.
   */
  painted: boolean;
  group: Group;
  year: number;
  age: AgeGroup;
  ramp: string;
  opacity: string;
  /** Flat, or the areas lifted by their population (see `viewMode`). */
  view: MapView;
  /**
   * The 3D adjustments — what the height reads, its multiple, the camera pitch
   * and bearing in degrees — kept exactly as their controls publish them, for
   * the reason `ramp` and `opacity` are.
   */
  height: string;
  extrusionScale: string;
  pitch: string;
  bearing: string;
};

/**
 * The selection the map opens on without a link — what a shared link is read
 * over, and what the address leaves out (see `mapUrlState`).
 *
 * @param years - The projection years the snapshot carries.
 * @returns The default selection.
 *
 * @example
 * defaultSelection([2000, 2025]).category; // 'cumulative-total'
 */
export const defaultSelection = (years: number[]): Selection => {
  return {
    level: 'distrito',
    category: 'cumulative-total',
    painted: true,
    // The offer indicators' service; the share ones read the age group.
    group: 'ubs',
    year: initialYear(years),
    age: DEFAULT_AGE,
    ramp: DEFAULT_COLOR_RAMP,
    opacity: String(DEFAULT_FILL_OPACITY),
    view: DEFAULT_VIEW,
    height: HEIGHT_TOTAL_POPULATION,
    extrusionScale: String(DEFAULT_EXTRUSION_SCALE),
    pitch: String(DEFAULT_PITCH),
    bearing: String(DEFAULT_BEARING),
  };
};

/** Whether a reported value is one of the age groups, of either list. */
const isAgeGroup = (value: string | undefined): value is AgeGroup => {
  return [...AGE_OPTIONS, ...CUMULATIVE_AGE_OPTIONS].some((option) => {
    return option.value === value;
  });
};

/**
 * The series a selection paints, as the indicator tables key it: the service
 * for an offer indicator, the age group for a share one.
 *
 * @param selection - The selection.
 * @returns The `group` key of `SERIES_RATIOS`, `MAP_TITLES` and the breaks.
 *
 * @example
 * seriesGroupOf({ ...selection, category: 'cumulative-total', age: '75' }); // '75'
 * seriesGroupOf({ ...selection, category: 'health-65plus', group: 'ubs' }); // 'ubs'
 */
export const seriesGroupOf = (
  selection: Pick<Selection, 'category' | 'group' | 'age'>
): Group => {
  return isOfferCategory(selection.category) ? selection.group : selection.age;
};

/**
 * The selection as the sidebar reads it back — its `variables`, one string per
 * menu id. The inverse of {@link nextSelection}.
 *
 * @param selection - The current selection.
 * @returns The workspace's `variables`.
 *
 * @example
 * selectionVariables(selection)[YEAR_MENU_ID]; // '2025'
 */
export const selectionVariables = (
  selection: Selection
): Record<string, string> => {
  return {
    [LEVEL_MENU_ID]: selection.level,
    [CATEGORY_MENU_ID]: selection.painted ? selection.category : NO_INDICATOR,
    [GROUP_MENU_ID]: selection.group,
    // The timeline publishes and reads its value as a string.
    [YEAR_MENU_ID]: String(selection.year),
    [AGE_MENU_ID]: selection.age,
    // Echoed exactly as their controls published them (see `Selection`).
    [RAMP_MENU_ID]: selection.ramp,
    [OPACITY_MENU_ID]: selection.opacity,
    [VIEW_MENU_ID]: selection.view,
    // Echoed even while hidden in 2D: a menu the sidebar publishes and the
    // page does not echo back would be republished on every render.
    [HEIGHT_MENU_ID]: selection.height,
    [EXTRUSION_SCALE_MENU_ID]: selection.extrusionScale,
    [PITCH_MENU_ID]: selection.pitch,
    [BEARING_MENU_ID]: selection.bearing,
  };
};

/**
 * The "Configurações" tab's part of the selection after the sidebar reports:
 * the ramp, the opacity, the view and its 3D adjustments, each kept from
 * `prev` when the sidebar does not report it. Apart from `nextSelection` so
 * the menus that pick the indicator read on their own.
 *
 * @param params.prev - The current selection.
 * @param params.next - The sidebar's values, keyed by menu id.
 * @returns The drawing settings of the next selection.
 */
const nextDrawingSettings = ({
  prev,
  next,
}: {
  prev: Selection;
  next: Record<string, string | undefined>;
}): Pick<
  Selection,
  | 'ramp'
  | 'opacity'
  | 'view'
  | 'height'
  | 'extrusionScale'
  | 'pitch'
  | 'bearing'
> => {
  const reportedView = next[VIEW_MENU_ID];

  return {
    ramp: next[RAMP_MENU_ID] ?? prev.ramp,
    opacity: next[OPACITY_MENU_ID] ?? prev.opacity,
    view: isMapView(reportedView) ? reportedView : prev.view,
    height: next[HEIGHT_MENU_ID] ?? prev.height,
    extrusionScale: next[EXTRUSION_SCALE_MENU_ID] ?? prev.extrusionScale,
    pitch: next[PITCH_MENU_ID] ?? prev.pitch,
    bearing: next[BEARING_MENU_ID] ?? prev.bearing,
  };
};

/**
 * The selection after the sidebar reports its menus' values.
 *
 * The level, the year and the age group are axes of their own: switching any
 * of them never resets the rest — the age group is kept across indicators,
 * which all list the same ages, except that the share of the 65+ has no
 * "Todos" and lands on its first band instead (see `ageFor`). A new offer
 * category resets the service to its first one, since the services depend on
 * it (cascading behaviour) — but not the year, which would otherwise undo the
 * user's place in the animation on every menu click.
 *
 * @param params.prev - The current selection.
 * @param params.next - The sidebar's values, keyed by menu id. The timeline
 * reports its year as a string on every tick; one the snapshot does not carry
 * is dropped rather than painted, since no area has rows for it and the map
 * would go blank.
 * @param params.years - Projection years the snapshot carries.
 * @returns The next selection.
 *
 * @example
 * nextSelection({ prev, next: { category: 'health-65plus' }, years });
 * // { ...prev, category: 'health-65plus', group: 'ubs' }
 */
export const nextSelection = ({
  prev,
  next,
  years,
}: {
  prev: Selection;
  next: Record<string, string | undefined>;
  years: number[];
}): Selection => {
  const reportedYear = Number(next[YEAR_MENU_ID]);
  const year = years.includes(reportedYear) ? reportedYear : prev.year;

  const reportedLevel = next[LEVEL_MENU_ID];
  const level = isMapLevel(reportedLevel) ? reportedLevel : prev.level;

  // "Nenhum" stops painting and keeps the indicator, so `category` stays one.
  const reportedCategory = next[CATEGORY_MENU_ID];
  const painted =
    reportedCategory === undefined
      ? prev.painted
      : reportedCategory !== NO_INDICATOR;
  const category = (
    painted ? (reportedCategory ?? prev.category) : prev.category
  ) as Category;
  const group = !isOfferCategory(category)
    ? prev.group
    : category === prev.category
      ? ((next[GROUP_MENU_ID] ?? prev.group) as Group)
      : getDefaultService(category);

  const reportedAge = next[AGE_MENU_ID];
  const age = ageFor({
    category,
    age: isAgeGroup(reportedAge) ? reportedAge : prev.age,
  });

  return {
    level,
    category,
    painted,
    group,
    year,
    age,
    ...nextDrawingSettings({ prev, next }),
  };
};

/**
 * The year the map paints for a selection.
 *
 * The offer indicators pair today's facilities with one projection year, so
 * they paint {@link OFFER_YEAR} whatever the timeline holds — or the opening
 * year, should a snapshot lack it. The timeline's own year is not touched: its
 * tab is disabled meanwhile, and picking a share indicator again resumes it
 * where it was.
 *
 * @param params.category - The selected category.
 * @param params.year - The timeline's year.
 * @param params.years - Projection years the snapshot carries.
 * @returns The year to paint.
 *
 * @example
 * paintedYearFor({ category: 'food-65plus', year: 2050, years }); // 2025
 */
export const paintedYearFor = ({
  category,
  year,
  years,
}: {
  category: Category;
  year: number;
  years: number[];
}): number => {
  if (!isOfferCategory(category)) {
    return year;
  }

  return years.includes(OFFER_YEAR) ? OFFER_YEAR : initialYear(years);
};
