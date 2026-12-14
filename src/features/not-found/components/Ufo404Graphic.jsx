/** UFO hovering over two folded ribbon "4"s. */
export const Ufo404Graphic = () => {
  return (
    <div className="ufo-404-container">
      <svg
        viewBox="0 0 540 270"
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        className="ufo-404-svg"
      >
        <defs>
          {/* Tractor beam vertical glow gradient */}
          <linearGradient id="beamGrad" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#ebd89e" stopOpacity="0.85" />
            <stop offset="70%" stopColor="#e8d8a8" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#d9d4c5" stopOpacity="0.25" />
          </linearGradient>

          {/* Dome gradient */}
          <radialGradient id="ufoDomeGrad" cx="65%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#dce8fa" />
            <stop offset="55%" stopColor="#adc2df" />
            <stop offset="100%" stopColor="#7f95b0" />
          </radialGradient>

          {/* Saucer rim metallic gradient */}
          <linearGradient id="ufoRimGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#95adc8" />
            <stop offset="50%" stopColor="#d4e2f4" />
            <stop offset="100%" stopColor="#8ba3be" />
          </linearGradient>
        </defs>

        {/* ================= LEFT 3D RIBBON "4" ================= */}
        <g className="ribbon-four left-four">
          {/* Bottom shadow base */}
          <polygon points="18,242 66,204 128,204 106,242" fill="#7c98ad" />
          {/* Left vertical inner shadow */}
          <polygon points="35,76 62,76 54,148 30,148" fill="#325b77" />
          {/* Horizontal crossbar under-bevel */}
          <polygon points="16,162 28,174 108,174 108,162" fill="#325b77" />
          {/* Right thick 3D back-fold */}
          <polygon points="118,76 146,208 106,242 118,76" fill="#325b77" />
          {/* Front light-blue ribbon face of "4" */}
          <path
            d="M 18 76 L 46 76 L 36 144 L 94 144 L 102 76 L 122 76 L 106 242 L 82 242 L 90 164 L 12 164 Z"
            fill="#9ec1d9"
          />
        </g>

        {/* ================= RIGHT 3D RIBBON "4" ================= */}
        <g className="ribbon-four right-four">
          {/* Bottom shadow base */}
          <polygon points="396,242 444,204 506,204 484,242" fill="#7c98ad" />
          {/* Left vertical inner shadow */}
          <polygon points="413,76 440,76 432,148 408,148" fill="#325b77" />
          {/* Horizontal crossbar under-bevel */}
          <polygon points="394,162 406,174 486,174 486,162" fill="#325b77" />
          {/* Right thick 3D back-fold */}
          <polygon points="496,76 524,208 484,242 496,76" fill="#325b77" />
          {/* Front light-blue ribbon face of "4" */}
          <path
            d="M 396 76 L 424 76 L 414 144 L 472 144 L 480 76 L 500 76 L 484 242 L 460 242 L 468 164 L 390 164 Z"
            fill="#9ec1d9"
          />
        </g>

        {/* ================= CENTER HOVERING UFO ("0") ================= */}
        {/* Ground portal / glowing pad */}
        <g className="ufo-ground-portal">
          <ellipse cx="268" cy="232" rx="88" ry="18" fill="#7c98b6" />
          <ellipse cx="268" cy="229" rx="86" ry="16" fill="#e6effa" />
          <ellipse cx="268" cy="227" rx="66" ry="11" fill="#d5e2f2" />
        </g>

        {/* Animated Tractor Beam */}
        <g className="ufo-beam-group">
          <polygon
            points="222,115 314,115 338,228 198,228"
            fill="url(#beamGrad)"
          />
          {/* Golden beam energy rays */}
          <line x1="210" y1="132" x2="196" y2="178" stroke="#c3a34b" strokeWidth="3.2" strokeLinecap="round" className="beam-ray ray-1" />
          <line x1="232" y1="128" x2="218" y2="192" stroke="#c3a34b" strokeWidth="3" strokeLinecap="round" className="beam-ray ray-2" />
          <line x1="262" y1="138" x2="258" y2="178" stroke="#c3a34b" strokeWidth="2.8" strokeLinecap="round" className="beam-ray ray-3" />
          <line x1="286" y1="142" x2="294" y2="208" stroke="#c3a34b" strokeWidth="3" strokeLinecap="round" className="beam-ray ray-4" />
          <line x1="310" y1="138" x2="314" y2="174" stroke="#c3a34b" strokeWidth="2.8" strokeLinecap="round" className="beam-ray ray-5" />
          <line x1="326" y1="124" x2="340" y2="175" stroke="#c3a34b" strokeWidth="3.5" strokeLinecap="round" className="beam-ray ray-6" />
        </g>

        {/* Animated Hovering UFO Spacecraft */}
        <g className="ufo-craft-group">
          {/* Bottom dark emitter dome */}
          <ellipse cx="268" cy="108" rx="48" ry="26" fill="#2c4e6b" />

          {/* Metallic lower saucer rim */}
          <path
            d="M 168 78 C 168 112, 368 112, 368 78 L 368 68 C 368 102, 168 102, 168 68 Z"
            fill="url(#ufoRimGrad)"
          />

          {/* Dark blue upper saucer deck */}
          <ellipse cx="268" cy="68" rx="100" ry="28" fill="#2b506e" />

          {/* Glass cockpit dome */}
          <path
            d="M 218 62 C 222 10, 314 10, 318 62 C 292 76, 244 76, 218 62 Z"
            fill="url(#ufoDomeGrad)"
          />
          {/* Dome shading & star/bubble sparkles */}
          <path
            d="M 218 62 C 222 15, 270 12, 285 22 C 258 28, 248 52, 255 69 C 238 69, 225 66, 218 62 Z"
            fill="#8ba2be"
            opacity="0.65"
          />
          <circle cx="294" cy="40" r="3" fill="#ffffff" opacity="0.8" />
          <circle cx="282" cy="52" r="2" fill="#ffffff" opacity="0.7" />
          <circle cx="302" cy="54" r="2.5" fill="#ffffff" opacity="0.75" />
        </g>
      </svg>
    </div>
  );
};
