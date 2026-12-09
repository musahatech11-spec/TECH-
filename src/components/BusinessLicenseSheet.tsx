import { useEffect, useState, type RefObject } from 'react';
import QRCode from 'qrcode';
import { TanzaniaCoatOfArms } from './TanzaniaCoatOfArms';

export interface BusinessLicenseData {
  blNumber: string;
  actReference: string;
  issuingOffice: string;
  tinNumber: string;
  issuedTo: string;
  businessOf: string;
  businessLicensing: string;
  dateOfIssue: string;
  expiringDate: string;
  principalOrBranch: 'PRINCIPAL' | 'BRANCH';
  region: string;
  ward: string;
  street: string;
  feePaid: string;
}

export function BusinessLicenseSheet({
  data,
  sheetRef,
}: {
  data: BusinessLicenseData;
  sheetRef?: RefObject<HTMLDivElement | null>;
}) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const blNo = data.blNumber.trim() || 'BL577028426-1142753698';
  const actRef =
    data.actReference.trim() || 'The Business Licensing Act (Act No. 25 of 1972)';
  const issuingOffice = data.issuingOffice.trim();
  const tinNo = data.tinNumber.trim();
  const issuedTo = data.issuedTo.trim();
  const businessOf = data.businessOf.trim();
  const businessLicensing = data.businessLicensing.trim();
  const dateOfIssue = data.dateOfIssue.trim();
  const expiringDate = data.expiringDate.trim();
  const region = data.region.trim();
  const ward = data.ward.trim();
  const street = data.street.trim();
  const feePaid = data.feePaid.trim() || '80,000.00';

  useEffect(() => {
    let active = true;
    const payload = [
      'THE UNITED REPUBLIC OF TANZANIA',
      'BUSINESS LICENSE',
      `B.L. NO: ${blNo}`,
      `OFFICE: ${issuingOffice.toUpperCase()}`,
      `TIN: ${tinNo}`,
      `ISSUED TO: ${issuedTo.toUpperCase()}`,
      `BUSINESS: ${businessOf}`,
      `ISSUE: ${dateOfIssue}`,
      `EXPIRY: ${expiringDate}`,
      `PRINCIPAL/BRANCH: ${data.principalOrBranch}`,
      `FEE PAID: ${feePaid}`,
    ].join('\n');

    QRCode.toDataURL(payload, {
      width: 300,
      margin: 1,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#0f172a',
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
    blNo,
    issuingOffice,
    tinNo,
    issuedTo,
    businessOf,
    dateOfIssue,
    expiringDate,
    data.principalOrBranch,
    feePaid,
  ]);

  return (
    <div
      ref={sheetRef}
      className="a4-print-root relative w-[794px] h-[1123px] bg-white text-[#1f2937] p-[24px] overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.45)] select-none shrink-0"
      style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
    >
      {/* Crisp Luminous Royal-Blue Outer Border Frame */}
      <div className="relative z-10 w-full h-full border-[3.5px] border-[#1677c8] bg-white px-[38px] py-[26px] flex flex-col justify-between overflow-hidden">
        {/* Bright Luminous Sky-Blue Geometric Diamond Security Pattern */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="tz-license-lattice"
              width="68"
              height="68"
              patternUnits="userSpaceOnUse"
            >
              <rect width="68" height="68" fill="#ffffff" />
              <polygon
                points="34,4 64,34 34,64 4,34"
                fill="#eef7fe"
                fillOpacity="0.65"
                stroke="#d6ecfc"
                strokeWidth="1"
              />
              <polygon
                points="34,14 54,34 34,54 14,34"
                fill="none"
                stroke="#e0f2fe"
                strokeWidth="1.2"
              />
              <path
                d="M0 0 L14 14 M68 0 L54 14 M0 68 L14 54 M68 68 L54 54"
                stroke="#e0f2fe"
                strokeWidth="1"
              />
            </pattern>
            <radialGradient id="tz-license-glow" cx="50%" cy="48%" r="68%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
              <stop offset="62%" stopColor="#f8fcff" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#cde7fb" stopOpacity="0.52" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#tz-license-lattice)" />
          <rect width="100%" height="100%" fill="url(#tz-license-glow)" />
        </svg>

        {/* Top Header */}
        <header className="text-center relative z-10">
          <TanzaniaCoatOfArms className="w-[82px] h-[80px] mx-auto mb-1.5 block" />
          <h2 className="text-[19px] font-semibold tracking-[0.45px] text-[#0f172a] uppercase">
            THE UNITED REPUBLIC OF TANZANIA
          </h2>
          <p className="text-[14.5px] font-semibold tracking-[0.4px] text-[#1e293b] uppercase mt-[3px]">
            BUSINESS LICENSE
          </p>
          <p className="text-[12px] font-bold tracking-[0.25px] text-[#0e94b4] mt-[5px] font-mono tabular-nums uppercase">
            B.L. NO: {blNo}
          </p>
          <p className="text-[10.5px] text-[#334155] mt-[4px]">{actRef}</p>
        </header>

        {/* Body & Large Centered Luminous Coat of Arms Watermark */}
        <div className="relative flex-1 flex flex-col pt-[18px]">
          <div
            className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 w-[575px] h-[560px] opacity-[0.42] pointer-events-none z-0 flex items-center justify-center"
            aria-hidden="true"
          >
            <TanzaniaCoatOfArms className="w-full h-full" watermark />
          </div>

          <div
            className="relative z-10 flex-1 grid gap-[12px] items-stretch"
            style={{ gridTemplateColumns: '1.42fr 0.58fr' }}
          >
            {/* Left Details Column */}
            <div className="flex flex-col justify-start">
              <h3 className="text-[16px] font-normal text-[#111827] mb-[10px]">
                License Details
              </h3>

              <div className="space-y-[10px] pl-[26px]">
                <div className="flex items-baseline text-[11px] leading-[1.4]">
                  <span className="w-[186px] shrink-0 text-[#374151]">
                    Issuing Office:
                  </span>
                  <span className="font-semibold text-[#111827] uppercase break-words">
                    {issuingOffice}
                  </span>
                </div>

                <div className="flex items-baseline text-[11px] leading-[1.4]">
                  <span className="w-[186px] shrink-0 text-[#374151]">
                    Tax Identification No:
                  </span>
                  <span className="font-semibold text-[#111827] font-mono tabular-nums break-words">
                    {tinNo}
                  </span>
                </div>

                <div className="flex items-baseline text-[11px] leading-[1.4]">
                  <span className="w-[186px] shrink-0 text-[#374151]">
                    License Issued To:
                  </span>
                  <span className="font-semibold text-[#111827] uppercase break-words">
                    {issuedTo}
                  </span>
                </div>

                <div className="flex items-baseline text-[11px] leading-[1.4]">
                  <span className="w-[186px] shrink-0 text-[#374151]">
                    For the Business of:
                  </span>
                  <span className="font-semibold text-[#111827] break-words">
                    {businessOf}
                  </span>
                </div>

                <div className="flex items-baseline text-[11px] leading-[1.4]">
                  <span className="w-[186px] shrink-0 text-[#374151]">
                    Business Licensing:
                  </span>
                  <span className="font-semibold text-[#111827] uppercase break-words">
                    {businessLicensing}
                  </span>
                </div>

                <div className="flex items-baseline text-[11px] leading-[1.4]">
                  <span className="w-[186px] shrink-0 text-[#374151]">
                    Date of Issue:
                  </span>
                  <span className="font-semibold text-[#111827] font-mono tabular-nums break-words">
                    {dateOfIssue}
                  </span>
                </div>

                <div className="flex items-baseline text-[11px] leading-[1.4]">
                  <span className="w-[186px] shrink-0 text-[#374151]">
                    Expiring Date:
                  </span>
                  <span className="font-semibold text-[#111827] font-mono tabular-nums break-words">
                    {expiringDate}
                  </span>
                </div>

                <div className="flex items-baseline text-[11px] leading-[1.4]">
                  <span className="w-[186px] shrink-0 text-[#374151]">
                    Principal/Branch:
                  </span>
                  <span className="font-semibold text-[#111827] uppercase break-words">
                    {data.principalOrBranch}
                  </span>
                </div>
              </div>

              <h3 className="text-[16px] font-normal text-[#111827] mt-[22px] mb-[10px]">
                Business Location
              </h3>

              <div className="space-y-[10px] pl-[26px]">
                <div className="flex items-baseline text-[11px] leading-[1.4]">
                  <span className="w-[186px] shrink-0 text-[#374151]">
                    Region:
                  </span>
                  <span className="font-semibold text-[#111827] break-words">
                    {region}
                  </span>
                </div>

                <div className="flex items-baseline text-[11px] leading-[1.4]">
                  <span className="w-[186px] shrink-0 text-[#374151]">
                    Ward:
                  </span>
                  <span className="font-semibold text-[#111827] break-words">
                    {ward}
                  </span>
                </div>

                <div className="flex items-baseline text-[11px] leading-[1.4]">
                  <span className="w-[186px] shrink-0 text-[#374151]">
                    Street:
                  </span>
                  <span className="font-semibold text-[#111827] break-words">
                    {street}
                  </span>
                </div>
              </div>

              <h3 className="text-[16px] font-normal text-[#111827] mt-[22px] mb-[10px]">
                Payment Details
              </h3>

              <div className="space-y-[10px] pl-[26px]">
                <div className="flex items-baseline text-[11px] leading-[1.4]">
                  <span className="w-[186px] shrink-0 text-[#374151]">
                    Amount of Fee Paid:
                  </span>
                  <span className="font-semibold text-[#111827] font-mono tabular-nums break-words">
                    {feePaid}
                  </span>
                </div>
              </div>
            </div>

            {/* Right QR Column (Clean White Box + Centered Crested Bird Badge at bottom) */}
            <div className="flex flex-col items-center justify-end pb-0">
              <div className="w-[196px] h-[196px] bg-white p-[12px] relative flex items-center justify-center">
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt="Business License Verification QR Code"
                    className="w-full h-full block object-contain"
                  />
                ) : (
                  <div className="w-full h-full border border-slate-200" />
                )}
                <div
                  className="absolute w-[38px] h-[38px] rounded-full bg-white flex items-center justify-center pointer-events-none"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 36 36" className="w-[30px] h-[30px]">
                    <circle cx="18" cy="18" r="16" fill="#374151" />
                    {/* Tiny crown */}
                    <path d="M14 9 L16 6.5 L18 8.5 L20 6.5 L22 9 Z" fill="#ffffff" />
                    {/* Crane/Bird silhouette */}
                    <path
                      d="M15.5 26 C15 21, 17 17, 20 14 C21.2 12.6, 21.5 11, 20.3 10.3 C19.3 9.7, 18.2 10.6, 17.7 11.4 C16.7 11.1, 16.2 11.6, 16.9 12.4 C17.9 13.2, 17.5 14.4, 15.8 16.8 C13.8 19.6, 13.2 23.2, 14.3 26 Z"
                      fill="#ffffff"
                    />
                    <path
                      d="M19.5 18 C22 18.6, 24.2 20.6, 23.8 23.6 C22.4 22.3, 21 21.8, 18.8 21.8 Z"
                      fill="#ffffff"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer & Official Conditions */}
        <footer className="relative z-10 mt-[10px]">
          <div className="border-t border-[#cbd5e1]/80 pt-[10px] pb-[10px]">
            <p className="text-center text-[11px] font-normal text-[#334155]">
              This digital copy does not require a signature of authority
            </p>
          </div>

          <div className="border-t border-[#cbd5e1]/80 pt-[10px] text-[10px] text-[#334155] leading-[1.65] space-y-1.5 pl-[34px]">
            <p className="font-normal text-[#334155]">CONDITIONS &amp; NOTES:</p>
            <p>
              1. This license shall be conspicuously displayed at the place of business
            </p>
            <p>
              2. Renewal applications must be submitted within 21 days of the license expiry; Otherwise, penalties begin at 25 % of
              the license fee and rise by 2 % for each additional month, up to 47 %.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
