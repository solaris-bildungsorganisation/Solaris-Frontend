import { useId, useMemo } from 'react';
import { AVATARS } from './data';

/* ------------------------------------------------------------------ *
 * Deterministic pseudo random helper (so artwork never changes between
 * renders / screenshots).
 * ------------------------------------------------------------------ */
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function Avatar({ who = 'nick', size = 36, ring = false, className = '', style }) {
  const c = AVATARS[who] || AVATARS.nick;
  const uid = useId().replace(/:/g, '');
  const hairBack =
    c.style === 'long' ? (
      <path d="M13 40c-2-12 2-23 13-23s15 11 13 23c-1.600 3-4 4-6 3V30H19v13c-2 1-5 0-6-3Z" fill={c.hair} />
    ) : c.style === 'bun' ? (
      <>
        <circle cx="26" cy="12" r="7" fill={c.hair} />
        <circle cx="14" cy="22" r="6" fill={c.hair} />
        <circle cx="38" cy="22" r="6" fill={c.hair} />
      </>
    ) : null;
  const hairTop =
    c.style === 'bald' ? (
      <path d="M17 24c0-6 4-9 9-9s9 3 9 9c-2-3-5-4-9-4s-7 1-9 4Z" fill={c.hair} opacity=".35" />
    ) : (
      <path d="M16.500 25.500c-1-8 3.500-12 9.500-12s10.500 4 9.500 12c-1-3.500-3-5.500-5-6.500-3 1-8 1-11 0-1.500 1-2.500 3-3 6.500Z" fill={c.hair} />
    );
  return (
    <svg
      className={`block shrink-0 rounded-full ${className}`}
      width={size}
      height={size}
      viewBox="0 0 52 52"
      role="img"
      aria-label="avatar"
      style={style}
    >
      <defs>
        <clipPath id={`av-${uid}`}>
          <circle cx="26" cy="26" r="26" />
        </clipPath>
      </defs>
      <g clipPath={`url(#av-${uid})`}>
        <rect width="52" height="52" fill={c.bg} />
        {hairBack}
        <path d="M5 54c1-10 8-15 21-15s20 5 21 15Z" fill={c.shirt} />
        <path d="M21.500 36h9v6c-1.500 2-7.500 2-9 0v-6Z" fill={c.skin} />
        <ellipse cx="26" cy="26" rx="9.200" ry="10.800" fill={c.skin} />
        {hairTop}
        {c.beard && (
          <path d="M17.200 28c.500 7 4 10.500 8.800 10.500s8.300-3.500 8.800-10.500c-1.800 2.500-3.200 3.200-5 3.200h-7.600c-1.800 0-3.200-.7-5-3.200Z" fill={c.hair} opacity=".85" />
        )}
        <circle cx="22.200" cy="26" r="1" fill="#2b2220" />
        <circle cx="29.800" cy="26" r="1" fill="#2b2220" />
        {c.glasses && (
          <g fill="none" stroke="#2b2220" strokeWidth=".9">
            <circle cx="22.200" cy="26" r="3" />
            <circle cx="29.800" cy="26" r="3" />
            <path d="M25.200 26h1.600" />
          </g>
        )}
        <path d="M23.500 32c1.600 1.100 3.400 1.100 5 0" fill="none" stroke="#7a3f33" strokeWidth=".9" strokeLinecap="round" />
      </g>
      {ring && <circle cx="26" cy="26" r="25" fill="none" stroke="#fff" strokeWidth="2" />}
    </svg>
  );
}

/** Gold circle with a letter, used at the end of the hero avatar pile. */
export function AvatarLetter({ letter = 'W', size = 34 }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#c5a34a] font-bold uppercase text-white ring-2 ring-white"
      style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
      {letter}
    </span>
  );
}

/* ------------------------------------------------------------------ *
 * Space banner – deep space + planet + perspective grid (dashboard hero)
 * ------------------------------------------------------------------ */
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

/* ------------------------------------------------------------------ *
 * Stylised map (profile: Headquarter)
 * ------------------------------------------------------------------ */
export function HqMap() {
  return (
    <svg className="block h-full w-full" viewBox="0 0 180 154" aria-hidden="true">
      <rect width="180" height="154" fill="#b7d8e8" />
      <path d="M0 0h180v34c-20 4-36-4-52 2-14 6-30 2-44 6-18 5-44 0-84 8V0Z" fill="#c9d9c1" />
      <path d="M0 40c40-8 66-2 84-8s30-2 52-6c16-3 28 2 44-2v38c-16 4-28 0-42 6-16 6-34 2-52 8-28 8-56 2-86 12V40Z" fill="#cfe0a9" />
      <path d="M0 86c30-10 58-4 86-12 18-6 36-2 52-8 16-6 28-2 42-6v40c-24 6-40 0-62 8-26 8-52 4-118 14V86Z" fill="#dfe7a8" />
      <path d="M0 122c40-8 70 0 108-10 24-6 48-2 72-6v48H0v-32Z" fill="#8fc7a4" />
      <path d="M52 78c8-10 24-12 34-8 4 8 2 16-6 22-8 6-20 6-28-2-2-4-2-8 0-12Z" fill="#e45b4e" stroke="#c23c33" strokeWidth="1" />
      <path d="M20 90c20-4 36-2 50-8M96 40c14 2 26 0 40 4M60 20c10 6 20 8 34 6" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1" />
      <g fontFamily="Georgia, serif" fontSize="7.500" fill="#3a3a3a" fontStyle="italic">
        <text x="68" y="52">Germany</text>
        <text x="40" y="38" fontSize="6">Netherlands</text>
        <text x="92" y="64" fontSize="6">Frankfurt</text>
        <text x="108" y="30" fontSize="6">Berlin</text>
        <text x="106" y="110" fontSize="6.500">Italy</text>
        <text x="46" y="100" fontSize="6">Switzerland</text>
        <text x="6" y="14" fontSize="6">THE HEART</text>
      </g>
      <circle cx="68" cy="82" r="9" fill="#fff" stroke="#2c4a6e" strokeWidth="1.500" />
      <path d="m68 76 2 5 5 .6-3.800 3.400 1.200 5L68 87.400 63.600 90l1.200-5L61 81.600l5-.6 2-5Z" fill="#2c4a6e" />
    </svg>
  );
}

/* ------------------------------------------------------------------ *
 * Modal illustrations
 * ------------------------------------------------------------------ */
export function DeactivatedIllustration() {
  return (
    <svg width="150" height="120" viewBox="0 0 150 120" aria-hidden="true">
      <path d="M26 40q-6-8 2-14M118 34q8-4 10 6M30 90q-8 2-8 10" fill="none" stroke="#7b83e6" strokeWidth="1.200" strokeLinecap="round" />
      <circle cx="30" cy="28" r="2" fill="#7b83e6" />
      <circle cx="122" cy="58" r="1.600" fill="#7b83e6" />
      <path d="M130 16l1.600 4 4 1.600-4 1.600L130 27l-1.600-3.800-4-1.600 4-1.600Z" fill="#7b83e6" />
      <rect x="38" y="28" width="46" height="38" rx="19" fill="#9aa0ee" />
      <rect x="38" y="62" width="62" height="38" rx="19" fill="#1d2f4b" />
      <circle cx="62" cy="47" r="7" fill="#fff" opacity=".9" />
      <circle cx="62" cy="47" r="3" fill="#9aa0ee" />
      <circle cx="82" cy="79" r="9" fill="#2f8f8a" />
      <path d="M82 73v7" stroke="#fff" strokeWidth="2.400" strokeLinecap="round" />
      <circle cx="82" cy="84" r="1.400" fill="#fff" />
      <path d="M100 82c14 2 26-4 34-14" fill="none" stroke="#9aa0ee" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 84c8-2 14 2 18 8" fill="none" stroke="#1d2f4b" strokeWidth="2.400" strokeLinecap="round" />
    </svg>
  );
}

export function WelcomeIllustration() {
  return (
    <svg width="170" height="104" viewBox="0 0 170 104" aria-hidden="true">
      <rect x="62" y="14" width="46" height="28" rx="3" fill="#fff" stroke="#c9d4e6" />
      <rect x="64" y="17" width="12" height="4" rx="1" fill="#e7a53b" />
      <text x="66" y="21.500" fontSize="3.500" fill="#fff" fontWeight="700">Step 1</text>
      <rect x="66" y="26" width="38" height="2" rx="1" fill="#d8e0ee" />
      <rect x="66" y="31" width="30" height="2" rx="1" fill="#d8e0ee" />
      <rect x="112" y="6" width="42" height="26" rx="3" fill="#fff" stroke="#c9d4e6" />
      <rect x="115" y="9" width="12" height="4" rx="1" fill="#e7a53b" />
      <rect x="116" y="16" width="32" height="2" rx="1" fill="#d8e0ee" />
      <rect x="116" y="21" width="24" height="2" rx="1" fill="#d8e0ee" />
      <rect x="116" y="36" width="40" height="28" rx="3" fill="#fff" stroke="#c9d4e6" />
      <rect x="120" y="42" width="14" height="14" rx="2" fill="#e45b4e" />
      <rect x="138" y="44" width="14" height="2" rx="1" fill="#d8e0ee" />
      <rect x="138" y="50" width="10" height="2" rx="1" fill="#d8e0ee" />
      <rect x="26" y="52" width="40" height="26" rx="3" fill="#2c4a6e" />
      <rect x="29" y="55" width="34" height="20" rx="2" fill="#e8f1fb" />
      <rect x="18" y="78" width="56" height="4" rx="2" fill="#9db1cc" />
      <circle cx="46" cy="38" r="9" fill="#e9b48e" />
      <path d="M36 36c0-8 8-11 14-8 5 2 6 7 4 10-4-4-10-5-18-2Z" fill="#2b2220" />
      <path d="M36 62c0-8 4-14 10-14s10 6 10 14v16H36V62Z" fill="#4a8fb3" />
      <path d="M84 96H20c4-8 10-12 18-12h30c8 0 12 4 16 12Z" fill="#2c4a6e" opacity=".15" />
    </svg>
  );
}
