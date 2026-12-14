/* Floating background warning triangles & concentric rings. */

const TRIANGLE_POSITIONS = [
  { id: 1, top: '5%', left: '53.5%', size: 32, rotate: -4, delay: '0s', duration: '6.5s' },
  { id: 2, top: '20%', left: '33.5%', size: 22, rotate: -18, delay: '0.8s', duration: '5.8s' },
  { id: 3, top: '16%', left: '85.5%', size: 44, rotate: 24, delay: '1.2s', duration: '7.2s' },
  { id: 4, top: '42%', left: '15%', size: 30, rotate: 18, delay: '0.4s', duration: '6.2s' },
  { id: 5, top: '42%', left: '74.2%', size: 20, rotate: -8, delay: '1.7s', duration: '5.5s' },
  { id: 6, top: '61%', left: '89.5%', size: 32, rotate: -6, delay: '0.9s', duration: '6.8s' },
  { id: 7, top: '77.5%', left: '11.5%', size: 20, rotate: 15, delay: '2.1s', duration: '5.9s' },
  { id: 8, top: '78%', left: '35.8%', size: 42, rotate: -35, delay: '0.3s', duration: '7.5s' },
  { id: 9, top: '84.5%', left: '70.2%', size: 32, rotate: -10, delay: '1.5s', duration: '6.4s' },
];

/** Animated rings and floating warning triangles used behind the 404 pages. */
export const AnimatedBackground = ({ triangleColor = '#cdb885' }) => {
  return (
    <div className="animated-space-bg" aria-hidden="true">
      {/* Pulsing / Rippling Concentric Circles */}
      <div className="concentric-rings">
        <div className="ring ring-1" />
        <div className="ring ring-2" />
        <div className="ring ring-3" />
        <div className="ring ring-4" />
      </div>

      {/* Floating Warning Sign Triangles */}
      {TRIANGLE_POSITIONS.map((item) => (
        <div
          key={item.id}
          className="floating-warning-icon"
          style={{
            top: item.top,
            left: item.left,
            width: `${item.size}px`,
            height: `${item.size}px`,
            '--init-rot': `${item.rotate}deg`,
            animationDelay: item.delay,
            animationDuration: item.duration,
          }}
        >
          <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M 17.4 6.2 C 18.6 4.1, 21.4 4.1, 22.6 6.2 L 35.2 28.5 C 36.4 30.6, 34.9 33.2, 32.6 33.2 L 7.4 33.2 C 5.1 33.2, 3.6 30.6, 4.8 28.5 Z"
              stroke={triangleColor}
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1="20"
              y1="14"
              x2="20"
              y2="22.5"
              stroke={triangleColor}
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <circle cx="20" cy="27.2" r="1.3" fill={triangleColor} />
          </svg>
        </div>
      ))}
    </div>
  );
};
