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
      <svg className='dash-xmas-welcome-snowcap' viewBox='0 0 1200 40' preserveAspectRatio='none' fill='none'>
        <path
          className='dash-xmas-snowcap-back'
          d='M0 0H1200V15C1145 27 1090 12 1030 22C965 32 910 14 845 24C785 33 725 13 660 22C595 31 535 12 470 23C405 33 345 14 280 24C215 34 155 15 95 23C50 29 22 20 0 17V0Z'
        />
        <path
          className='dash-xmas-snowcap-front'
          d='M0 0H1200V10C1150 21 1105 9 1045 16C980 24 925 8 860 17C795 26 735 9 670 16C605 24 545 8 480 17C415 25 355 9 290 17C225 25 165 9 105 16C58 22 24 14 0 12V0Z'
        />
      </svg>
      <span className='dash-xmas-welcome-snow'>
        {welcomeFlakes.map((style, index) => (
          <IconSnowflake key={index} style={style} stroke={1.25} />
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
