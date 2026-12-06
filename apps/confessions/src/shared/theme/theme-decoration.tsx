import {
  IconBell,
  IconChristmasTreeFilled,
  IconFlowerFilled,
  IconGift,
  IconHeartFilled,
  IconMessageQuestion,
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
import nyBadge from './assets/new-year/new-year-badge.svg?url';
import nyCluster from './assets/new-year/firework-cluster.svg?url';
import nyCalendar from './assets/new-year/desk-calendar.svg?url';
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
type FireworkSpec = {
  style: CSSProperties & Record<'--fw-delay' | '--fw-duration' | '--fw-size', string>;
  tone: 'a' | 'b' | 'c';
};
const heroFireworks: FireworkSpec[] = [
  { tone: 'a', style: { left: '3%', top: '12%', '--fw-delay': '-0.4s', '--fw-duration': '3.8s', '--fw-size': '34px' } },
  { tone: 'b', style: { left: '12%', top: '34%', '--fw-delay': '-2.1s', '--fw-duration': '4.4s', '--fw-size': '26px' } },
  { tone: 'c', style: { left: '5%', top: '62%', '--fw-delay': '-1.3s', '--fw-duration': '4.1s', '--fw-size': '30px' } },
  { tone: 'a', style: { left: '15%', top: '76%', '--fw-delay': '-3.4s', '--fw-duration': '4.8s', '--fw-size': '24px' } },
  { tone: 'b', style: { left: '9%', top: '18%', '--fw-delay': '-2.8s', '--fw-duration': '3.6s', '--fw-size': '22px' } },
  { tone: 'c', style: { left: '84%', top: '14%', '--fw-delay': '-0.9s', '--fw-duration': '4.2s', '--fw-size': '32px' } },
  { tone: 'a', style: { left: '92%', top: '38%', '--fw-delay': '-2.6s', '--fw-duration': '3.7s', '--fw-size': '38px' } },
  { tone: 'b', style: { left: '86%', top: '58%', '--fw-delay': '-1.7s', '--fw-duration': '4.9s', '--fw-size': '26px' } },
  { tone: 'c', style: { left: '94%', top: '74%', '--fw-delay': '-3.9s', '--fw-duration': '4.0s', '--fw-size': '28px' } },
  { tone: 'a', style: { left: '89%', top: '24%', '--fw-delay': '-3.1s', '--fw-duration': '3.5s', '--fw-size': '22px' } }
];
const headerFireworks: FireworkSpec[] = [
  { tone: 'a', style: { left: '11%', top: '14%', '--fw-delay': '-0.7s', '--fw-duration': '3.4s', '--fw-size': '20px' } },
  { tone: 'b', style: { left: '26%', top: '42%', '--fw-delay': '-2.0s', '--fw-duration': '4.1s', '--fw-size': '16px' } },
  { tone: 'c', style: { left: '43%', top: '20%', '--fw-delay': '-1.2s', '--fw-duration': '3.8s', '--fw-size': '18px' } },
  { tone: 'a', style: { left: '61%', top: '36%', '--fw-delay': '-2.9s', '--fw-duration': '4.3s', '--fw-size': '21px' } },
  { tone: 'b', style: { left: '76%', top: '18%', '--fw-delay': '-1.6s', '--fw-duration': '3.6s', '--fw-size': '17px' } },
  { tone: 'c', style: { left: '88%', top: '38%', '--fw-delay': '-3.3s', '--fw-duration': '4.0s', '--fw-size': '19px' } }
];
function FireworkBurstSvg({ style, tone }: FireworkSpec) {
  return (
    <svg viewBox='0 0 40 40' fill='none' style={style} data-fw={tone}>
      <g stroke='currentColor' strokeLinecap='round'>
        <path
          d='M20 4v8M20 28v8M4 20h8M28 20h8M8.7 8.7l5.6 5.6M25.7 25.7l5.6 5.6M31.3 8.7l-5.6 5.6M14.3 25.7l-5.6 5.6'
          strokeWidth='2'
        />
        <path
          d='M13.9 5.2l2.3 5.5M23.8 29.3l2.3 5.5M5.2 26.1l5.5-2.3M29.3 16.2l5.5-2.3M5.2 13.9l5.5 2.3M29.3 23.8l5.5 2.3M13.9 34.8l2.3-5.5M23.8 10.7l2.3-5.5'
          strokeWidth='1.4'
          strokeOpacity='0.7'
        />
      </g>
      <circle cx='20' cy='20' r='2.2' fill='currentColor' />
      <circle cx='20' cy='2.5' r='1.3' fill='currentColor' />
      <circle cx='37.5' cy='20' r='1.3' fill='currentColor' />
      <circle cx='20' cy='37.5' r='1.3' fill='currentColor' />
      <circle cx='2.5' cy='20' r='1.3' fill='currentColor' />
      <circle cx='7.5' cy='7.5' r='1.1' fill='currentColor' />
      <circle cx='32.5' cy='7.5' r='1.1' fill='currentColor' />
      <circle cx='32.5' cy='32.5' r='1.1' fill='currentColor' />
      <circle cx='7.5' cy='32.5' r='1.1' fill='currentColor' />
    </svg>
  );
}
function FireworksLayer({ variant, className }: { variant: 'hero' | 'header'; className: string }) {
  const items = variant === 'hero' ? heroFireworks : headerFireworks;
  return (
    <span className={className}>
      {items.map((item, i) => (
        <FireworkBurstSvg key={i} style={item.style} tone={item.tone} />
      ))}
    </span>
  );
}
function NewYearDecoration({ slot }: { slot: DecorationSlot }) {
  const { effectsOn, paused } = useSiteTheme();
  return (
    <div className={`new-year-decoration new-year-${slot}`} data-animate={effectsOn && !paused}>
      {slot === 'brand' && <img className='new-year-brand-crest' src={nyCrest} alt='' />}
      {slot === 'header' && (
        <>
          <FireworksLayer variant='header' className='seasonal-nav-fireworks new-year-nav-fireworks' />
          <img className='new-year-header-garland' src={nyGarland} alt='' />
          <IconStarFilled className='new-year-header-star' />
        </>
      )}
      {slot === 'hero' && (
        <>
          <img className='new-year-hero-cluster' src={nyCluster} alt='' />
          <img className='new-year-hero-badge' src={nyBadge} alt='' />
          <img className='new-year-hero-burst' src={nyBurst} alt='' />
          <IconSparkles className='new-year-hero-sparkles' stroke={1.4} />
          <FireworksLayer variant='hero' className='seasonal-fireworks new-year-fireworks' />
        </>
      )}
      {slot === 'composer' && (
        <>
          <img className='new-year-composer-cluster' src={nyCluster} alt='' />
          <img className='new-year-composer-burst' src={nyBurst} alt='' />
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
          <img className='new-year-not-found-cluster' src={nyCluster} alt='' />
          <img className='new-year-not-found-badge' src={nyBadge} alt='' />
          <img className='new-year-not-found-burst' src={nyBurst} alt='' />
          <IconSparkles className='new-year-not-found-sparkles' stroke={1.4} />
        </>
      )}
      {slot === 'footer' && (
        <>
          <img className='new-year-footer-cluster' src={nyCluster} alt='' />
          <img className='new-year-footer-badge' src={nyBadge} alt='' />
          <img className='new-year-footer-burst' src={nyBurst} alt='' />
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
          <FireworksLayer variant='header' className='seasonal-nav-fireworks tet-nav-fireworks' />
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
          <FireworksLayer variant='hero' className='seasonal-fireworks tet-fireworks' />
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
