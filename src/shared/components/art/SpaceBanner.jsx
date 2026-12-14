import { useId, useMemo } from 'react';
import { rng } from '../../utils/rng';

/** Deep space + planet + perspective grid used as the dashboard hero banner. */
export function SpaceBanner({ className = '', variant = 'hero' }) {
  const stars = useMemo(() => {
    const r = rng(42);
    return Array.from({ length: 140 }, () => ({
      x: r() * 664,
      y: r() * 372,
      r: r() * 1.1 + 0.2,
      o: r() * 0.7 + 0.2,
    }));
  }, []);
  const cities = useMemo(() => {
    const r = rng(7);
    return Array.from({ length: 70 }, () => ({
      a: r() * Math.PI * 2,
      d: Math.sqrt(r()) * 48,
      o: r() * 0.9 + 0.1,
      s: r() * 1.3 + 0.4,
    }));
  }, []);
  const uid = useId().replace(/:/g, '');
  const wide = variant === 'wide';
  const W = wide ? 1100 : 664;
  const H = wide ? 270 : 372;
  const cx = wide ? 760 : 448;
  const cy = wide ? 210 : 258;
  const R = wide ? 150 : 108;
  return (
    <svg
      className={`absolute inset-0 h-full w-full ${className}`}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#02040c" />
          <stop offset=".55" stopColor="#050a1c" />
          <stop offset="1" stopColor="#0a1530" />
        </linearGradient>
        <radialGradient id={`planet-${uid}`} cx=".32" cy=".3" r=".85">
          <stop offset="0" stopColor="#5d8fb5" />
          <stop offset=".35" stopColor="#1f4468" />
          <stop offset=".75" stopColor="#0a1a2e" />
          <stop offset="1" stopColor="#030712" />
        </radialGradient>
        <radialGradient id={`atmo-${uid}`} cx=".5" cy=".5" r=".5">
          <stop offset=".86" stopColor="#4aa3ff" stopOpacity="0" />
          <stop offset=".96" stopColor="#6fc0ff" stopOpacity=".55" />
          <stop offset="1" stopColor="#bfe3ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`limb-${uid}`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#cfd8e6" stopOpacity=".9" />
          <stop offset=".5" stopColor="#6d86a6" stopOpacity=".5" />
          <stop offset="1" stopColor="#1a2740" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`vig-${uid}`} cx=".5" cy=".5" r=".75">
          <stop offset=".6" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".6" />
        </radialGradient>
        <clipPath id={`pc-${uid}`}>
          <circle cx={cx} cy={cy} r={R} />
        </clipPath>
      </defs>
      <rect width={W} height={H} fill={`url(#sky-${uid})`} />
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />
      ))}
      {/* nebula glow */}
      <ellipse cx={W * 0.36} cy={H * 0.28} rx="120" ry="60" fill="#3b4f9b" opacity=".16" />
      <ellipse cx={W * 0.12} cy={H * 0.5} rx="90" ry="40" fill="#6b3f8f" opacity=".12" />
      {/* planet */}
      <circle cx={cx} cy={cy} r={R + 14} fill={`url(#atmo-${uid})`} />
      <circle cx={cx} cy={cy} r={R} fill={`url(#planet-${uid})`} />
      <g clipPath={`url(#pc-${uid})`}>
        <ellipse cx={cx - 20} cy={cy - 30} rx={R * 0.9} ry={R * 0.35} fill="#fff" opacity=".07" />
        <ellipse cx={cx + 30} cy={cy + 10} rx={R * 0.6} ry={R * 0.2} fill="#9bd0ff" opacity=".06" />
        {cities.map((c, i) => (
          <circle
            key={i}
            cx={cx + 30 + Math.cos(c.a) * c.d * (R / 108)}
            cy={cy + 34 + Math.sin(c.a) * c.d * 0.8 * (R / 108)}
            r={c.s}
            fill="#ffc86a"
            opacity={c.o}
          />
        ))}
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="#7cc4ff" strokeOpacity=".5" strokeWidth="3" />
      </g>
      {/* second smaller planet (top right) */}
      {!wide && <circle cx="588" cy="226" r="6" fill="#1b2a44" stroke="#5f7da8" strokeOpacity=".5" />}
      {/* orbital rings */}
      {!wide && (
        <g fill="none" stroke="#5f7da8" strokeOpacity=".35" strokeWidth="1">
          <ellipse cx={cx - 40} cy={cy + 40} rx="320" ry="110" transform={`rotate(-18 ${cx} ${cy})`} />
        </g>
      )}
      {/* earth limb sweeping at the bottom-left */}
      <path
        d={`M0 ${H * 0.72} C ${W * 0.2} ${H * 0.52}, ${W * 0.36} ${H * 0.5}, ${W * 0.5} ${H * 0.62} L ${W * 0.5} ${H} L0 ${H} Z`}
        fill={`url(#limb-${uid})`}
        opacity=".85"
      />
      <path
        d={`M0 ${H * 0.82} C ${W * 0.18} ${H * 0.62}, ${W * 0.34} ${H * 0.6}, ${W * 0.46} ${H * 0.7} L ${W * 0.46} ${H} L0 ${H} Z`}
        fill="#0b1626"
        opacity=".92"
      />
      {/* perspective grid */}
      <g stroke="#9fb6d6" strokeOpacity=".28" strokeWidth=".8" fill="none">
        {Array.from({ length: 9 }, (_, i) => (
          <path key={`v${i}`} d={`M${W * 0.4 + i * 48} 0 L${W * 0.3 + i * 62} ${H}`} />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <path key={`h${i}`} d={`M${W * 0.28} ${H * 0.18 + i * 50} L${W} ${H * 0.04 + i * 56}`} />
        ))}
      </g>
      <rect width={W} height={H} fill={`url(#vig-${uid})`} />
    </svg>
  );
}
