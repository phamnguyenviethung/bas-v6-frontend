import type { CSSProperties } from 'react';
import { IconChristmasTree, IconFlowerFilled, IconSnowflake, IconSparkles, IconStarFilled } from '@tabler/icons-react';
import { christmasLightsUrl, pineSprigUrl, santaHatUrl } from '@bas/ui/xmas-assets';
import { fireworkBurstUrl, midnightStarCrestUrl, starGarlandUrl } from '@bas/ui/new-year-assets';
import { blossomBranchUrl, miniNonLaUrl, springGarlandUrl } from '@bas/ui/tet-assets';
import type { DashboardAppearance, DashboardDecorationSlot } from './types';
import { useDashboardAppearance } from './theme-provider';
import { isSeasonTheme, SeasonDecoration } from './season-decoration';

type SnowStyle = CSSProperties & Record<'--snow-delay' | '--snow-duration' | '--snow-size' | '--snow-drift', string>;

const topbarFlakes: SnowStyle[] = [
  { left: '6%', '--snow-delay': '-1.4s', '--snow-duration': '8.2s', '--snow-size': '10px', '--snow-drift': '7px' },
  { left: '16%', '--snow-delay': '-5.1s', '--snow-duration': '9.6s', '--snow-size': '8px', '--snow-drift': '-6px' },
  { left: '27%', '--snow-delay': '-2.6s', '--snow-duration': '7.8s', '--snow-size': '10px', '--snow-drift': '8px' },
  { left: '38%', '--snow-delay': '-6.3s', '--snow-duration': '9.2s', '--snow-size': '9px', '--snow-drift': '-5px' },
  { left: '49%', '--snow-delay': '-1.8s', '--snow-duration': '8.6s', '--snow-size': '11px', '--snow-drift': '6px' },
  { left: '60%', '--snow-delay': '-4.7s', '--snow-duration': '7.6s', '--snow-size': '8px', '--snow-drift': '-7px' },
  { left: '71%', '--snow-delay': '-3.1s', '--snow-duration': '9.4s', '--snow-size': '10px', '--snow-drift': '7px' },
  { left: '82%', '--snow-delay': '-6.9s', '--snow-duration': '8.0s', '--snow-size': '9px', '--snow-drift': '-6px' },
  { left: '92%', '--snow-delay': '-2.2s', '--snow-duration': '8.8s', '--snow-size': '10px', '--snow-drift': '5px' }
];

const sidebarFlakes: SnowStyle[] = [
  { left: '14%', '--snow-delay': '-2.0s', '--snow-duration': '15s', '--snow-size': '9px', '--snow-drift': '8px' },
  { left: '42%', '--snow-delay': '-7.5s', '--snow-duration': '18s', '--snow-size': '8px', '--snow-drift': '-6px' },
  { left: '72%', '--snow-delay': '-4.2s', '--snow-duration': '16s', '--snow-size': '10px', '--snow-drift': '6px' },
  { left: '28%', '--snow-delay': '-11.0s', '--snow-duration': '19s', '--snow-size': '8px', '--snow-drift': '-7px' },
  { left: '84%', '--snow-delay': '-9.0s', '--snow-duration': '17s', '--snow-size': '9px', '--snow-drift': '5px' }
];

const welcomeFlakes: SnowStyle[] = [
  { left: '8%', '--snow-delay': '-1.1s', '--snow-duration': '9.4s', '--snow-size': '10px', '--snow-drift': '8px' },
  { left: '24%', '--snow-delay': '-4.6s', '--snow-duration': '11.2s', '--snow-size': '8px', '--snow-drift': '-6px' },
  { left: '41%', '--snow-delay': '-2.8s', '--snow-duration': '10.0s', '--snow-size': '9px', '--snow-drift': '7px' },
  { left: '59%', '--snow-delay': '-6.2s', '--snow-duration': '11.8s', '--snow-size': '8px', '--snow-drift': '-7px' },
  { left: '76%', '--snow-delay': '-3.5s', '--snow-duration': '9.8s', '--snow-size': '10px', '--snow-drift': '6px' },
  { left: '91%', '--snow-delay': '-7.4s', '--snow-duration': '10.6s', '--snow-size': '9px', '--snow-drift': '-5px' }
];

type DashFireworkZone = 'open' | 'copy' | 'bar' | 'side';

type DashFireworkStyle = CSSProperties &
  Record<'--fw-delay' | '--fw-duration' | '--fw-size' | '--fw-rise' | '--fw-tilt' | '--fw-tail', string>;

type DashFireworkSpec = {
  style: DashFireworkStyle;
  tone: 'a' | 'b' | 'c';
  zone: DashFireworkZone;
};

const topbarFireworks: DashFireworkSpec[] = [
  {
    tone: 'a',
    zone: 'bar',
    style: {
      left: '16%',
      top: '24%',
      '--fw-size': '24px',
      '--fw-rise': '48px',
      '--fw-tilt': '-2deg',
      '--fw-tail': '16px',
      '--fw-duration': '3.8s',
      '--fw-delay': '-0.6s'
    }
  },
  {
    tone: 'b',
    zone: 'bar',
    style: {
      left: '52%',
      top: '22%',
      '--fw-size': '22px',
      '--fw-rise': '52px',
      '--fw-tilt': '2deg',
      '--fw-tail': '16px',
      '--fw-duration': '4.1s',
      '--fw-delay': '-2.1s'
    }
  },
  {
    tone: 'c',
    zone: 'bar',
    style: {
      left: '84%',
      top: '28%',
      '--fw-size': '26px',
      '--fw-rise': '44px',
      '--fw-tilt': '-3deg',
      '--fw-tail': '16px',
      '--fw-duration': '4.4s',
      '--fw-delay': '-1.3s'
    }
  },
  {
    tone: 'a',
    zone: 'bar',
    style: {
      left: '34%',
      top: '36%',
      '--fw-size': '20px',
      '--fw-rise': '46px',
      '--fw-tilt': '3deg',
      '--fw-tail': '16px',
      '--fw-duration': '4.6s',
      '--fw-delay': '-3.0s'
    }
  },
  {
    tone: 'b',
    zone: 'bar',
    style: {
      left: '70%',
      top: '34%',
      '--fw-size': '23px',
      '--fw-rise': '48px',
      '--fw-tilt': '-2deg',
      '--fw-tail': '16px',
      '--fw-duration': '3.9s',
      '--fw-delay': '-1.8s'
    }
  }
];

const sidebarFireworks: DashFireworkSpec[] = [
  {
    tone: 'a',
    zone: 'side',
    style: {
      left: '22%',
      top: '20%',
      '--fw-size': '28px',
      '--fw-rise': '95px',
      '--fw-tilt': '-3deg',
      '--fw-tail': '24px',
      '--fw-duration': '4.8s',
      '--fw-delay': '-1.2s'
    }
  },
  {
    tone: 'b',
    zone: 'side',
    style: {
      left: '74%',
      top: '38%',
      '--fw-size': '26px',
      '--fw-rise': '110px',
      '--fw-tilt': '3deg',
      '--fw-tail': '24px',
      '--fw-duration': '5.3s',
      '--fw-delay': '-2.8s'
    }
  },
  {
    tone: 'c',
    zone: 'side',
    style: {
      left: '28%',
      top: '62%',
      '--fw-size': '30px',
      '--fw-rise': '100px',
      '--fw-tilt': '-2deg',
      '--fw-tail': '24px',
      '--fw-duration': '5.0s',
      '--fw-delay': '-0.5s'
    }
  },
  {
    tone: 'a',
    zone: 'side',
    style: {
      left: '76%',
      top: '80%',
      '--fw-size': '32px',
      '--fw-rise': '115px',
      '--fw-tilt': '2deg',
      '--fw-tail': '24px',
      '--fw-duration': '5.4s',
      '--fw-delay': '-3.5s'
    }
  }
];

const welcomeFireworks: DashFireworkSpec[] = [
  {
    tone: 'a',
    zone: 'open',
    style: {
      left: '72%',
      top: '26%',
      '--fw-size': '42px',
      '--fw-rise': '120px',
      '--fw-tilt': '3deg',
      '--fw-tail': '26px',
      '--fw-duration': '4.4s',
      '--fw-delay': '-0.8s'
    }
  },
  {
    tone: 'b',
    zone: 'open',
    style: {
      left: '90%',
      top: '34%',
      '--fw-size': '34px',
      '--fw-rise': '110px',
      '--fw-tilt': '-4deg',
      '--fw-tail': '26px',
      '--fw-duration': '4.9s',
      '--fw-delay': '-2.6s'
    }
  },
  {
    tone: 'c',
    zone: 'copy',
    style: {
      left: '22%',
      top: '24%',
      '--fw-size': '32px',
      '--fw-rise': '115px',
      '--fw-tilt': '-2deg',
      '--fw-tail': '26px',
      '--fw-duration': '5.3s',
      '--fw-delay': '-1.5s'
    }
  },
  {
    tone: 'c',
    zone: 'open',
    style: {
      left: '58%',
      top: '22%',
      '--fw-size': '38px',
      '--fw-rise': '130px',
      '--fw-tilt': '-3deg',
      '--fw-tail': '26px',
      '--fw-duration': '4.7s',
      '--fw-delay': '-3.4s'
    }
  },
  {
    tone: 'a',
    zone: 'open',
    style: {
      left: '82%',
      top: '52%',
      '--fw-size': '36px',
      '--fw-rise': '95px',
      '--fw-tilt': '4deg',
      '--fw-tail': '26px',
      '--fw-duration': '5.1s',
      '--fw-delay': '-4.0s'
    }
  },
  {
    tone: 'b',
    zone: 'copy',
    style: {
      left: '39%',
      top: '32%',
      '--fw-size': '30px',
      '--fw-rise': '105px',
      '--fw-tilt': '2deg',
      '--fw-tail': '26px',
      '--fw-duration': '5.6s',
      '--fw-delay': '-2.1s'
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

function DashFireworkShell({ style, tone, zone }: DashFireworkSpec) {
  return (
    <span className='dash-fw-shell' data-fw={tone} data-zone={zone} style={style}>
      <span className='dash-fw-rocket' />
      <span className='dash-fw-flash' />
      <svg className='dash-fw-burst' viewBox='0 0 64 64' fill='none'>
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
      <svg className='dash-fw-sparks' viewBox='0 0 64 64' fill='none'>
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

function DashFireworks({ items, className }: { items: DashFireworkSpec[]; className: string }) {
  return (
    <span className={className}>
      {items.map((item, index) => (
        <DashFireworkShell key={index} style={item.style} tone={item.tone} zone={item.zone} />
      ))}
    </span>
  );
}

function TopbarSnow() {
  return (
    <span className='dash-xmas-topbar-snow'>
      {topbarFlakes.map((style, index) => (
        <IconSnowflake key={index} style={style} stroke={1.25} />
      ))}
    </span>
  );
}

function SidebarSnow() {
  return (
    <span className='dash-xmas-sidebar-snow'>
      {sidebarFlakes.map((style, index) => (
        <IconSnowflake key={index} style={style} stroke={1.2} />
      ))}
    </span>
  );
}

function WelcomeSnowCap() {
  return (
    <>
      <svg className='dash-xmas-welcome-snowcap' viewBox='0 0 1200 44' preserveAspectRatio='none' fill='none'>
        <defs>
          <linearGradient id='dash-welcome-snowcap-fill' x1='0' y1='0' x2='0' y2='1'>
            <stop className='dash-xmas-snowcap-stop-top' offset='0%' />
            <stop className='dash-xmas-snowcap-stop-mid' offset='62%' />
            <stop className='dash-xmas-snowcap-stop-bottom' offset='100%' />
          </linearGradient>
        </defs>
        <path
          className='dash-xmas-snowcap-back'
          d='M0 0H1200V22C1110 29 1020 20 915 19C810 18 725 25 610 18C495 11 405 19 295 24C185 29 90 24 0 21V0Z'
        />
        <path
          className='dash-xmas-snowcap-front'
          fill='url(#dash-welcome-snowcap-fill)'
          d='M0 0H1200V17C1115 24 1025 14 920 14C815 14 730 20 615 13C500 6 410 15 300 19C190 23 95 19 0 16V0Z'
        />
        <path
          className='dash-xmas-snowcap-rim'
          d='M0 16C95 19 190 23 300 19C410 15 500 6 615 13C730 20 815 14 920 14C1025 14 1115 24 1200 17'
        />
      </svg>
      <span className='dash-xmas-welcome-snow'>
        {welcomeFlakes.map((style, index) => (
          <IconSnowflake key={index} style={style} stroke={1.3} />
        ))}
      </span>
    </>
  );
}

function WelcomeNewYearCanopy() {
  return (
    <>
      <svg className='dash-new-year-welcome-canopy' viewBox='0 0 1200 44' preserveAspectRatio='none' fill='none'>
        <defs>
          <linearGradient id='dash-welcome-ny-fill' x1='0' y1='0' x2='1' y2='0'>
            <stop className='dash-new-year-canopy-start' offset='0%' />
            <stop className='dash-new-year-canopy-mid' offset='50%' />
            <stop className='dash-new-year-canopy-end' offset='100%' />
          </linearGradient>
        </defs>
        <path
          className='dash-new-year-canopy-fill'
          fill='url(#dash-welcome-ny-fill)'
          d='M0 0H1200V18C1080 26 960 12 810 16C660 20 540 8 390 15C240 22 120 14 0 19V0Z'
        />
        <path
          className='dash-new-year-canopy-rim'
          d='M0 19C120 14 240 22 390 15C540 8 660 20 810 16C960 12 1080 26 1200 18'
        />
      </svg>
      <DashFireworks items={welcomeFireworks} className='dash-new-year-welcome-fireworks' />
    </>
  );
}

function WelcomeTetCanopy() {
  return (
    <>
      <svg className='dash-tet-welcome-canopy' viewBox='0 0 1200 44' preserveAspectRatio='none' fill='none'>
        <defs>
          <linearGradient id='dash-welcome-tet-fill' x1='0' y1='0' x2='1' y2='0'>
            <stop className='dash-tet-canopy-start' offset='0%' />
            <stop className='dash-tet-canopy-mid' offset='50%' />
            <stop className='dash-tet-canopy-end' offset='100%' />
          </linearGradient>
        </defs>
        <path
          className='dash-tet-canopy-fill'
          fill='url(#dash-welcome-tet-fill)'
          d='M0 0H1200V17C1105 25 1015 12 900 16C785 20 680 9 565 15C450 21 345 10 230 16C115 22 50 16 0 18V0Z'
        />
        <path
          className='dash-tet-canopy-rim'
          d='M0 18C50 16 115 22 230 16C345 10 450 21 565 15C680 9 785 20 900 16C1015 12 1105 25 1200 17'
        />
      </svg>
      <DashFireworks items={welcomeFireworks} className='dash-tet-welcome-fireworks' />
    </>
  );
}

function XmasDecoration({ slot }: { slot: DashboardDecorationSlot }) {
  return (
    <>
      {slot === 'brand' && <img className='dash-xmas-brand-hat' src={santaHatUrl} alt='' />}
      {slot === 'topbar' && (
        <>
          <TopbarSnow />
          <img className='dash-xmas-topbar-lights' src={christmasLightsUrl} alt='' />
          <IconStarFilled className='dash-xmas-topbar-star' />
        </>
      )}
      {slot === 'sidebar-header' && <img className='dash-xmas-sidebar-sprig' src={pineSprigUrl} alt='' />}
      {slot === 'sidebar-body' && <SidebarSnow />}
      {slot === 'sidebar-credit' && (
        <span className='dash-xmas-credit-mark'>
          <IconChristmasTree className='dash-xmas-credit-tree' stroke={1.6} />
          <IconStarFilled className='dash-xmas-credit-star' />
        </span>
      )}
      {slot === 'welcome-banner' && <WelcomeSnowCap />}
    </>
  );
}

function NewYearDecoration({ slot }: { slot: DashboardDecorationSlot }) {
  return (
    <>
      {slot === 'brand' && <img className='dash-new-year-brand-crest' src={midnightStarCrestUrl} alt='' />}
      {slot === 'topbar' && (
        <>
          <DashFireworks items={topbarFireworks} className='dash-new-year-topbar-fireworks' />
          <img className='dash-new-year-topbar-garland' src={starGarlandUrl} alt='' />
          <IconStarFilled className='dash-new-year-topbar-star' />
        </>
      )}
      {slot === 'sidebar-header' && <img className='dash-new-year-sidebar-burst' src={fireworkBurstUrl} alt='' />}
      {slot === 'sidebar-body' && (
        <DashFireworks items={sidebarFireworks} className='dash-new-year-sidebar-fireworks' />
      )}
      {slot === 'sidebar-credit' && (
        <span className='dash-new-year-credit-mark'>
          <IconSparkles className='dash-new-year-credit-sparkle' stroke={1.6} />
          <IconStarFilled className='dash-new-year-credit-star' />
        </span>
      )}
      {slot === 'welcome-banner' && <WelcomeNewYearCanopy />}
    </>
  );
}

function TetDecoration({ slot }: { slot: DashboardDecorationSlot }) {
  return (
    <>
      {slot === 'brand' && <img className='dash-tet-brand-non' src={miniNonLaUrl} alt='' />}
      {slot === 'topbar' && (
        <>
          <DashFireworks items={topbarFireworks} className='dash-tet-topbar-fireworks' />
          <img className='dash-tet-topbar-garland' src={springGarlandUrl} alt='' />
          <IconFlowerFilled className='dash-tet-topbar-flower' />
        </>
      )}
      {slot === 'sidebar-header' && <img className='dash-tet-sidebar-branch' src={blossomBranchUrl} alt='' />}
      {slot === 'sidebar-body' && <DashFireworks items={sidebarFireworks} className='dash-tet-sidebar-fireworks' />}
      {slot === 'sidebar-credit' && (
        <span className='dash-tet-credit-mark'>
          <IconFlowerFilled className='dash-tet-credit-peach' />
          <IconFlowerFilled className='dash-tet-credit-apricot' />
        </span>
      )}
      {slot === 'welcome-banner' && <WelcomeTetCanopy />}
    </>
  );
}

const seasonalDecorations: Record<'xmas' | 'new-year' | 'tet', typeof XmasDecoration> = {
  xmas: XmasDecoration,
  'new-year': NewYearDecoration,
  tet: TetDecoration
};

export interface DashboardDecorationOverride {
  appearance: DashboardAppearance;
  animate: boolean;
}

export function DashboardDecoration({
  slot,
  override
}: {
  slot: DashboardDecorationSlot;
  override?: DashboardDecorationOverride;
}) {
  const ctx = useDashboardAppearance();
  const appearance = override?.appearance ?? ctx.appearance;
  const animate = override ? override.animate : ctx.effectsOn && !ctx.paused;

  if (!appearance.decorEnabled || appearance.themeId === 'default') return null;

  const theme = appearance.themeId;
  if (isSeasonTheme(theme)) {
    return (
      <div className='dash-theme-decoration' aria-hidden='true'>
        <div className={`dash-season-decoration dash-season-${slot}`} data-season={theme} data-animate={animate}>
          <SeasonDecoration season={theme} slot={slot} />
        </div>
      </div>
    );
  }
  const Decoration = seasonalDecorations[theme];
  return (
    <div className='dash-theme-decoration' aria-hidden='true'>
      <div className={`dash-${theme}-decoration dash-${theme}-${slot}`} data-animate={animate}>
        <Decoration slot={slot} />
      </div>
    </div>
  );
}
