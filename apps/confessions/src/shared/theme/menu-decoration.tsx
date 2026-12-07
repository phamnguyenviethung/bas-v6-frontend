import type { ReactNode } from 'react';
import type { ThemeId } from './types';
import { useSiteTheme } from './theme-provider';
import { Bloom, Tulip, flagStar } from './season-hero-scenes';

/*
 * A small vignette in the empty right half of the mobile menu, one per preset.
 * viewBox 200×200, anchored right; labels sit on the left and stay clear.
 * Fills reuse the .season-scene classes; menu-decoration.css maps each preset's
 * accents onto --festive-a/b/c for this element only.
 */

function Vignette({ children }: { children: ReactNode }) {
  return (
    <svg
      className='menu-scene season-scene'
      viewBox='0 0 200 200'
      preserveAspectRatio='xMaxYMid meet'
      aria-hidden='true'
      focusable='false'
    >
      {children}
    </svg>
  );
}

function Snowflake({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <path
      className='s-flake'
      d={`M${x} ${y - r}V${y + r}M${x - r * 0.87} ${y - r / 2}L${x + r * 0.87} ${y + r / 2}M${x - r * 0.87} ${y + r / 2}L${x + r * 0.87} ${y - r / 2}`}
    />
  );
}

function Burst({ x, y, r, tone }: { x: number; y: number; r: number; tone: 'a' | 'b' | 'c' }) {
  const rays = Array.from({ length: 10 }, (_, i) => (i * Math.PI) / 5);
  return (
    <g className={`s-burst-${tone}`}>
      {rays.map((a) => (
        <path
          key={a}
          d={`M${x + Math.cos(a) * r * 0.35} ${y + Math.sin(a) * r * 0.35}L${x + Math.cos(a) * r} ${y + Math.sin(a) * r}`}
        />
      ))}
      <circle className={`f-${tone}`} cx={x} cy={y} r={r * 0.14} />
    </g>
  );
}

const heart = (x: number, y: number, s: number) =>
  `M${x} ${y}c${-5 * s}-${7 * s}-${15 * s}-${2 * s}-${10 * s} ${6 * s}l${10 * s} ${9 * s} ${10 * s}-${9 * s}c${5 * s}-${8 * s}-${5 * s}-${13 * s}-${10 * s}-${6 * s}Z`;

function DefaultMenu() {
  return (
    <Vignette>
      <path className='s-flight' d='M70 46c30-10 52 6 44 26-8 18-34 8-24-10 12-22 50-12 62 18' />
      <g transform='translate(62 46) rotate(-16)'>
        <path className='f-paper s-plane' d='M-12-6L14 0-12 7-7 1Z' />
      </g>
      <g transform='rotate(-10 150 150)'>
        <rect className='f-paper s-ink' x={106} y={122} width={86} height={58} rx={6} />
        <path className='s-ink' d='M108 126l41 30 41-30' />
        <path className='f-a' d={heart(149, 150, 0.9)} />
      </g>
      <Bloom x={172} y={44} r={16} tone='a' />
      <path className='f-c' d='M128 86l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1Z' />
      <circle className='f-b-soft' cx={96} cy={118} r={5} />
      <circle className='f-b-soft' cx={186} cy={94} r={4} />
    </Vignette>
  );
}

function XmasMenu() {
  return (
    <Vignette>
      <path className='s-trunk-thin' d='M204 4C176 22 150 30 118 34' />
      {[130, 146, 162, 178, 194].map((x, i) => (
        <path
          key={x}
          className='s-needle'
          d={`M${x} ${32 - i * 4}l-8-12M${x} ${32 - i * 4}l-4 12M${x + 6} ${30 - i * 4}l-6-13M${x + 6} ${30 - i * 4}l-1 13`}
        />
      ))}
      <path className='s-faint' d='M140 30v40M176 18v62' />
      <circle className='f-a s-ink' cx={140} cy={80} r={11} />
      <rect className='f-c' x={136} y={66} width={8} height={5} rx={1} />
      <circle className='f-c s-ink' cx={176} cy={90} r={13} />
      <rect className='f-a' x={171} y={74} width={10} height={5} rx={1} />
      <path className='s-paper' d='M168 90h16M170 96h12' />
      <Snowflake x={104} y={72} r={7} />
      <Snowflake x={190} y={130} r={6} />
      <Snowflake x={124} y={124} r={5} />
      <path className='f-paper s-faint' d='M70 200C100 172 130 182 152 170 172 160 190 166 204 156V200Z' />
    </Vignette>
  );
}

function NewYearMenu() {
  return (
    <Vignette>
      <Burst x={160} y={56} r={34} tone='a' />
      <Burst x={112} y={104} r={20} tone='b' />
      <Burst x={180} y={140} r={24} tone='c' />
      <path className='s-trail' d='M160 196C158 150 162 110 160 92M112 200c-2-30 2-56 0-74' />
      {[
        [96, 40, 'a'],
        [134, 150, 'b'],
        [196, 92, 'a'],
        [120, 62, 'c']
      ].map(([x, y, t]) => (
        <rect
          key={`${x}-${y}`}
          className={`f-${t}`}
          x={x as number}
          y={y as number}
          width={6}
          height={3}
          rx={1}
          transform={`rotate(${(x as number) % 50} ${x} ${y})`}
        />
      ))}
    </Vignette>
  );
}

function TetMenu() {
  return (
    <Vignette>
      <path className='s-branch' d='M206 8C178 30 150 44 112 52M168 34c-6 14-4 30 4 44M140 46c-12 4-22 12-28 24' />
      {[
        [118, 52, 10, 'c'],
        [140, 44, 9, 'b'],
        [164, 34, 11, 'c'],
        [188, 20, 9, 'b'],
        [172, 76, 9, 'c'],
        [110, 72, 8, 'b']
      ].map(([x, y, r, t]) => (
        <Bloom key={`${x}-${y}`} x={x as number} y={y as number} r={r as number} tone={t as 'b'} />
      ))}
      <g transform='rotate(8 160 150)'>
        <rect className='f-a s-ink' x={136} y={118} width={48} height={66} rx={5} />
        <path className='s-paper' d='M136 132l24 14 24-14' />
        <circle className='f-c' cx={160} cy={160} r={12} />
        <text className='menu-loc' x={160} y={164} textAnchor='middle'>
          Lộc
        </text>
      </g>
      <ellipse className='f-b' cx={112} cy={130} rx={4} ry={2.6} transform='rotate(30 112 130)' />
      <ellipse className='f-c' cx={196} cy={110} rx={4} ry={2.6} transform='rotate(-20 196 110)' />
    </Vignette>
  );
}

function WomensDayMenu() {
  return (
    <Vignette>
      <Tulip x={118} y={196} h={58} tone='b' lean={-14} />
      <Tulip x={138} y={196} h={86} tone='a' lean={-6} />
      <Tulip x={158} y={196} h={104} tone='c' />
      <Tulip x={176} y={196} h={78} tone='a' lean={8} />
      <Tulip x={192} y={196} h={60} tone='b' lean={14} />
      <path className='f-leaf' d='M150 196c-14-14-16-30-12-44 8 14 14 28 12 44ZM170 196c12-14 16-28 14-42-10 12-16 26-14 42Z' />
      <Bloom x={128} y={150} r={10} tone='paper' />
      <g transform='rotate(-8 124 58)'>
        <rect className='f-paper s-ink' x={100} y={42} width={48} height={32} rx={4} />
        <text className='menu-tag' x={124} y={64} textAnchor='middle'>
          8/3
        </text>
      </g>
      <path className='f-b-soft' d={heart(176, 36, 0.8)} />
    </Vignette>
  );
}

function GraduationMenu() {
  return (
    <Vignette>
      <path className='s-branch' d='M206 4C180 26 150 36 112 40M164 30c4 16 0 30-8 42' />
      <ellipse className='f-leaf-soft' cx={150} cy={30} rx={42} ry={16} />
      <ellipse className='f-leaf-soft' cx={186} cy={42} rx={26} ry={14} />
      {[
        [122, 40, 8, 'a'],
        [144, 26, 9, 'b'],
        [168, 22, 8, 'a'],
        [158, 60, 8, 'a'],
        [190, 34, 7, 'b'],
        [134, 52, 6, 'b']
      ].map(([x, y, r, t]) => (
        <g key={`${x}-${y}`}>
          <circle className={`f-${t}`} cx={x as number} cy={y as number} r={r as number} />
          <circle className='f-c' cx={(x as number) - 4} cy={(y as number) + 5} r={(r as number) * 0.4} />
        </g>
      ))}
      {[
        [112, 92],
        [176, 104],
        [140, 128],
        [196, 150]
      ].map(([x, y], i) => (
        <ellipse key={x} className={i % 2 ? 'f-b' : 'f-a'} cx={x} cy={y} rx={4} ry={2.6} transform={`rotate(${i * 40} ${x} ${y})`} />
      ))}
      <g transform='rotate(-8 160 168)'>
        <path className='f-ink' d='M128 164l32-14 32 14-32 14Z' />
        <path className='f-house-2 s-ink' d='M142 170v14c10 6 26 6 36 0v-14l-18 8Z' />
        <path className='s-tassel' d='M188 166v16' />
        <circle className='f-c' cx={188} cy={184} r={3} />
      </g>
    </Vignette>
  );
}

function SummerMenu() {
  return (
    <Vignette>
      <circle className='f-sun-glow' cx={186} cy={18} r={62} />
      <circle className='f-b' cx={186} cy={18} r={34} />
      <path className='s-sun' d='M138 18h-16M148 52l-12 10M178 64l-4 16M200 62l6 14' />
      <path className='s-faint' d='M108 74q6-6 11 0q5-6 11 0' />
      <path className='f-sea' d='M0 156c30-6 50 4 80-2 20-6 40 6 60 0s40-6 64 0V200H0Z' />
      <path className='s-wave' d='M40 172h20M96 170h22M140 178h30M110 188h18M176 166h20' />
      <path className='f-paper s-ink' d='M146 150V112l26 36Z' />
      <path className='f-a s-ink' d='M144 150V118l-20 30Z' />
      <path className='f-basket s-ink' d='M122 152h56l-8 10h-40Z' />
    </Vignette>
  );
}

function ExamMenu() {
  return (
    <Vignette>
      <g transform='rotate(4 156 110)'>
        <rect className='f-paper' x={112} y={20} width={96} height={172} rx={6} />
        <path className='s-grid' d='M112 48H208M112 76H208M112 104H208M112 132H208M112 160H208M140 20V192M168 20V192M196 20V192' />
        <path className='s-margin' d='M124 20V192' />
      </g>
      <path className='s-flight' d='M84 186c-14-30 8-46 26-36 16 10-2 32-14 18-14-16 6-50 40-74 26-18 46-40 52-64' />
      <g transform='translate(190 28) rotate(-60)'>
        <path className='f-paper s-plane' d='M-12-6L14 0-12 7-7 1Z' />
      </g>
      <ellipse className='s-score' cx={160} cy={130} rx={20} ry={15} transform='rotate(-8 160 130)' />
      <text className='scene-score menu-score' x={160} y={137} textAnchor='middle'>
        10
      </text>
      <path className='s-doodle' d='M150 62l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z' />
    </Vignette>
  );
}

function BackToSchoolMenu() {
  return (
    <Vignette>
      {[
        [150, 40, 18, 'b'],
        [178, 54, 16, 'a'],
        [128, 66, 15, 'c'],
        [164, 84, 14, 'a']
      ].map(([x, y, r, t]) => (
        <g key={x}>
          <path className='s-string' d={`M${x} ${(y as number) + (r as number)}L160 150`} />
          <ellipse className={`f-${t}`} cx={x as number} cy={y as number} rx={(r as number) * 0.86} ry={r as number} />
          <ellipse className='f-shine' cx={(x as number) - 4} cy={(y as number) - 5} rx={2.4} ry={4} />
        </g>
      ))}
      <path className='s-ink' d='M146 150c0-14 28-14 28 0' />
      <rect className='f-b s-ink' x={132} y={148} width={56} height={48} rx={12} />
      <rect className='f-b-soft s-ink' x={142} y={166} width={36} height={22} rx={6} />
      <path className='f-a' d='M160 158c-6-6-14-6-16-2 4 4 10 4 16 2Zm0 0c6-6 14-6 16-2-4 4-10 4-16 2Z' />
      <path className='f-c' d='M112 120l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z' />
    </Vignette>
  );
}

function TeachersDayMenu() {
  return (
    <Vignette>
      <rect className='f-wood s-ink' x={104} y={30} width={100} height={70} rx={5} />
      <rect className='f-board' x={110} y={36} width={88} height={58} rx={2} />
      <text className='menu-chalk' x={154} y={72} textAnchor='middle'>
        20/11
      </text>
      <path className='s-leaf' d='M150 196l-10-50M158 196l4-58M166 196l14-44' />
      <Bloom x={140} y={146} r={11} tone='a' />
      <Bloom x={162} y={138} r={12} tone='b' />
      <Bloom x={180} y={152} r={10} tone='a' />
      <path className='f-vase s-ink' d='M144 166h30c3 8 5 16 5 22 0 6-6 8-20 8s-20-2-20-8c0-6 2-14 5-22Z' />
      <path className='f-c' d='M116 128c6-4 12-2 14 4-6 4-12 2-14-4Z' />
    </Vignette>
  );
}

function VietnamMenu() {
  return (
    <Vignette>
      <path className='s-pole' d='M134 196V26' />
      <circle className='f-core-gold' cx={134} cy={22} r={4} />
      <path className='f-quoc-ky' d='M134 30c22-5 44 5 66 0v44c-22 5-44-5-66 0Z' />
      <path className='f-quoc-ky-star' d={flagStar(167, 52, 13.2)} />
      <path className='f-pond' d='M60 176c30-6 60 4 90-2s40-4 54 0V200H60Z' />
      <ellipse className='f-leaf-soft' cx={170} cy={180} rx={26} ry={8} />
      <path className='s-leaf' d='M178 178v-34' />
      <g transform='translate(178 146) scale(.62)'>
        {[-40, 40, -18, 18, 0].map((a) => (
          <path key={a} className={a === 0 ? 'f-c' : 'f-c-soft-petal'} d='M0 0C-9-10-9-28 0-38 9-28 9-10 0 0Z' transform={`rotate(${a})`} />
        ))}
      </g>
      <path className='f-c' d='M112 120l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z' />
    </Vignette>
  );
}

const menuPresets: Record<ThemeId, () => ReactNode> = {
  default: DefaultMenu,
  xmas: XmasMenu,
  'new-year': NewYearMenu,
  tet: TetMenu,
  'womens-day': WomensDayMenu,
  graduation: GraduationMenu,
  summer: SummerMenu,
  exam: ExamMenu,
  'back-to-school': BackToSchoolMenu,
  'teachers-day': TeachersDayMenu,
  vietnam: VietnamMenu
};

export function ThemeMenuDecoration() {
  const { appearance } = useSiteTheme();
  if (!appearance.decorEnabled) return null;
  const Menu = menuPresets[appearance.themeId];
  return (
    <div className='menu-decoration' aria-hidden='true'>
      <Menu />
    </div>
  );
}
