import { useId } from 'react';
import { MONTHS, REG, REGISTRATIONS } from '../../data';

/** Registration bar chart on the users page (dark card). */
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
