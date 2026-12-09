import { useId } from 'react';

interface TanzaniaCoatOfArmsProps {
  className?: string;
  watermark?: boolean;
}

/**
 * Authentic, high-detail vector Coat of Arms of the United Republic of Tanzania
 * featuring realistic anatomical supporters ("Watu wa Uhuru na Umoja"),
 * curved ivory tusks, Kilimanjaro base with cotton & clove shrubs,
 * 4-band shield with Uhuru Torch & Spear, and "UHURU NA UMOJA" scroll.
 */
export function TanzaniaCoatOfArms({
  className = '',
  watermark = false,
}: TanzaniaCoatOfArmsProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const ids = {
    shieldClip: `tz-shield-clip-${uid}`,
    skinManGrad: `tz-skin-man-${uid}`,
    skinWomanGrad: `tz-skin-woman-${uid}`,
    robeGreenGrad: `tz-robe-green-${uid}`,
    robeShadow: `tz-robe-shadow-${uid}`,
    hairGoldGrad: `tz-hair-gold-${uid}`,
    tuskGrad: `tz-tusk-${uid}`,
    goldGrad: `tz-gold-${uid}`,
    scrollGrad: `tz-scroll-${uid}`,
    mountainGrad: `tz-mtn-${uid}`,
  };

  // Palette calibrated so both crisp crest AND soft-toned watermark retain clear human features
  const c = watermark
    ? {
        skinLight: '#d8b49a',
        skinMid: '#be8e6f',
        skinDark: '#9a6849',
        hairDark: '#3f3f46',
        hairGoldStart: '#f3d982',
        hairGoldEnd: '#cfa844',
        robeLight: '#8ccaa0',
        robeMid: '#6ab482',
        robeDark: '#4d9665',
        robeLine: '#3d7d52',
        tuskLight: '#ffffff',
        tuskEnd: '#e6dfd1',
        tuskStroke: '#9ca3af',
        goldStart: '#f5e17a',
        goldEnd: '#d9b53b',
        shieldBorder: '#7c8b9c',
        flagGreen: '#63b978',
        flagYellow: '#f5df6e',
        flagBlack: '#475569',
        flagBlue: '#56a8d6',
        redEarth: '#cf6f6b',
        seaBlue: '#4f9fd4',
        scrollStart: '#f5ecd3',
        scrollEnd: '#dfd1af',
        scrollFold: '#bda97e',
        scrollStroke: '#a18f66',
        scrollText: '#475569',
      }
    : {
        skinLight: '#b97752',
        skinMid: '#945232',
        skinDark: '#6b341b',
        hairDark: '#171717',
        hairGoldStart: '#fde047',
        hairGoldEnd: '#ca8a04',
        robeLight: '#22c55e',
        robeMid: '#16a34a',
        robeDark: '#15803d',
        robeLine: '#14532d',
        tuskLight: '#ffffff',
        tuskEnd: '#fef3c7',
        tuskStroke: '#94a3b8',
        goldStart: '#fde047',
        goldEnd: '#ca8a04',
        shieldBorder: '#1e293b',
        flagGreen: '#1eb53a',
        flagYellow: '#fcd116',
        flagBlack: '#111827',
        flagBlue: '#00a3dd',
        redEarth: '#b91c1c',
        seaBlue: '#0284c7',
        scrollStart: '#fef9c3',
        scrollEnd: '#fde047',
        scrollFold: '#ca8a04',
        scrollStroke: '#854d0e',
        scrollText: '#1e293b',
      };

  return (
    <svg viewBox="0 0 360 350" className={className} aria-hidden="true">
      <defs>
        <clipPath id={ids.shieldClip}>
          <path d="M180 26 C214 48, 229 88, 229 144 C229 196, 180 236, 180 236 C180 236, 131 196, 131 144 C131 88, 146 48, 180 26 Z" />
        </clipPath>

        <linearGradient id={ids.skinManGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c.skinLight} />
          <stop offset="60%" stopColor={c.skinMid} />
          <stop offset="100%" stopColor={c.skinDark} />
        </linearGradient>

        <linearGradient id={ids.skinWomanGrad} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={c.skinLight} />
          <stop offset="60%" stopColor={c.skinMid} />
          <stop offset="100%" stopColor={c.skinDark} />
        </linearGradient>

        <linearGradient id={ids.robeGreenGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c.robeLight} />
          <stop offset="55%" stopColor={c.robeMid} />
          <stop offset="100%" stopColor={c.robeDark} />
        </linearGradient>

        <linearGradient id={ids.hairGoldGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c.hairGoldStart} />
          <stop offset="100%" stopColor={c.hairGoldEnd} />
        </linearGradient>

        <linearGradient id={ids.tuskGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c.tuskLight} />
          <stop offset="70%" stopColor={c.tuskLight} />
          <stop offset="100%" stopColor={c.tuskEnd} />
        </linearGradient>

        <linearGradient id={ids.goldGrad} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={c.goldStart} />
          <stop offset="100%" stopColor={c.goldEnd} />
        </linearGradient>

        <linearGradient id={ids.scrollGrad} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={c.scrollStart} />
          <stop offset="100%" stopColor={c.scrollEnd} />
        </linearGradient>

        <linearGradient id={ids.mountainGrad} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={c.robeLight} />
          <stop offset="55%" stopColor={c.robeMid} />
          <stop offset="100%" stopColor={c.robeDark} />
        </linearGradient>
      </defs>

      {/* ====================================================================
          1. MOUNT KILIMANJARO GREEN BASE, SNOWY PEAK & COTTON / CLOVE SHRUBS
         ==================================================================== */}
      <g>
        {/* Main Mountain Hillside */}
        <path
          d="M52 276 Q104 238 144 242 Q180 226 216 242 Q256 238 308 276 L296 292 Q180 272 64 292 Z"
          fill={`url(#${ids.mountainGrad})`}
          stroke={c.robeLine}
          strokeWidth="1.4"
        />
        {/* Kilimanjaro Snow Cap Peak behind bottom shield tip */}
        <path
          d="M142 243 Q162 227 180 225 Q198 227 218 243 Q202 248 190 243 Q180 250 170 243 Q158 248 142 243 Z"
          fill="#f8fafc"
          stroke={c.robeLine}
          strokeWidth="0.7"
          strokeOpacity="0.45"
        />
        {/* Cotton & Clove Plants (Left Slope) */}
        <g>
          <path d="M68 276 Q64 261 72 250" fill="none" stroke={c.robeLine} strokeWidth="1.6" />
          <path d="M72 266 Q82 260 88 265" fill="none" stroke={c.robeLine} strokeWidth="1.4" />
          <circle cx="72" cy="249" r="3.6" fill="#ffffff" />
          <circle cx="65" cy="259" r="3.2" fill="#ffffff" />
          <circle cx="88" cy="264" r="3.2" fill={c.goldStart} />
          <circle cx="79" cy="256" r="2.8" fill={c.goldStart} />
        </g>
        {/* Cotton & Clove Plants (Right Slope) */}
        <g>
          <path d="M292 276 Q296 261 288 250" fill="none" stroke={c.robeLine} strokeWidth="1.6" />
          <path d="M288 266 Q278 260 272 265" fill="none" stroke={c.robeLine} strokeWidth="1.4" />
          <circle cx="288" cy="249" r="3.6" fill="#ffffff" />
          <circle cx="295" cy="259" r="3.2" fill="#ffffff" />
          <circle cx="272" cy="264" r="3.2" fill={c.goldStart} />
          <circle cx="281" cy="256" r="2.8" fill={c.goldStart} />
        </g>
      </g>

      {/* ====================================================================
          2. LEFT & RIGHT CURVED IVORY ELEPHANT TUSKS
         ==================================================================== */}
      <g>
        {/* Left Tusk */}
        <path
          d="M126 244 C96 196, 98 110, 140 34 C122 104, 121 186, 146 238 Z"
          fill={`url(#${ids.tuskGrad})`}
          stroke={c.tuskStroke}
          strokeWidth="1.4"
        />
        {/* Right Tusk */}
        <path
          d="M234 244 C264 196, 262 110, 220 34 C238 104, 239 186, 214 238 Z"
          fill={`url(#${ids.tuskGrad})`}
          stroke={c.tuskStroke}
          strokeWidth="1.4"
        />
      </g>

      {/* ====================================================================
          3. LEFT SUPPORTER — MAN OF UHURU NA UMOJA (Realistic 3/4 Profile)
         ==================================================================== */}
      <g>
        {/* Sculpted Legs & Bare Feet standing on Kilimanjaro */}
        <path
          d="M84 214 L81 247 L78 263 L92 265 L94 248 L96 214 Z"
          fill={`url(#${ids.skinManGrad})`}
        />
        <path
          d="M101 214 L102 248 L103 266 L118 267 L116 259 L111 246 L112 214 Z"
          fill={`url(#${ids.skinManGrad})`}
        />

        {/* Rear/Outer Arm curving softly down to hold lower curve of tusk */}
        <path
          d="M77 95 C69 124, 71 154, 88 180 C96 191, 108 197, 118 194 C124 192, 125 184, 117 182 C108 181, 99 175, 93 166 C82 146, 82 122, 88 101 Z"
          fill={`url(#${ids.skinManGrad})`}
          stroke={c.skinDark}
          strokeWidth="0.7"
          strokeOpacity="0.45"
        />

        {/* Neck & Sculpted Head in 3/4 Profile facing Shield (Right) */}
        <path
          d="M89 72 L106 72 L109 88 L87 88 Z"
          fill={`url(#${ids.skinManGrad})`}
        />
        {/* Facial Profile: Brow, Nose, Lips, Chin, Jawline */}
        <path
          d="M90 52 C88 60, 89 72, 95 77 C101 81, 109 80, 113 76 C115 74, 115 71, 114 69 C116 68, 117 66, 115 64 C118 63, 120 60, 116 56 C115 51, 112 45, 104 44 C96 43, 91 47, 90 52 Z"
          fill={`url(#${ids.skinManGrad})`}
          stroke={c.skinDark}
          strokeWidth="0.7"
          strokeOpacity="0.45"
        />
        {/* Facial Eye/Brow Detail & Ear */}
        <path
          d="M107 55 Q111 54 113 56"
          fill="none"
          stroke={c.skinDark}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <ellipse cx="110" cy="58" rx="1.6" ry="1.1" fill={c.hairDark} />
        <path
          d="M95 58 C92 58, 92 65, 95 65"
          fill="none"
          stroke={c.skinDark}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        {/* Textured Short Curly Hair */}
        <path
          d="M86 58 C83 51, 86 41, 95 37 C104 34, 114 38, 116 47 C116 50, 113 51, 110 49 C105 47, 98 48, 95 54 C94 57, 89 60, 86 58 Z"
          fill={c.hairDark}
        />

        {/* Exposed Chest & Right Shoulder Muscle */}
        <path
          d="M78 90 C84 82, 106 81, 115 90 L114 116 L77 110 Z"
          fill={`url(#${ids.skinManGrad})`}
        />

        {/* Draped Green Shuka / Kanzu across Left Shoulder down to Calves */}
        <path
          d="M83 84 C93 84, 104 92, 113 102 C117 124, 118 168, 116 226 C105 230, 86 229, 76 223 C73 178, 73 130, 79 92 Z"
          fill={`url(#${ids.robeGreenGrad})`}
          stroke={c.robeLine}
          strokeWidth="1.1"
        />
        {/* Natural Cloth Folds on Man's Robe */}
        <path
          d="M84 96 Q98 118 113 134 M80 132 Q98 144 115 152 M81 168 Q96 178 114 182 M84 196 Q98 202 114 205"
          fill="none"
          stroke={c.robeLine}
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Inner/Front Arm reaching across chest to clasp the Left Ivory Tusk */}
        <path
          d="M108 93 C117 101, 121 114, 126 122 C131 128, 134 134, 128 139 C123 142, 116 138, 112 130 C106 118, 102 108, 98 100 Z"
          fill={`url(#${ids.skinManGrad})`}
          stroke={c.skinDark}
          strokeWidth="0.7"
          strokeOpacity="0.45"
        />
        {/* Hand Fingers clasping Left Tusk */}
        <path
          d="M124 124 C131 123, 135 129, 132 135 C128 138, 122 136, 120 132 Z"
          fill={`url(#${ids.skinManGrad})`}
          stroke={c.skinDark}
          strokeWidth="0.7"
          strokeOpacity="0.55"
        />
      </g>

      {/* ====================================================================
          4. RIGHT SUPPORTER — WOMAN OF UHURU NA UMOJA (Realistic 3/4 Profile)
         ==================================================================== */}
      <g>
        {/* Sculpted Legs & Bare Feet standing on Kilimanjaro */}
        <path
          d="M248 214 L249 246 L243 260 L242 267 L257 266 L258 248 L259 214 Z"
          fill={`url(#${ids.skinWomanGrad})`}
        />
        <path
          d="M264 214 L266 248 L268 265 L282 263 L279 247 L276 214 Z"
          fill={`url(#${ids.skinWomanGrad})`}
        />

        {/* Flowing Golden Headscarf / Hair Veil Behind Shoulder */}
        <path
          d="M254 37 C267 36, 278 46, 283 62 C288 78, 293 96, 296 112 C288 114, 281 108, 276 98 C272 88, 267 76, 260 68 Z"
          fill={`url(#${ids.hairGoldGrad})`}
          stroke={c.goldEnd}
          strokeWidth="0.8"
          strokeOpacity="0.6"
        />

        {/* Neck & Sculpted Head in 3/4 Profile facing Shield (Left) */}
        <path
          d="M251 72 L268 72 L271 88 L249 88 Z"
          fill={`url(#${ids.skinWomanGrad})`}
        />
        <path
          d="M270 52 C272 60, 271 72, 265 77 C259 81, 251 80, 247 76 C245 74, 245 71, 246 69 C244 68, 243 66, 245 64 C242 63, 240 60, 244 56 C245 51, 248 45, 256 44 C264 43, 269 47, 270 52 Z"
          fill={`url(#${ids.skinWomanGrad})`}
          stroke={c.skinDark}
          strokeWidth="0.7"
          strokeOpacity="0.45"
        />
        {/* Facial Eye/Brow Detail */}
        <path
          d="M253 55 Q249 54 247 56"
          fill="none"
          stroke={c.skinDark}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <ellipse cx="250" cy="58" rx="1.6" ry="1.1" fill={c.hairDark} />

        {/* Golden Headscarf Crown & Sweeping Side Veil */}
        <path
          d="M244 49 C245 38, 256 34, 266 37 C275 40, 280 50, 278 62 C273 59, 268 53, 263 50 C257 47, 250 48, 244 49 Z"
          fill={`url(#${ids.hairGoldGrad})`}
          stroke={c.goldEnd}
          strokeWidth="0.7"
          strokeOpacity="0.55"
        />
        {/* Hair/Scarf fold highlight */}
        <path
          d="M266 43 Q277 56 286 92"
          fill="none"
          stroke={c.goldEnd}
          strokeOpacity="0.45"
          strokeWidth="1.1"
          strokeLinecap="round"
        />

        {/* Exposed Shoulders & Upper Chest */}
        <path
          d="M245 90 C254 81, 276 82, 282 90 L282 112 L246 114 Z"
          fill={`url(#${ids.skinWomanGrad})`}
        />

        {/* Outer/Right Arm curving gracefully down to steady the Right Tusk */}
        <path
          d="M283 94 C291 124, 289 154, 272 180 C264 191, 252 197, 242 194 C236 192, 235 184, 243 182 C252 181, 261 175, 267 166 C278 146, 278 122, 272 100 Z"
          fill={`url(#${ids.skinWomanGrad})`}
          stroke={c.skinDark}
          strokeWidth="0.7"
          strokeOpacity="0.45"
        />

        {/* Draped Green Wrap Dress / Kanga */}
        <path
          d="M246 104 C258 99, 271 102, 280 107 C286 142, 287 188, 283 226 C272 232, 253 231, 243 224 C242 178, 243 136, 246 104 Z"
          fill={`url(#${ids.robeGreenGrad})`}
          stroke={c.robeLine}
          strokeWidth="1.1"
        />
        {/* Dress Drapery & Waist Folds */}
        <path
          d="M246 122 Q262 128 279 124 M245 148 Q263 156 282 150 M244 176 Q262 184 283 178 M244 202 Q263 208 282 204"
          fill="none"
          stroke={c.robeLine}
          strokeOpacity="0.42"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Inner/Front Arm reaching across to grasp Right Ivory Tusk */}
        <path
          d="M252 93 C243 101, 239 114, 234 122 C229 128, 226 134, 232 139 C237 142, 244 138, 248 130 C254 118, 258 108, 262 100 Z"
          fill={`url(#${ids.skinWomanGrad})`}
          stroke={c.skinDark}
          strokeWidth="0.7"
          strokeOpacity="0.45"
        />
        {/* Hand Fingers clasping Right Tusk */}
        <path
          d="M236 124 C229 123, 225 129, 228 135 C232 138, 238 136, 240 132 Z"
          fill={`url(#${ids.skinWomanGrad})`}
          stroke={c.skinDark}
          strokeWidth="0.7"
          strokeOpacity="0.55"
        />
      </g>

      {/* ====================================================================
          5. CENTRAL HERALDIC SHIELD (4 BANDS + UHURU TORCH + SPEAR)
         ==================================================================== */}
      <g clipPath={`url(#${ids.shieldClip})`}>
        {/* Band 1: Gold Minerals Field */}
        <rect x="128" y="24" width="104" height="72" fill={c.flagYellow} />
        {/* Mwenge wa Uhuru (Burning Uhuru Torch) */}
        <path
          d="M180 31 C188 40, 187 51, 180 56 C173 51, 172 40, 180 31 Z"
          fill={watermark ? '#e9895b' : '#ea580c'}
        />
        <path
          d="M180 37 C185 43, 184 51, 180 54 C176 51, 175 43, 180 37 Z"
          fill={c.goldStart}
        />
        <polygon points="175,55 185,55 182,64 178,64" fill={c.goldEnd} />

        {/* Band 2: Tanzania National Flag Diagonal */}
        <rect x="128" y="96" width="104" height="38" fill={c.flagGreen} />
        <polygon points="128,134 232,91 232,102 142,134" fill={c.flagYellow} />
        <polygon points="128,134 232,95 232,115 157,134" fill={c.flagBlack} />
        <polygon points="157,134 232,115 232,121 168,134" fill={c.flagYellow} />
        <polygon points="168,134 232,121 232,134" fill={c.flagBlue} />

        {/* Band 3: Rich Red Soil with Crossed Axe (Shoka) & Hoe (Jembe) */}
        <rect x="128" y="134" width="104" height="52" fill={c.redEarth} />
        {/* Wooden handles */}
        <line x1="150" y1="178" x2="210" y2="142" stroke={c.goldStart} strokeWidth="3.8" strokeLinecap="round" />
        <line x1="210" y1="178" x2="150" y2="142" stroke={c.goldStart} strokeWidth="3.8" strokeLinecap="round" />
        {/* Axe & Hoe steel blades */}
        <polygon points="144,145 159,139 154,154" fill="#e2e8f0" />
        <polygon points="216,145 201,139 206,154" fill="#e2e8f0" />

        {/* Band 4: Sea & Lake Waves */}
        <rect x="128" y="186" width="104" height="54" fill={c.seaBlue} />
        <path
          d="M128 197 Q144 188 160 197 T192 197 T232 197 L232 206 Q210 198 192 206 T160 206 T128 206 Z"
          fill="#ffffff"
        />
        <path
          d="M128 214 Q144 205 160 214 T192 214 T232 214 L232 223 Q210 215 192 223 T160 223 T128 223 Z"
          fill="#ffffff"
        />

        {/* Central Vertical Golden Spear (Mkuki) */}
        <rect x="177.5" y="74" width="5" height="148" fill={c.goldEnd} />
        <rect x="179" y="74" width="1.8" height="148" fill={c.goldStart} />
        <polygon points="180,58 186,75 174,75" fill="#e2e8f0" stroke={c.shieldBorder} strokeWidth="0.7" />
      </g>

      {/* Crisp Shield Border */}
      <path
        d="M180 26 C214 48, 229 88, 229 144 C229 196, 180 236, 180 236 C180 236, 131 196, 131 144 C131 88, 146 48, 180 26 Z"
        fill="none"
        stroke={c.shieldBorder}
        strokeWidth="2.4"
      />

      {/* ====================================================================
          6. THREE-PART CURVED MOTTO SCROLL: UHURU | NA | UMOJA
         ==================================================================== */}
      <g>
        {/* Underside Ribbon Folds connecting the panels */}
        <polygon points="145,274 157,282 149,304 139,296" fill={c.scrollFold} />
        <polygon points="215,274 203,282 211,304 221,296" fill={c.scrollFold} />

        {/* Left Panel: UHURU */}
        <path
          d="M66 286 Q108 268 148 282 L143 310 Q105 296 72 312 Z"
          fill={`url(#${ids.scrollGrad})`}
          stroke={c.scrollStroke}
          strokeWidth="1.4"
        />
        {/* Right Panel: UMOJA */}
        <path
          d="M294 286 Q252 268 212 282 L217 310 Q255 296 288 312 Z"
          fill={`url(#${ids.scrollGrad})`}
          stroke={c.scrollStroke}
          strokeWidth="1.4"
        />
        {/* Center Panel: NA */}
        <path
          d="M145 289 Q180 301 215 289 L212 318 Q180 328 148 318 Z"
          fill={`url(#${ids.scrollGrad})`}
          stroke={c.scrollStroke}
          strokeWidth="1.4"
        />

        <text
          x="108"
          y="299"
          textAnchor="middle"
          fill={c.scrollText}
          fontSize="16"
          fontWeight="900"
          letterSpacing="1"
          transform="rotate(-11 108 299)"
          style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
        >
          UHURU
        </text>
        <text
          x="180"
          y="311"
          textAnchor="middle"
          fill={c.scrollText}
          fontSize="16.5"
          fontWeight="900"
          letterSpacing="1"
          style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
        >
          NA
        </text>
        <text
          x="252"
          y="299"
          textAnchor="middle"
          fill={c.scrollText}
          fontSize="16"
          fontWeight="900"
          letterSpacing="1"
          transform="rotate(11 252 299)"
          style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
        >
          UMOJA
        </text>
      </g>
    </svg>
  );
}
