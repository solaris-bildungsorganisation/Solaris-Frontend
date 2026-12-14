/** 3D cratered blue planet. */
export const CrateredPlanet = ({ size, className = '', idSuffix = 'main' }) => {
  const gradId = `planetGrad-${idSuffix}`;
  const shadowId = `planetShadow-${idSuffix}`;
  const craterGradId = `craterGrad-${idSuffix}`;
  const sizeStyle = size ? { width: size, height: size } : undefined;

  return (
    <div
      className={`cratered-planet-wrapper ${className}`}
      style={sizeStyle}
    >
      <svg
        viewBox="0 0 200 200"
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        className="cratered-planet-svg"
      >
        <defs>
          {/* Main 3D sphere lighting gradient */}
          <radialGradient id={gradId} cx="35%" cy="30%" r="70%" fx="30%" fy="25%">
            <stop offset="0%" stopColor="#6599c9" />
            <stop offset="42%" stopColor="#3b6e9e" />
            <stop offset="78%" stopColor="#1d4266" />
            <stop offset="100%" stopColor="#0d2238" />
          </radialGradient>

          {/* Deep crater inner gradient */}
          <linearGradient id={craterGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#091b2e" />
            <stop offset="65%" stopColor="#1b436b" />
            <stop offset="100%" stopColor="#4c84b8" />
          </linearGradient>

          {/* Drop shadow below/left of planet matching reference */}
          <filter id={shadowId} x="-25%" y="-20%" width="150%" height="150%">
            <feDropShadow dx="-4" dy="6" stdDeviation="6" floodColor="#102336" floodOpacity="0.42" />
          </filter>
        </defs>

        <g filter={`url(#${shadowId})`} className="planet-rotating-group">
          {/* Base Sphere */}
          <circle cx="100" cy="100" r="84" fill={`url(#${gradId})`} />

          {/* Subtle upper-right rim bump as in the reference planet */}
          <ellipse cx="164" cy="60" rx="8" ry="15" transform="rotate(-32 164 60)" fill="#26527c" />
          <ellipse cx="164" cy="60" rx="4.5" ry="10" transform="rotate(-32 164 60)" fill="#0f2842" />

          {/* Clean minimal craters (5 craters matching reference image) */}
          {/* 1. Top-left small crater */}
          <ellipse cx="68" cy="34" rx="10" ry="5" transform="rotate(-18 68 34)" fill={`url(#${craterGradId})`} />

          {/* 2. Upper-mid crater */}
          <ellipse cx="106" cy="44" rx="9.5" ry="6.5" transform="rotate(10 106 44)" fill={`url(#${craterGradId})`} />

          {/* 3. Main left-center crater */}
          <circle cx="58" cy="86" r="14.5" fill={`url(#${craterGradId})`} />
          <circle cx="56" cy="84" r="11" fill="#0e2640" opacity="0.7" />

          {/* 4. Small center spot crater */}
          <circle cx="112" cy="102" r="6.5" fill={`url(#${craterGradId})`} />

          {/* 5. Bottom crater */}
          <ellipse cx="108" cy="154" rx="18" ry="12.5" transform="rotate(-8 108 154)" fill={`url(#${craterGradId})`} />
          <ellipse cx="106" cy="152" rx="14" ry="9.5" transform="rotate(-8 106 152)" fill="#0b1f36" opacity="0.75" />
        </g>
      </svg>
    </div>
  );
};
