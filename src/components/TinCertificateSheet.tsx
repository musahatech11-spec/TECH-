import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

export interface TinCertificateData {
  taxpayerName: string;
  tinNumber: string;
  withEffectFrom: string;
  traLocation: string;
  taxOffice: string;
  physicalLocation: string;
  streetArea: string;
  usageStamp: 'For Non Business Use Only' | 'For Business Use Only';
  commissionerName: string;
}

function formatOrdinalDate(isoDate: string): string {
  if (!isoDate) return '27th November 2026';
  try {
    const d = new Date(`${isoDate}T00:00:00`);
    if (Number.isNaN(d.getTime())) return isoDate;
    const day = d.getDate();
    const suffix =
      day % 10 === 1 && day !== 11
        ? 'st'
        : day % 10 === 2 && day !== 12
        ? 'nd'
        : day % 10 === 3 && day !== 13
        ? 'rd'
        : 'th';
    const month = d.toLocaleDateString('en-GB', { month: 'long' });
    const year = d.getFullYear();
    return `${day}${suffix} ${month} ${year}`;
  } catch {
    return isoDate;
  }
}

function TraLogoSvg({
  className = '',
  watermark = false,
}: {
  className?: string;
  watermark?: boolean;
}) {
  const darkColor = watermark ? '#9ca3af' : '#111827';
  const goldColor = watermark ? '#fde047' : '#fde047';
  const goldStroke = watermark ? '#eab308' : '#b45309';

  return (
    <svg viewBox="0 0 130 112" className={className} aria-hidden="true">
      {/* Outer shield frame */}
      <path
        d="M65 8 L108 24 L104 68 L65 88 L26 68 L22 24 Z"
        fill="none"
        stroke={darkColor}
        strokeWidth="6.5"
        strokeLinejoin="round"
      />
      <path
        d="M65 16 L99 29 L96 63 L65 80 L34 63 L31 29 Z"
        fill="none"
        stroke={darkColor}
        strokeWidth="1.5"
      />
      {/* Scales pillar & crossbeam */}
      <line
        x1="65"
        y1="22"
        x2="65"
        y2="72"
        stroke={darkColor}
        strokeWidth="3.2"
      />
      <line
        x1="41"
        y1="32"
        x2="89"
        y2="32"
        stroke={darkColor}
        strokeWidth="2.6"
      />
      {/* Left scale pan */}
      <line x1="43" y1="32" x2="36" y2="52" stroke={darkColor} strokeWidth="1.4" />
      <line x1="43" y1="32" x2="50" y2="52" stroke={darkColor} strokeWidth="1.4" />
      <path d="M35 52 Q43 60 51 52 Z" fill={darkColor} />
      {/* Right scale pan */}
      <line x1="87" y1="32" x2="80" y2="52" stroke={darkColor} strokeWidth="1.4" />
      <line x1="87" y1="32" x2="94" y2="52" stroke={darkColor} strokeWidth="1.4" />
      <path d="M79 52 Q87 60 95 52 Z" fill={darkColor} />
      {/* Center golden weight */}
      <path
        d="M61 48 L69 48 L71 67 L59 67 Z"
        fill={goldColor}
        stroke={goldStroke}
        strokeWidth="1.2"
      />
      {/* Curved bottom ribbon with TRA */}
      <path
        d="M22 73 Q65 92 108 73 L103 95 Q65 110 27 95 Z"
        fill={goldColor}
        stroke={darkColor}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M17 77 L27 76 L24 91 L14 89 Z"
        fill={goldColor}
        stroke={darkColor}
        strokeWidth="1.6"
      />
      <path
        d="M113 77 L103 76 L106 91 L116 89 Z"
        fill={goldColor}
        stroke={darkColor}
        strokeWidth="1.6"
      />
      <text
        x="65"
        y="94"
        textAnchor="middle"
        fill={darkColor}
        fontSize="13.5"
        fontWeight="900"
        letterSpacing="1.2"
      >
        TRA
      </text>
    </svg>
  );
}

export function TinCertificateSheet({
  data,
}: {
  data: TinCertificateData;
}) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const cleanTin = data.tinNumber.replace(/\D/g, '').slice(0, 9) || '169829845';
  const formattedEffectDate = formatOrdinalDate(data.withEffectFrom);

  useEffect(() => {
    let active = true;
    const payload = [
      'TANZANIA REVENUE AUTHORITY',
      `TIN: ${cleanTin}`,
      `NAME: ${data.taxpayerName.trim().toUpperCase()}`,
      `WITH EFFECT FROM: ${formattedEffectDate}`,
      `OFFICE: ${data.taxOffice.trim().toUpperCase()}`,
      `LOCATION: ${data.physicalLocation.trim().toUpperCase()}`,
    ].join('\n');

    QRCode.toDataURL(payload, {
      width: 240,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        // Fallback handled gracefully
      });

    return () => {
      active = false;
    };
  }, [
    cleanTin,
    data.taxpayerName,
    formattedEffectDate,
    data.taxOffice,
    data.physicalLocation,
  ]);

  const topBottomCount = 13;
  const sideCount = 17;

  return (
    <div
      className="tin-print-root relative w-[794px] h-[1123px] bg-white text-[#111827] overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.45)] select-none"
      style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
    >
      {/* Authentic Gold Scalloped Guilloche Outer Border + Miniature TRA Emblem Border Track */}
      <svg
        viewBox="0 0 794 1123"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          {/* Luminous bright TRA gold-yellow guilloche lace pattern */}
          <pattern
            id="tra-gold-lace"
            width="34"
            height="34"
            patternUnits="userSpaceOnUse"
          >
            <rect width="34" height="34" fill="#fef9c3" />
            <circle
              cx="17"
              cy="17"
              r="15.5"
              fill="none"
              stroke="#eab308"
              strokeWidth="1.5"
            />
            <circle
              cx="17"
              cy="17"
              r="10.5"
              fill="none"
              stroke="#facc15"
              strokeWidth="1.4"
            />
            <circle
              cx="0"
              cy="0"
              r="11"
              fill="none"
              stroke="#eab308"
              strokeWidth="1.2"
            />
            <circle
              cx="34"
              cy="0"
              r="11"
              fill="none"
              stroke="#eab308"
              strokeWidth="1.2"
            />
            <circle
              cx="0"
              cy="34"
              r="11"
              fill="none"
              stroke="#eab308"
              strokeWidth="1.2"
            />
            <circle
              cx="34"
              cy="34"
              r="11"
              fill="none"
              stroke="#eab308"
              strokeWidth="1.2"
            />
            <path
              d="M17 2 Q26 17 17 32 Q8 17 17 2 Z M2 17 Q17 8 32 17 Q17 26 2 17 Z"
              fill="none"
              stroke="#ca8a04"
              strokeOpacity="0.72"
              strokeWidth="1.1"
            />
          </pattern>

          {/* Miniature TRA border seal matching original */}
          <g id="mini-tra-seal">
            <rect
              x="-13"
              y="-13"
              width="26"
              height="26"
              rx="1.5"
              fill="#ffffff"
              stroke="#4b5563"
              strokeWidth="1"
            />
            <path
              d="M0 -9 L8 -5 L7 4 L0 8 L-7 4 L-8 -5 Z"
              fill="#fef08a"
              stroke="#374151"
              strokeWidth="1.3"
            />
            <line
              x1="0"
              y1="-7"
              x2="0"
              y2="5"
              stroke="#374151"
              strokeWidth="1.1"
            />
            <line
              x1="-5"
              y1="-3"
              x2="5"
              y2="-3"
              stroke="#374151"
              strokeWidth="1"
            />
            <circle cx="-4" cy="1" r="1.4" fill="#374151" />
            <circle cx="4" cy="1" r="1.4" fill="#374151" />
            <rect x="-5" y="6.5" width="10" height="3" fill="#facc15" />
          </g>
        </defs>

        {/* White outer margin */}
        <rect x="0" y="0" width="794" height="1123" fill="#ffffff" />

        {/* Bright Gold Guilloche Outer Frame */}
        <rect
          x="16"
          y="16"
          width="762"
          height="1091"
          fill="url(#tra-gold-lace)"
        />
        <rect
          x="16"
          y="16"
          width="762"
          height="1091"
          fill="none"
          stroke="#eab308"
          strokeWidth="2.2"
        />

        {/* White backing inside gold frame for the security emblem track */}
        <rect
          x="52"
          y="52"
          width="690"
          height="1019"
          fill="#ffffff"
          stroke="#374151"
          strokeWidth="1.5"
        />

        {/* Repeating Miniature TRA Emblem Track (Top & Bottom) */}
        {Array.from({ length: topBottomCount }).map((_, i) => {
          const x = 76 + i * (642 / (topBottomCount - 1));
          return (
            <g key={`tb-${i}`}>
              <use href="#mini-tra-seal" x={x} y={71} />
              <use href="#mini-tra-seal" x={x} y={1052} />
            </g>
          );
        })}

        {/* Repeating Miniature TRA Emblem Track (Left & Right) */}
        {Array.from({ length: sideCount }).map((_, i) => {
          const y = 112 + i * (899 / (sideCount - 1));
          return (
            <g key={`lr-${i}`}>
              <use href="#mini-tra-seal" x={71} y={y} />
              <use href="#mini-tra-seal" x={723} y={y} />
            </g>
          );
        })}

        {/* Inner Crisp Charcoal Certificate Border */}
        <rect
          x="90"
          y="90"
          width="614"
          height="943"
          fill="#ffffff"
          stroke="#1f2937"
          strokeWidth="1.5"
        />
      </svg>

      {/* Subtle Centered Original TRA Watermark (warm pale yellow + soft gray shield) */}
      <div
        className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <TraLogoSvg
          className="w-[385px] h-[335px] opacity-[0.22] mt-12"
          watermark
        />
      </div>

      {/* Certificate Main Content */}
      <div className="relative z-20 w-full h-full px-[112px] pt-[108px] pb-[106px] flex flex-col justify-between">
        <div>
          {/* Top QR Code (Right) & Centered TRA Logo flanked by horizontal bars */}
          <div className="relative flex flex-col items-center">
            {/* Top-Right Scannable QR Code */}
            <div className="self-end mb-1 w-[74px] h-[74px] bg-white p-0.5">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="TRA TIN Verification QR Code"
                  className="w-full h-full block object-contain"
                />
              ) : (
                <div className="w-full h-full border border-slate-300" />
              )}
            </div>

            {/* Horizontal flanking bars + TRA Logo */}
            <div className="w-full flex items-center justify-center gap-5 -mt-6">
              <div className="flex-1">
                <div className="h-[2.5px] bg-[#111827] w-full" />
              </div>
              <TraLogoSvg className="w-[104px] h-[90px] shrink-0" />
              <div className="flex-1">
                <div className="h-[2.5px] bg-[#111827] w-full" />
              </div>
            </div>

            {/* TANZANIA REVENUE AUTHORITY */}
            <h2
              className="mt-2 text-[22px] font-bold tracking-[0.7px] text-[#111827] uppercase text-center border-b-[2px] border-[#111827] pb-1 w-full"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              TANZANIA REVENUE AUTHORITY
            </h2>
          </div>

          {/* Certificate Title Block */}
          <div className="text-center mt-8 space-y-2.5">
            <p className="text-[20px] font-normal tracking-[0.8px] text-[#4b5563] uppercase">
              CERTIFICATE OF REGISTRATION
            </p>
            <p className="text-[19px] font-normal tracking-[0.8px] text-[#4b5563] uppercase">
              FOR
            </p>
            <p className="text-[19px] font-bold tracking-[0.5px] text-[#111827] uppercase">
              TAXPAYER IDENTIFICATION NUMBER (TIN)
            </p>
            <p className="text-[9px] font-bold tracking-[0.4px] text-[#4b5563] uppercase">
              (ISSUED UNDER SECTION 23 OF THE TAX ADMINISTRATION ACT 2015)
            </p>
          </div>

          {/* THIS IS TO CERTIFY THAT */}
          <div className="text-center mt-7">
            <p
              className="text-[23px] font-bold tracking-[1.2px] text-[#111827] uppercase"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              THIS IS TO CERTIFY THAT
            </p>
            <p
              className="mt-3 text-[13.5px] font-bold tracking-[0.5px] text-[#111827] uppercase"
              style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
            >
              {data.taxpayerName.trim() || 'OMAR MASHAKA RAJABU'}
            </p>
          </div>

          {/* Registration Statement & Plain Bold TIN */}
          <div className="text-center mt-11">
            <p className="text-[12.5px] font-normal tracking-[0.3px] text-[#6b7280] uppercase leading-[1.6]">
              HAS BEEN REGISTERED WITH THE TANZANIA REVENUE AUTHORITY
              <br />
              AND ASSIGNED THE TAXPAYER IDENTIFICATION NUMBER
            </p>

            <p
              className="mt-8 text-[14px] font-bold tracking-[0.8px] text-[#111827] font-mono"
              style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
            >
              {cleanTin}
            </p>
          </div>

          {/* Key-Value Details Section (Exact Original Layout & Colors) */}
          <div
            className="mt-8 space-y-4 text-[11px] text-[#111827]"
            style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
          >
            <div className="flex items-baseline gap-5">
              <span className="text-[13px] font-normal uppercase text-[#1f2937] tracking-[0.3px]">
                WITH EFFECT FROM:
              </span>
              <span className="font-semibold text-[11.5px] text-[#111827]">
                {formattedEffectDate}
              </span>
            </div>

            <div className="grid grid-cols-12 items-baseline gap-2 pt-1">
              <div className="col-span-6 flex items-baseline gap-3">
                <span className="text-[13px] font-normal uppercase text-[#1f2937]">
                  TRA LOCATION:
                </span>
                <span className="font-semibold uppercase text-[11px] text-[#111827]">
                  {data.traLocation || 'DAR ES SALAAM'}
                </span>
              </div>
              <div className="col-span-6 flex items-baseline gap-3">
                <span className="text-[13px] font-normal uppercase text-[#1f2937]">
                  TAX OFFICE:
                </span>
                <span className="font-semibold uppercase text-[11px] text-[#111827]">
                  {data.taxOffice || 'TRA DAR ES SALAAM'}
                </span>
              </div>
            </div>

            <div className="flex items-baseline gap-4 pt-1">
              <span className="text-[13px] font-normal uppercase text-[#1f2937]">
                PHYSICAL LOCATION:
              </span>
              <span className="font-semibold uppercase text-[11px] text-[#111827]">
                {data.physicalLocation || 'ILALA DISTRICT'}
              </span>
            </div>

            <div className="flex items-baseline gap-4 pt-1">
              <span className="text-[13px] font-normal uppercase text-[#1f2937]">
                STREET / AREA:
              </span>
              <span className="font-semibold uppercase text-[11px] text-[#111827]">
                {data.streetArea || 'KIVULE'}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Right Micro-Stamp, Signature, Commissioner Title & Overleaf Note */}
        <div style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
          <div className="flex flex-col items-end pr-2">
            {/* Circular Curved-Text Micro-Stamp */}
            <svg
              viewBox="0 0 110 110"
              className="w-[90px] h-[90px] mr-6 mb-1"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="stamp-circle-text"
                  d="M 55, 55 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                />
              </defs>
              <text
                fill="#1f2937"
                fontSize="8.5"
                fontWeight="700"
                letterSpacing="2.4"
              >
                <textPath href="#stamp-circle-text" startOffset="4%">
                  {data.usageStamp}
                </textPath>
              </text>
              {/* Tiny centered TRA gold/dark crest matching original stamp */}
              <path
                d="M55 46 L63 49 L62 58 L55 62 L48 58 L47 49 Z"
                fill="#facc15"
                stroke="#374151"
                strokeWidth="1.2"
              />
              <rect x="49" y="59" width="12" height="3.5" fill="#eab308" stroke="#111827" strokeWidth="0.6" />
              <text
                x="55"
                y="56"
                textAnchor="middle"
                fill="#111827"
                fontSize="4.8"
                fontWeight="900"
              >
                TRA
              </text>
            </svg>

            {/* Blue Handwritten-Style Signature SVG */}
            <div className="relative flex flex-col items-center mr-1">
              <svg
                viewBox="0 0 180 44"
                className="w-[155px] h-[38px] -mb-1.5"
                aria-hidden="true"
              >
                <path
                  d="M12 30 C24 14, 30 34, 40 22 C46 15, 50 28, 58 24 C66 20, 72 12, 76 28 C80 22, 92 18, 102 25 C115 26, 134 19, 162 21"
                  fill="none"
                  stroke="#1d4ed8"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M34 15 L44 33 M86 14 C96 22, 104 31, 114 17"
                  fill="none"
                  stroke="#1d4ed8"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <circle cx="118" cy="24" r="1.5" fill="#1d4ed8" />
              </svg>

              <p className="text-[11px] font-semibold text-[#111827]">
                {data.commissionerName || 'Michael T. Muhoja'}
              </p>
              <p className="text-[11.5px] font-extrabold uppercase tracking-[0.2px] text-[#111827] mt-0.5">
                COMMISSIONER FOR DOMESTIC REVENUE
              </p>
            </div>
          </div>

          <p
            className="mt-5 text-center text-[8.5px] font-semibold uppercase tracking-[0.3px] text-[#6b7280]"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
          >
            NOTE: THE REQUIREMENTS UNDER WHICH THIS CERTIFICATE IS ISSUED ARE STATED OVERLEAF
          </p>
        </div>
      </div>
    </div>
  );
}
