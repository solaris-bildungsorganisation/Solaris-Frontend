import { useId } from 'react';
import { AVATARS } from '../../data';

/** Flat, deterministic illustrated avatar. */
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
