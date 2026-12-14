/** SOLARIS EDUCATION logo: compass star plus stacked wordmark. */
export const SolarisLogo = ({ darkBg = false }) => {
  const starColor = darkBg ? '#0d2235' : '#183148';
  const innerCircleColor = darkBg ? '#8eb4d2' : '#739cb9';
  const goldColor = darkBg ? '#bfa571' : '#b79e6b';

  return (
    <div className="solaris-logo" dir="ltr">
      <svg
        width="54"
        height="54"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="solaris-logo-icon"
      >
        {/* Long diagonal tail pointing bottom-left, top-right */}
        <polygon points="34,26 56,8 38,30 8,58" fill={starColor} />
        {/* 4 cardinal points */}
        <polygon points="34,6 38,24 56,28 38,32 34,50 30,32 12,28 30,24" fill={starColor} />
        {/* 4 diagonal points */}
        <polygon points="19,13 32,23 49,13 39,26 49,43 32,33 19,43 29,26" fill={starColor} />
        {/* Center rings */}
        <circle cx="34" cy="28" r="7.5" fill="#f7f7f5" stroke={starColor} strokeWidth="2" />
        <circle cx="34" cy="28" r="4.5" fill="none" stroke={innerCircleColor} strokeWidth="1.8" />
        <circle cx="34" cy="28" r="2" fill={starColor} />
      </svg>
      <div className="solaris-logo-text">
        <span className="solaris-brand" style={{ color: goldColor }}>SOLARIS</span>
        <span className="solaris-sub" style={{ color: goldColor }}>EDUCATION</span>
      </div>
    </div>
  );
};
