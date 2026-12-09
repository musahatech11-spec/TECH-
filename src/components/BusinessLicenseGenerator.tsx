import { useEffect, useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import {
  ArrowLeft,
  CheckCircle2,
  Coins,
  Download,
  LockOpen,
  Printer,
  RefreshCw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { UserAccount } from '../types';
import {
  BusinessLicenseSheet,
  type BusinessLicenseData,
} from './BusinessLicenseSheet';

interface BusinessLicenseGeneratorProps {
  user: UserAccount;
  onBack: () => void;
  onUnlockLicense: (data: BusinessLicenseData) => string | null;
  onGoToWallet: () => void;
}

type ZoomPreset = 'fit' | 0.65 | 0.8 | 1 | 1.2;

function generateRandomBlNumber(): string {
  const part1 = Math.floor(10000000000 + Math.random() * 89999999999);
  const part2 = Math.floor(1000000000 + Math.random() * 8999999999);
  return `BL${part1}-${part2}`;
}

export function BusinessLicenseGenerator({
  user,
  onBack,
  onUnlockLicense,
  onGoToWallet,
}: BusinessLicenseGeneratorProps) {
  const [formData, setFormData] = useState<BusinessLicenseData>({
    blNumber: 'BL577028426-1142753698',
    actReference: 'The Business Licensing Act (Act No. 25 of 1972)',
    issuingOffice: 'MAGU DISTRICT COUNCIL',
    tinNumber: '855-588-555',
    issuedTo: user.fullName.startsWith('Mteja ')
      ? 'JUMA HAMISI MWAKALUKWA'
      : user.fullName.toUpperCase(),
    businessOf: 'Electronic money transfer (UWAKALA)',
    businessLicensing: 'NEW LICENSE',
    dateOfIssue: '2026-11-08',
    expiringDate: '2027-11-07',
    principalOrBranch: 'PRINCIPAL',
    region: 'Mwanza',
    ward: 'Magu',
    street: 'Kisesa',
    feePaid: '80,000.00',
  });

  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isDownloadingPng, setIsDownloadingPng] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mobileView, setMobileView] = useState<'form' | 'preview'>('preview');
  const [zoomPreset, setZoomPreset] = useState<ZoomPreset>('fit');

  const previewContainerRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const [fitScale, setFitScale] = useState(0.5);

  useEffect(() => {
    const el = previewContainerRef.current;
    if (!el) return;

    const updateScale = () => {
      const available = Math.max(260, el.clientWidth - 24);
      setFitScale(Math.min(1, available / 794));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [mobileView]);

  const activeScale = zoomPreset === 'fit' ? fitScale : zoomPreset;

  const handleStepZoom = (direction: -1 | 1) => {
    const steps: ZoomPreset[] = [0.65, 0.8, 1, 1.2];
    if (zoomPreset === 'fit') {
      setZoomPreset(direction > 0 ? 0.8 : 0.65);
      return;
    }
    const idx = steps.indexOf(zoomPreset);
    if (idx === -1) {
      setZoomPreset('fit');
      return;
    }
    const nextIdx = Math.max(0, Math.min(steps.length - 1, idx + direction));
    setZoomPreset(steps[nextIdx]);
  };

  const handleFieldChange = <K extends keyof BusinessLicenseData>(
    key: K,
    value: BusinessLicenseData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setError(null);
  };

  const handleUnlock = () => {
    setError(null);
    if (!formData.issuedTo.trim()) {
      setError('Tafadhali jaza jina la mmiliki au kampuni (License Issued To).');
      return;
    }
    if (!formData.businessOf.trim()) {
      setError('Tafadhali jaza jina la biashara (For the Business of).');
      return;
    }
    if (!formData.issuingOffice.trim()) {
      setError('Tafadhali jaza ofisi inayotoa leseni (Issuing Office).');
      return;
    }

    const err = onUnlockLicense(formData);
    if (err) {
      setError(err);
      return;
    }
    setIsUnlocked(true);
    setMobileView('preview');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPng = async () => {
    if (!sheetRef.current) return;
    setError(null);
    setIsDownloadingPng(true);
    try {
      const dataUrl = await toPng(sheetRef.current, {
        width: 794,
        height: 1123,
        canvasWidth: 1588,
        canvasHeight: 2246,
        pixelRatio: 2,
        backgroundColor: '#ffffff',
        cacheBust: true,
      });
      const link = document.createElement('a');
      const safeBl = (formData.blNumber || 'business-license')
        .replace(/[^a-zA-Z0-9_-]/g, '-')
        .toLowerCase();
      link.download = `${safeBl}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      setError('Imeshindikana kutengeneza PNG. Tafadhali jaribu Print / Save PDF.');
    } finally {
      setIsDownloadingPng(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Action Bar */}
      <div className="bg-[#fef9c3] border-2 border-[#ca8a04] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-[0_6px_16px_rgba(161,98,7,0.14)]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="px-3 py-2 rounded-xl border border-[#ca8a04] bg-[#fde047] hover:bg-[#facc15] text-xs font-extrabold text-gray-900 flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Rudi Huduma</span>
          </button>
          <div>
            <p className="text-xs font-bold text-[#0b6fa4]">
              TANZANIA BUSINESS LICENSE
            </p>
            <h1 className="text-base sm:text-xl font-extrabold text-gray-950">
              Leseni ya Biashara (A4 &amp; PNG)
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-extrabold font-mono tabular-nums text-gray-950 shrink-0">
          <Coins className="w-4 h-4 text-[#854d0e]" />
          <span>Salio: {user.tokens} TKN</span>
          <span>·</span>
          <span>Gharama: 2 TKN</span>
        </div>
      </div>

      {/* Mobile Form / Preview Toggle Bar (visible on mobile/tablet) */}
      <div className="flex lg:hidden items-center justify-between gap-2 bg-[#fef9c3] border border-[#ca8a04] rounded-xl p-1.5">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setMobileView('form')}
            className={`px-3.5 py-2 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
              mobileView === 'form'
                ? 'bg-[#0b6fa4] text-white'
                : 'text-gray-900 hover:bg-[#fde047]'
            }`}
          >
            Jaza Fomu
          </button>
          <button
            type="button"
            onClick={() => setMobileView('preview')}
            className={`px-3.5 py-2 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
              mobileView === 'preview'
                ? 'bg-[#0b6fa4] text-white'
                : 'text-gray-900 hover:bg-[#fde047]'
            }`}
          >
            Ona Cheti
          </button>
        </div>
        {isUnlocked && (
          <button
            type="button"
            onClick={handlePrint}
            className="px-3 py-2 rounded-lg bg-[#16a34a] text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / PDF</span>
          </button>
        )}
      </div>

      {/* Split Workspace: Form + Official Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Panel */}
        <section
          className={`lg:col-span-5 bg-white border-2 border-[#0b6fa4] rounded-2xl p-5 shadow-[0_8px_20px_rgba(15,41,74,0.12)] space-y-4 ${
            mobileView === 'form' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="pb-2.5 border-b-2 border-[#0b6fa4]/25">
            <h2 className="text-sm font-extrabold uppercase text-[#0f294a]">
              License Details
            </h2>
            <p className="text-xs font-medium text-slate-600 mt-0.5">
              Jaza taarifa za Leseni ya Biashara, kisha fungua kwa Tokeni 2 kupakua PNG au PDF.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl bg-red-50 border border-red-300 px-3.5 py-2.5 text-xs font-bold text-red-900 space-y-1.5"
            >
              <p>{error}</p>
              {user.tokens < 2 && (
                <button
                  type="button"
                  onClick={onGoToWallet}
                  className="underline font-extrabold text-red-950 cursor-pointer"
                >
                  Nenda Kuongeza Tokeni Sasa
                </button>
              )}
            </div>
          )}

          {isUnlocked && (
            <div
              role="status"
              className="rounded-xl bg-emerald-50 border border-emerald-400 px-3.5 py-2.5 text-xs font-extrabold text-emerald-900 flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-[#16a34a] shrink-0" />
              <span>Leseni imefunguliwa! Unaweza kupakua PNG au kuchapisha PDF.</span>
            </div>
          )}

          <div className="space-y-3">
            <div>
              <label
                htmlFor="bl-no"
                className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
              >
                Business License No. (B.L. NO)
              </label>
              <div className="flex gap-1.5">
                <input
                  id="bl-no"
                  type="text"
                  value={formData.blNumber}
                  onChange={(e) => handleFieldChange('blNumber', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-mono font-bold text-slate-900 focus:outline-none focus:border-[#0b6fa4]"
                />
                <button
                  type="button"
                  onClick={() =>
                    handleFieldChange('blNumber', generateRandomBlNumber())
                  }
                  aria-label="Tengeneza namba mpya ya leseni"
                  className="px-2.5 py-2 rounded-lg border border-slate-300 bg-slate-100 hover:bg-slate-200 text-[#0f294a] flex items-center justify-center cursor-pointer shrink-0"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="bl-act"
                className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
              >
                Act Reference
              </label>
              <input
                id="bl-act"
                type="text"
                value={formData.actReference}
                onChange={(e) => handleFieldChange('actReference', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#0b6fa4]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="bl-office"
                  className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                >
                  Issuing Office
                </label>
                <input
                  id="bl-office"
                  type="text"
                  value={formData.issuingOffice}
                  onChange={(e) => handleFieldChange('issuingOffice', e.target.value)}
                  placeholder="Mfano: MAGU DISTRICT COUNCIL"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900 uppercase focus:outline-none focus:border-[#0b6fa4]"
                />
              </div>

              <div>
                <label
                  htmlFor="bl-tin"
                  className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                >
                  Tax Identification No
                </label>
                <input
                  id="bl-tin"
                  type="text"
                  value={formData.tinNumber}
                  onChange={(e) => handleFieldChange('tinNumber', e.target.value)}
                  placeholder="Mfano: 855-588-555"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-mono font-bold text-slate-900 focus:outline-none focus:border-[#0b6fa4]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="bl-issued-to"
                className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
              >
                License Issued To
              </label>
              <input
                id="bl-issued-to"
                type="text"
                value={formData.issuedTo}
                onChange={(e) => handleFieldChange('issuedTo', e.target.value)}
                placeholder="Jina la mmiliki au kampuni"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900 uppercase focus:outline-none focus:border-[#0b6fa4]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="bl-business-of"
                  className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                >
                  For the Business of
                </label>
                <input
                  id="bl-business-of"
                  type="text"
                  value={formData.businessOf}
                  onChange={(e) => handleFieldChange('businessOf', e.target.value)}
                  placeholder="Mfano: Electronic money transfer (UWAKALA)"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900 focus:outline-none focus:border-[#0b6fa4]"
                />
              </div>

              <div>
                <label
                  htmlFor="bl-licensing"
                  className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                >
                  Business Licensing
                </label>
                <input
                  id="bl-licensing"
                  type="text"
                  value={formData.businessLicensing}
                  onChange={(e) =>
                    handleFieldChange('businessLicensing', e.target.value)
                  }
                  placeholder="Mfano: NEW LICENSE"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900 uppercase focus:outline-none focus:border-[#0b6fa4]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div>
                <label
                  htmlFor="bl-issue-date"
                  className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                >
                  Date of Issue
                </label>
                <input
                  id="bl-issue-date"
                  type="text"
                  value={formData.dateOfIssue}
                  onChange={(e) => handleFieldChange('dateOfIssue', e.target.value)}
                  placeholder="2026-11-08"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-mono font-bold text-slate-900 focus:outline-none focus:border-[#0b6fa4]"
                />
              </div>

              <div>
                <label
                  htmlFor="bl-expiry-date"
                  className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                >
                  Expiring Date
                </label>
                <input
                  id="bl-expiry-date"
                  type="text"
                  value={formData.expiringDate}
                  onChange={(e) => handleFieldChange('expiringDate', e.target.value)}
                  placeholder="2027-11-07"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-mono font-bold text-slate-900 focus:outline-none focus:border-[#0b6fa4]"
                />
              </div>

              <div>
                <label
                  htmlFor="bl-branch"
                  className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                >
                  Principal/Branch
                </label>
                <select
                  id="bl-branch"
                  value={formData.principalOrBranch}
                  onChange={(e) =>
                    handleFieldChange(
                      'principalOrBranch',
                      e.target.value as BusinessLicenseData['principalOrBranch']
                    )
                  }
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900 focus:outline-none focus:border-[#0b6fa4]"
                >
                  <option value="PRINCIPAL">PRINCIPAL</option>
                  <option value="BRANCH">BRANCH</option>
                </select>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200">
              <h3 className="text-xs font-extrabold uppercase text-[#0f294a] mb-2">
                Business Location
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div>
                  <label
                    htmlFor="bl-region"
                    className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                  >
                    Region
                  </label>
                  <input
                    id="bl-region"
                    type="text"
                    value={formData.region}
                    onChange={(e) => handleFieldChange('region', e.target.value)}
                    placeholder="Mkoa"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900 focus:outline-none focus:border-[#0b6fa4]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bl-ward"
                    className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                  >
                    Ward
                  </label>
                  <input
                    id="bl-ward"
                    type="text"
                    value={formData.ward}
                    onChange={(e) => handleFieldChange('ward', e.target.value)}
                    placeholder="Kata"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900 focus:outline-none focus:border-[#0b6fa4]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bl-street"
                    className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                  >
                    Street
                  </label>
                  <input
                    id="bl-street"
                    type="text"
                    value={formData.street}
                    onChange={(e) => handleFieldChange('street', e.target.value)}
                    placeholder="Mtaa"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900 focus:outline-none focus:border-[#0b6fa4]"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200">
              <h3 className="text-xs font-extrabold uppercase text-[#0f294a] mb-2">
                Payment Details
              </h3>
              <div>
                <label
                  htmlFor="bl-fee"
                  className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                >
                  Amount of Fee Paid
                </label>
                <input
                  id="bl-fee"
                  type="text"
                  value={formData.feePaid}
                  onChange={(e) => handleFieldChange('feePaid', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-mono font-bold text-slate-900 focus:outline-none focus:border-[#0b6fa4]"
                />
              </div>
            </div>
          </div>

          <div className="pt-2 space-y-2.5">
            {!isUnlocked ? (
              <button
                type="button"
                onClick={handleUnlock}
                className="w-full py-3.5 px-4 rounded-xl bg-[#0b6fa4] text-white text-sm font-extrabold flex items-center justify-center gap-2 hover:bg-[#085882] transition-colors cursor-pointer shadow-sm"
              >
                <LockOpen className="w-4 h-4 shrink-0" />
                <span>Fungua Leseni Kamili (Tumia Tokeni 2)</span>
              </button>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  disabled={isDownloadingPng}
                  className="w-full py-3 px-4 rounded-xl bg-[#0b6fa4] text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 hover:bg-[#085882] disabled:opacity-60 transition-colors cursor-pointer shadow-sm"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>{isDownloadingPng ? 'Inapakua...' : 'Download PNG'}</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="w-full py-3 px-4 rounded-xl bg-[#16a34a] text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 hover:bg-[#15803d] transition-colors cursor-pointer shadow-sm"
                >
                  <Printer className="w-4 h-4 shrink-0" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Live A4 Business License Preview (matching green studio backdrop + zoom + Download PNG) */}
        <section
          ref={previewContainerRef}
          className={`lg:col-span-7 bg-[#14532d] border-2 border-[#166534] rounded-2xl p-3 sm:p-5 flex flex-col items-center overflow-hidden shadow-lg ${
            mobileView === 'preview' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          {/* Zoom Controls Strip */}
          <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-1 bg-[#052e16]/80 border border-[#16a34a]/40 rounded-xl p-1 text-xs font-mono font-bold text-emerald-100">
              <button
                type="button"
                onClick={() => handleStepZoom(-1)}
                aria-label="Punguza ukubwa"
                className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              {(['fit', 0.65, 0.8, 1, 1.2] as ZoomPreset[]).map((preset) => {
                const isSelected = zoomPreset === preset;
                const label =
                  preset === 'fit' ? 'Fit' : `${Math.round(preset * 100)}%`;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setZoomPreset(preset)}
                    className={`px-2 py-1 rounded-lg transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#facc15] text-gray-950 font-extrabold'
                        : 'text-emerald-100 hover:bg-white/10'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleStepZoom(1)}
                aria-label="Ongeza ukubwa"
                className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Download PNG & Print Action Strip */}
            <div className="flex items-center gap-2">
              {!isUnlocked ? (
                <button
                  type="button"
                  onClick={handleUnlock}
                  className="px-3.5 py-2 rounded-xl bg-[#0b6fa4] hover:bg-[#085882] text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <LockOpen className="w-3.5 h-3.5" />
                  <span>Fungua (Tokeni 2)</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleDownloadPng}
                    disabled={isDownloadingPng}
                    className="px-4 py-2 rounded-xl bg-[#0b6fa4] hover:bg-[#085882] disabled:opacity-60 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isDownloadingPng ? 'Inapakua...' : 'Download PNG'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="px-3.5 py-2 rounded-xl bg-[#16a34a] hover:bg-[#15803d] text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print / Save PDF</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Scrollable Scaled A4 Document Canvas */}
          <div className="w-full overflow-x-auto flex justify-center py-1">
            <div
              style={{
                width: `${794 * activeScale}px`,
                height: `${1123 * activeScale}px`,
              }}
              className="relative overflow-hidden rounded-sm shadow-2xl shrink-0"
            >
              <div
                style={{
                  transform: `scale(${activeScale})`,
                  transformOrigin: 'top left',
                  width: '794px',
                  height: '1123px',
                }}
              >
                <BusinessLicenseSheet data={formData} sheetRef={sheetRef} />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
