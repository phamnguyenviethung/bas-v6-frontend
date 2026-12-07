import { useId, type ReactNode } from 'react';
import type { SeasonId } from './season-decoration';

/*
 * One backdrop per season, drawn behind the hero copy (viewBox 1040×320, ground at y≈298).
 * Each has its own composition rather than a shared template: a street, a school gate,
 * a beach horizon, a notebook page. Colours come from tokens (see .season-scene in CSS),
 * so light and dark stay in step. The text column (x≈210–830) only gets faint shapes.
 */

const W = 1040;
const H = 320;
const GROUND = 298;

function Scene({ id, children }: { id: SeasonId; children: ReactNode }) {
  return (
    <svg
      className='season-hero-scene season-scene'
      data-scene={id}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio='xMidYMax meet'
      aria-hidden='true'
      focusable='false'
    >
      {children}
    </svg>
  );
}

export function Bloom({ x, y, r, tone }: { x: number; y: number; r: number; tone: 'a' | 'b' | 'c' | 'paper' }) {
  const petals = [0, 72, 144, 216, 288];
  return (
    <g transform={`translate(${x} ${y})`}>
      {petals.map((deg) => (
        <circle
          key={deg}
          className={`f-${tone}`}
          cx={Math.cos((deg * Math.PI) / 180) * r * 0.62}
          cy={Math.sin((deg * Math.PI) / 180) * r * 0.62}
          r={r * 0.52}
        />
      ))}
      <circle className='f-c-deep' r={r * 0.3} />
    </g>
  );
}

export function Tulip({ x, y, h, tone, lean = 0 }: { x: number; y: number; h: number; tone: 'a' | 'b' | 'c'; lean?: number }) {
  const tx = x + lean;
  return (
    <g>
      <path className='s-leaf' d={`M${x} ${y}Q${x + lean * 0.2} ${y - h * 0.5} ${tx} ${y - h}`} />
      <path className={`f-${tone}`} d={`M${tx - 7} ${y - h + 2}c0-9 3-14 7-16 4 2 7 7 7 16-2 5-12 5-14 0Z`} />
    </g>
  );
}

/* ── 8/3: a Hà Nội street, the flower bicycle parked out front ─────────────────────────── */
const streetHouses: [number, number, number][] = [
  [0, 70, 192],
  [70, 86, 158],
  [156, 64, 206],
  [220, 92, 128],
  [312, 80, 92],
  [392, 70, 78],
  [462, 112, 68],
  [574, 80, 86],
  [654, 88, 108],
  [742, 72, 150],
  [814, 94, 176],
  [908, 62, 138],
  [970, 70, 196]
];

function WomensDayScene() {
  return (
    <Scene id='womens-day'>
      {streetHouses.map(([x, w, h], i) => {
        const top = GROUND - h;
        const rows = Math.max(1, Math.floor((h - 34) / 36));
        return (
          <g key={x}>
            <rect className={i % 2 ? 'f-house' : 'f-house-2'} x={x} y={top} width={w} height={h} />
            <rect className='f-house-2' x={x + 4} y={top - 6} width={w - 8} height={8} rx={1} />
            {Array.from({ length: rows }, (_, r) => {
              const wy = top + 16 + r * 36;
              return (
                <g key={r}>
                  <rect className='f-window' x={x + w * 0.18} y={wy} width={w * 0.24} height={17} rx={w * 0.12} />
                  <rect className='f-window' x={x + w * 0.58} y={wy} width={w * 0.24} height={17} rx={w * 0.12} />
                  <path className='s-faint' d={`M${x + w * 0.12} ${wy + 22}h${w * 0.76}`} />
                </g>
              );
            })}
          </g>
        );
      })}
      <rect className='f-ground' x={0} y={GROUND} width={W} height={H - GROUND} />
      <path className='s-faint' d={`M0 ${GROUND}H${W}`} />

      {/* Bicycle, rear rack heaped with flowers */}
      <g className='scene-bicycle'>
        <rect className='f-basket' x={44} y={196} width={92} height={30} rx={5} />
        <path className='s-basket' d='M52 204h76M52 213h76M64 198v26M84 198v26M104 198v26M124 198v26' />
        <path className='f-leaf-soft' d='M38 198c4-34 26-60 58-66 34-4 52 20 50 64Z' />
        {[
          [58, 178, 13, 'a'],
          [82, 160, 15, 'b'],
          [108, 152, 13, 'a'],
          [128, 176, 12, 'c'],
          [70, 140, 11, 'c'],
          [98, 130, 12, 'b'],
          [122, 138, 10, 'a'],
          [92, 186, 11, 'paper'],
          [50, 158, 9, 'b']
        ].map(([x, y, r, t]) => (
          <Bloom key={`${x}-${y}`} x={x as number} y={y as number} r={r as number} tone={t as 'a'} />
        ))}
        <Tulip x={60} y={140} h={30} tone='a' lean={-10} />
        <Tulip x={116} y={128} h={26} tone='c' lean={8} />
        <circle className='s-ink f-paper' cx={80} cy={266} r={30} />
        <circle className='s-ink f-paper' cx={214} cy={266} r={30} />
        <path className='s-faint' d='M80 236v60M50 266h60M214 236v60M184 266h60' />
        <path
          className='s-ink'
          d='M80 266l60 0-14-50 66 0-52 50M126 216l-46 50M192 216l22 50M192 216l-4-22M178 192h22M58 226h74'
        />
        <ellipse className='f-ink' cx={124} cy={211} rx={14} ry={4} />
        <rect className='f-basket' x={196} y={176} width={46} height={26} rx={4} />
        <path className='s-basket' d='M198 186h42M208 178v22M220 178v22M232 178v22' />
        <Tulip x={204} y={178} h={30} tone='b' lean={-6} />
        <Tulip x={216} y={178} h={38} tone='a' />
        <Tulip x={228} y={178} h={28} tone='c' lean={5} />
        <Tulip x={236} y={178} h={22} tone='a' lean={9} />
      </g>

      {/* Flower buckets and the stall's chalkboard */}
      <g className='scene-stall'>
        <g className='scene-label'>
          <path className='s-ink' d='M776 298l9-58M828 298l-9-58' />
          <rect className='f-board s-ink' x={766} y={230} width={72} height={50} rx={5} />
          <text className='scene-board-small' x={802} y={249} textAnchor='middle'>
            Hoa tươi
          </text>
          <text className='scene-board' x={802} y={271} textAnchor='middle'>
            8·3
          </text>
        </g>
        {[
          [858, 56, 'a', 'b'],
          [914, 70, 'c', 'a'],
          [970, 48, 'b', 'c']
        ].map(([x, h, t1, t2]) => {
          const bx = x as number;
          return (
            <g key={bx}>
              <Tulip x={bx - 10} y={258} h={h as number} tone={t1 as 'a'} lean={-8} />
              <Tulip x={bx} y={258} h={(h as number) + 14} tone={t2 as 'a'} />
              <Tulip x={bx + 10} y={258} h={(h as number) - 4} tone={t1 as 'a'} lean={9} />
              <Bloom x={bx - 6} y={262 - (h as number) * 0.55} r={9} tone='paper' />
              <path className='f-bucket s-ink' d={`M${bx - 22} 256h44l-6 42h-32Z`} />
              <path className='s-faint' d={`M${bx - 20} 266h40`} />
            </g>
          );
        })}
      </g>

      <path className='f-a-soft scene-heart' d='M262 150c-6-8-18-2-12 8l12 11 12-11c6-10-6-16-12-8Z' />
      <path className='f-b-soft scene-heart' d='M786 120c-5-6-14-2-10 6l10 9 10-9c4-8-5-12-10-6Z' />
    </Scene>
  );
}

/* ── Tổng kết cấp 3: the school gate under two phượng trees ───────────────────────────── */
function PhuongCanopy({ side }: { side: 'left' | 'right' }) {
  const flip = side === 'right' ? `translate(${W} 0) scale(-1 1)` : undefined;
  const leaves: [number, number, number, number][] = [
    [40, 40, 70, 34],
    [120, 22, 74, 30],
    [196, 46, 62, 26],
    [70, 84, 66, 28],
    [160, 86, 60, 24],
    [12, 100, 40, 22],
    [230, 80, 34, 16]
  ];
  const blooms: [number, number, number][] = [
    [30, 30, 7],
    [62, 52, 8],
    [96, 18, 7],
    [134, 40, 9],
    [170, 16, 6],
    [206, 48, 8],
    [242, 76, 6],
    [88, 92, 8],
    [150, 98, 7],
    [188, 86, 6],
    [44, 104, 6],
    [116, 70, 6],
    [226, 30, 5]
  ];
  return (
    <g transform={flip}>
      <path className='s-trunk' d='M58 298C66 236 54 186 84 128M80 164c26-18 44-34 78-46M72 196c-20-18-34-28-46-50' />
      {leaves.map(([x, y, rx, ry]) => (
        <ellipse key={`${x}-${y}`} className='f-leaf-soft' cx={x} cy={y} rx={rx} ry={ry} />
      ))}
      {blooms.map(([x, y, r], i) => (
        <g key={`${x}-${y}`}>
          <circle className={i % 3 === 1 ? 'f-b' : 'f-a'} cx={x} cy={y} r={r} />
          <circle className={i % 3 === 1 ? 'f-a' : 'f-b'} cx={x + r * 0.9} cy={y + r * 0.6} r={r * 0.62} />
          <circle className='f-c' cx={x - r * 0.8} cy={y + r * 0.7} r={r * 0.38} />
        </g>
      ))}
    </g>
  );
}

function GraduationScene() {
  const windows = [];
  for (let x = 192; x < 860; x += 46) {
    if (x > 440 && x < 590) continue;
    windows.push(x);
  }
  return (
    <Scene id='graduation'>
      {/* School block */}
      <rect className='f-house' x={170} y={172} width={700} height={126} />
      <rect className='f-house-2' x={160} y={164} width={720} height={10} rx={2} />
      <path className='f-house-2' d='M440 136l80-30 80 30v162H440Z' />
      <circle className='f-window' cx={520} cy={134} r={9} />
      <path className='f-window' d='M498 298v-36a22 22 0 0144 0v36Z' />
      {windows.map((x) => (
        <g key={x}>
          <rect className='f-window' x={x} y={190} width={22} height={26} rx={2} />
          <rect className='f-window' x={x} y={242} width={22} height={26} rx={2} />
        </g>
      ))}
      <path className='s-faint' d='M170 230H440M600 230H870' />
      <rect className='f-ground' x={0} y={GROUND} width={W} height={H - GROUND} />
      <path className='s-faint' d={`M0 ${GROUND}H${W}`} />

      {/* Gate: two pillars and an arched band */}
      <path className='f-arch' d='M128 120Q520 28 912 120L912 136Q520 44 128 136Z' />
      <path className='s-ink' d='M128 120Q520 28 912 120M128 136Q520 44 912 136' />
      {[108, 892].map((x) => (
        <g key={x}>
          <rect className='f-paper s-ink' x={x} y={130} width={40} height={168} rx={2} />
          <rect className='f-pillar-cap s-ink' x={x - 8} y={118} width={56} height={14} rx={3} />
          <path className='s-faint' d={`M${x + 8} 160h24M${x + 8} 266h24`} />
        </g>
      ))}
      <path className='s-gate' d='M148 196l58 14v82l-58 6ZM158 198v99M168 201v95M178 203v93M188 206v89M198 208v86' />
      <path className='s-gate' d='M892 196l-58 14v82l58 6ZM882 198v99M872 201v95M862 203v93M852 206v89M842 208v86' />

      <PhuongCanopy side='left' />
      <PhuongCanopy side='right' />

      {/* Welcome board on an easel by the gate, as schools set out for the year-end ceremony */}
      <g className='scene-label'>
        <path className='s-ink' d='M232 298l10-30M292 298l-10-30M262 298v-30' />
        <rect className='f-easel-board s-ink' x={218} y={220} width={88} height={50} rx={4} />
        <path className='s-faint' d='M226 228h72' />
        <circle className='f-a' cx={226} cy={262} r={4} />
        <circle className='f-b' cx={232} cy={265} r={3} />
        <text className='scene-easel' x={262} y={244} textAnchor='middle'>
          Tổng kết
        </text>
        <text className='scene-easel-small' x={262} y={261} textAnchor='middle'>
          năm học
        </text>
      </g>

      {/* Stone bench under the right tree, petals on the yard */}
      <path className='f-house-2 s-ink' d='M812 276h66v7h-66ZM820 283v15M870 283v15' />
      {[236, 262, 300, 352, 690, 742, 780, 826, 960, 30].map((x, i) => (
        <ellipse key={x} className={i % 2 ? 'f-b' : 'f-a'} cx={x} cy={300 + (i % 3) * 3} rx={4} ry={2.4} />
      ))}
    </Scene>
  );
}

/* ── Hè: a beach horizon, palm on the left, umbrella on the right ─────────────────────── */
function SummerScene() {
  const shore = 'M0 262C200 254 380 272 560 264S900 256 1040 266';
  const canopyTips: [number, number][] = [
    [842, 182],
    [866, 172],
    [890, 168],
    [914, 168],
    [938, 166],
    [962, 164],
    [986, 166]
  ];
  return (
    <Scene id='summer'>
      <circle className='f-sun-glow' cx={912} cy={78} r={74} />
      <circle className='f-b' cx={912} cy={78} r={42} />
      <circle className='s-sun scene-sun-ring' cx={912} cy={78} r={56} />

      <path className='f-cloud s-faint' d='M74 86c0-14 20-20 30-10 6-16 34-14 38 4 14-2 22 14 10 20H80c-8 0-10-8-6-14Z' />
      <path className='f-cloud s-faint' d='M292 34c2-10 16-12 22-4 6-10 26-8 28 4 10 0 14 12 4 14h-48c-8-2-10-10-6-14Z' />
      <path className='s-faint' d='M268 120q8-8 14 0q6-8 14 0M856 152q6-6 11 0q5-6 11 0M318 100q5-5 9 0q4-5 9 0' />

      {/* Horizon, karsts and sea */}
      <path className='f-house-2' d='M188 222l14-40 10 12 16-38 18 30 12-20 22 56Z' />
      <path className='f-house' d='M690 222l18-18 16 10 22-14 30 22Z' />
      <rect className='f-sea' x={0} y={222} width={W} height={46} />
      <path className='s-faint' d='M0 222H1040' />
      <g className='scene-waves'>
        <path
          className='s-wave'
          d='M40 236h40M150 244h56M300 234h36M420 248h60M610 238h44M760 246h52M900 236h40M120 254h30M520 256h40M980 252h40'
        />
      </g>
      {/* Thuyền thúng */}
      <path className='f-basket s-ink' d='M676 244a26 11 0 0052 0Z' />
      <path className='s-ink' d='M716 230l-14 26' />

      <path className='f-sand' d={`${shore}L1040 320L0 320Z`} />
      <path className='s-foam' d={shore} />

      {/* Coconut palm */}
      <path className='s-palm' d='M96 300C82 232 76 150 128 76' />
      <path className='s-faint' d='M90 270h12M86 240h12M86 210h12M90 180h12M98 150h12M108 120h12' />
      {[
        'M128 76C100 54 62 58 34 82 66 72 96 74 128 76Z',
        'M128 76C116 40 82 22 50 24 84 36 106 52 128 76Z',
        'M128 76C146 40 176 30 206 36 172 44 150 58 128 76Z',
        'M128 76C162 66 196 80 216 108 186 92 158 84 128 76Z',
        'M128 76C108 92 92 118 90 146 104 118 116 98 128 76Z'
      ].map((d) => (
        <path key={d} className='f-leaf' d={d} />
      ))}
      <circle className='f-coconut' cx={124} cy={84} r={7} />
      <circle className='f-coconut' cx={136} cy={86} r={6} />

      {/* Umbrella, deck chair, sandcastle */}
      <path className='s-ink' d='M930 300L912 164' />
      {canopyTips.slice(0, -1).map(([x, y], i) => {
        const [nx, ny] = canopyTips[i + 1];
        return (
          <path
            key={x}
            className={i % 2 ? 'f-paper' : 'f-a'}
            d={`M912 112L${x} ${y}Q${(x + nx) / 2} ${(y + ny) / 2 - 8} ${nx} ${ny}Z`}
          />
        );
      })}
      <path className='s-ink' d='M842 182Q912 82 986 166' />
      <path className='f-b-soft s-ink' d='M946 300l14-30h52l-10 10h-40l-10 20M1000 280l12 20' />
      <path className='f-sand-deep s-ink' d='M846 300v-14h8v-6h8v-8h8v8h8v6h8v14Z' />
      <g className='scene-label' transform='rotate(-5 800 246)'>
        <path className='s-post' d='M792 300V246' />
        <path className='f-plank s-ink' d='M748 230h92l12 14-12 14h-92Z' />
        <text className='scene-sign' x={796} y={250} textAnchor='middle'>
          Chào hè!
        </text>
      </g>
      <path className='f-a' d='M604 300l3-7 3 7 7 1-5 4 2 7-7-4-7 4 2-7-5-4Z' />
    </Scene>
  );
}

/* ── Thi đại học: a page of vở ô ly, a paper plane looping over it ────────────────────── */
function ExamScene() {
  const raw = useId();
  const grid = `exam-grid-${raw.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <Scene id='exam'>
      <defs>
        <pattern id={grid} width={28} height={28} patternUnits='userSpaceOnUse'>
          <path className='s-grid-minor' d='M0 7H28M0 14H28M0 21H28' />
          <path className='s-grid' d='M0 0H28M0 0V28' />
        </pattern>
      </defs>
      <g transform='rotate(-1.2 520 160)'>
        <rect className='f-shadow' x={156} y={22} width={740} height={288} rx={6} />
        <rect className='f-paper' x={150} y={14} width={740} height={288} rx={6} />
        <rect fill={`url(#${grid})`} x={150} y={14} width={740} height={288} rx={6} />
        <path className='s-margin' d='M218 14V302' />
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} className='f-hole' cx={172} cy={38 + i * 30} r={5} />
        ))}
        <path className='f-dogear' d='M890 270v32h-32Z' />
        {/* doodles in the margins of the page */}
        <path className='s-doodle' d='M252 58l5 11 12 2-9 8 2 12-10-6-10 6 2-12-9-8 12-2Z' />
        <ellipse className='s-score' cx={812} cy={70} rx={30} ry={22} transform='rotate(-8 812 70)' />
        <text className='scene-score' x={812} y={79} textAnchor='middle'>
          10
        </text>
        <path className='s-check' d='M776 262l10 10 20-24' />
        <path className='s-faint' d='M244 262h70M244 276h48' />
      </g>

      <path
        className='s-flight scene-flight'
        d='M24 304C60 236 24 166 76 156c40-6 44 46 8 46-40 0-26-82 40-128C220 8 420 2 600 6c170 4 290 22 360 62'
      />
      <g transform='translate(958 66) rotate(24)'>
        <path className='f-paper s-plane' d='M-18 -8L22 0L-18 10L-10 1Z' />
        <path className='s-plane' d='M-10 1L22 0' />
      </g>

      {/* Sticky note, pencil, alarm clock */}
      <g transform='rotate(6 960 196)'>
        <rect className='f-note' x={914} y={154} width={94} height={86} rx={3} />
        <rect className='f-tape' x={944} y={146} width={34} height={14} rx={2} />
        <text className='scene-note' x={961} y={196} textAnchor='middle'>
          Cố lên!
        </text>
        <path className='f-a' d='M961 222c-5-7-15-2-10 6l10 9 10-9c5-8-5-13-10-6Z' />
      </g>
      <g transform='rotate(-6 940 296)'>
        <path className='f-c s-ink' d='M866 290h136v14H866Z' />
        <path className='f-paper s-ink' d='M866 290l-20 7 20 7Z' />
        <path className='f-ink' d='M852 295l-6 2 6 2Z' />
        <rect className='f-a s-ink' x={1002} y={290} width={16} height={14} rx={3} />
      </g>
      <g>
        <circle className='f-a-soft s-ink' cx={56} cy={236} r={10} />
        <circle className='f-a-soft s-ink' cx={92} cy={236} r={10} />
        <circle className='f-paper s-ink' cx={74} cy={262} r={30} />
        <path className='s-ink' d='M74 262v-18M74 262l12 8M54 296l-8 8M94 296l8 8' />
      </g>
    </Scene>
  );
}

export function SeasonHeroScene({ season }: { season: SeasonId }) {
  switch (season) {
    case 'womens-day':
      return <WomensDayScene />;
    case 'graduation':
      return <GraduationScene />;
    case 'summer':
      return <SummerScene />;
    case 'exam':
      return <ExamScene />;
  }
}
