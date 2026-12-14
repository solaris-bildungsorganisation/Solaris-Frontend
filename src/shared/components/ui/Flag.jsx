import { useId } from 'react';
import { FLAG_COLORS } from '../../data';

export function Flag({ code, size = 18 }) {
  const colors = FLAG_COLORS[code] || ['#ddd', '#bbb'];
  const h = 16 / colors.length;
  const clipId = `flag-${code}-${useId().replace(/:/g, '')}`;
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
      <defs>
        <clipPath id={clipId}>
          <circle cx="8" cy="8" r="8" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {colors.map((c, i) => (
          <rect key={i} x="0" y={h * i} width="16" height={h + 0.2} fill={c} />
        ))}
        {code === 'CA' && <circle cx="8" cy="8" r="2.2" fill="#e11d2e" />}
        {code === 'US' && <rect width="7" height="7" fill="#1c3f94" />}
        {code === 'TR' && <circle cx="8" cy="8" r="3" fill="#fff" />}
        {code === 'BR' && <circle cx="8" cy="8" r="3.6" fill="#1c3f94" />}
      </g>
    </svg>
  );
}
