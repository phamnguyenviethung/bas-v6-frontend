import {
  IconAwardFilled,
  IconBalloonFilled,
  IconBookFilled,
  IconFlagFilled,
  IconLeafFilled,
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
import { SeasonHeroScene } from './season-hero-scenes';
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
import btsBalloons from './assets/back-to-school/balloon-bunch.svg?url';
import btsDrum from './assets/back-to-school/school-drum.svg?url';
import btsBooks from './assets/back-to-school/new-books.svg?url';
import btsBackpack from './assets/back-to-school/backpack.svg?url';
import btsPencils from './assets/back-to-school/pencil-cup.svg?url';
import tdBouquet from './assets/teachers-day/carnation-bouquet.svg?url';
import tdBoard from './assets/teachers-day/chalkboard.svg?url';
import tdBoat from './assets/teachers-day/paper-boat.svg?url';
import tdBooks from './assets/teachers-day/books-glasses.svg?url';
import tdVase from './assets/teachers-day/desk-vase.svg?url';
import vnLotus from './assets/vietnam/lotus-bloom.svg?url';
import vnFlag from './assets/vietnam/waving-flag.svg?url';
import vnNonLa from './assets/vietnam/non-la.svg?url';
import vnBamboo from './assets/vietnam/bamboo.svg?url';
import vnFireworks from './assets/vietnam/fireworks.svg?url';

export type SeasonId = SeasonAssetTheme;
type DriftKind = 'petal' | 'phuong' | 'glint' | 'plane' | 'balloon' | 'leaf' | 'star';

interface SeasonArt {
  /** Tall piece for the 404 and footer (≈180×200); the hero uses SeasonHeroScene. */
  heroLeft: string;
  /** Wide piece for the 404 (≈180×130). */
  heroTop: string;
  /** Card-like piece for /mine, the 404 and footer (≈180×145). */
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
  },
  'back-to-school': {
    heroLeft: btsBalloons,
    heroTop: btsDrum,
    heroCard: btsBooks,
    composerLeft: btsBackpack,
    composerRight: btsPencils,
    accent: IconBalloonFilled,
    secondary: IconStarFilled,
    submit: IconSchoolFilled,
    drift: 'balloon'
  },
  'teachers-day': {
    heroLeft: tdBouquet,
    heroTop: tdBoard,
    heroCard: tdBoat,
    composerLeft: tdBooks,
    composerRight: tdVase,
    accent: IconFlowerFilled,
    secondary: IconLeafFilled,
    submit: IconBookFilled,
    drift: 'leaf'
  },
  vietnam: {
    heroLeft: vnLotus,
    heroTop: vnFlag,
    heroCard: vnNonLa,
    composerLeft: vnBamboo,
    composerRight: vnFireworks,
    accent: IconStarFilled,
    secondary: IconFlowerFilled,
    submit: IconFlagFilled,
    drift: 'star'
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
    case 'balloon':
      return (
        <svg viewBox='0 0 14 21' fill='currentColor'>
          <ellipse cx='7' cy='7' rx='6' ry='7' />
          <path d='M5.6 14.6h2.8L7 13Z' />
          <path d='M7 14.6c-1.2 2-0.2 3.6-1 5.6' stroke='currentColor' strokeWidth='0.8' fill='none' strokeLinecap='round' />
          <ellipse cx='4.8' cy='4.4' rx='1.1' ry='1.9' fill='#fff' fillOpacity='0.4' />
        </svg>
      );
    case 'leaf':
      return (
        <svg viewBox='0 0 16 18' fill='currentColor'>
          <path d='M8 1c4 3 6.6 7 5.4 11.4C12.3 16 9 17 8 17s-4.3-1-5.4-4.6C1.4 8 4 4 8 1Z' />
          <path d='M8 4v13M8 9l2.6-2M8 12l-2.6-2.2' stroke='#fff' strokeOpacity='0.4' strokeWidth='0.9' strokeLinecap='round' />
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
          <SeasonHeroScene season={season} />
          <DriftLayer kind={art.drift} variant='hero' />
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
