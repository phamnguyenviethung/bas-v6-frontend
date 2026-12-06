import {
  IconBell,
  IconChristmasTreeFilled,
  IconClock,
  IconFlowerFilled,
  IconGift,
  IconHeartFilled,
  IconMessageQuestion,
  IconMoonStars,
  IconNotebook,
  IconPaperclip,
  IconPlanet,
  IconSnowflake,
  IconSparkles,
  IconStarFilled,
  IconStarsFilled
} from '@tabler/icons-react';
import type { CSSProperties } from 'react';
import type { DecorationSlot, ThemeId } from './types';
import { useSiteTheme } from './theme-provider';
import { christmasLightsUrl as lights, pineSprigUrl as sprig, santaHatUrl as hat } from '@bas/ui/xmas-assets';
import {
  fireworkBurstUrl as nyBurst,
  midnightStarCrestUrl as nyCrest,
  starGarlandUrl as nyGarland
} from '@bas/ui/new-year-assets';
import { blossomBranchUrl as tetBranch, miniNonLaUrl as tetNonLa, springGarlandUrl as tetGarland } from '@bas/ui/tet-assets';
import ornament from './assets/christmas-ornament.svg?url';
import candy from './assets/candy-cane.svg?url';
import tree from './assets/cozy-tree.svg?url';
import mail from './assets/warm-mail.svg?url';
import cocoa from './assets/cozy-cocoa.svg?url';
import nyClock from './assets/new-year/midnight-clock.svg?url';
import nyLetter from './assets/new-year/new-year-letter.svg?url';
import nyCalendar from './assets/new-year/desk-calendar.svg?url';
import nyWishJar from './assets/new-year/wish-jar.svg?url';
import tetPeach from './assets/tet/peach-branch.svg?url';
import tetApricot from './assets/tet/apricot-branch.svg?url';
import tetLixi from './assets/tet/lixi-envelope.svg?url';
import tetBanh from './assets/tet/banh-chung-tet.svg?url';
import tetKumquat from './assets/tet/kumquat-pot.svg?url';

function DefaultDecoration({ slot }: { slot: DecorationSlot }) {
  switch (slot) {
    case 'header':
      return (
        <div className='nav-decoration'>
          <IconSparkles className='nav-sparkle' stroke={1.4} />
          <span className='nav-dots' />
        </div>
      );
    case 'hero':
      return (
        <>
          <div className='hero-sticker hero-notebook'>
            <IconNotebook stroke={1.6} />
          </div>
          <div className='hero-sticker hero-flower'>
            <IconFlowerFilled />
          </div>
          <div className='hero-sticker hero-star'>
            <IconStarFilled />
          </div>
        </>
      );
    case 'composer':
      return (
        <div className='composer-decoration'>
          <span className='composer-square-left' />
          <span className='composer-circle-left' />
          <IconHeartFilled className='composer-heart-left' />
          <span className='composer-circle-right' />
          <span className='composer-square-right' />
          <span className='composer-arch-right' />
        </div>
      );
    case 'submit':
      return (
        <div className='default-submit'>
          <IconSparkles className='default-submit-sparkle size-4' stroke={1.5} />
          <span className='default-submit-dots' />
        </div>
      );
    case 'faq':
      return (
        <div className='faq-decoration'>
          <IconMessageQuestion className='faq-question-doodle' stroke={1.5} />
          <IconPaperclip className='faq-clip-doodle' stroke={1.5} />
        </div>
      );
    case 'notFound':
      return (
        <>
          <div className='hero-sticker not-found-notebook'>
            <IconNotebook stroke={1.6} />
          </div>
          <div className='hero-sticker not-found-flower'>
            <IconFlowerFilled />
          </div>
          <div className='hero-sticker not-found-star'>
            <IconStarFilled />
          </div>
        </>
      );
    case 'footer':
      return (
        <div className='footer-decoration'>
          <IconPlanet className='footer-planet' stroke={1.5} />
          <IconSparkles className='footer-sparkle' stroke={1.5} />
        </div>
      );
    default:
      return null;
  }
}
// Stable positions are shared by SSR and client, with a clear centre for reading.
const flakes = Array.from(
  { length: 18 },
  (_, i) =>
    ({
      left: `${i % 2 ? 88 + ((i * 3) % 11) : (i * 7) % 12}%`,
      '--snow-delay': `${-i * 1.7}s`,
      '--snow-duration': `${10 + (i % 5)}s`,
      '--snow-size': `${8 + (i % 4) * 2}px`
    }) as CSSProperties
);
function Snow() {
  return (
    <span className='seasonal-snow'>
      {flakes.map((style, i) => (
        <IconSnowflake key={i} style={style} stroke={1.2} />
      ))}
    </span>
  );
}
type NavSnowStyle = CSSProperties & Record<'--snow-delay' | '--snow-duration' | '--snow-size' | '--snow-drift', string>;
const headerFlakes: NavSnowStyle[] = [
  { left: '5%', '--snow-delay': '-1.2s', '--snow-duration': '7.6s', '--snow-size': '10px', '--snow-drift': '8px' },
  { left: '14%', '--snow-delay': '-4.8s', '--snow-duration': '9.2s', '--snow-size': '8px', '--snow-drift': '-6px' },
  { left: '23%', '--snow-delay': '-2.5s', '--snow-duration': '7.2s', '--snow-size': '11px', '--snow-drift': '9px' },
  { left: '32%', '--snow-delay': '-6.1s', '--snow-duration': '9.6s', '--snow-size': '9px', '--snow-drift': '-7px' },
  { left: '41%', '--snow-delay': '-1.9s', '--snow-duration': '8.4s', '--snow-size': '10px', '--snow-drift': '6px' },
  { left: '50%', '--snow-delay': '-5.3s', '--snow-duration': '7.8s', '--snow-size': '8px', '--snow-drift': '-8px' },
  { left: '59%', '--snow-delay': '-3.4s', '--snow-duration': '9.0s', '--snow-size': '11px', '--snow-drift': '7px' },
  { left: '68%', '--snow-delay': '-7.0s', '--snow-duration': '7.4s', '--snow-size': '9px', '--snow-drift': '-5px' },
  { left: '77%', '--snow-delay': '-2.1s', '--snow-duration': '8.8s', '--snow-size': '10px', '--snow-drift': '8px' },
  { left: '86%', '--snow-delay': '-5.7s', '--snow-duration': '8.0s', '--snow-size': '8px', '--snow-drift': '-6px' },
  { left: '94%', '--snow-delay': '-3.9s', '--snow-duration': '9.4s', '--snow-size': '10px', '--snow-drift': '-5px' }
];
function HeaderSnow() {
  return (
    <span className='seasonal-nav-snow'>
      {headerFlakes.map((style, i) => (
        <IconSnowflake key={i} style={style} stroke={1.25} />
      ))}
    </span>
  );
}
function XmasDecoration({ slot }: { slot: DecorationSlot }) {
  const { effectsOn, paused } = useSiteTheme();
  return (
    <div className={`xmas-decoration xmas-${slot}`} data-animate={effectsOn && !paused}>
      {slot === 'brand' && <img className='xmas-brand-hat' src={hat} alt='' />}
      {slot === 'header' && (
        <>
          <HeaderSnow />
          <img className='xmas-header-lights' src={lights} alt='' />
          <IconStarFilled className='xmas-header-star' />
        </>
      )}
      {slot === 'hero' && (
        <>
          <img className='xmas-hero-tree' src={tree} alt='' />
          <img className='xmas-hero-mail' src={mail} alt='' />
          <img className='xmas-hero-sprig' src={sprig} alt='' />
          <img className='xmas-hero-ornament' src={ornament} alt='' />
          <IconSparkles className='xmas-hero-sparkles' stroke={1.4} />
          <Snow />
        </>
      )}
      {slot === 'composer' && (
        <>
          <img className='xmas-composer-cocoa' src={cocoa} alt='' />
          <img className='xmas-composer-sprig' src={sprig} alt='' />
          <IconGift className='xmas-composer-gift' stroke={1.3} />
          <img className='xmas-composer-candy' src={candy} alt='' />
          <IconSnowflake className='xmas-composer-flake' stroke={1.2} />
          <IconStarFilled className='xmas-composer-star' />
        </>
      )}
      {slot === 'submit' && (
        <>
          <IconChristmasTreeFilled className='xmas-submit-tree size-6' />
          <IconSnowflake className='xmas-submit-flake-a size-3.5' stroke={1.4} />
          <IconSnowflake className='xmas-submit-flake-b size-2.5' stroke={1.5} />
        </>
      )}
      {slot === 'faq' && (
        <>
          <img className='xmas-faq-sprig' src={sprig} alt='' />
          <IconBell className='xmas-faq-bell' stroke={1.5} />
          <IconSnowflake className='xmas-faq-snow' stroke={1.3} />
        </>
      )}
      {slot === 'mine' && (
        <>
          <img className='xmas-mine-tree' src={tree} alt='' />
          <IconSparkles className='xmas-mine-star' stroke={1.4} />
        </>
      )}
      {slot === 'notFound' && (
        <>
          <img className='xmas-not-found-tree' src={tree} alt='' />
          <img className='xmas-not-found-mail' src={mail} alt='' />
          <img className='xmas-not-found-sprig' src={sprig} alt='' />
          <IconSparkles className='xmas-not-found-sparkles' stroke={1.4} />
        </>
      )}
      {slot === 'footer' && (
        <>
          <img className='xmas-footer-tree' src={tree} alt='' />
          <img className='xmas-footer-mail' src={mail} alt='' />
          <img className='xmas-footer-sprig' src={sprig} alt='' />
          <IconGift className='xmas-footer-gift' stroke={1.4} />
        </>
      )}
    </div>
  );
}
type SeasonalNavStyle = CSSProperties &
  Record<'--particle-delay' | '--particle-duration' | '--particle-size' | '--particle-drift', string>;
const edgeParticles = Array.from(
  { length: 18 },
  (_, i) =>
    ({
      left: `${i % 2 ? 88 + ((i * 3) % 11) : (i * 7) % 12}%`,
      '--particle-delay': `${-i * 1.65}s`,
      '--particle-duration': `${9.8 + (i % 5) * 0.9}s`,
      '--particle-size': `${8 + (i % 4) * 2}px`,
      '--particle-drift': `${i % 2 ? 10 : -10}px`
    }) as CSSProperties
);
const headerParticles: SeasonalNavStyle[] = [
  { left: '5%', '--particle-delay': '-1.2s', '--particle-duration': '7.6s', '--particle-size': '10px', '--particle-drift': '8px' },
  { left: '14%', '--particle-delay': '-4.8s', '--particle-duration': '9.2s', '--particle-size': '8px', '--particle-drift': '-6px' },
  { left: '23%', '--particle-delay': '-2.5s', '--particle-duration': '7.2s', '--particle-size': '11px', '--particle-drift': '9px' },
  { left: '32%', '--particle-delay': '-6.1s', '--particle-duration': '9.6s', '--particle-size': '9px', '--particle-drift': '-7px' },
  { left: '41%', '--particle-delay': '-1.9s', '--particle-duration': '8.4s', '--particle-size': '10px', '--particle-drift': '6px' },
  { left: '50%', '--particle-delay': '-5.3s', '--particle-duration': '7.8s', '--particle-size': '8px', '--particle-drift': '-8px' },
  { left: '59%', '--particle-delay': '-3.4s', '--particle-duration': '9.0s', '--particle-size': '11px', '--particle-drift': '7px' },
  { left: '68%', '--particle-delay': '-7.0s', '--particle-duration': '7.4s', '--particle-size': '9px', '--particle-drift': '-5px' },
  { left: '77%', '--particle-delay': '-2.1s', '--particle-duration': '8.8s', '--particle-size': '10px', '--particle-drift': '8px' },
  { left: '86%', '--particle-delay': '-5.7s', '--particle-duration': '8.0s', '--particle-size': '8px', '--particle-drift': '-6px' },
  { left: '94%', '--particle-delay': '-3.9s', '--particle-duration': '9.4s', '--particle-size': '10px', '--particle-drift': '-5px' }
];
function PetalIcon({ style, variant }: { style: CSSProperties; variant: 'peach' | 'apricot' }) {
  return (
    <svg viewBox='0 0 16 16' fill='none' style={style} data-petal={variant}>
      <path d='M8 1.5C11.5 4.2 12 10.6 8 14.5C4 10.6 4.5 4.2 8 1.5Z' fill='currentColor' />
    </svg>
  );
}
function NewYearDecoration({ slot }: { slot: DecorationSlot }) {
  const { effectsOn, paused } = useSiteTheme();
  return (
    <div className={`new-year-decoration new-year-${slot}`} data-animate={effectsOn && !paused}>
      {slot === 'brand' && <img className='new-year-brand-crest' src={nyCrest} alt='' />}
      {slot === 'header' && (
        <>
          <span className='new-year-nav-stars'>
            {headerParticles.map((style, i) => (
              <IconSparkles key={i} style={style} stroke={1.3} />
            ))}
          </span>
          <img className='new-year-header-garland' src={nyGarland} alt='' />
          <IconStarFilled className='new-year-header-star' />
        </>
      )}
      {slot === 'hero' && (
        <>
          <img className='new-year-hero-clock' src={nyClock} alt='' />
          <img className='new-year-hero-letter' src={nyLetter} alt='' />
          <img className='new-year-hero-burst' src={nyBurst} alt='' />
          <IconSparkles className='new-year-hero-sparkles' stroke={1.4} />
          <span className='new-year-stars'>
            {edgeParticles.map((style, i) => (
              <IconSparkles key={i} style={style} stroke={1.25} />
            ))}
          </span>
        </>
      )}
      {slot === 'composer' && (
        <>
          <img className='new-year-composer-jar' src={nyWishJar} alt='' />
          <img className='new-year-composer-burst' src={nyBurst} alt='' />
          <IconMoonStars className='new-year-composer-moon' stroke={1.4} />
          <img className='new-year-composer-calendar' src={nyCalendar} alt='' />
          <IconSparkles className='new-year-composer-sparkle' stroke={1.3} />
          <IconStarFilled className='new-year-composer-star' />
        </>
      )}
      {slot === 'submit' && (
        <>
          <IconStarsFilled className='new-year-submit-stars size-6' />
          <IconStarFilled className='new-year-submit-star-a size-3' />
          <IconStarFilled className='new-year-submit-star-b size-2.5' />
        </>
      )}
      {slot === 'faq' && (
        <>
          <img className='new-year-faq-burst' src={nyBurst} alt='' />
          <IconClock className='new-year-faq-clock' stroke={1.5} />
          <IconSparkles className='new-year-faq-sparkle' stroke={1.3} />
        </>
      )}
      {slot === 'mine' && (
        <>
          <img className='new-year-mine-calendar' src={nyCalendar} alt='' />
          <IconSparkles className='new-year-mine-star' stroke={1.4} />
        </>
      )}
      {slot === 'notFound' && (
        <>
          <img className='new-year-not-found-clock' src={nyClock} alt='' />
          <img className='new-year-not-found-letter' src={nyLetter} alt='' />
          <img className='new-year-not-found-burst' src={nyBurst} alt='' />
          <IconSparkles className='new-year-not-found-sparkles' stroke={1.4} />
        </>
      )}
      {slot === 'footer' && (
        <>
          <img className='new-year-footer-clock' src={nyClock} alt='' />
          <img className='new-year-footer-letter' src={nyLetter} alt='' />
          <img className='new-year-footer-burst' src={nyBurst} alt='' />
          <IconMoonStars className='new-year-footer-moon' stroke={1.4} />
        </>
      )}
    </div>
  );
}
function TetDecoration({ slot }: { slot: DecorationSlot }) {
  const { effectsOn, paused } = useSiteTheme();
  return (
    <div className={`tet-decoration tet-${slot}`} data-animate={effectsOn && !paused}>
      {slot === 'brand' && <img className='tet-brand-non' src={tetNonLa} alt='' />}
      {slot === 'header' && (
        <>
          <span className='tet-nav-petals'>
            {headerParticles.map((style, i) => (
              <PetalIcon key={i} style={style} variant={i % 2 === 0 ? 'peach' : 'apricot'} />
            ))}
          </span>
          <img className='tet-header-garland' src={tetGarland} alt='' />
          <IconFlowerFilled className='tet-header-flower' />
        </>
      )}
      {slot === 'hero' && (
        <>
          <img className='tet-hero-peach' src={tetPeach} alt='' />
          <img className='tet-hero-lixi' src={tetLixi} alt='' />
          <img className='tet-hero-apricot' src={tetApricot} alt='' />
          <IconSparkles className='tet-hero-sparkles' stroke={1.4} />
          <span className='tet-petals'>
            {edgeParticles.map((style, i) => (
              <PetalIcon key={i} style={style} variant={i % 2 === 0 ? 'peach' : 'apricot'} />
            ))}
          </span>
        </>
      )}
      {slot === 'composer' && (
        <>
          <img className='tet-composer-banh' src={tetBanh} alt='' />
          <img className='tet-composer-branch' src={tetBranch} alt='' />
          <IconFlowerFilled className='tet-composer-flower-peach' />
          <img className='tet-composer-quats' src={tetKumquat} alt='' />
          <IconFlowerFilled className='tet-composer-flower-apricot' />
          <IconSparkles className='tet-composer-sparkle' stroke={1.3} />
        </>
      )}
      {slot === 'submit' && (
        <>
          <IconFlowerFilled className='tet-submit-flower size-6' />
          <IconFlowerFilled className='tet-submit-petal-a size-3' />
          <IconFlowerFilled className='tet-submit-petal-b size-2.5' />
        </>
      )}
      {slot === 'faq' && (
        <>
          <img className='tet-faq-branch' src={tetBranch} alt='' />
          <IconFlowerFilled className='tet-faq-flower' />
          <IconSparkles className='tet-faq-sparkle' stroke={1.3} />
        </>
      )}
      {slot === 'mine' && (
        <>
          <img className='tet-mine-lixi' src={tetLixi} alt='' />
          <IconFlowerFilled className='tet-mine-flower' />
        </>
      )}
      {slot === 'notFound' && (
        <>
          <img className='tet-not-found-peach' src={tetPeach} alt='' />
          <img className='tet-not-found-lixi' src={tetLixi} alt='' />
          <img className='tet-not-found-apricot' src={tetApricot} alt='' />
          <IconSparkles className='tet-not-found-sparkles' stroke={1.4} />
        </>
      )}
      {slot === 'footer' && (
        <>
          <img className='tet-footer-peach' src={tetPeach} alt='' />
          <img className='tet-footer-lixi' src={tetLixi} alt='' />
          <img className='tet-footer-branch' src={tetBranch} alt='' />
          <img className='tet-footer-quats' src={tetKumquat} alt='' />
        </>
      )}
    </div>
  );
}
const decorationPresets: Record<ThemeId, typeof DefaultDecoration> = {
  default: DefaultDecoration,
  xmas: XmasDecoration,
  'new-year': NewYearDecoration,
  tet: TetDecoration
};

export function ThemeDecoration({ slot }: { slot: DecorationSlot }) {
  const { appearance } = useSiteTheme();
  if (!appearance.decorEnabled) return null;
  const Decoration = decorationPresets[appearance.themeId];
  return (
    <div className='theme-decoration' aria-hidden='true'>
      <Decoration slot={slot} />
    </div>
  );
}
