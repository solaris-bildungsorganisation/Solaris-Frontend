import { useId } from 'react';

/** Learning performance bubbles shown on the dashboard home. */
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
