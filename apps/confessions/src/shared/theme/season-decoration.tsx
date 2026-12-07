import {
  IconAwardFilled,
  IconFlowerFilled,
  IconHeartFilled,
  IconSchoolFilled,
  IconSparkles,
  IconStarFilled,
  IconSunFilled,
  type Icon
} from '@tabler/icons-react';
import type { CSSProperties } from 'react';
import { seasonAssets, type SeasonAssetTheme } from '@bas/ui/season-assets';
import type { DecorationSlot } from './types';
import { useSiteTheme } from './theme-provider';
import wdBouquet from './assets/womens-day/bouquet.svg?url';
import wdBow from './assets/womens-day/ribbon-bow.svg?url';
import wdCard from './assets/womens-day/greeting-card.svg?url';
import wdGift from './assets/womens-day/gift-box.svg?url';
import wdVase from './assets/womens-day/tulip-vase.svg?url';
import gradBranch from './assets/graduation/phuong-branch.svg?url';
import gradCicada from './assets/graduation/cicada.svg?url';
import gradBook from './assets/graduation/luu-but.svg?url';
import gradShirt from './assets/graduation/ao-trang.svg?url';
import gradCup from './assets/graduation/diploma-cup.svg?url';
import sumPopsicles from './assets/summer/popsicles.svg?url';
import sumSun from './assets/summer/sun-cloud.svg?url';
import sumMelon from './assets/summer/watermelon.svg?url';
import sumTea from './assets/summer/tra-da.svg?url';
import sumUmbrella from './assets/summer/beach-umbrella.svg?url';
import examBooks from './assets/exam/book-stack.svg?url';
import examPlane from './assets/exam/paper-plane.svg?url';
import examPaper from './assets/exam/diem-10.svg?url';
import examXoi from './assets/exam/xoi-do.svg?url';
import examCalc from './assets/exam/calculator.svg?url';

export type SeasonId = SeasonAssetTheme;
type DriftKind = 'petal' | 'phuong' | 'glint' | 'plane';

interface SeasonArt {
  /** Tall piece left of the hero (≈180×200). */
  heroLeft: string;
  /** Wide piece top-right of the hero (≈180×130). */
  heroTop: string;
  /** Card-like piece bottom-right of the hero, reused on /mine (≈180×145). */
  heroCard: string;
  composerLeft: string;
  composerRight: string;
  accent: Icon;
  secondary: Icon;
  submit: Icon;
  drift: DriftKind;
}

const seasonArt: Record<SeasonId, SeasonArt> = {
  'womens-day': {
    heroLeft: wdBouquet,
    heroTop: wdBow,
    heroCard: wdCard,
    composerLeft: wdGift,
    composerRight: wdVase,
    accent: IconHeartFilled,
    secondary: IconFlowerFilled,
    submit: IconHeartFilled,
    drift: 'petal'
  },
  graduation: {
    heroLeft: gradBranch,
    heroTop: gradCicada,
    heroCard: gradBook,
    composerLeft: gradShirt,
    composerRight: gradCup,
    accent: IconFlowerFilled,
    secondary: IconHeartFilled,
    submit: IconSchoolFilled,
    drift: 'phuong'
  },
  summer: {
    heroLeft: sumPopsicles,
    heroTop: sumSun,
    heroCard: sumMelon,
    composerLeft: sumTea,
    composerRight: sumUmbrella,
    accent: IconSunFilled,
    secondary: IconStarFilled,
    submit: IconSunFilled,
    drift: 'glint'
  },
  exam: {
    heroLeft: examBooks,
    heroTop: examPlane,
    heroCard: examPaper,
    composerLeft: examXoi,
    composerRight: examCalc,
    accent: IconStarFilled,
    secondary: IconHeartFilled,
    submit: IconAwardFilled,
    drift: 'plane'
  }
};

function DriftShape({ kind }: { kind: DriftKind }) {
  switch (kind) {
    case 'petal':
      return (
        <svg viewBox='0 0 16 18' fill='currentColor'>
          <path d='M8 0c5 3 7.5 9 4.5 14-1.6 2.6-6.4 2.6-8 0C1.5 9 3 3 8 0Z' />
          <path d='M8 3.5v10' stroke='#fff' strokeOpacity='0.35' strokeWidth='1' strokeLinecap='round' />
        </svg>
      );
    case 'phuong':
      return (
        <svg viewBox='0 0 16 18' fill='currentColor'>
          <path d='M8 1c3.6 0 6.5 3 6.5 7.4 0 4-2.6 8.1-6.5 8.6C4.1 16.5 1.5 12.4 1.5 8.4 1.5 4 4.4 1 8 1Z' />
          <path
            d='M5 4.5c1 .8 2 .9 3 .1 1 .8 2 .7 3-.1'
            stroke='#fff'
            strokeOpacity='0.4'
            strokeWidth='1'
            strokeLinecap='round'
          />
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
  }
}

type DriftStyle = CSSProperties &
  Record<'--drift-delay' | '--drift-duration' | '--drift-size' | '--drift-sway', string>;
// Fixed positions keep SSR and hydration identical and leave the reading column clear.
const heroDrift: DriftStyle[] = Array.from({ length: 14 }, (_, i) => ({
  left: `${i % 2 ? 87 + ((i * 5) % 12) : 1 + ((i * 7) % 12)}%`,
  top: `${4 + ((i * 11) % 30)}%`,
  '--drift-delay': `${(-i * 1.45).toFixed(2)}s`,
  '--drift-duration': `${9 + (i % 5) * 1.2}s`,
  '--drift-size': `${10 + (i % 4) * 2}px`,
  '--drift-sway': `${i % 3 === 0 ? -14 : 16}px`
}));
const headerDrift: DriftStyle[] = Array.from({ length: 9 }, (_, i) => ({
  left: `${5 + i * 11}%`,
  top: '-6px',
  '--drift-delay': `${(-i * 1.1).toFixed(2)}s`,
  '--drift-duration': `${6.8 + (i % 4) * 0.8}s`,
  '--drift-size': `${8 + (i % 3) * 2}px`,
  '--drift-sway': `${i % 2 ? -8 : 9}px`
}));

function DriftLayer({ kind, variant }: { kind: DriftKind; variant: 'hero' | 'header' }) {
  const items = variant === 'hero' ? heroDrift : headerDrift;
  return (
    <span className={`season-drift season-drift-${variant}`} data-drift={kind}>
      {items.map((style, i) => (
        <span key={i} className='season-drift-item' data-tone={'abc'[i % 3]} style={style}>
          <DriftShape kind={kind} />
        </span>
      ))}
    </span>
  );
}

export function SeasonDecoration({ season, slot }: { season: SeasonId; slot: DecorationSlot }) {
  const { effectsOn, paused } = useSiteTheme();
  const art = seasonArt[season];
  const shared = seasonAssets[season];
  const { accent: Accent, secondary: Secondary, submit: Submit } = art;
  return (
    <div className={`season-decoration season-${slot}`} data-season={season} data-animate={effectsOn && !paused}>
      {slot === 'brand' && <img className='season-brand-accent' src={shared.brand} alt='' />}
      {slot === 'header' && (
        <>
          <DriftLayer kind={art.drift} variant='header' />
          <img className='season-header-garland' src={shared.garland} alt='' />
          <Accent className='season-header-accent' />
        </>
      )}
      {slot === 'hero' && (
        <>
          <DriftLayer kind={art.drift} variant='hero' />
          <img className='season-hero-left' src={art.heroLeft} alt='' />
          <img className='season-hero-card' src={art.heroCard} alt='' />
          <img className='season-hero-top' src={art.heroTop} alt='' />
          <IconSparkles className='season-hero-sparkles' stroke={1.4} />
        </>
      )}
      {slot === 'composer' && (
        <>
          <img className='season-composer-left' src={art.composerLeft} alt='' />
          <img className='season-composer-branch' src={shared.branch} alt='' />
          <Accent className='season-composer-accent-a' />
          <img className='season-composer-right' src={art.composerRight} alt='' />
          <Secondary className='season-composer-accent-b' />
          <IconSparkles className='season-composer-sparkle' stroke={1.3} />
        </>
      )}
      {slot === 'submit' && (
        <>
          <Submit className='season-submit-icon size-6' />
          <Accent className='season-submit-a size-3' />
          <Accent className='season-submit-b size-2.5' />
        </>
      )}
      {slot === 'faq' && (
        <>
          <img className='season-faq-branch' src={shared.branch} alt='' />
          <Accent className='season-faq-accent' />
          <IconSparkles className='season-faq-sparkle' stroke={1.3} />
        </>
      )}
      {slot === 'mine' && (
        <>
          <img className='season-mine-card' src={art.heroCard} alt='' />
          <Accent className='season-mine-accent' />
        </>
      )}
      {slot === 'notFound' && (
        <>
          <img className='season-not-found-left' src={art.heroLeft} alt='' />
          <img className='season-not-found-card' src={art.heroCard} alt='' />
          <img className='season-not-found-top' src={art.heroTop} alt='' />
          <IconSparkles className='season-not-found-sparkles' stroke={1.4} />
        </>
      )}
      {slot === 'footer' && (
        <>
          <img className='season-footer-left' src={art.heroLeft} alt='' />
          <img className='season-footer-card' src={art.heroCard} alt='' />
          <img className='season-footer-branch' src={shared.branch} alt='' />
          <img className='season-footer-right' src={art.composerRight} alt='' />
        </>
      )}
    </div>
  );
}
