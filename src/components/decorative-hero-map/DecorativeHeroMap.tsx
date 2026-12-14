import type * as React from 'react';

import { HERO_MAP_FILLS } from './heroMapPalette';
import { HERO_SAO_PAULO_DISTRICTS } from './sp-district-map.generated';

export type DecorativeHeroMapProps = {
  /**
   * CSS class forwarded to the SVG root.
   * Use to control size and position from the parent — e.g. `width: 100%`.
   */
  className?: string;
  /**
   * Inline styles forwarded to the SVG root.
   * Use to control size from the parent — e.g. `{ height: '100%', width: 'auto' }`.
   */
  style?: React.CSSProperties;
  /**
   * Enable the staggered district assembly animation.
   * Respects `prefers-reduced-motion: reduce` via CSS.
   * @default true
   */
  animated?: boolean;
};

// Styles shared regardless of animation state.
const BASE_CSS =
  '.dhm-shadow path{fill:rgba(31,23,18,.08);transform:translateY(10px);filter:blur(5px)}' +
  '.dhm-boundary path{fill:none;stroke:rgba(15,10,6,1);stroke-width:.85;vector-effect:non-scaling-stroke;pointer-events:none}' +
  '.dhm-path-tray{vector-effect:non-scaling-stroke;transform-box:fill-box;transform-origin:center}';

// Phase 1 — outlines traced center-outward (pathLength=1 normalises any path length).
// Phase 2 — the blue surface assembles in, district by district.
const ASSEMBLY_CSS =
  '@media(prefers-reduced-motion:no-preference){' +
  '.dhm-animated .dhm-boundary path{stroke-dasharray:1;stroke-dashoffset:1;' +
  'animation:dhmDraw 600ms cubic-bezier(.4,0,.2,1) forwards;' +
  'animation-delay:calc(var(--enter-index,0)*20ms)}' +
  '.dhm-animated .dhm-path-tray{' +
  'animation:dhmAssemble 760ms cubic-bezier(.2,0,0,1) both;' +
  'animation-delay:calc(3.2s + var(--enter-index,0)*18ms)}' +
  '}' +
  '@keyframes dhmDraw{to{stroke-dashoffset:0}}' +
  '@keyframes dhmAssemble{' +
  '0%{opacity:0;transform:translateY(-10px) scale(.965)}' +
  '58%{opacity:1;transform:translateY(-2px) scale(1.008)}' +
  '100%{opacity:1;transform:translateY(0) scale(1)}}';

/**
 * Purely decorative SVG map of São Paulo municipal districts for the homepage hero.
 * Renders 96 district paths across three layers: shadow, surfaces, and boundaries.
 *
 * Animation sequence (when `animated={true}`):
 * 1. Outlines traced district-by-district (~2.5s)
 * 2. Blue districts assemble onto the tray (~2.5s, starts at 3.2s)
 *
 * The map stays blue afterwards: it is decoration, and a choropleth whose
 * colours change reads as data that is not there.
 *
 * Hidden from assistive technologies (`aria-hidden`).
 * Ensure surrounding hero copy describes the visual content.
 *
 * @example
 * <DecorativeHeroMap />
 *
 * @example
 * <DecorativeHeroMap animated={false} style={{ height: '100%', width: 'auto' }} />
 */
export const DecorativeHeroMap = ({
  className,
  style,
  animated = true,
}: DecorativeHeroMapProps) => {
  const svgClass = ['dhm-svg', animated && 'dhm-animated', className]
    .filter(Boolean)
    .join(' ');

  return (
    <svg
      viewBox="0 0 540 720"
      aria-hidden="true"
      focusable="false"
      className={svgClass}
      style={{ overflow: 'visible', ...style }}
    >
      <style>{animated ? BASE_CSS + ASSEMBLY_CSS : BASE_CSS}</style>

      {/* Layer 1 — shadow: blurred offset copy of all district paths */}
      <g className="dhm-shadow" aria-hidden="true">
        {HERO_SAO_PAULO_DISTRICTS.map((district) => {
          return <path key={district.id} d={district.path} />;
        })}
      </g>

      {/* Layer 2 — surface: the blue districts, assembled in after the outlines */}
      <g className="dhm-surfaces-tray">
        {HERO_SAO_PAULO_DISTRICTS.map((district) => {
          return (
            <path
              key={district.id}
              className="dhm-path-tray"
              d={district.path}
              fill={HERO_MAP_FILLS[district.dataClass] ?? HERO_MAP_FILLS[0]}
              style={
                { '--enter-index': district.enterOrder } as React.CSSProperties
              }
            />
          );
        })}
      </g>

      {/* Layer 3 — boundaries: traced center-outward in phase 1, then acts as hairline overlay */}
      <g className="dhm-boundary" aria-hidden="true">
        {HERO_SAO_PAULO_DISTRICTS.map((district) => {
          return (
            <path
              key={district.id}
              d={district.path}
              pathLength={1}
              style={
                { '--enter-index': district.enterOrder } as React.CSSProperties
              }
            />
          );
        })}
      </g>
    </svg>
  );
};
