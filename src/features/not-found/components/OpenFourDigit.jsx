/** Open-top 3D "4" digit (metallic or olive-slate). */
export const OpenFourDigit = ({ idSuffix = 'left', variant = 'slate', className = '' }) => {
  const faceGradId = `openFourFace-${variant}-${idSuffix}`;
  const sideGradId = `openFourSide-${variant}-${idSuffix}`;
  const isMetallic = variant === 'metallic';

  return (
    <svg
      viewBox="0 0 128 160"
      className={`open-four-svg ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        {isMetallic ? (
          <linearGradient id={faceGradId} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#1d2226" />
            <stop offset="48%" stopColor="#454a4f" />
            <stop offset="82%" stopColor="#8c9196" />
            <stop offset="100%" stopColor="#cfd2d4" />
          </linearGradient>
        ) : (
          <linearGradient id={faceGradId} x1="0%" y1="15%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#3c4f59" />
            <stop offset="48%" stopColor="#556873" />
            <stop offset="100%" stopColor="#72838c" />
          </linearGradient>
        )}
        {isMetallic ? (
          <linearGradient id={sideGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#121619" />
            <stop offset="100%" stopColor="#555a5e" />
          </linearGradient>
        ) : (
          <linearGradient id={sideGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#25353d" />
            <stop offset="100%" stopColor="#31444e" />
          </linearGradient>
        )}
      </defs>

      {/* 3D Left/Inner/Bottom Bevel Depth */}
      <polygon
        points="6,116 48,12 56,12 16,116"
        fill={`url(#${sideGradId})`}
      />
      <polygon
        points="6,116 14,123 80,123 80,116"
        fill={`url(#${sideGradId})`}
      />
      <polygon
        points="74,56 82,56 82,152 74,152"
        fill={`url(#${sideGradId})`}
      />

      {/* Main Front Face of Open-Top "4" */}
      <path
        d="M 50 12 L 76 12 L 42 94 L 80 94 L 80 56 L 106 56 L 106 94 L 122 94 L 122 118 L 106 118 L 106 152 L 80 152 L 80 118 L 10 118 L 10 104 Z"
        fill={`url(#${faceGradId})`}
      />
    </svg>
  );
};
