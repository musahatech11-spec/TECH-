import { useMemo, type RefObject } from 'react';
import { User } from 'lucide-react';

export interface NidaCardData {
  nin: string;
  firstName: string;
  middleName: string;
  surname: string;
  sex: 'M' | 'F' | 'ME' | 'KE';
  dateOfBirth: string;
  dateOfExpiry: string;
  signatureText: string;
  photoDataUrl: string | null;
  signatureDataUrl: string | null;
}

// Genuine Code 128B bar-width patterns (values 0..106)
const CODE128_PATTERNS = [
  '212222', '222122', '222221', '121223', '121322', '131222', '122213', '122312', '132212', '221213',
  '221312', '231212', '112232', '122132', '122231', '113222', '123122', '123221', '223211', '221132',
  '221231', '213212', '223112', '312131', '311222', '321122', '321221', '312212', '322112', '322211',
  '212123', '212321', '232121', '111323', '131123', '131321', '112313', '132113', '132311', '211313',
  '231113', '231311', '112133', '112331', '132131', '113123', '113321', '133121', '313121', '211331',
  '231131', '213113', '213311', '213131', '311123', '311321', '331121', '312113', '312311', '332111',
  '314111', '221411', '431111', '111224', '111422', '121124', '121421', '141122', '141221', '112214',
  '112412', '122114', '122411', '142112', '142211', '241211', '221114', '413111', '241112', '134111',
  '111242', '121142', '121241', '114212', '124112', '124211', '411212', '421112', '421211', '212141',
  '214121', '412121', '111143', '111341', '131141', '114113', '114311', '411113', '411311', '113141',
  '114131', '311141', '411131', '211412', '211214', '211232', '2331112',
];

function encodeCode128B(text: string): { bars: { x: number; w: number }[]; totalWidth: number } {
  const clean = text.replace(/[^\x20-\x7e]/g, '') || '20050701171020000222';
  const codes: number[] = [104];
  let checksum = 104;

  for (let i = 0; i < clean.length; i++) {
    const val = clean.charCodeAt(i) - 32;
    codes.push(val);
    checksum += val * (i + 1);
  }
  codes.push(checksum % 103);
  codes.push(106);

  const bars: { x: number; w: number }[] = [];
  let cursor = 0;

  for (const code of codes) {
    const pattern = CODE128_PATTERNS[code] ?? CODE128_PATTERNS[0];
    for (let j = 0; j < pattern.length; j++) {
      const width = Number(pattern[j]);
      if (j % 2 === 0) {
        bars.push({ x: cursor, w: width });
      }
      cursor += width;
    }
  }

  return { bars, totalWidth: cursor };
}

export function formatNinDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 20);
  if (!digits) return '20050701-17102-00002-22';
  const p1 = digits.slice(0, 8);
  const p2 = digits.slice(8, 13);
  const p3 = digits.slice(13, 18);
  const p4 = digits.slice(18, 20);
  return [p1, p2, p3, p4].filter(Boolean).join('-');
}

/* High-Resolution Coat of Arms of the United Republic of Tanzania */
function NidaCoatOfArms({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 210" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="nida-coat-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="55%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#ca8a04" />
        </linearGradient>
        <linearGradient id="nida-coat-green" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
        <linearGradient id="nida-tusk-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#fef9c3" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
        <clipPath id="nida-shield-clip">
          <path d="M110 20 C132 35, 142 64, 142 96 C142 126, 110 146, 110 146 C110 146, 78 126, 78 96 C78 64, 88 35, 110 20 Z" />
        </clipPath>
      </defs>

      {/* Mount Kilimanjaro Green Mound & Snow Cap */}
      <path
        d="M32 156 Q72 138 110 141 Q148 138 188 156 L178 172 Q110 160 42 172 Z"
        fill="url(#nida-coat-green)"
        stroke="#0f5132"
        strokeWidth="1.6"
      />
      <path
        d="M78 142 Q110 133 142 142 Q110 148 78 142 Z"
        fill="#f8fafc"
      />
      {/* Coffee / Clove / Cotton Foliage Clusters */}
      <circle cx="52" cy="153" r="3.4" fill="#ffffff" />
      <circle cx="60" cy="156" r="2.8" fill="#fde047" />
      <circle cx="168" cy="153" r="3.4" fill="#ffffff" />
      <circle cx="160" cy="156" r="2.8" fill="#fde047" />

      {/* Left Supporter (Man in vibrant emerald wrap) */}
      <g>
        <circle cx="54" cy="46" r="10" fill="#6d2912" stroke="#3f1708" strokeWidth="0.9" />
        <path d="M45 43 Q54 32 63 42 Q58 37 46 40 Z" fill="#111827" />
        <path
          d="M40 59 Q54 54 66 61 L70 144 Q54 148 38 143 Z"
          fill="url(#nida-coat-green)"
          stroke="#14532d"
          strokeWidth="1.3"
        />
        <path
          d="M42 62 Q55 72 67 84"
          fill="none"
          stroke="#15803d"
          strokeWidth="2"
        />
        {/* Arm grasping left tusk */}
        <path
          d="M62 63 Q74 72 78 84"
          fill="none"
          stroke="#6d2912"
          strokeWidth="5.8"
          strokeLinecap="round"
        />
        <path
          d="M44 63 Q38 82 48 100"
          fill="none"
          stroke="#6d2912"
          strokeWidth="4.6"
          strokeLinecap="round"
        />
        <rect x="45" y="142" width="6" height="14" rx="2.5" fill="#6d2912" />
        <rect x="57" y="142" width="6" height="14" rx="2.5" fill="#6d2912" />
      </g>

      {/* Right Supporter (Woman in vibrant emerald wrap & gold headscarf) */}
      <g>
        <circle cx="166" cy="46" r="10" fill="#6d2912" stroke="#3f1708" strokeWidth="0.9" />
        <path
          d="M156 42 Q166 30 179 43 L183 66 Q174 63 168 54 Z"
          fill="url(#nida-coat-gold)"
          stroke="#a16207"
          strokeWidth="1"
        />
        <path
          d="M154 61 Q166 55 178 61 L180 144 Q166 148 150 143 Z"
          fill="url(#nida-coat-green)"
          stroke="#14532d"
          strokeWidth="1.3"
        />
        {/* Arm grasping right tusk */}
        <path
          d="M158 63 Q146 72 142 84"
          fill="none"
          stroke="#6d2912"
          strokeWidth="5.8"
          strokeLinecap="round"
        />
        <path
          d="M176 64 Q181 82 171 100"
          fill="none"
          stroke="#6d2912"
          strokeWidth="4.6"
          strokeLinecap="round"
        />
        <rect x="155" y="142" width="6" height="14" rx="2.5" fill="#6d2912" />
        <rect x="167" y="142" width="6" height="14" rx="2.5" fill="#6d2912" />
      </g>

      {/* Curved Ivory Elephant Tusks */}
      <path
        d="M78 140 C58 110, 58 62, 80 24 C70 64, 71 108, 87 136 Z"
        fill="url(#nida-tusk-grad)"
        stroke="#b45309"
        strokeWidth="1.2"
      />
      <path
        d="M142 140 C162 110, 162 62, 140 24 C150 64, 149 108, 133 136 Z"
        fill="url(#nida-tusk-grad)"
        stroke="#b45309"
        strokeWidth="1.2"
      />

      {/* Central Shield Bands */}
      <g clipPath="url(#nida-shield-clip)">
        {/* Gold Minerals + Burning Uhuru Torch */}
        <rect x="76" y="18" width="68" height="39" fill="#facc15" />
        <path
          d="M110 23 C116 29, 115 37, 110 39 C105 37, 104 29, 110 23 Z"
          fill="#dc2626"
        />
        <path
          d="M110 27 C113 31, 112 36, 110 37 C108 36, 107 31, 110 27 Z"
          fill="#fef08a"
        />

        {/* Tanzania Flag Diagonal */}
        <rect x="76" y="57" width="68" height="22" fill="#1eb53a" />
        <polygon points="76,79 144,53 144,61 86,79" fill="#fcd116" />
        <polygon points="76,79 144,56 144,68 96,79" fill="#0f172a" />
        <polygon points="96,79 144,68 144,72 104,79" fill="#fcd116" />
        <polygon points="104,79 144,72 144,79" fill="#00a3dd" />

        {/* Rich Red Earth + Crossed Axe & Hoe */}
        <rect x="76" y="79" width="68" height="28" fill="#b91c1c" />
        <line x1="90" y1="103" x2="130" y2="83" stroke="#fef08a" strokeWidth="2.6" />
        <line x1="130" y1="103" x2="90" y2="83" stroke="#fef08a" strokeWidth="2.6" />
        <polygon points="87,84 97,81 93,89" fill="#e2e8f0" />
        <polygon points="133,84 123,81 127,89" fill="#e2e8f0" />

        {/* Vertical Golden Spear down Center */}
        <rect x="108" y="39" width="4" height="96" fill="#eab308" />
        <polygon points="110,32 114,41 106,41" fill="#eab308" />

        {/* Sea Waves */}
        <rect x="76" y="107" width="68" height="41" fill="#0284c7" />
        <path
          d="M76 114 Q87 108 98 114 T120 114 T144 114 L144 121 Q131 115 120 121 T98 121 T76 121 Z"
          fill="#ffffff"
        />
        <path
          d="M76 127 Q87 121 98 127 T120 127 T144 127 L144 134 Q131 128 120 134 T98 134 T76 134 Z"
          fill="#ffffff"
        />
      </g>

      {/* Shield Gold-Dark Outline */}
      <path
        d="M110 20 C132 35, 142 64, 142 96 C142 126, 110 146, 110 146 C110 146, 78 126, 78 96 C78 64, 88 35, 110 20 Z"
        fill="none"
        stroke="#1e293b"
        strokeWidth="2.4"
      />

      {/* Golden Three-Part Motto Banner: UHURU | NA | UMOJA */}
      <g>
        <path
          d="M40 166 Q66 157 88 166 L85 184 Q63 176 44 183 Z"
          fill="url(#nida-coat-gold)"
          stroke="#78350f"
          strokeWidth="1.2"
        />
        <path
          d="M180 166 Q154 157 132 166 L135 184 Q157 176 176 183 Z"
          fill="url(#nida-coat-gold)"
          stroke="#78350f"
          strokeWidth="1.2"
        />
        <path
          d="M87 171 Q110 179 133 171 L131 190 Q110 197 89 190 Z"
          fill="url(#nida-coat-gold)"
          stroke="#78350f"
          strokeWidth="1.2"
        />
        <text
          x="64"
          y="175"
          textAnchor="middle"
          fill="#111827"
          fontSize="10"
          fontWeight="900"
          transform="rotate(-11 64 175)"
        >
          UHURU
        </text>
        <text
          x="110"
          y="185"
          textAnchor="middle"
          fill="#111827"
          fontSize="10"
          fontWeight="900"
        >
          NA
        </text>
        <text
          x="156"
          y="175"
          textAnchor="middle"
          fill="#111827"
          fontSize="10"
          fontWeight="900"
          transform="rotate(11 156 175)"
        >
          UMOJA
        </text>
      </g>
    </svg>
  );
}

/* High-Quality Waving Silk Tanzania Flag with Rippled Fabric Lighting */
function TanzaniaFlagSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 64" className={className} aria-hidden="true">
      <defs>
        <clipPath id="tz-waving-flag-clip">
          <path d="M4 7 Q26 1 48 6 T92 5 L88 55 Q66 61 44 56 T2 57 Z" />
        </clipPath>
        <linearGradient id="tz-flag-ripple" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.12" />
          <stop offset="22%" stopColor="#ffffff" stopOpacity="0.18" />
          <stop offset="48%" stopColor="#000000" stopOpacity="0.14" />
          <stop offset="76%" stopColor="#ffffff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      <g clipPath="url(#tz-waving-flag-clip)">
        {/* Official Vibrant Tanzania Flag Diagonal Geometry */}
        <rect x="0" y="0" width="96" height="64" fill="#1eb53a" />
        <polygon points="0,64 96,0 96,15 22,64" fill="#fcd116" />
        <polygon points="0,64 96,4 96,24 36,64" fill="#0f172a" />
        <polygon points="36,64 96,24 96,29 44,64" fill="#fcd116" />
        <polygon points="44,64 96,29 96,64" fill="#00a3dd" />

        {/* Realistic Fabric Wave Highlights & Shadows */}
        <rect x="0" y="0" width="96" height="64" fill="url(#tz-flag-ripple)" />
      </g>

      {/* Subtle Crisp Edge Outline */}
      <path
        d="M4 7 Q26 1 48 6 T92 5 L88 55 Q66 61 44 56 T2 57 Z"
        fill="none"
        stroke="#0f172a"
        strokeOpacity="0.18"
        strokeWidth="0.9"
      />
    </svg>
  );
}

/* Graceful Warm-Tinted Giraffe Watermark (Left side matching kitambulisho-mbele.png) */
function GiraffeWatermarkSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 280" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="nida-giraffe-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c2410c" stopOpacity="0.58" />
          <stop offset="52%" stopColor="#b45309" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#0f766e" stopOpacity="0.34" />
        </linearGradient>
      </defs>
      {/* Giraffe Head, Long Neck & Upper Shoulders facing right */}
      <path
        d="M118 22 C123 18, 128 21, 130 27 L146 31 C150 32, 150 38, 144 40 L132 42 L134 114 C158 122, 178 136, 184 162 L192 268 L178 268 L168 184 L136 178 L132 268 L118 268 L116 172 L94 172 L86 268 L72 268 L80 160 C82 140, 92 124, 104 114 L112 40 L103 32 C100 28, 105 22, 111 23 L113 14 L117 14 Z"
        fill="url(#nida-giraffe-grad)"
      />
      {/* Giraffe Spots */}
      <circle cx="122" cy="64" r="4.2" fill="#e7f3f8" fillOpacity="0.72" />
      <circle cx="118" cy="84" r="4.8" fill="#e7f3f8" fillOpacity="0.72" />
      <circle cx="126" cy="102" r="4" fill="#e7f3f8" fillOpacity="0.72" />
      <circle cx="114" cy="134" r="6" fill="#e7f3f8" fillOpacity="0.68" />
      <circle cx="138" cy="142" r="6.8" fill="#e7f3f8" fillOpacity="0.68" />
      <circle cx="154" cy="158" r="5.5" fill="#e7f3f8" fillOpacity="0.68" />
      <circle cx="126" cy="156" r="5.2" fill="#e7f3f8" fillOpacity="0.68" />
    </svg>
  );
}

function GuillocheCardBackdrop({ showLeftGiraffe = true }: { showLeftGiraffe?: boolean }) {
  return (
    <>
      <svg
        viewBox="0 0 640 404"
        className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-[0.76]"
        aria-hidden="true"
      >
        <defs>
          <pattern id="nida-wave" width="80" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M0 20 Q20 4 40 20 T80 20"
              fill="none"
              stroke="#0284c7"
              strokeOpacity="0.48"
              strokeWidth="1.05"
            />
            <path
              d="M0 28 Q20 12 40 28 T80 28"
              fill="none"
              stroke="#059669"
              strokeOpacity="0.46"
              strokeWidth="1.05"
            />
            <path
              d="M0 12 Q20 -4 40 12 T80 12"
              fill="none"
              stroke="#d97706"
              strokeOpacity="0.34"
              strokeWidth="0.95"
            />
          </pattern>
        </defs>
        <rect width="640" height="404" fill="url(#nida-wave)" />
        <ellipse
          cx="320"
          cy="202"
          rx="274"
          ry="168"
          fill="none"
          stroke="#0f766e"
          strokeOpacity="0.28"
          strokeWidth="1.4"
          strokeDasharray="4 4"
        />
        <ellipse
          cx="320"
          cy="202"
          rx="224"
          ry="136"
          fill="none"
          stroke="#0284c7"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
      </svg>
      {showLeftGiraffe ? (
        <GiraffeWatermarkSvg className="absolute left-[18px] bottom-[-6px] w-[265px] h-[330px] opacity-[0.78] pointer-events-none z-0" />
      ) : (
        <GiraffeWatermarkSvg className="absolute right-[135px] bottom-[-8px] w-[170px] h-[225px] opacity-[0.45] pointer-events-none z-0" />
      )}
    </>
  );
}

const cardSurfaceStyle = {
  background: `
    radial-gradient(circle at 20% 24%, rgba(245, 158, 11, 0.34), transparent 46%),
    radial-gradient(circle at 50% 54%, rgba(236, 72, 153, 0.22), transparent 50%),
    radial-gradient(circle at 82% 24%, rgba(14, 165, 233, 0.36), transparent 50%),
    radial-gradient(circle at 68% 84%, rgba(16, 185, 129, 0.36), transparent 54%),
    linear-gradient(135deg, #b8e3d6 0%, #c9eaf5 46%, #b0dec7 100%)
  `,
  fontFamily: 'Arial, Helvetica, sans-serif',
};

export function NidaCardFront({
  data,
  cardRef,
}: {
  data: NidaCardData;
  cardRef?: RefObject<HTMLDivElement | null>;
}) {
  const formattedNin = formatNinDisplay(data.nin);
  const givenNames = [data.firstName.trim(), data.middleName.trim()]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={cardRef}
      style={cardSurfaceStyle}
      className="nida-card-print relative w-[640px] h-[404px] rounded-[16px] overflow-hidden shadow-[0_18px_38px_rgba(0,0,0,0.45)] text-[#090e1a] select-none shrink-0 border border-[#0f766e]/25"
    >
      <GuillocheCardBackdrop showLeftGiraffe />

      <div className="relative z-10 w-full h-full px-[26px] pt-[18px] pb-[20px] flex flex-col justify-between">
        {/* Header: High-Quality Coat of Arms (Left), Official Titles (Center), Waving Tanzania Flag (Right) */}
        <header className="flex items-start justify-between gap-[10px]">
          <div className="w-[74px] h-[70px] shrink-0 flex items-center justify-center">
            <NidaCoatOfArms className="w-full h-full drop-shadow-xs" />
          </div>

          <div className="text-center flex-1 pt-0.5">
            <p className="text-[11.5px] font-extrabold text-[#0f172a] tracking-[0.45px] uppercase">
              JAMHURI YA MUUNGANO WA TANZANIA
            </p>
            <h2 className="text-[20px] font-black text-[#0f3b73] tracking-[0.45px] uppercase leading-[1.15]">
              KITAMBULISHO CHA TAIFA
            </h2>
            <p className="text-[10.5px] font-extrabold text-[#0f172a] tracking-[0.45px] uppercase mt-[1px]">
              THE UNITED REPUBLIC OF TANZANIA
            </p>
            <p className="text-[12.5px] font-extrabold text-[#0f6b36] tracking-[0.4px] uppercase">
              CITIZEN IDENTITY CARD
            </p>
          </div>

          <div className="w-[82px] h-[54px] shrink-0 flex items-center justify-center">
            <TanzaniaFlagSvg className="w-full h-full drop-shadow-[0_3px_5px_rgba(15,23,42,0.28)]" />
          </div>
        </header>

        {/* 20-digit NIN Number Row */}
        <div className="text-[26px] font-black tracking-[1.2px] text-[#0f172a] mt-[6px] mb-[6px] font-mono tabular-nums">
          {formattedNin}
        </div>

        {/* Fields + Photo Body (matching kitambulisho-mbele.png) */}
        <div className="flex justify-between items-end gap-[14px] flex-1">
          <div className="flex-1 flex flex-col justify-between h-full pb-[4px]">
            <div>
              <div className="flex items-baseline gap-[10px]">
                <span className="text-[11px] font-extrabold text-[#1e293b] uppercase min-w-[78px]">
                  JINA :
                </span>
                <span className="text-[13.5px] font-bold text-[#0f172a] uppercase tracking-[0.3px]">
                  {givenNames || 'MUHAMMAD SAID'}
                </span>
              </div>
              <p className="text-[9.5px] italic text-[#334155] -mt-[1px]">Given Name</p>
            </div>

            <div>
              <div className="flex items-baseline gap-[10px]">
                <span className="text-[11px] font-extrabold text-[#1e293b] uppercase min-w-[142px]">
                  JINA LA MWISHO :
                </span>
                <span className="text-[13.5px] font-bold text-[#0f172a] uppercase tracking-[0.3px]">
                  {data.surname.trim() || 'HASSAN'}
                </span>
              </div>
              <p className="text-[9.5px] italic text-[#334155] -mt-[1px]">Last Name</p>
            </div>

            <div>
              <div className="flex items-baseline gap-[10px]">
                <span className="text-[11px] font-extrabold text-[#1e293b] uppercase min-w-[205px]">
                  TAREHE YA KUZALIWA:
                </span>
                <span className="text-[13.5px] font-bold text-[#0f172a] uppercase font-mono tabular-nums">
                  {data.dateOfBirth.trim() || '01 JUL 2005'}
                </span>
              </div>
              <p className="text-[9.5px] italic text-[#334155] -mt-[1px]">Date of Birth</p>
            </div>

            <div>
              <div className="flex items-baseline gap-[10px]">
                <span className="text-[11px] font-extrabold text-[#1e293b] uppercase min-w-[66px]">
                  JINSI :
                </span>
                <span className="text-[13.5px] font-bold text-[#0f172a] uppercase">
                  {data.sex}
                </span>
              </div>
              <p className="text-[9.5px] italic text-[#334155] -mt-[1px]">Sex</p>
            </div>

            <div className="flex items-center gap-[18px] pt-[2px]">
              <div>
                <span className="text-[11px] font-extrabold text-[#1e293b] uppercase block">
                  SAINI :
                </span>
                <span className="text-[9.5px] italic text-[#334155] block -mt-[1px]">
                  Signature
                </span>
              </div>
              <div className="h-[34px] min-w-[130px] flex items-center">
                {data.signatureDataUrl ? (
                  <img
                    src={data.signatureDataUrl}
                    alt="Saini ya mmiliki"
                    className="max-h-[34px] max-w-[140px] object-contain"
                  />
                ) : (
                  <span
                    className="text-[22px] text-[#0f172a] font-semibold tracking-[1px] italic"
                    style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                  >
                    {data.signatureText.trim() || 'M. S. Hassan'}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Portrait Photo Box */}
          <div className="w-[146px] h-[178px] rounded-[4px] overflow-hidden bg-sky-100 border border-[#0f172a]/20 shrink-0 flex items-center justify-center relative">
            {data.photoDataUrl ? (
              <img
                src={data.photoDataUrl}
                alt="Picha ya mmiliki wa NIDA"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-b from-sky-100 to-slate-200 flex flex-col items-center justify-center text-slate-500 p-2 text-center">
                <User className="w-12 h-12 text-slate-400 mb-1" />
                <span className="text-[10px] font-bold uppercase tracking-wide text-slate-600">
                  Picha ya Pasipoti
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function NidaCardBack({
  data,
  cardRef,
}: {
  data: NidaCardData;
  cardRef?: RefObject<HTMLDivElement | null>;
}) {
  const formattedNin = formatNinDisplay(data.nin);
  const rawDigits = data.nin.replace(/\D/g, '').slice(0, 20) || '20050701171020000222';

  const barcode = useMemo(() => encodeCode128B(rawDigits), [rawDigits]);

  return (
    <div
      ref={cardRef}
      style={cardSurfaceStyle}
      className="nida-card-print relative w-[640px] h-[404px] rounded-[16px] overflow-hidden shadow-[0_18px_38px_rgba(0,0,0,0.45)] text-[#0f172a] select-none shrink-0"
    >
      <GuillocheCardBackdrop showLeftGiraffe={false} />

      <div className="relative z-10 w-full h-full px-[28px] pt-[18px] pb-[16px] flex flex-col justify-between text-center">
        <p className="text-[13px] font-extrabold text-[#0f172a] tracking-[0.5px] uppercase">
          NAMBA YA UTAMBULISHO / NATIONAL IDENTIFICATION NUMBER
        </p>

        {/* Real Code 128B Barcode + Digits */}
        <div className="mx-auto w-[84%] flex flex-col items-center my-[4px]">
          <svg
            viewBox={`0 0 ${barcode.totalWidth} 56`}
            preserveAspectRatio="none"
            className="w-full h-[56px] block"
            aria-label="Msimbomstari wa NIDA"
          >
            {barcode.bars.map((bar, idx) => (
              <rect
                key={idx}
                x={bar.x}
                y={0}
                width={bar.w}
                height={56}
                fill="#0f172a"
              />
            ))}
          </svg>
          <p className="text-[22px] font-extrabold tracking-[1.5px] text-[#0f172a] mt-[3px] font-mono tabular-nums">
            {formattedNin}
          </p>
        </div>

        {/* Legal Notice Swahili & English */}
        <div className="text-justify text-[10.5px] leading-[1.42] text-[#1e293b] font-medium flex flex-col gap-[8px] px-[6px]">
          <p>
            Kitambulisho hiki ni mali ya Jamhuri ya Muungano wa Tanzania. Kimeandaliwa chini ya Sheria ya Usajili na Utambuzi wa Watu (Sura ya 36). Kikipotea au kuharibika tafadhali kirejeshe katika kituo cha Polisi kilicho karibu au Ofisi ya Mamlaka ya Vitambulisho vya Taifa (NIDA).
          </p>
          <p>
            This card is the property of the United Republic of Tanzania. Issued under the Registration and Identification of Persons Act (Cap. 36). If found, please return to the nearest Police Station or National Identification Authority (NIDA) Office.
          </p>
        </div>

        {/* Director General Signature */}
        <div className="flex flex-col items-center mt-[2px]">
          <svg
            viewBox="0 0 150 46"
            className="w-[130px] h-[42px] -mb-[4px]"
            aria-hidden="true"
          >
            <path
              d="M14 31 C28 11, 36 35, 48 21 C54 14, 60 30, 68 24 C78 16, 86 11, 90 29 C96 20, 110 18, 138 22"
              fill="none"
              stroke="#0f172a"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M42 15 L52 34 M96 14 C106 23, 114 30, 126 17"
              fill="none"
              stroke="#0f172a"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <p className="text-[11px] font-extrabold text-[#0f172a] tracking-[0.4px] uppercase leading-[1.35]">
            MKURUGENZI MKUU / DIRECTOR GENERAL
          </p>
          <p className="text-[10px] font-bold text-[#1e293b] uppercase tracking-[0.3px]">
            MAMLAKA YA VITAMBULISHO VYA TAIFA (NIDA)
          </p>
        </div>
      </div>
    </div>
  );
}
