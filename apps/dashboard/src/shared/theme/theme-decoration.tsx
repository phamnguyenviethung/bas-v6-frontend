import type { CSSProperties } from 'react';
import { IconChristmasTree, IconSnowflake, IconStarFilled } from '@tabler/icons-react';
import { christmasLightsUrl, pineSprigUrl, santaHatUrl } from '@bas/ui/xmas-assets';
import type { DashboardAppearance, DashboardDecorationSlot } from './types';
import { useDashboardAppearance } from './theme-provider';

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

  if (!appearance.decorEnabled || appearance.themeId !== 'xmas') return null;

  return (
    <div className='dash-theme-decoration' aria-hidden='true'>
      <div className={`dash-xmas-decoration dash-xmas-${slot}`} data-animate={animate}>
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
      </div>
    </div>
  );
}
