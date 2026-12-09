import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Coins,
  LockOpen,
  Printer,
  RefreshCw,
} from 'lucide-react';
import type { UserAccount } from '../types';
import {
  TinCertificateSheet,
  type TinCertificateData,
} from './TinCertificateSheet';

interface TinCertificateGeneratorProps {
  user: UserAccount;
  onBack: () => void;
  onUnlockCertificate: (data: TinCertificateData) => string | null;
  onGoToWallet: () => void;
}

function generateRandomTin(): string {
  const first = Math.floor(100 + Math.random() * 899);
  const mid = Math.floor(100 + Math.random() * 899);
  const last = Math.floor(100 + Math.random() * 899);
  return `${first}${mid}${last}`;
}

export function TinCertificateGenerator({
  user,
  onBack,
  onUnlockCertificate,
  onGoToWallet,
}: TinCertificateGeneratorProps) {
  const [formData, setFormData] = useState<TinCertificateData>({
    taxpayerName: user.fullName.startsWith('Mteja ')
      ? 'OMAR MASHAKA RAJABU'
      : user.fullName.toUpperCase(),
    tinNumber: '169829845',
    withEffectFrom: '2026-11-27',
    traLocation: 'DAR ES SALAAM',
    taxOffice: 'TRA DAR ES SALAAM',
    physicalLocation: 'ILALA DISTRICT',
    streetArea: 'KIVULE',
    usageStamp: 'For Non Business Use Only',
    commissionerName: 'Michael T. Muhoja',
  });

  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const previewContainerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    const el = previewContainerRef.current;
    if (!el) return;

    const updateScale = () => {
      const available = Math.max(260, el.clientWidth - 16);
      setScale(Math.min(1, available / 794));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleFieldChange = <K extends keyof TinCertificateData>(
    key: K,
    value: TinCertificateData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setError(null);
  };

  const handleUnlock = () => {
    setError(null);
    if (!formData.taxpayerName.trim()) {
      setError('Tafadhali jaza jina la mlipakodi (Taxpayer Name).');
      return;
    }
    const cleanTin = formData.tinNumber.replace(/\D/g, '');
    if (cleanTin.length !== 9) {
      setError('Namba ya TIN inapaswa kuwa na tarakimu 9 (mfano: 169829845).');
      return;
    }

    const err = onUnlockCertificate(formData);
    if (err) {
      setError(err);
      return;
    }
    setIsUnlocked(true);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-5">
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
            <p className="text-xs font-bold text-[#854d0e]">
              TRA TANZANIA · CHEKI NA PAKUA PAPO HAPO
            </p>
            <h1 className="text-base sm:text-xl font-extrabold text-gray-950">
              Cheti cha TIN (Taxpayer Identification Number)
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

      {/* Split Workspace: Sidebar Form + Live A4 Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Panel */}
        <section className="lg:col-span-5 bg-[#fef9c3] border-2 border-[#ca8a04] rounded-2xl p-5 shadow-[0_8px_20px_rgba(161,98,7,0.16)] space-y-4">
          <div className="pb-2.5 border-b border-[#ca8a04]/30">
            <h2 className="text-sm font-extrabold uppercase text-gray-950">
              Taarifa za Cheti cha TIN
            </h2>
            <p className="text-xs font-medium text-gray-800 mt-0.5">
              Jaza taarifa chini kuona hakiki yenye QR halisi na nembo ya TRA, kisha fungua kwa Tokeni 2.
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
              <span>Cheti kimefunguliwa! Sasa unaweza kuchapisha au kuhifadhi PDF.</span>
            </div>
          )}

          <div className="space-y-3">
            <div>
              <label
                htmlFor="tin-name"
                className="block text-xs font-extrabold text-gray-900 mb-1"
              >
                Jina la Mlipakodi (Taxpayer Name)
              </label>
              <input
                id="tin-name"
                type="text"
                value={formData.taxpayerName}
                onChange={(e) => handleFieldChange('taxpayerName', e.target.value)}
                placeholder="Mfano: OMAR MASHAKA RAJABU"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#ca8a04] bg-white text-sm font-bold text-gray-950 uppercase focus:outline-none focus:border-gray-950"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="tin-number"
                  className="block text-xs font-extrabold text-gray-900 mb-1"
                >
                  Namba ya TIN (Tarakimu 9)
                </label>
                <div className="flex gap-1.5">
                  <input
                    id="tin-number"
                    type="text"
                    maxLength={9}
                    value={formData.tinNumber}
                    onChange={(e) =>
                      handleFieldChange(
                        'tinNumber',
                        e.target.value.replace(/\D/g, '')
                      )
                    }
                    placeholder="169829845"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#ca8a04] bg-white text-sm font-mono font-bold text-gray-950 focus:outline-none focus:border-gray-950"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      handleFieldChange('tinNumber', generateRandomTin())
                    }
                    aria-label="Tengeneza TIN ya mfano"
                    className="px-2.5 py-2 rounded-xl border border-[#ca8a04] bg-[#fde047] hover:bg-[#facc15] text-gray-950 flex items-center justify-center cursor-pointer shrink-0"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="tin-effect-date"
                  className="block text-xs font-extrabold text-gray-900 mb-1"
                >
                  With Effect From
                </label>
                <input
                  id="tin-effect-date"
                  type="date"
                  value={formData.withEffectFrom}
                  onChange={(e) =>
                    handleFieldChange('withEffectFrom', e.target.value)
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#ca8a04] bg-white text-xs font-mono font-bold text-gray-950 focus:outline-none focus:border-gray-950"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="tin-location"
                  className="block text-xs font-extrabold text-gray-900 mb-1"
                >
                  TRA Location
                </label>
                <input
                  id="tin-location"
                  type="text"
                  value={formData.traLocation}
                  onChange={(e) =>
                    handleFieldChange('traLocation', e.target.value)
                  }
                  placeholder="DAR ES SALAAM"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#ca8a04] bg-white text-xs font-bold text-gray-950 uppercase focus:outline-none focus:border-gray-950"
                />
              </div>

              <div>
                <label
                  htmlFor="tin-office"
                  className="block text-xs font-extrabold text-gray-900 mb-1"
                >
                  Tax Office
                </label>
                <input
                  id="tin-office"
                  type="text"
                  value={formData.taxOffice}
                  onChange={(e) =>
                    handleFieldChange('taxOffice', e.target.value)
                  }
                  placeholder="TRA DAR ES SALAAM"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#ca8a04] bg-white text-xs font-bold text-gray-950 uppercase focus:outline-none focus:border-gray-950"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="tin-physical"
                  className="block text-xs font-extrabold text-gray-900 mb-1"
                >
                  Physical Location (Wilaya)
                </label>
                <input
                  id="tin-physical"
                  type="text"
                  value={formData.physicalLocation}
                  onChange={(e) =>
                    handleFieldChange('physicalLocation', e.target.value)
                  }
                  placeholder="ILALA DISTRICT"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#ca8a04] bg-white text-xs font-bold text-gray-950 uppercase focus:outline-none focus:border-gray-950"
                />
              </div>

              <div>
                <label
                  htmlFor="tin-street"
                  className="block text-xs font-extrabold text-gray-900 mb-1"
                >
                  Street / Area (Mtaa)
                </label>
                <input
                  id="tin-street"
                  type="text"
                  value={formData.streetArea}
                  onChange={(e) =>
                    handleFieldChange('streetArea', e.target.value)
                  }
                  placeholder="KIVULE"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#ca8a04] bg-white text-xs font-bold text-gray-950 uppercase focus:outline-none focus:border-gray-950"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="tin-usage-stamp"
                  className="block text-xs font-extrabold text-gray-900 mb-1"
                >
                  Mhuri wa Matumizi (Stamp)
                </label>
                <select
                  id="tin-usage-stamp"
                  value={formData.usageStamp}
                  onChange={(e) =>
                    handleFieldChange(
                      'usageStamp',
                      e.target.value as TinCertificateData['usageStamp']
                    )
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-[#ca8a04] bg-white text-xs font-bold text-gray-950 focus:outline-none focus:border-gray-950"
                >
                  <option value="For Non Business Use Only">
                    For Non Business Use Only
                  </option>
                  <option value="For Business Use Only">
                    For Business Use Only
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="tin-commissioner"
                  className="block text-xs font-extrabold text-gray-900 mb-1"
                >
                  Commissioner Name
                </label>
                <input
                  id="tin-commissioner"
                  type="text"
                  value={formData.commissionerName}
                  onChange={(e) =>
                    handleFieldChange('commissionerName', e.target.value)
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#ca8a04] bg-white text-xs font-bold text-gray-950 focus:outline-none focus:border-gray-950"
                />
              </div>
            </div>
          </div>

          <div className="pt-2 space-y-2.5">
            {!isUnlocked ? (
              <button
                type="button"
                onClick={handleUnlock}
                className="w-full py-3.5 px-4 rounded-xl bg-gray-900 text-[#facc15] text-sm font-extrabold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors cursor-pointer shadow-sm"
              >
                <LockOpen className="w-4 h-4 shrink-0" />
                <span>Fungua Cheti Kamili (Tumia Tokeni 2)</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handlePrint}
                className="w-full py-3.5 px-4 rounded-xl bg-[#16a34a] text-white text-sm font-extrabold flex items-center justify-center gap-2 hover:bg-[#15803d] transition-colors cursor-pointer shadow-sm"
              >
                <Printer className="w-4 h-4 shrink-0" />
                <span>Chapisha / Hifadhi PDF (A4)</span>
              </button>
            )}
          </div>
        </section>

        {/* Live A4 Certificate Preview */}
        <section
          ref={previewContainerRef}
          className="lg:col-span-7 bg-[#334155] border-2 border-[#ca8a04] rounded-2xl p-3 sm:p-5 flex flex-col items-center overflow-hidden"
        >
          <div className="w-full flex items-center justify-between text-xs font-bold text-slate-200 mb-3">
            <span>Muonekano wa Cheti cha TIN (A4)</span>
            <span className="font-mono tabular-nums text-[#facc15]">
              {isUnlocked ? 'TAYARI KUCHAPISHA' : 'TOKENI 2 KUPAKUA'}
            </span>
          </div>

          <div
            style={{
              width: `${794 * scale}px`,
              height: `${1123 * scale}px`,
            }}
            className="relative overflow-hidden rounded-sm shadow-2xl"
          >
            <div
              style={{
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
                width: '794px',
                height: '1123px',
              }}
            >
              <TinCertificateSheet data={formData} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
