import type { ReactNode } from 'react';
import type { ThemeId } from './types';
import { useDashboardAppearance } from './theme-provider';

/*
 * A low scene in the empty space at the foot of the mobile navigation drawer, above the
 * version row; one per preset. viewBox 300×180, ground at y≈176, top fades out so links
 * that reach down stay readable. drawer-decoration.css maps each preset's accents onto
 * --dd-a/b/c, so light and dark stay in step.
 */

const tones = ['a', 'b', 'c'] as const;
type Tone = (typeof tones)[number] | 'paper';

function Scene({ children }: { children: ReactNode }) {
  return (
    <svg
      className='drawer-scene'
      viewBox='0 0 300 180'
      preserveAspectRatio='xMidYMax meet'
      aria-hidden='true'
      focusable='false'
    >
      {children}
    </svg>
  );
}

function Bloom({ x, y, r, tone }: { x: number; y: number; r: number; tone: Tone }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <circle
          key={deg}
          className={`f-${tone}`}
          cx={Math.cos((deg * Math.PI) / 180) * r * 0.62}
          cy={Math.sin((deg * Math.PI) / 180) * r * 0.62}
          r={r * 0.52}
        />
      ))}
      <circle className='f-core' r={r * 0.3} />
    </g>
  );
}

function Tulip({ x, h, tone, lean = 0 }: { x: number; h: number; tone: Tone; lean?: number }) {
  const y = 176;
  const tx = x + lean;
  return (
    <g>
      <path className='s-leaf' d={`M${x} ${y}Q${x + lean * 0.2} ${y - h * 0.5} ${tx} ${y - h}`} />
      <path className={`f-${tone}`} d={`M${tx - 7} ${y - h + 2}c0-9 3-14 7-16 4 2 7 7 7 16-2 5-12 5-14 0Z`} />
    </g>
  );
}

function Burst({ x, y, r, tone }: { x: number; y: number; r: number; tone: Tone }) {
  return (
    <g className={`s-${tone}`}>
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i * Math.PI) / 5;
        return (
          <path
            key={i}
            d={`M${x + Math.cos(a) * r * 0.35} ${y + Math.sin(a) * r * 0.35}L${x + Math.cos(a) * r} ${y + Math.sin(a) * r}`}
          />
        );
      })}
      <circle className={`f-${tone}`} cx={x} cy={y} r={r * 0.14} />
    </g>
  );
}

const heart = (x: number, y: number, s: number) =>
  `M${x} ${y}c${-5 * s}-${7 * s}-${15 * s}-${2 * s}-${10 * s} ${6 * s}l${10 * s} ${9 * s} ${10 * s}-${9 * s}c${5 * s}-${8 * s}-${5 * s}-${13 * s}-${10 * s}-${6 * s}Z`;

const star = (x: number, y: number, s: number) =>
  `M${x} ${y - 10 * s}l${3 * s} ${7 * s} ${8 * s} ${1 * s}-${6 * s} ${5 * s} ${2 * s} ${8 * s}-${7 * s}-${4 * s}-${7 * s} ${4 * s} ${2 * s}-${8 * s}-${6 * s}-${5 * s} ${8 * s}-${1 * s}Z`;

function DefaultScene() {
  return (
    <Scene>
      <path className='f-ground' d='M0 162c60-10 120 6 180-2s90-10 120 0V180H0Z' />
      <path className='s-trail' d='M40 120c20-40 60-46 70-24 8 18-20 26-22 8-2-22 40-34 80-20' />
      <g transform='translate(36 124) rotate(-50)'>
        <path className='f-paper s-ink' d='M-12-6L14 0-12 7-7 1Z' />
      </g>
      <g transform='rotate(-8 236 142)'>
        <rect className='f-paper s-ink' x={196} y={118} width={80} height={52} rx={6} />
        <path className='s-ink' d='M198 122l38 26 38-26' />
        <path className='f-a' d={heart(236, 144, 0.85)} />
      </g>
      <Bloom x={150} y={150} r={14} tone='a' />
      <path className='s-leaf' d='M150 164v12' />
      <path className='f-c' d={star(266, 92, 1)} />
      <circle className='f-b-soft' cx={110} cy={150} r={5} />
      <circle className='f-b-soft' cx={186} cy={96} r={4} />
    </Scene>
  );
}

function XmasScene() {
  return (
    <Scene>
      <path className='f-snow s-faint' d='M0 150c50-14 90-4 140 6s100-20 160-8V180H0Z' />
      <path className='f-leaf' d='M244 54l-22 34h12l-18 28h12l-20 30h72l-20-30h12l-18-28h12Z' />
      <rect className='f-trunk' x={238} y={146} width={12} height={14} rx={2} />
      <path className='f-c' d={star(244, 50, 0.9)} />
      <circle className='f-a' cx={236} cy={96} r={4} />
      <circle className='f-c' cx={254} cy={116} r={4} />
      <circle className='f-a' cx={232} cy={132} r={4} />
      <rect className='f-a s-ink' x={168} y={132} width={34} height={28} rx={3} />
      <path className='s-paper' d='M185 132v28M168 144h34' />
      <path className='s-c' d='M185 132c-6-10-16-6-10 0M185 132c6-10 16-6 10 0' />
      {[
        [40, 70, 7],
        [96, 40, 5],
        [130, 92, 6],
        [290, 70, 5],
        [70, 118, 4]
      ].map(([x, y, r]) => (
        <path
          key={x}
          className='s-flake'
          d={`M${x} ${y - r}V${y + r}M${x - r * 0.87} ${y - r / 2}L${x + r * 0.87} ${y + r / 2}M${x - r * 0.87} ${y + r / 2}L${x + r * 0.87} ${y - r / 2}`}
        />
      ))}
    </Scene>
  );
}

function NewYearScene() {
  const skyline: [number, number, number][] = [
    [0, 30, 40],
    [30, 26, 62],
    [56, 34, 34],
    [90, 22, 80],
    [112, 40, 46],
    [152, 26, 58],
    [178, 36, 38],
    [214, 24, 70],
    [238, 34, 44],
    [272, 28, 56]
  ];
  return (
    <Scene>
      <Burst x={70} y={52} r={30} tone='a' />
      <Burst x={160} y={34} r={22} tone='b' />
      <Burst x={240} y={64} r={28} tone='c' />
      <path className='s-trail' d='M70 136V86M160 130V60M240 130V96' />
      {skyline.map(([x, w, h]) => (
        <g key={x}>
          <rect className='f-ground' x={x} y={176 - h} width={w} height={h} />
          <rect className='f-window' x={x + w * 0.3} y={176 - h + 10} width={w * 0.4} height={6} rx={1} />
        </g>
      ))}
      {[
        [30, 96, 'a'],
        [120, 70, 'c'],
        [200, 100, 'a'],
        [280, 30, 'b']
      ].map(([x, y, t]) => (
        <rect
          key={x}
          className={`f-${t}`}
          x={x as number}
          y={y as number}
          width={6}
          height={3}
          rx={1}
          transform={`rotate(${x} ${x} ${y})`}
        />
      ))}
    </Scene>
  );
}

function TetScene() {
  return (
    <Scene>
      <path className='f-ground' d='M0 166c80-8 160 4 300-2V180H0Z' />
      <path className='s-branch' d='M306 20C270 40 236 52 190 58M250 46c-4 16 2 32 12 42M214 56c-14 6-22 16-26 30' />
      {[
        [196, 58, 10, 'c'],
        [222, 50, 9, 'b'],
        [250, 40, 11, 'c'],
        [280, 28, 9, 'b'],
        [262, 88, 9, 'c'],
        [190, 84, 8, 'b']
      ].map(([x, y, r, t]) => (
        <Bloom key={x} x={x as number} y={y as number} r={r as number} tone={t as Tone} />
      ))}
      <g transform='rotate(-8 60 136)'>
        <rect className='f-a s-ink' x={38} y={104} width={44} height={60} rx={5} />
        <path className='s-paper' d='M38 118l22 12 22-12' />
        <circle className='f-c' cx={60} cy={144} r={8} />
      </g>
      <path className='f-leaf s-ink' d='M110 142h40v30h-40Z' />
      <path className='s-paper' d='M130 142v30M110 157h40' />
      <ellipse className='f-b' cx={150} cy={110} rx={4} ry={2.6} transform='rotate(30 150 110)' />
      <ellipse className='f-c' cx={226} cy={130} rx={4} ry={2.6} transform='rotate(-20 226 130)' />
    </Scene>
  );
}

function WomensDayScene() {
  const row: [number, number, Tone, number][] = [
    [24, 50, 'b', -8],
    [46, 76, 'a', -4],
    [68, 60, 'c', 2],
    [92, 84, 'b', 6],
    [196, 62, 'a', -6],
    [218, 88, 'c', -2],
    [240, 70, 'a', 4],
    [262, 94, 'b', 6],
    [284, 56, 'c', 10]
  ];
  return (
    <Scene>
      <path className='f-ground' d='M0 168c80-6 200 6 300-2V180H0Z' />
      {row.map(([x, h, t, lean]) => (
        <Tulip key={x} x={x} h={h} tone={t} lean={lean} />
      ))}
      <path className='f-leaf' d='M58 176c-12-12-14-26-10-38 8 12 12 24 10 38ZM230 176c10-12 14-24 12-36-8 10-14 22-12 36Z' />
      <Bloom x={150} y={150} r={12} tone='paper' />
      <path className='s-leaf' d='M150 162v14' />
      <path className='f-a-soft' d={heart(140, 70, 1.2)} />
      <path className='f-b-soft' d={heart(176, 44, 0.8)} />
    </Scene>
  );
}

function GraduationScene() {
  return (
    <Scene>
      <path className='f-ground' d='M0 166c90-6 190 4 300-2V180H0Z' />
      <path className='s-branch' d='M306 12C270 34 236 44 190 48M246 36c4 16 0 30-8 42' />
      <ellipse className='f-leaf-soft' cx={236} cy={34} rx={48} ry={18} />
      <ellipse className='f-leaf-soft' cx={282} cy={46} rx={28} ry={14} />
      {[
        [198, 46, 8, 'a'],
        [222, 30, 9, 'b'],
        [250, 26, 8, 'a'],
        [240, 64, 8, 'a'],
        [276, 38, 7, 'b'],
        [212, 58, 6, 'b']
      ].map(([x, y, r, t]) => (
        <g key={x}>
          <circle className={`f-${t}`} cx={x as number} cy={y as number} r={r as number} />
          <circle className='f-c' cx={(x as number) - 4} cy={(y as number) + 5} r={(r as number) * 0.4} />
        </g>
      ))}
      {[
        [170, 96],
        [230, 110],
        [120, 130],
        [270, 140],
        [60, 160]
      ].map(([x, y], i) => (
        <ellipse key={x} className={i % 2 ? 'f-b' : 'f-a'} cx={x} cy={y} rx={4} ry={2.6} transform={`rotate(${i * 40} ${x} ${y})`} />
      ))}
      <g transform='rotate(-6 70 136)'>
        <path className='f-ink' d='M30 128l40-16 40 16-40 16Z' />
        <path className='f-paper s-ink' d='M48 136v16c12 7 32 7 44 0v-16l-22 9Z' />
        <path className='s-c' d='M104 130v18' />
        <circle className='f-c' cx={104} cy={150} r={3} />
      </g>
      <g transform='rotate(8 164 160)'>
        <rect className='f-paper s-ink' x={132} y={152} width={62} height={14} rx={7} />
        <path className='s-a' d='M162 152v14' />
      </g>
    </Scene>
  );
}

function SummerScene() {
  return (
    <Scene>
      <circle className='f-glow' cx={240} cy={60} r={56} />
      <circle className='f-c' cx={240} cy={60} r={28} />
      <path className='s-faint' d='M110 50q6-6 11 0q5-6 11 0M150 74q5-5 9 0q4-5 9 0' />
      <path className='f-sea' d='M0 120H300V160H0Z' />
      <path className='s-wave' d='M20 132h24M90 140h34M160 130h22M220 144h36M50 150h20M250 128h24' />
      <path className='f-paper s-ink' d='M196 126V90l24 34Z' />
      <path className='f-a s-ink' d='M194 126V96l-18 28Z' />
      <path className='f-sand-deep s-ink' d='M172 128h50l-8 9h-34Z' />
      <path className='f-sand' d='M0 158c80-10 180 8 300-4V180H0Z' />
      <path className='s-palm' d='M52 178C42 140 40 100 66 62' />
      {[
        'M66 62C50 50 30 52 14 64 32 58 50 60 66 62Z',
        'M66 62C58 40 40 30 22 30 42 38 56 48 66 62Z',
        'M66 62C76 40 96 34 114 38 94 42 80 50 66 62Z',
        'M66 62C86 56 104 64 116 80 98 72 82 66 66 62Z'
      ].map((d) => (
        <path key={d} className='f-leaf' d={d} />
      ))}
      <circle className='f-coconut' cx={64} cy={68} r={5} />
      <path className='f-a' d={star(270, 170, 0.7)} />
    </Scene>
  );
}

function ExamScene() {
  return (
    <Scene>
      <g transform='rotate(-3 150 130)'>
        <rect className='f-paper' x={40} y={86} width={220} height={96} rx={6} />
        <path className='s-grid' d='M40 110H260M40 134H260M40 158H260M64 86V182M88 86V182M112 86V182M136 86V182M160 86V182M184 86V182M208 86V182M232 86V182' />
        <path className='s-a' d='M52 86V182' />
      </g>
      <path className='s-trail' d='M16 160c-6-30 14-40 26-30 12 10-4 26-14 14-12-16 10-56 60-80 40-20 100-36 168-40' />
      <g transform='translate(260 28) rotate(-10)'>
        <path className='f-paper s-ink' d='M-14-7L16 0-14 8-8 1Z' />
      </g>
      <ellipse className='s-a' cx={214} cy={130} rx={22} ry={16} transform='rotate(-8 214 130)' />
      <text className='drawer-score' x={214} y={137} textAnchor='middle'>
        10
      </text>
      <path className='s-check' d='M100 132l9 9 18-22' />
      <g transform='rotate(-8 230 172)'>
        <path className='f-c s-ink' d='M176 166h96v10h-96Z' />
        <path className='f-paper s-ink' d='M176 166l-16 5 16 5Z' />
        <rect className='f-a s-ink' x={272} y={166} width={12} height={10} rx={2} />
      </g>
      <path className='f-c' d={star(150, 60, 0.9)} />
    </Scene>
  );
}

/** Five-pointed star, point up, for the national flag: r is the circumscribed radius (1/5 of the flag's length). */
function flagStar(cx: number, cy: number, r: number) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const radius = i % 2 ? r * 0.382 : r;
    const a = ((-90 + i * 36) * Math.PI) / 180;
    return `${(cx + radius * Math.cos(a)).toFixed(1)} ${(cy + radius * Math.sin(a)).toFixed(1)}`;
  });
  return `M${points.join('L')}Z`;
}

function BackToSchoolScene() {
  const balloons: [number, number, number, Tone][] = [
    [196, 52, 16, 'b'],
    [224, 40, 18, 'a'],
    [252, 58, 15, 'c'],
    [214, 82, 14, 'a'],
    [244, 92, 13, 'b']
  ];
  return (
    <Scene>
      <path className='f-ground' d='M0 166c80-8 160 4 300-2V180H0Z' />
      {balloons.map(([x, y, r, t]) => (
        <g key={x + y}>
          <path className='s-string' d={`M${x} ${y + r}L226 138`} />
          <ellipse className={`f-${t}`} cx={x} cy={y} rx={r * 0.86} ry={r} />
          <ellipse className='f-shine' cx={x - 4} cy={y - 5} rx={2.4} ry={4} />
        </g>
      ))}
      <path className='s-ink' d='M212 140c0-14 28-14 28 0' />
      <rect className='f-b s-ink' x={198} y={138} width={56} height={34} rx={10} />
      <path className='f-a' d='M226 146c-6-6-14-6-16-2 4 4 10 4 16 2Zm0 0c6-6 14-6 16-2-4 4-10 4-16 2Z' />
      <path className='s-wood' d='M46 176l12-26M110 176l-12-26' />
      <ellipse className='f-drum-dark' cx={78} cy={150} rx={40} ry={10} />
      <path className='f-drum' d='M38 126v24c0 6 18 10 40 10s40-4 40-10v-24Z' />
      <ellipse className='f-paper s-ink' cx={78} cy={126} rx={40} ry={10} />
      <path className='s-wood' d='M104 118l26-14' />
      <path className='f-c' d={star(150, 60, 0.9)} />
    </Scene>
  );
}

function TeachersDayScene() {
  return (
    <Scene>
      <path className='f-ground' d='M0 166c90-6 190 4 300-2V180H0Z' />
      <rect className='f-wood s-ink' x={168} y={58} width={120} height={78} rx={5} />
      <rect className='f-board' x={174} y={64} width={108} height={66} rx={2} />
      <text className='drawer-chalk' x={228} y={104} textAnchor='middle'>
        20/11
      </text>
      <path className='s-chalk' d='M198 116c20-3 40-3 60 0' />
      <rect className='f-wood s-ink' x={20} y={136} width={120} height={9} rx={3} />
      <path className='f-wood-soft s-ink' d='M28 145h104v31H28Z' />
      <path className='s-leaf' d='M62 112l-6-30M68 112l4-36M74 112l12-26' />
      <Bloom x={56} y={80} r={9} tone='a' />
      <Bloom x={72} y={72} r={10} tone='b' />
      <Bloom x={88} y={86} r={8} tone='a' />
      <path className='f-vase s-ink' d='M56 112h24c2 8 4 14 4 18 0 4-5 6-16 6s-16-2-16-6c0-4 2-10 4-18Z' />
      <rect className='f-c s-ink' x={96} y={124} width={36} height={12} rx={2} />
      <path className='f-c' d='M150 40c6-4 12-2 14 4-6 4-12 2-14-4Z' />
      <path className='f-a' d='M130 60c5-3 10-1 11 4-5 3-10 1-11-4Z' />
    </Scene>
  );
}

function VietnamScene() {
  return (
    <Scene>
      <path className='f-pond' d='M0 150c60-8 120 6 180-2s80-6 120 0V180H0Z' />
      <path className='s-pond' d='M20 162h24M100 166h30M190 160h26M250 168h24' />
      {[
        [40, 164, 24],
        [124, 170, 20],
        [212, 166, 22],
        [276, 172, 18]
      ].map(([x, y, r]) => (
        <ellipse key={x} className='f-leaf-soft' cx={x} cy={y} rx={r} ry={r * 0.32} />
      ))}
      <path className='s-leaf' d='M70 160v-34M104 164c0-14-4-22-10-28' />
      <g transform='translate(70 128) scale(.7)'>
        {[-50, 50, -24, 24, 0].map((a) => (
          <path key={a} className={a === 0 ? 'f-c' : 'f-c-soft'} d='M0 0C-9-10-9-28 0-38 9-28 9-10 0 0Z' transform={`rotate(${a})`} />
        ))}
      </g>
      <path className='f-c' d='M94 138C88 132 88 120 94 114 100 120 100 132 94 138Z' />
      {/* National flag: 2:3, star centred and upright, radius 1/5 of the length */}
      <path className='f-ground' d='M164 178c6-14 18-20 32-20s26 6 32 20Z' />
      <rect className='f-paper s-ink' x={188} y={164} width={16} height={10} rx={2} />
      <path className='s-pole' d='M196 166V34' />
      <circle className='f-gold' cx={196} cy={30} r={3.5} />
      <path className='f-quoc-ky' d='M196 38c26-5 52 5 78 0v52c-26 5-52-5-78 0Z' />
      <path className='f-quoc-ky-star' d={flagStar(235, 64, 15.6)} />
    </Scene>
  );
}

const scenes: Record<ThemeId, () => ReactNode> = {
  default: DefaultScene,
  xmas: XmasScene,
  'new-year': NewYearScene,
  tet: TetScene,
  'womens-day': WomensDayScene,
  graduation: GraduationScene,
  summer: SummerScene,
  exam: ExamScene,
  'back-to-school': BackToSchoolScene,
  'teachers-day': TeachersDayScene,
  vietnam: VietnamScene
};

export function DrawerDecoration() {
  const { appearance } = useDashboardAppearance();
  if (!appearance.decorEnabled) return null;
  const DrawerScene = scenes[appearance.themeId];
  return (
    <div className='drawer-decoration' aria-hidden='true'>
      <DrawerScene />
    </div>
  );
}
