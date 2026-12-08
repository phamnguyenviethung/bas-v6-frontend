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
import { SeasonDecoration, type SeasonId } from './season-decoration';
import { NewYearGreeting, TetGreeting, XmasGreeting } from './hero-greetings';
import { christmasLightsUrl as lights, pineSprigUrl as sprig, santaHatUrl as hat } from '@bas/ui/xmas-assets';
import {
  fireworkBurstUrl as nyBurst,
  midnightStarCrestUrl as nyCrest,
  starGarlandUrl as nyGarland
} from '@bas/ui/new-year-assets';
import {
  blossomBranchUrl as tetBranch,
  miniNonLaUrl as tetNonLa,
  springGarlandUrl as tetGarland
} from '@bas/ui/tet-assets';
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
          <XmasGreeting />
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
type FireworkZone = 'edge' | 'mid' | 'center';
type FireworkStyle = CSSProperties &
  Record<'--fw-delay' | '--fw-duration' | '--fw-size' | '--fw-rise' | '--fw-tilt' | '--fw-tail', string>;
type FireworkSpec = {
  style: FireworkStyle;
  tone: 'a' | 'b' | 'c';
  zone: FireworkZone;
};
const heroFireworks: FireworkSpec[] = [
  {
    tone: 'a',
    zone: 'edge',
    style: {
      left: '8%',
      top: '20%',
      '--fw-size': '66px',
      '--fw-rise': '230px',
      '--fw-tilt': '-5deg',
      '--fw-tail': '48px',
      '--fw-duration': '4.6s',
      '--fw-delay': '-0.5s'
    }
  },
  {
    tone: 'c',
    zone: 'edge',
    style: {
      left: '91%',
      top: '24%',
      '--fw-size': '68px',
      '--fw-rise': '220px',
      '--fw-tilt': '5deg',
      '--fw-tail': '48px',
      '--fw-duration': '4.9s',
      '--fw-delay': '-2.4s'
    }
  },
  {
    tone: 'b',
    zone: 'mid',
    style: {
      left: '27%',
      top: '18%',
      '--fw-size': '56px',
      '--fw-rise': '235px',
      '--fw-tilt': '-3deg',
      '--fw-tail': '44px',
      '--fw-duration': '5.2s',
      '--fw-delay': '-1.3s'
    }
  },
  {
    tone: 'a',
    zone: 'mid',
    style: {
      left: '73%',
      top: '16%',
      '--fw-size': '60px',
      '--fw-rise': '240px',
      '--fw-tilt': '4deg',
      '--fw-tail': '46px',
      '--fw-duration': '4.4s',
      '--fw-delay': '-3.2s'
    }
  },
  {
    tone: 'c',
    zone: 'mid',
    style: {
      left: '50%',
      top: '15%',
      '--fw-size': '54px',
      '--fw-rise': '245px',
      '--fw-tilt': '0deg',
      '--fw-tail': '44px',
      '--fw-duration': '5.6s',
      '--fw-delay': '-4.1s'
    }
  },
  {
    tone: 'b',
    zone: 'edge',
    style: {
      left: '17%',
      top: '46%',
      '--fw-size': '54px',
      '--fw-rise': '165px',
      '--fw-tilt': '-4deg',
      '--fw-tail': '40px',
      '--fw-duration': '5.0s',
      '--fw-delay': '-3.7s'
    }
  },
  {
    tone: 'a',
    zone: 'edge',
    style: {
      left: '83%',
      top: '48%',
      '--fw-size': '58px',
      '--fw-rise': '160px',
      '--fw-tilt': '3deg',
      '--fw-tail': '42px',
      '--fw-duration': '4.5s',
      '--fw-delay': '-1.8s'
    }
  },
  {
    tone: 'a',
    zone: 'center',
    style: {
      left: '37%',
      top: '38%',
      '--fw-size': '52px',
      '--fw-rise': '185px',
      '--fw-tilt': '-2deg',
      '--fw-tail': '40px',
      '--fw-duration': '5.4s',
      '--fw-delay': '-2.9s'
    }
  },
  {
    tone: 'b',
    zone: 'center',
    style: {
      left: '63%',
      top: '40%',
      '--fw-size': '52px',
      '--fw-rise': '180px',
      '--fw-tilt': '2deg',
      '--fw-tail': '40px',
      '--fw-duration': '4.8s',
      '--fw-delay': '-0.9s'
    }
  },
  {
    tone: 'c',
    zone: 'center',
    style: {
      left: '48%',
      top: '52%',
      '--fw-size': '48px',
      '--fw-rise': '150px',
      '--fw-tilt': '-1deg',
      '--fw-tail': '36px',
      '--fw-duration': '5.8s',
      '--fw-delay': '-4.8s'
    }
  }
];
const headerFireworks: FireworkSpec[] = [
  {
    tone: 'a',
    zone: 'mid',
    style: {
      left: '11%',
      top: '24%',
      '--fw-size': '28px',
      '--fw-rise': '48px',
      '--fw-tilt': '-3deg',
      '--fw-tail': '18px',
      '--fw-duration': '3.8s',
      '--fw-delay': '-0.7s'
    }
  },
  {
    tone: 'b',
    zone: 'mid',
    style: {
      left: '26%',
      top: '36%',
      '--fw-size': '24px',
      '--fw-rise': '44px',
      '--fw-tilt': '2deg',
      '--fw-tail': '18px',
      '--fw-duration': '4.3s',
      '--fw-delay': '-2.0s'
    }
  },
  {
    tone: 'c',
    zone: 'mid',
    style: {
      left: '43%',
      top: '22%',
      '--fw-size': '26px',
      '--fw-rise': '52px',
      '--fw-tilt': '-2deg',
      '--fw-tail': '18px',
      '--fw-duration': '4.0s',
      '--fw-delay': '-1.2s'
    }
  },
  {
    tone: 'a',
    zone: 'mid',
    style: {
      left: '61%',
      top: '34%',
      '--fw-size': '30px',
      '--fw-rise': '46px',
      '--fw-tilt': '3deg',
      '--fw-tail': '18px',
      '--fw-duration': '4.5s',
      '--fw-delay': '-2.9s'
    }
  },
  {
    tone: 'b',
    zone: 'mid',
    style: {
      left: '76%',
      top: '22%',
      '--fw-size': '25px',
      '--fw-rise': '50px',
      '--fw-tilt': '-2deg',
      '--fw-tail': '18px',
      '--fw-duration': '3.6s',
      '--fw-delay': '-1.6s'
    }
  },
  {
    tone: 'c',
    zone: 'mid',
    style: {
      left: '88%',
      top: '38%',
      '--fw-size': '27px',
      '--fw-rise': '44px',
      '--fw-tilt': '2deg',
      '--fw-tail': '18px',
      '--fw-duration': '4.1s',
      '--fw-delay': '-3.3s'
    }
  }
];
const outerSparkPoints: Array<[number, number]> = [
  [32, 3],
  [46.5, 6.9],
  [57.1, 17.5],
  [61, 32],
  [57.1, 46.5],
  [46.5, 57.1],
  [32, 61],
  [17.5, 57.1],
  [6.9, 46.5],
  [3, 32],
  [6.9, 17.5],
  [17.5, 6.9]
];
const midSparkPoints: Array<[number, number]> = [
  [37.8, 10.3],
  [47.9, 16.1],
  [53.7, 26.2],
  [53.7, 37.8],
  [47.9, 47.9],
  [37.8, 53.7],
  [26.2, 53.7],
  [16.1, 47.9],
  [10.3, 37.8],
  [10.3, 26.2],
  [16.1, 16.1],
  [26.2, 10.3]
];
function FireworkShell({ style, tone, zone }: FireworkSpec) {
  return (
    <span className='fw-shell' data-fw={tone} data-zone={zone} style={style}>
      <span className='fw-rocket' />
      <span className='fw-flash' />
      <svg className='fw-burst' viewBox='0 0 64 64' fill='none'>
        <path
          d='M32 23V7M36.5 24.2L44.5 10.3M39.8 27.5L53.7 19.5M41 32H57M39.8 36.5L53.7 44.5M36.5 39.8L44.5 53.7M32 41V57M27.5 39.8L19.5 53.7M24.2 36.5L10.3 44.5M23 32H7M24.2 27.5L10.3 19.5M27.5 24.2L19.5 10.3'
          stroke='currentColor'
          strokeWidth='2.1'
          strokeLinecap='round'
        />
        <path
          d='M33.6 26.2L36.4 15.6M36.2 27.8L44 20M37.8 30.4L48.4 27.6M37.8 33.6L48.4 36.4M36.2 36.2L44 44M33.6 37.8L36.4 48.4M30.4 37.8L27.6 48.4M27.8 36.2L20 44M26.2 33.6L15.6 36.4M26.2 30.4L15.6 27.6M27.8 27.8L20 20M30.4 26.2L27.6 15.6'
          stroke='currentColor'
          strokeWidth='1.45'
          strokeOpacity='0.78'
          strokeLinecap='round'
        />
        <circle cx='32' cy='32' r='2.3' fill='currentColor' />
      </svg>
      <svg className='fw-sparks' viewBox='0 0 64 64' fill='none'>
        {outerSparkPoints.map(([cx, cy], i) => (
          <circle key={`o-${i}`} cx={cx} cy={cy} r='1.65' fill='currentColor' />
        ))}
        {midSparkPoints.map(([cx, cy], i) => (
          <circle key={`m-${i}`} cx={cx} cy={cy} r='1.15' fill='currentColor' fillOpacity='0.82' />
        ))}
      </svg>
    </span>
  );
}
function FireworksLayer({ variant, className }: { variant: 'hero' | 'header'; className: string }) {
  const items = variant === 'hero' ? heroFireworks : headerFireworks;
  return (
    <span className={className}>
      {items.map((item, i) => (
        <FireworkShell key={i} style={item.style} tone={item.tone} zone={item.zone} />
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
          <FireworksLayer variant='hero' className='seasonal-fireworks new-year-fireworks' />
          <img className='new-year-hero-cluster' src={nyCluster} alt='' />
          <img className='new-year-hero-badge' src={nyBadge} alt='' />
          <img className='new-year-hero-burst' src={nyBurst} alt='' />
          <IconSparkles className='new-year-hero-sparkles' stroke={1.4} />
          <NewYearGreeting />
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
          <FireworksLayer variant='hero' className='seasonal-fireworks tet-fireworks' />
          <img className='tet-hero-peach' src={tetPeach} alt='' />
          <img className='tet-hero-lixi' src={tetLixi} alt='' />
          <img className='tet-hero-apricot' src={tetApricot} alt='' />
          <IconSparkles className='tet-hero-sparkles' stroke={1.4} />
          <TetGreeting />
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
const season = (id: SeasonId) =>
  function Season({ slot }: { slot: DecorationSlot }) {
    return <SeasonDecoration season={id} slot={slot} />;
  };
const decorationPresets: Record<ThemeId, typeof DefaultDecoration> = {
  default: DefaultDecoration,
  xmas: XmasDecoration,
  'new-year': NewYearDecoration,
  tet: TetDecoration,
  'womens-day': season('womens-day'),
  graduation: season('graduation'),
  summer: season('summer'),
  exam: season('exam'),
  'back-to-school': season('back-to-school'),
  'teachers-day': season('teachers-day'),
  vietnam: season('vietnam')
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
