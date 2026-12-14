/**
 * @jest-environment node
 */
import {
  defaultSelection,
  nextSelection,
  selectionVariables,
} from '@/app/(features)/mapas/_components/mapSelection';
import {
  buildWorkspaceConfig,
  CATEGORY_MENU_ID,
  NO_INDICATOR,
} from '@/components/map/lib/workspaceConfig';

// `mapSelection` reaches `icons.ts`, which registers the icons through
// `@ttoss/react-icons` — an ESM-only package Jest does not transform.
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

const years = [2010, 2020, 2030];
const defaults = defaultSelection(years);

describe('the "Nenhum" indicator', () => {
  test('the map opens painted', () => {
    expect(defaults.painted).toBe(true);
  });

  test('picking it stops painting and keeps the indicator to come back to', () => {
    const prev = { ...defaults, category: 'health-65plus' as const };
    const none = nextSelection({
      prev,
      next: { [CATEGORY_MENU_ID]: NO_INDICATOR },
      years,
    });

    expect(none).toEqual({ ...prev, painted: false });
    expect(selectionVariables(none)[CATEGORY_MENU_ID]).toBe(NO_INDICATOR);
    expect(
      nextSelection({
        prev: none,
        next: { [CATEGORY_MENU_ID]: '5year-65plus' },
        years,
      })
    ).toMatchObject({ category: '5year-65plus', painted: true });
  });

  test('the menu offers it, holds it, and drops the service under it', () => {
    const indicatorTab = (painted: boolean) => {
      const config = buildWorkspaceConfig({
        level: 'distrito',
        category: 'health-65plus',
        group: 'ubs',
        painted,
        years,
        defaultYear: 2020,
        elderlyHistogram: [],
        colorSettings: {
          customRamps: [],
          onCreateRamp: jest.fn(),
          onRemoveRamp: jest.fn(),
        },
        sidebarInitiallyOpen: true,
      });
      const section = config.leftSidebar?.sections?.[0] as unknown as {
        body: {
          blocks: {
            id: string;
            control: { variations: { value: string }[]; defaultValue: string };
          }[];
        };
      };
      return section.body.blocks;
    };

    const [menu, ...rest] = indicatorTab(false);
    expect(
      menu.control.variations.map((option) => {
        return option.value;
      })
    ).toContain(NO_INDICATOR);
    expect(menu.control.defaultValue).toBe(NO_INDICATOR);
    expect(rest).toEqual([]);
    expect(indicatorTab(true)).toHaveLength(2);
  });
});
