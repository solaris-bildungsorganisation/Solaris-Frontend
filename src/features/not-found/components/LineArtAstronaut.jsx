/** Floating line-art astronaut with a tether cord. */
export const LineArtAstronaut = ({ strokeColor = '#284b63' }) => {
  return (
    <div className="line-astronaut-wrapper">
      <svg
        viewBox="0 0 380 310"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="line-astronaut-svg"
      >
        {/* Tether cord extending to the left edge and waving */}
        <path
          d="M -20 155 C 35 205, 85 195, 128 148 C 165 108, 205 112, 238 142"
          stroke={strokeColor}
          strokeWidth="3.6"
          strokeLinecap="round"
          fill="none"
          className="astronaut-tether-path"
        />

        {/* Whole Astronaut body group (animated floating & slight rotation) */}
        <g className="astronaut-body-group" stroke={strokeColor} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Backpack (PLSS) behind torso & helmet */}
          <path
            d="M 275 86 L 286 76 C 292 71, 300 72, 305 77 L 344 114 C 349 119, 349 127, 344 133 L 288 192 C 283 197, 275 197, 269 191 L 258 181"
            fill="#f7f7f5"
          />
          {/* Left side of backpack visible near waist */}
          <path
            d="M 255 123 L 222 158 C 218 162, 219 169, 224 173 L 236 182"
            fill="#f7f7f5"
          />

          {/* Main Spacesuit Torso & Legs & Raised Left Arm & Lower Right Arm */}
          <path
            d="M 244 43
               C 244 26, 252 22, 258 23
               C 264 24, 266 32, 265 44
               L 264 68
               L 282 88
               L 325 130
               L 314 196
               L 294 192
               L 297 156
               L 206 250
               L 196 271
               L 184 252
               L 172 238
               L 185 232
               L 246 168
               L 234 159
               L 165 206
               L 153 216
               L 132 206
               L 119 198
               L 136 190
               L 206 142
               L 252 104
               L 238 82
               C 235 72, 239 55, 244 43 Z"
            fill="#f7f7f5"
          />

          {/* Raised Hand (Top waving glove) */}
          <path
            d="M 243 44 C 241 30, 246 21, 254 22 C 262 23, 265 32, 262 45 Z"
            fill="#f7f7f5"
          />
          <line x1="242" y1="44" x2="262" y2="46" />

          {/* Lower Right Hand (Glove) */}
          <path
            d="M 295 192 L 292 207 C 290 216, 297 221, 304 218 C 310 215, 313 207, 314 196 Z"
            fill="#f7f7f5"
          />

          {/* Internal Belt / Suit Waist Seam */}
          <path
            d="M 225 162 C 234 170, 244 166, 252 154 C 258 144, 264 139, 272 142"
            fill="none"
          />

          {/* Boot Cuff Lines */}
          <line x1="146" y1="184" x2="160" y2="208" />
          <line x1="186" y1="229" x2="205" y2="248" />

          {/* Helmet Outer Sphere / Dome */}
          <path
            d="M 294 94
               C 305 74, 329 70, 344 84
               C 359 98, 356 122, 336 134
               C 324 141, 312 138, 300 126
               C 289 115, 287 104, 294 94 Z"
            fill="#f7f7f5"
          />

          {/* Helmet Visor Inner Window */}
          <path
            d="M 299 95
               C 309 82, 327 81, 339 92
               C 350 103, 350 120, 336 131"
            fill="none"
          />
          {/* Visor Reflection Line */}
          <line x1="334" y1="112" x2="326" y2="120" />

          {/* Chest Control Box (Diamond / Tilted Rectangle on Chest) */}
          <polygon
            points="286,108 313,133 291,156 264,131"
            fill="#f7f7f5"
          />
          {/* Control Box Buttons & Indicators */}
          <line x1="285" y1="120" x2="280" y2="125" strokeWidth="3" />
          <line x1="293" y1="127" x2="288" y2="132" strokeWidth="3" />
          <line x1="301" y1="134" x2="287" y2="147" strokeWidth="3" />
          <line x1="276" y1="131" x2="281" y2="136" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
};
