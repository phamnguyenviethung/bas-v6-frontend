import type { ReactNode } from 'react';

/*
 * A small written greeting for the Xmas, New Year and Tết heroes, so the occasion reads at a
 * glance. Each has its own form (a gift tag, a ribbon, a red scroll) and sits in the free
 * lower-left corner of the hero; hero-greetings.css places and colours them.
 */

function Greeting({ kind, children }: { kind: 'xmas' | 'new-year' | 'tet'; children: ReactNode }) {
  return (
    <svg className={`hero-greeting hero-greeting-${kind}`} viewBox='0 0 140 80' aria-hidden='true' focusable='false'>
      {children}
    </svg>
  );
}

export function XmasGreeting() {
  return (
    <Greeting kind='xmas'>
      <path className='hg-string' d='M128 40c8-4 10-14 6-22' />
      <path className='hg-card' d='M16 16h98l18 24-18 24H16a8 8 0 01-8-8V24a8 8 0 018-8Z' />
      <circle className='hg-hole' cx={120} cy={40} r={3.5} />
      <path className='hg-leaf' d='M10 20c6-10 16-12 22-8-6 2-10 8-10 14-4-4-8-6-12-6Z' />
      <path className='hg-leaf' d='M14 28c-2-10 4-18 12-20-2 6 0 12 4 16-6 0-12 2-16 4Z' />
      <circle className='hg-berry' cx={22} cy={22} r={3.2} />
      <circle className='hg-berry' cx={28} cy={26} r={2.6} />
      <text className='hg-title' x={64} y={38} textAnchor='middle'>
        Giáng sinh
      </text>
      <text className='hg-sub' x={64} y={55} textAnchor='middle'>
        an lành
      </text>
    </Greeting>
  );
}

export function NewYearGreeting() {
  return (
    <Greeting kind='new-year'>
      <path className='hg-tail' d='M6 30h20v34H6l8-17Z' />
      <path className='hg-tail' d='M134 30h-20v34h20l-8-17Z' />
      <path className='hg-fold' d='M20 58l6 6V58ZM120 58l-6 6V58Z' />
      <rect className='hg-card' x={20} y={18} width={100} height={40} rx={3} />
      <text className='hg-sub' x={70} y={33} textAnchor='middle'>
        HAPPY
      </text>
      <text className='hg-title' x={70} y={51} textAnchor='middle'>
        New Year
      </text>
      <path className='hg-star' d='M24 6l1.6 3.6 3.9.4-2.9 2.6.8 3.9-3.4-2-3.4 2 .8-3.9-2.9-2.6 3.9-.4Z' />
      <path className='hg-star' d='M116 66l1.2 2.7 3 .3-2.2 2 .6 2.9-2.6-1.5-2.6 1.5.6-2.9-2.2-2 3-.3Z' />
    </Greeting>
  );
}

export function TetGreeting() {
  return (
    <Greeting kind='tet'>
      <path className='hg-string' d='M40 14L70 4l30 10' />
      <rect className='hg-roller' x={6} y={12} width={10} height={58} rx={4} />
      <rect className='hg-roller' x={124} y={12} width={10} height={58} rx={4} />
      <rect className='hg-card' x={14} y={16} width={112} height={50} rx={2} />
      <rect className='hg-frame' x={19} y={21} width={102} height={40} rx={1} />
      <text className='hg-sub' x={70} y={38} textAnchor='middle'>
        Chúc Mừng
      </text>
      <text className='hg-title' x={70} y={55} textAnchor='middle'>
        Năm Mới
      </text>
    </Greeting>
  );
}
