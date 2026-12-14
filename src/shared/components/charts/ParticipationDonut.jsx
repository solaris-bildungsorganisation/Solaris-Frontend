import { PARTICIPATION } from '../../data';

/** Participation distribution donut shown on the profile page. */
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
