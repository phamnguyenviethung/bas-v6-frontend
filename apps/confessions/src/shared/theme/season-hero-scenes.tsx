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

/** Five-pointed star, point up, for the national flag: r is the circumscribed radius (1/5 of the flag's length). */
export function flagStar(cx: number, cy: number, r: number) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const radius = i % 2 ? r * 0.382 : r;
    const a = ((-90 + i * 36) * Math.PI) / 180;
    return `${(cx + radius * Math.cos(a)).toFixed(1)} ${(cy + radius * Math.sin(a)).toFixed(1)}`;
  });
  return `M${points.join('L')}Z`;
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
            8/3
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

/* ── Tựu trường: the school drum, balloons let go, a banner on the school wall ───────── */
function Balloon({ x, y, r, tone, to }: { x: number; y: number; r: number; tone: 'a' | 'b' | 'c'; to: [number, number] }) {
  return (
    <g>
      <path className='s-string' d={`M${x} ${y + r * 1.15}C${x - 6} ${(y + to[1]) / 2} ${to[0] + 6} ${(y + to[1]) / 2} ${to[0]} ${to[1]}`} />
      <ellipse className={`f-${tone}`} cx={x} cy={y} rx={r * 0.86} ry={r} />
      <path className={`f-${tone}`} d={`M${x - 3} ${y + r * 1.16}l3-4 3 4Z`} />
      <ellipse className='f-shine' cx={x - r * 0.32} cy={y - r * 0.38} rx={r * 0.16} ry={r * 0.28} />
    </g>
  );
}

function BackToSchoolScene() {
  const windows = [];
  for (let x = 178; x < 900; x += 44) {
    if (x > 470 && x < 570) continue;
    windows.push(x);
  }
  return (
    <Scene id='back-to-school'>
      {/* School block, low so the copy stays clear */}
      <rect className='f-house' x={150} y={214} width={760} height={84} />
      <rect className='f-house-2' x={140} y={206} width={780} height={10} rx={2} />
      <path className='f-window' d='M498 298v-40a22 22 0 0144 0v40Z' />
      {windows.map((x) => (
        <g key={x}>
          <rect className='f-window' x={x} y={230} width={20} height={20} rx={2} />
          <rect className='f-window' x={x} y={262} width={20} height={20} rx={2} />
        </g>
      ))}
      <rect className='f-ground' x={0} y={GROUND} width={W} height={H - GROUND} />
      <path className='s-faint' d={`M0 ${GROUND}H${W}`} />

      {/* The school drum on its stand, drumsticks resting on top */}
      <path className='s-wood' d='M74 298l20-48M158 298l-20-48M116 298v-44' />
      <ellipse className='f-drum-dark' cx={116} cy={250} rx={58} ry={14} />
      <path className='f-drum' d='M58 216v34c0 8 26 14 58 14s58-6 58-14v-34Z' />
      <ellipse className='f-paper s-ink' cx={116} cy={216} rx={58} ry={15} />
      <ellipse className='s-faint' cx={116} cy={216} rx={34} ry={8} />
      {[66, 80, 94, 108, 122, 136, 150, 164].map((x, i) => (
        <circle key={x} className='f-c' cx={x} cy={228 + (i % 2) * 2 + Math.abs(i - 3.5) * 1.2} r={2.2} />
      ))}
      <path className='s-wood' d='M150 204l40-22M162 210l44-12' />
      <circle className='f-a' cx={150} cy={204} r={5} />
      <circle className='f-a' cx={162} cy={210} r={5} />

      {/* Balloons let go over the left of the yard */}
      <Balloon x={70} y={70} r={22} tone='b' to={[100, 196]} />
      <Balloon x={112} y={54} r={24} tone='a' to={[100, 196]} />
      <Balloon x={150} y={84} r={20} tone='c' to={[100, 196]} />
      <Balloon x={90} y={116} r={18} tone='a' to={[100, 196]} />
      <Balloon x={226} y={40} r={14} tone='b' to={[236, 92]} />

      {/* Banner on the school wall, as schools hang for the opening day */}
      <g className='scene-label'>
        <path className='s-ink' d='M768 216v12M902 216v12' />
        <rect className='f-banner' x={760} y={224} width={150} height={26} rx={3} />
        <text className='scene-banner' x={835} y={242} textAnchor='middle'>
          Chào năm học mới
        </text>
      </g>

      {/* Backpack and new books on the yard */}
      <g>
        <path className='s-ink' d='M934 252c0-14 30-14 30 0' />
        <rect className='f-b s-ink' x={920} y={250} width={58} height={48} rx={12} />
        <rect className='f-b-soft s-ink' x={930} y={268} width={38} height={22} rx={6} />
        <rect className='f-c s-ink' x={850} y={284} width={52} height={14} rx={2} />
        <rect className='f-a-soft s-ink' x={856} y={272} width={44} height={12} rx={2} />
      </g>
    </Scene>
  );
}

/* ── 20/11: the teacher's desk, flowers on it, and the chalkboard ────────────────────── */
function TeachersDayScene() {
  const cards: [number, number, number][] = [
    [40, 42, -6],
    [104, 54, 5],
    [168, 56, -4],
    [232, 46, 6]
  ];
  return (
    <Scene id='teachers-day'>
      <rect className='f-house' x={0} y={286} width={W} height={12} />
      <rect className='f-ground' x={0} y={GROUND} width={W} height={H - GROUND} />
      <path className='s-faint' d={`M0 ${GROUND}H${W}M0 286H${W}`} />

      {/* String of cards from the class */}
      <path className='s-string' d='M0 30Q130 70 270 36' />
      {cards.map(([x, y, r]) => (
        <g key={x} transform={`rotate(${r} ${x} ${y + 12})`}>
          <path className='s-string' d={`M${x} ${y - 4}v6`} />
          <rect className='f-paper s-ink' x={x - 13} y={y + 2} width={26} height={20} rx={2} />
          <path className='f-a' d={`M${x} ${y + 18}c-4-3-8-6-8-9 0-2 2-3 4-3 1.6 0 3 1 4 2 1-1 2.4-2 4-2 2 0 4 1 4 3 0 3-4 6-8 9Z`} />
        </g>
      ))}

      {/* Teacher's desk with a vase of carnations and books */}
      <rect className='f-wood s-ink' x={36} y={232} width={206} height={12} rx={3} />
      <path className='f-wood-soft s-ink' d='M50 244h178v54H50Z' />
      <path className='s-faint' d='M64 262h150' />
      <path className='s-leaf' d='M92 196l-8-44M98 196l4-52M104 196l14-40M96 196l-20-28' />
      {[
        [84, 150, 'a'],
        [102, 140, 'b'],
        [118, 154, 'a'],
        [76, 168, 'b']
      ].map(([x, y, t]) => (
        <Bloom key={`${x}-${y}`} x={x as number} y={y as number} r={10} tone={t as 'a'} />
      ))}
      <path className='f-vase s-ink' d='M84 196h26c3 8 6 18 6 26 0 7-6 10-19 10s-19-3-19-10c0-8 3-18 6-26Z' />
      <rect className='f-b-soft s-ink' x={150} y={218} width={72} height={14} rx={2} />
      <rect className='f-c s-ink' x={156} y={204} width={62} height={14} rx={2} />
      <circle className='s-ink' cx={176} cy={196} r={7} />
      <circle className='s-ink' cx={200} cy={196} r={7} />
      <path className='s-ink' d='M183 196h10' />

      {/* Chalkboard with the day written in chalk */}
      <g className='scene-label'>
        <rect className='f-wood s-ink' x={806} y={112} width={210} height={128} rx={6} />
        <rect className='f-board' x={816} y={122} width={190} height={108} rx={3} />
        <text className='scene-chalk' x={911} y={170} textAnchor='middle'>
          20/11
        </text>
        <text className='scene-chalk-small' x={911} y={198} textAnchor='middle'>
          Tri ân thầy cô
        </text>
        <path className='s-chalk' d='M866 210c30-4 60-4 90 0' />
        <rect className='f-wood s-ink' x={812} y={240} width={198} height={7} rx={2} />
        <rect className='f-paper' x={840} y={234} width={18} height={6} rx={2} />
        <path className='f-paper s-ink' d='M954 240l8-12h28l8 12Z' />
        <path className='f-paper s-ink' d='M976 228l-8-14-8 14Z' />
      </g>
    </Scene>
  );
}

/* ── Việt Nam: a lotus pond, the flag on its pole, a banner between bamboo poles ────── */
function Lotus({ x, y, s }: { x: number; y: number; s: number }) {
  const petal = 'M0 0C-9-10-9-28 0-38 9-28 9-10 0 0Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-62, 62, -34, 34].map((a) => (
        <path key={a} className='f-c-soft-petal' d={petal} transform={`rotate(${a})`} />
      ))}
      <path className='f-c' d={petal} transform='scale(1.05)' />
      {[-16, 16].map((a) => (
        <path key={a} className='f-c' d={petal} transform={`rotate(${a}) scale(.86)`} />
      ))}
      <ellipse className='f-core-gold' cx={0} cy={-3} rx={9} ry={4} />
    </g>
  );
}

function VietnamScene() {
  const pads: [number, number, number][] = [
    [40, 286, 30],
    [118, 292, 34],
    [214, 290, 26],
    [330, 294, 24],
    [470, 292, 22],
    [610, 294, 24],
    [740, 290, 28],
    [846, 292, 32],
    [960, 288, 30],
    [1020, 294, 22]
  ];
  return (
    <Scene id='vietnam'>
      <rect className='f-pond' x={0} y={262} width={W} height={H - 262} />
      <path className='s-pond' d='M20 272h40M260 270h50M420 276h46M560 270h40M700 276h44M900 272h40' />
      {pads.map(([x, y, r]) => (
        <ellipse key={x} className='f-leaf-soft' cx={x} cy={y} rx={r} ry={r * 0.32} />
      ))}

      {/* Lotus on the left bank and on the right */}
      <path className='s-leaf' d='M150 286V226M120 288c0-22-6-36-16-48M920 288v-58M960 288c2-20 8-32 16-40' />
      <Lotus x={150} y={228} s={1.05} />
      <Lotus x={920} y={232} s={0.9} />
      <path className='f-c' d='M104 242C96 234 96 220 104 212 112 220 112 234 104 242Z' />
      <path className='f-c' d='M976 250C970 244 970 232 976 226 982 232 982 244 976 250Z' />

      {/* Banner strung between two bamboo poles */}
      <g className='scene-label'>
        <path className='s-bamboo' d='M34 296V150M214 296V150' />
        <path className='s-faint' d='M30 176h8M30 210h8M30 244h8M210 176h8M210 210h8M210 244h8' />
        <path className='f-leaf' d='M34 150c-14-10-30-8-40 2 14-2 28 0 40-2ZM214 150c14-12 32-10 40 0-14-2-28 2-40 0Z' />
        <path className='s-string' d='M34 160L46 172M214 160L202 172' />
        <rect className='f-banner-red' x={44} y={170} width={160} height={30} rx={2} />
        <text className='scene-banner-gold' x={124} y={190} textAnchor='middle'>
          Tự hào Việt Nam
        </text>
      </g>

      {/* The national flag on its pole: 2:3, star centred and upright, radius 1/5 of the length */}
      <path className='f-ground' d='M812 298c8-16 28-24 50-24s42 8 50 24Z' />
      <rect className='f-house-2 s-ink' x={850} y={282} width={24} height={14} rx={2} />
      <path className='s-pole' d='M862 284V58' />
      <circle className='f-core-gold' cx={862} cy={54} r={4} />
      <path className='f-quoc-ky' d='M862 62c28-6 56 6 84 0v56c-28 6-56-6-84 0Z' />
      <path className='f-quoc-ky-star' d={flagStar(904, 90, 16.8)} />

      {/* Fireworks for the holiday night, kept above the copy */}
      {[
        [96, 54, 26, 'b'],
        [770, 46, 20, 'a']
      ].map(([cx, cy, r, t]) => (
        <g key={cx} className={`s-burst-${t}`}>
          {Array.from({ length: 10 }, (_, i) => {
            const a = (i * Math.PI) / 5;
            return (
              <path
                key={i}
                d={`M${(cx as number) + Math.cos(a) * (r as number) * 0.35} ${(cy as number) + Math.sin(a) * (r as number) * 0.35}L${(cx as number) + Math.cos(a) * (r as number)} ${(cy as number) + Math.sin(a) * (r as number)}`}
              />
            );
          })}
        </g>
      ))}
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
    case 'back-to-school':
      return <BackToSchoolScene />;
    case 'teachers-day':
      return <TeachersDayScene />;
    case 'vietnam':
      return <VietnamScene />;
  }
}
