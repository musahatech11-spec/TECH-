import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { toPng } from 'html-to-image';
import {
  ArrowLeft,
  CheckCircle2,
  Coins,
  Download,
  ImagePlus,
  LockOpen,
  Printer,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import type { UserAccount } from '../types';
import {
  formatNinDisplay,
  NidaCardBack,
  NidaCardFront,
  type NidaCardData,
} from './NidaCardSheet';

interface NidaCardGeneratorProps {
  user: UserAccount;
  onBack: () => void;
  onUnlockNida: (data: NidaCardData) => string | null;
  onGoToWallet: () => void;
}

function generateRandomNin(): string {
  const year = 1985 + Math.floor(Math.random() * 18);
  const month = String(1 + Math.floor(Math.random() * 12)).padStart(2, '0');
  const day = String(1 + Math.floor(Math.random() * 28)).padStart(2, '0');
  const ward = String(10000 + Math.floor(Math.random() * 89999));
  const seq = String(1 + Math.floor(Math.random() * 9999)).padStart(5, '0');
  const chk = String(10 + Math.floor(Math.random() * 89));
  return `${year}${month}${day}${ward}${seq}${chk}`;
}

export function NidaCardGenerator({
  user,
  onBack,
  onUnlockNida,
  onGoToWallet,
}: NidaCardGeneratorProps) {
  const defaultParts = user.fullName.startsWith('Mteja ')
    ? ['MUHAMMAD', 'SAID', 'HASSAN']
    : user.fullName.trim().toUpperCase().split(/\s+/);

  const [formData, setFormData] = useState<NidaCardData>({
    nin: '20050701171020000222',
    firstName: defaultParts[0] || 'MUHAMMAD',
    middleName: defaultParts.length > 2 ? defaultParts[1] : 'SAID',
    surname:
      defaultParts.length > 1
        ? defaultParts[defaultParts.length - 1]
        : 'HASSAN',
    sex: 'M',
    dateOfBirth: '01 JUL 2005',
    dateOfExpiry: '30 JUN 2035',
    signatureText: `${(defaultParts[0] || 'M').charAt(0)}. ${(
      defaultParts[defaultParts.length - 1] || 'Hassan'
    )
      .toLowerCase()
      .replace(/^\w/, (c) => c.toUpperCase())}`,
    photoDataUrl: null,
    signatureDataUrl: null,
  });

  const [isUnlocked, setIsUnlocked] = useState(false);
  const [downloadingSide, setDownloadingSide] = useState<'front' | 'back' | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);
  const [mobileView, setMobileView] = useState<'form' | 'preview'>('preview');

  const previewContainerRef = useRef<HTMLDivElement | null>(null);
  const frontCardRef = useRef<HTMLDivElement | null>(null);
  const backCardRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    const el = previewContainerRef.current;
    if (!el) return;

    const updateScale = () => {
      const available = Math.max(260, el.clientWidth - 24);
      setScale(Math.min(1, available / 640));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [mobileView]);

  const handleFieldChange = <K extends keyof NidaCardData>(
    key: K,
    value: NidaCardData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setError(null);
  };

  const handleImageUpload = (
    e: ChangeEvent<HTMLInputElement>,
    target: 'photoDataUrl' | 'signatureDataUrl'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        handleFieldChange(target, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUnlock = () => {
    setError(null);
    const cleanNin = formData.nin.replace(/\D/g, '');
    if (cleanNin.length !== 20) {
      setError('Namba ya NIDA (NIN) inapaswa kuwa na tarakimu 20.');
      return;
    }
    if (!formData.firstName.trim() || !formData.surname.trim()) {
      setError('Tafadhali jaza Jina la Kwanza na Jina la Mwisho.');
      return;
    }

    const err = onUnlockNida(formData);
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

  const handleDownloadSidePng = async (side: 'front' | 'back') => {
    const targetRef = side === 'front' ? frontCardRef.current : backCardRef.current;
    if (!targetRef) return;

    setError(null);
    setDownloadingSide(side);
    try {
      const dataUrl = await toPng(targetRef, {
        width: 640,
        height: 404,
        canvasWidth: 1280,
        canvasHeight: 808,
        pixelRatio: 2,
        cacheBust: true,
      });
      const link = document.createElement('a');
      const safeNin = formatNinDisplay(formData.nin).replace(/[^0-9-]/g, '');
      link.download = `nida-${side}-${safeNin}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      setError('Imeshindikana kutengeneza PNG. Tafadhali jaribu Print / Save PDF.');
    } finally {
      setDownloadingSide(null);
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
            <p className="text-xs font-bold text-[#147a43]">
              TANZANIA NIDA IDENTITY CARD (MBELE &amp; NYUMA)
            </p>
            <h1 className="text-base sm:text-xl font-extrabold text-gray-950">
              Kitambulisho cha NIDA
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

      {/* Mobile Form / Preview Switcher */}
      <div className="flex lg:hidden items-center justify-between gap-2 bg-[#fef9c3] border border-[#ca8a04] rounded-xl p-1.5">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setMobileView('form')}
            className={`px-3.5 py-2 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
              mobileView === 'form'
                ? 'bg-[#0f294a] text-white'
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
                ? 'bg-[#0f294a] text-white'
                : 'text-gray-900 hover:bg-[#fde047]'
            }`}
          >
            Ona Kadi
          </button>
        </div>
        {isUnlocked && (
          <button
            type="button"
            onClick={handlePrint}
            className="px-3 py-2 rounded-lg bg-[#147a43] text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / PDF</span>
          </button>
        )}
      </div>

      {/* Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Panel */}
        <section
          className={`lg:col-span-5 bg-white border-2 border-[#0f294a] rounded-2xl p-5 shadow-[0_8px_20px_rgba(15,41,74,0.14)] space-y-4 ${
            mobileView === 'form' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="pb-2.5 border-b-2 border-[#c9971c]">
            <h2 className="text-sm font-extrabold uppercase text-[#0f294a]">
              Taarifa za Kitambulisho cha NIDA
            </h2>
            <p className="text-xs font-medium text-slate-600 mt-0.5">
              Jaza taarifa na pakia picha ya pasipoti, kisha fungua kwa Tokeni 2 kuchapisha pande zote mbili.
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
              <span>Kitambulisho kimefunguliwa! Unaweza kupakua PNG au kuchapisha.</span>
            </div>
          )}

          <div className="space-y-3">
            <div>
              <label
                htmlFor="nida-nin"
                className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
              >
                Namba ya NIDA (NIN - Tarakimu 20)
              </label>
              <div className="flex gap-1.5">
                <input
                  id="nida-nin"
                  type="text"
                  maxLength={20}
                  value={formData.nin}
                  onChange={(e) =>
                    handleFieldChange('nin', e.target.value.replace(/\D/g, ''))
                  }
                  placeholder="19920415141020000124"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-mono font-bold text-slate-900 focus:outline-none focus:border-[#114b8a]"
                />
                <button
                  type="button"
                  onClick={() => handleFieldChange('nin', generateRandomNin())}
                  aria-label="Tengeneza namba ya NIN ya mfano"
                  className="px-2.5 py-2 rounded-lg border border-slate-300 bg-slate-100 hover:bg-slate-200 text-[#0f294a] flex items-center justify-center cursor-pointer shrink-0"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                Muonekano: {formatNinDisplay(formData.nin)}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div>
                <label
                  htmlFor="nida-first"
                  className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                >
                  Jina la Kwanza
                </label>
                <input
                  id="nida-first"
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleFieldChange('firstName', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900 uppercase focus:outline-none focus:border-[#114b8a]"
                />
              </div>

              <div>
                <label
                  htmlFor="nida-middle"
                  className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                >
                  Jina la Kati
                </label>
                <input
                  id="nida-middle"
                  type="text"
                  value={formData.middleName}
                  onChange={(e) => handleFieldChange('middleName', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900 uppercase focus:outline-none focus:border-[#114b8a]"
                />
              </div>

              <div>
                <label
                  htmlFor="nida-surname"
                  className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                >
                  Jina la Mwisho
                </label>
                <input
                  id="nida-surname"
                  type="text"
                  value={formData.surname}
                  onChange={(e) => handleFieldChange('surname', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900 uppercase focus:outline-none focus:border-[#114b8a]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div>
                <label
                  htmlFor="nida-sex"
                  className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                >
                  Jinsia (Sex)
                </label>
                <select
                  id="nida-sex"
                  value={formData.sex}
                  onChange={(e) =>
                    handleFieldChange('sex', e.target.value as NidaCardData['sex'])
                  }
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900 focus:outline-none focus:border-[#114b8a]"
                >
                  <option value="M">M (Male)</option>
                  <option value="F">F (Female)</option>
                  <option value="ME">ME (Mwanaume)</option>
                  <option value="KE">KE (Mwanamke)</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="nida-dob"
                  className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                >
                  Tarehe ya Kuzaliwa
                </label>
                <input
                  id="nida-dob"
                  type="text"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleFieldChange('dateOfBirth', e.target.value)}
                  placeholder="01 JUL 2005"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-mono font-bold text-slate-900 uppercase focus:outline-none focus:border-[#114b8a]"
                />
              </div>

              <div>
                <label
                  htmlFor="nida-expiry"
                  className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                >
                  Mwisho wa Matumizi
                </label>
                <input
                  id="nida-expiry"
                  type="text"
                  value={formData.dateOfExpiry}
                  onChange={(e) => handleFieldChange('dateOfExpiry', e.target.value)}
                  placeholder="14/04/2032"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-mono font-bold text-slate-900 focus:outline-none focus:border-[#114b8a]"
                />
              </div>
            </div>

            {/* Photo & Signature Uploads */}
            <div className="pt-2 border-t border-slate-200 space-y-3">
              <div>
                <label
                  htmlFor="nida-photo-file"
                  className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                >
                  Picha ya Mmiliki (Passport Photo)
                </label>
                <div className="flex items-center gap-2">
                  <label
                    htmlFor="nida-photo-file"
                    className="flex-1 px-3 py-2 rounded-lg border border-dashed border-[#114b8a] bg-sky-50 hover:bg-sky-100 text-xs font-bold text-[#0f294a] flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ImagePlus className="w-4 h-4 shrink-0" />
                    <span>
                      {formData.photoDataUrl ? 'Badilisha Picha' : 'Pakia Picha'}
                    </span>
                  </label>
                  <input
                    id="nida-photo-file"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, 'photoDataUrl')}
                    className="hidden"
                  />
                  {formData.photoDataUrl && (
                    <button
                      type="button"
                      onClick={() => handleFieldChange('photoDataUrl', null)}
                      aria-label="Ondoa picha"
                      className="p-2 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label
                    htmlFor="nida-sig-text"
                    className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                  >
                    Saini ya Maandishi
                  </label>
                  <input
                    id="nida-sig-text"
                    type="text"
                    value={formData.signatureText}
                    onChange={(e) =>
                      handleFieldChange('signatureText', e.target.value)
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900 focus:outline-none focus:border-[#114b8a]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="nida-sig-file"
                    className="block text-[11px] font-bold uppercase text-slate-600 mb-1"
                  >
                    Au Pakia Picha ya Saini
                  </label>
                  <div className="flex items-center gap-1.5">
                    <label
                      htmlFor="nida-sig-file"
                      className="flex-1 px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-800 flex items-center justify-center gap-1 cursor-pointer truncate"
                    >
                      <ImagePlus className="w-3.5 h-3.5 shrink-0" />
                      <span>{formData.signatureDataUrl ? 'Badili' : 'Pakia'}</span>
                    </label>
                    <input
                      id="nida-sig-file"
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, 'signatureDataUrl')}
                      className="hidden"
                    />
                    {formData.signatureDataUrl && (
                      <button
                        type="button"
                        onClick={() => handleFieldChange('signatureDataUrl', null)}
                        aria-label="Ondoa saini"
                        className="p-2 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 space-y-2.5">
            {!isUnlocked ? (
              <button
                type="button"
                onClick={handleUnlock}
                className="w-full py-3.5 px-4 rounded-xl bg-[#0f294a] text-white text-sm font-extrabold flex items-center justify-center gap-2 hover:bg-[#091a30] transition-colors cursor-pointer shadow-sm"
              >
                <LockOpen className="w-4 h-4 shrink-0" />
                <span>Fungua Kadi Kamili (Tumia Tokeni 2)</span>
              </button>
            ) : (
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleDownloadSidePng('front')}
                    disabled={downloadingSide !== null}
                    className="w-full py-2.5 px-3 rounded-xl bg-[#114b8a] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 hover:bg-[#0c396b] disabled:opacity-60 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {downloadingSide === 'front' ? 'Inapakua...' : 'PNG Mbele'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadSidePng('back')}
                    disabled={downloadingSide !== null}
                    className="w-full py-2.5 px-3 rounded-xl bg-[#147a43] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 hover:bg-[#0f5e33] disabled:opacity-60 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {downloadingSide === 'back' ? 'Inapakua...' : 'PNG Nyuma'}
                    </span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="w-full py-3 px-4 rounded-xl bg-[#0f294a] text-[#facc15] text-sm font-extrabold flex items-center justify-center gap-2 hover:bg-[#091a30] transition-colors cursor-pointer shadow-sm"
                >
                  <Printer className="w-4 h-4 shrink-0" />
                  <span>Print / Save as PDF (Mbele &amp; Nyuma)</span>
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Dual-Sided Live Card Preview */}
        <section
          ref={previewContainerRef}
          className={`lg:col-span-7 bg-[#334155] border-2 border-[#0f294a] rounded-2xl p-4 sm:p-6 flex flex-col items-center gap-6 overflow-hidden shadow-lg ${
            mobileView === 'preview' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          <div className="w-full flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-100">
            <span>Muonekano wa Kitambulisho cha NIDA (Mbele &amp; Nyuma)</span>
            <span className="font-mono tabular-nums text-[#facc15]">
              {isUnlocked ? 'TAYARI KUCHAPISHA' : 'TOKENI 2 KUPAKUA'}
            </span>
          </div>

          <div className="nida-print-root flex flex-col items-center gap-6 w-full">
            {/* Front Card */}
            <div className="flex flex-col items-center gap-2">
              <p className="nida-side-label text-[11px] font-bold tracking-[1px] text-slate-200 uppercase">
                Upande wa Mbele (Front)
              </p>
              <div
                style={{
                  width: `${640 * scale}px`,
                  height: `${404 * scale}px`,
                }}
                className="relative overflow-hidden rounded-[16px] shadow-2xl"
              >
                <div
                  style={{
                    transform: `scale(${scale})`,
                    transformOrigin: 'top left',
                    width: '640px',
                    height: '404px',
                  }}
                >
                  <NidaCardFront data={formData} cardRef={frontCardRef} />
                </div>
              </div>
            </div>

            {/* Back Card */}
            <div className="flex flex-col items-center gap-2">
              <p className="nida-side-label text-[11px] font-bold tracking-[1px] text-slate-200 uppercase">
                Upande wa Nyuma (Back)
              </p>
              <div
                style={{
                  width: `${640 * scale}px`,
                  height: `${404 * scale}px`,
                }}
                className="relative overflow-hidden rounded-[16px] shadow-2xl"
              >
                <div
                  style={{
                    transform: `scale(${scale})`,
                    transformOrigin: 'top left',
                    width: '640px',
                    height: '404px',
                  }}
                >
                  <NidaCardBack data={formData} cardRef={backCardRef} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
