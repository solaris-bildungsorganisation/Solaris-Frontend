import { useId } from 'react';
import { MONTHS, REGISTRATIONS, PARTICIPATION } from './data';

/* ------------------------------------------------------------------ *
 * Enrollment line chart (dashboard home)
 * ------------------------------------------------------------------ */
const ENROLL_POINTS = [
  [62, 112], [109, 112], [156, 163], [181, 163], [199, 188], [221, 188], [264, 138], [287, 138],
  [309, 163], [334, 163], [369, 211], [394, 211], [414, 188], [439, 188], [529, 81], [574, 138],
  [599, 138], [619, 163], [649, 163], [684, 115], [719, 115], [764, 188], [799, 188], [819, 163],
  [854, 163], [874, 211], [914, 211], [949, 138], [984, 138], [1004, 163], [1079, 163],
];

function smoothPath(points) {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length; i += 1) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    const mx = (x0 + x1) / 2;
    d += ` C${mx} ${y0} ${mx} ${y1} ${x1} ${y1}`;
  }
  return d;
}

export function EnrollmentChart() {
  const uid = useId().replace(/:/g, '');
  const line = smoothPath(ENROLL_POINTS);
  const area = `${line} L1079 289 L62 289 Z`;
  const grid = [
    { y: 36, label: '200' },
    { y: 87, label: '100' },
    { y: 137, label: '80' },
    { y: 188, label: '40' },
    { y: 238, label: '20' },
    { y: 289, label: '0' },
  ];
  return (
    <div className="relative px-0 pb-0">
      <svg className="block h-auto w-full" viewBox="0 0 1088 346" role="img" aria-label="Enrollment by month">
        <defs>
          <linearGradient id={`area-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#dbeafe" stopOpacity=".75" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {grid.map((g) => (
          <g key={g.label}>
            <line x1="62" x2="1088" y1={g.y} y2={g.y} stroke="#e6ebf0" strokeDasharray="3 4" />
            <text x="51" y={g.y + 4} textAnchor="end" fontSize="12" fill="#737b83">
              {g.label}
            </text>
          </g>
        ))}
        <path d={area} fill={`url(#area-${uid})`} />
        <path d={line} fill="none" stroke="#206f6f" strokeWidth="3.200" strokeLinejoin="round" />
        {MONTHS.map((m, i) => (
          <text key={m} x={102 + i * 83.2} y="306" textAnchor="middle" fontSize="12" fill="#737b83">
            {m}
          </text>
        ))}
        <circle cx="529" cy="81" r="11" fill="#fff" stroke="#206f6f" strokeWidth="4" />
      </svg>
      <div className="absolute left-[562px] top-[39px] flex w-[150px] flex-col gap-[10px] rounded-lg bg-white px-5 py-4 shadow-[0_6px_20px_rgba(30,40,60,.12)]">
        <span className="text-[13px] text-[#4b5675]">Total Enrollments</span>
        <span className="flex items-center gap-2 text-[15px] font-bold text-[#0f172a]">
          1,280
          <em className="rounded-[4px] border border-[#bfe8cf] bg-[#e8f8ee] px-[6px] py-[1px] text-[10px] font-medium not-italic text-[#15803d]">
            +19%
          </em>
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Registration bar chart (users page, dark card)
 * Geometry is taken from the Figma frame: card 1090x411, bars 73px wide on an
 * 84.3px pitch, 2.5px per 1k registrations, 26px "ghost" cap above every bar.
 * ------------------------------------------------------------------ */
const REG = { w: 1090, h: 411, left: 64, pitch: 84.27, bar: 73, base: 345, k: 2.5, cap: 26, highlight: 5 };

export function RegistrationChart() {
  const uid = useId().replace(/:/g, '');
  const { w, h, left, pitch, bar, base, k, cap, highlight } = REG;
  const ticks = [0, 25, 50, 75, 100];
  const hx = left + highlight * pitch + bar / 2; // Jun bar centre
  const hy = base - REGISTRATIONS[highlight] * k - 7;
  const tipW = 110;
  const tipX = hx - tipW / 2;
  const tipY = hy + 25;
  return (
    <svg className="relative block h-auto w-full" viewBox={`0 0 ${w} ${h}`} role="img" aria-label="User registrations by month">
      <defs>
        <pattern id={`stripe-${uid}`} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <rect width="12" height="12" fill="#3f9d98" />
          <rect width="5" height="12" fill="#1c5558" />
        </pattern>
        <linearGradient id={`ghost-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a5a5c" stopOpacity=".55" />
          <stop offset="1" stopColor="#173f42" stopOpacity=".55" />
        </linearGradient>
      </defs>
      {ticks.map((t) => {
        const y = base - t * k;
        return (
          <g key={t}>
            {t > 0 && <line x1={left - 4} x2={w - 26} y1={y} y2={y} stroke="#fff" strokeOpacity=".2" strokeDasharray="4 5" />}
            <text x="50" y={y + 4} textAnchor="end" fontSize="13" fill="#e8eef2">
              {t === 0 ? '0' : `${t}k`}
            </text>
          </g>
        );
      })}
      {REGISTRATIONS.map((v, i) => {
        const x = left + i * pitch;
        const fill = v * k;
        return (
          <g key={MONTHS[i]}>
            <rect x={x} y={base - fill - cap} width={bar} height={fill + cap} rx="9" fill={`url(#ghost-${uid})`} />
            <rect x={x} y={base - fill} width={bar} height={fill} rx="7" fill={`url(#stripe-${uid})`} />
            <text x={x + bar / 2} y={base + 31} textAnchor="middle" fontSize="13" fill="#e8eef2">
              {MONTHS[i]}
            </text>
          </g>
        );
      })}
      {/* Jun highlight + tooltip */}
      <g>
        <circle cx={hx} cy={hy} r="6" fill="#0f2a2c" stroke="#fff" strokeWidth="2.2" />
        <path d={`M${hx - 7} ${tipY} L${hx} ${tipY - 9} L${hx + 7} ${tipY} Z`} fill="#fff" />
        <rect x={tipX} y={tipY} width={tipW} height="77" rx="8" fill="#fff" />
        <circle cx={tipX + 15} cy={tipY + 23} r="4" fill="#206f6f" />
        <text x={tipX + 27} y={tipY + 27} fontSize="12" fill="#6b7280">registrations</text>
        <text x={tipX + 15} y={tipY + 59} fontSize="19" fontWeight="600" fill="#111827">72,000</text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ *
 * Participation donut (profile page)
 * ------------------------------------------------------------------ */
export function ParticipationDonut({ size = 172 }) {
  const total = PARTICIPATION.reduce((sum, p) => sum + p.value, 0);
  const r = 62;
  const stroke = 30;
  const c = 2 * Math.PI * r;
  const gap = 2.4;
  const lengths = PARTICIPATION.map((p) => (p.value / total) * c);
  const segments = PARTICIPATION.map((p, i) => ({
    ...p,
    len: lengths[i],
    offset: lengths.slice(0, i).reduce((sum, l) => sum + l, 0),
  }));
  return (
    <svg width={size} height={size} viewBox="0 0 172 172" role="img" aria-label="Participation distribution">
      <circle cx="86" cy="86" r="78" fill="#f5f6f7" />
      <circle cx="86" cy="86" r="48" fill="#fff" />
      <g transform="rotate(-72 86 86)">
        {segments.map((p) => (
          <circle
            key={p.label}
            cx="86"
            cy="86"
            r={r}
            fill="none"
            stroke={p.color}
            strokeWidth={stroke}
            strokeDasharray={`${Math.max(p.len - gap, 0)} ${c - p.len + gap}`}
            strokeDashoffset={-p.offset}
          />
        ))}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ *
 * Learning performance bubbles (dashboard home)
 * ------------------------------------------------------------------ */
export function PerformanceBubbles() {
  const uid = useId().replace(/:/g, '');
  return (
    <svg className="block h-full w-full" viewBox="0 0 248 257" role="img" aria-label="Learning performance">
      <defs>
        <radialGradient id={`teal-${uid}`} cx=".4" cy=".3" r=".8">
          <stop offset="0" stopColor="#5aa0a0" />
          <stop offset=".6" stopColor="#2d7377" />
          <stop offset="1" stopColor="#245f63" />
        </radialGradient>
        <linearGradient id={`navy-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1a2a47" />
          <stop offset=".5" stopColor="#4b6a8c" />
          <stop offset="1" stopColor="#1a2a47" />
        </linearGradient>
        <radialGradient id={`gold-${uid}`} cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#e8d596" />
          <stop offset=".6" stopColor="#c5a34a" />
          <stop offset="1" stopColor="#a9893a" />
        </radialGradient>
        <filter id={`blur-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <circle cx="74" cy="180" r="30" fill="#8b7bff" opacity=".35" filter={`url(#blur-${uid})`} />
      <circle cx="193" cy="158" r="28" fill="#f2b04a" opacity=".45" filter={`url(#blur-${uid})`} />
      <circle cx="128" cy="100" r="60" fill={`url(#teal-${uid})`} />
      <circle cx="74" cy="167" r="35" fill={`url(#navy-${uid})`} />
      <circle cx="191" cy="153" r="34" fill={`url(#gold-${uid})`} />
      <g fill="#fff" fontFamily="Inter, sans-serif" fontWeight="500" textAnchor="middle">
        <text x="128" y="105" fontSize="16">90%</text>
        <text x="74" y="172" fontSize="14">87%</text>
        <text x="191" y="158" fontSize="14">72%</text>
      </g>
    </svg>
  );
}
