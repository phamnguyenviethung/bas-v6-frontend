import {
  IconBalloonFilled,
  IconFlagFilled,
  IconFlowerFilled,
  IconHeartFilled,
  IconLeafFilled,
  IconStarFilled,
  IconSunFilled,
  type Icon
} from '@tabler/icons-react';
import type { CSSProperties } from 'react';
import { seasonAssets, type SeasonAssetTheme } from '@bas/ui/season-assets';
import type { DashboardDecorationSlot, ThemeId } from './types';

export type SeasonId = SeasonAssetTheme;
type DriftKind = 'petal' | 'phuong' | 'glint' | 'plane' | 'balloon' | 'leaf' | 'star';

const seasonMeta: Record<SeasonId, { accent: Icon; secondary: Icon; drift: DriftKind }> = {
  'womens-day': { accent: IconHeartFilled, secondary: IconFlowerFilled, drift: 'petal' },
  graduation: { accent: IconFlowerFilled, secondary: IconHeartFilled, drift: 'phuong' },
  summer: { accent: IconSunFilled, secondary: IconStarFilled, drift: 'glint' },
  exam: { accent: IconStarFilled, secondary: IconHeartFilled, drift: 'plane' },
  'back-to-school': { accent: IconBalloonFilled, secondary: IconStarFilled, drift: 'balloon' },
  'teachers-day': { accent: IconFlowerFilled, secondary: IconLeafFilled, drift: 'leaf' },
  vietnam: { accent: IconStarFilled, secondary: IconFlagFilled, drift: 'star' }
};

export function isSeasonTheme(id: ThemeId): id is SeasonId {
  return id in seasonMeta;
}

function DriftShape({ kind }: { kind: DriftKind }) {
  switch (kind) {
    case 'petal':
      return (
        <svg viewBox='0 0 16 18' fill='currentColor'>
          <path d='M8 0c5 3 7.5 9 4.5 14-1.6 2.6-6.4 2.6-8 0C1.5 9 3 3 8 0Z' />
        </svg>
      );
    case 'phuong':
      return (
        <svg viewBox='0 0 16 18' fill='currentColor'>
          <path d='M8 1c3.6 0 6.5 3 6.5 7.4 0 4-2.6 8.1-6.5 8.6C4.1 16.5 1.5 12.4 1.5 8.4 1.5 4 4.4 1 8 1Z' />
        </svg>
      );
    case 'glint':
      return (
        <svg viewBox='0 0 16 16' fill='currentColor'>
          <path d='M8 0l1.7 6.3L16 8l-6.3 1.7L8 16l-1.7-6.3L0 8l6.3-1.7L8 0Z' />
        </svg>
      );
    case 'plane':
      return (
        <svg viewBox='0 0 18 16' fill='none'>
          <path d='M1 7.5L17 1l-4.6 14-3.6-4.4L1 7.5Z' fill='currentColor' fillOpacity='0.18' />
          <path
            d='M1 7.5L17 1l-4.6 14-3.6-4.4L1 7.5Zm7.8 3.1L17 1'
            stroke='currentColor'
            strokeWidth='1.3'
            strokeLinejoin='round'
            strokeLinecap='round'
          />
        </svg>
      );
    case 'balloon':
      return (
        <svg viewBox='0 0 14 21' fill='currentColor'>
          <ellipse cx='7' cy='7' rx='6' ry='7' />
          <path d='M5.6 14.6h2.8L7 13Z' />
          <path d='M7 14.6c-1.2 2-0.2 3.6-1 5.6' stroke='currentColor' strokeWidth='0.8' fill='none' strokeLinecap='round' />
        </svg>
      );
    case 'leaf':
      return (
        <svg viewBox='0 0 16 18' fill='currentColor'>
          <path d='M8 1c4 3 6.6 7 5.4 11.4C12.3 16 9 17 8 17s-4.3-1-5.4-4.6C1.4 8 4 4 8 1Z' />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox='0 0 16 16' fill='currentColor'>
          <path d='M8 0.8l2 4.4 4.8.5-3.6 3.2 1 4.7L8 11.2l-4.2 2.4 1-4.7L1.2 5.7 6 5.2Z' />
        </svg>
      );
  }
}

type DriftStyle = CSSProperties &
  Record<'--drift-delay' | '--drift-duration' | '--drift-size' | '--drift-sway', string>;
const drift = (count: number, duration: number, step: number): DriftStyle[] =>
  Array.from({ length: count }, (_, i) => ({
    left: `${6 + (((i * 89) / count) % 90)}%`,
    '--drift-delay': `${(-i * step).toFixed(2)}s`,
    '--drift-duration': `${duration + (i % 3) * 1.1}s`,
    '--drift-size': `${8 + (i % 3) * 2}px`,
    '--drift-sway': `${i % 2 ? -8 : 9}px`
  }));
const driftSets = { topbar: drift(8, 7.4, 1.15), sidebar: drift(5, 16, 3.2), welcome: drift(7, 9.6, 1.5) };

function DriftLayer({ kind, variant }: { kind: DriftKind; variant: keyof typeof driftSets }) {
  return (
    <span className={`dash-season-drift dash-season-drift-${variant}`} data-drift={kind}>
      {driftSets[variant].map((style, i) => (
        <span key={i} className='dash-season-drift-item' data-tone={'abc'[i % 3]} style={style}>
          <DriftShape kind={kind} />
        </span>
      ))}
    </span>
  );
}

function WelcomeCanopy() {
  return (
    <svg className='dash-season-welcome-canopy' viewBox='0 0 1200 44' preserveAspectRatio='none' fill='none'>
      <defs>
        <linearGradient id='dash-welcome-season-fill' x1='0' y1='0' x2='1' y2='0'>
          <stop className='dash-season-canopy-start' offset='0%' />
          <stop className='dash-season-canopy-mid' offset='50%' />
          <stop className='dash-season-canopy-end' offset='100%' />
        </linearGradient>
      </defs>
      <path
        fill='url(#dash-welcome-season-fill)'
        d='M0 0H1200V17C1105 25 1015 12 900 16C785 20 680 9 565 15C450 21 345 10 230 16C115 22 50 16 0 18V0Z'
      />
      <path
        className='dash-season-canopy-rim'
        d='M0 18C50 16 115 22 230 16C345 10 450 21 565 15C680 9 785 20 900 16C1015 12 1105 25 1200 17'
      />
    </svg>
  );
}

export function SeasonDecoration({ season, slot }: { season: SeasonId; slot: DashboardDecorationSlot }) {
  const meta = seasonMeta[season];
  const shared = seasonAssets[season];
  const { accent: Accent, secondary: Secondary } = meta;
  return (
    <>
      {slot === 'brand' && <img className='dash-season-brand-accent' src={shared.brand} alt='' />}
      {slot === 'topbar' && (
        <>
          <DriftLayer kind={meta.drift} variant='topbar' />
          <img className='dash-season-topbar-garland' src={shared.garland} alt='' />
          <Accent className='dash-season-topbar-accent' />
        </>
      )}
      {slot === 'sidebar-header' && <img className='dash-season-sidebar-branch' src={shared.branch} alt='' />}
      {slot === 'sidebar-body' && <DriftLayer kind={meta.drift} variant='sidebar' />}
      {slot === 'sidebar-credit' && (
        <span className='dash-season-credit-mark'>
          <Accent className='dash-season-credit-a' />
          <Secondary className='dash-season-credit-b' />
        </span>
      )}
      {slot === 'welcome-banner' && (
        <>
          <WelcomeCanopy />
          <DriftLayer kind={meta.drift} variant='welcome' />
        </>
      )}
    </>
  );
}
