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
  IconStarFilled
} from '@tabler/icons-react';
import type { CSSProperties } from 'react';
import type { DecorationSlot, ThemeId } from './types';
import { useSiteTheme } from './theme-provider';
import lights from './assets/christmas-lights.svg?url';
import ornament from './assets/christmas-ornament.svg?url';
import candy from './assets/candy-cane.svg?url';
import hat from './assets/santa-hat.svg?url';
import tree from './assets/cozy-tree.svg?url';
import mail from './assets/warm-mail.svg?url';
import cocoa from './assets/cozy-cocoa.svg?url';
import sprig from './assets/pine-sprig.svg?url';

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
const decorationPresets: Record<ThemeId, typeof DefaultDecoration> = {
  default: DefaultDecoration,
  xmas: XmasDecoration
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
