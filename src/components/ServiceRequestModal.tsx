import { useState, type FormEvent } from 'react';
import { Check, Coins, X } from 'lucide-react';
import { formatTzs } from '../data/store';
import type { ServiceItem, UserAccount } from '../types';

interface ServiceRequestModalProps {
  service: ServiceItem | null;
  user: UserAccount;
  onClose: () => void;
  onSubmit: (payload: {
    service: ServiceItem;
    deviceOrSubject: string;
    details: string;
    urgency: 'Kawaida' | 'Haraka';
    paymentMethod: 'Tokeni' | 'M-Pesa / Simu';
  }) => string | null;
  onGoToWallet: () => void;
}

export function ServiceRequestModal({
  service,
  user,
  onClose,
  onSubmit,
  onGoToWallet,
}: ServiceRequestModalProps) {
  const [deviceOrSubject, setDeviceOrSubject] = useState('');
  const [details, setDetails] = useState('');
  const [urgency, setUrgency] = useState<'Kawaida' | 'Haraka'>('Kawaida');
  const [paymentMethod, setPaymentMethod] = useState<'Tokeni' | 'M-Pesa / Simu'>(
    'Tokeni'
  );
  const [error, setError] = useState<string | null>(null);

  if (!service) return null;

  const extraUrgencyTokens = urgency === 'Haraka' ? 1 : 0;
  const totalTokens = service.tokenCost + extraUrgencyTokens;
  const totalTzs = service.tzsEquivalent + extraUrgencyTokens * 500;
  const hasEnoughTokens = user.tokens >= totalTokens;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!deviceOrSubject.trim() || !details.trim()) {
      setError('Tafadhali jaza kifaa/kichwa cha ombi na maelezo kamili.');
      return;
    }

    if (totalTokens > 0 && paymentMethod === 'Tokeni' && !hasEnoughTokens) {
      setError(
        `Salio lako la tokeni (${user.tokens} TKN) halitoshi kwa ombi hili (${totalTokens} TKN). Ongeza tokeni au chagua kulipa kwa M-Pesa.`
      );
      return;
    }

    const submitErr = onSubmit({
      service,
      deviceOrSubject: deviceOrSubject.trim(),
      details: details.trim(),
      urgency,
      paymentMethod,
    });

    if (submitErr) {
      setError(submitErr);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-gray-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-modal-title"
    >
      <div className="bg-[#fef9c3] border-2 border-[#ca8a04] rounded-t-3xl sm:rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="px-5 py-4 border-b border-[#ca8a04]/30 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-[#854d0e]">
              {service.category} · {service.turnaround}
            </p>
            <h2
              id="request-modal-title"
              className="text-lg font-extrabold text-gray-950 mt-0.5"
            >
              {service.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Funga dirisha"
            className="w-10 h-10 rounded-lg border border-[#ca8a04] bg-[#fde047] text-gray-900 flex items-center justify-center shrink-0 hover:bg-[#facc15] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="border-b border-[#ca8a04]/25 pb-3">
            <p className="text-xs font-extrabold text-gray-900 mb-1.5">
              Vitu Muhimu Vinavyohitajika:
            </p>
            <ul className="space-y-1">
              {service.requirements.map((req) => (
                <li
                  key={req}
                  className="text-xs font-medium text-gray-800 flex items-center gap-2"
                >
                  <Check className="w-3.5 h-3.5 text-[#16a34a] shrink-0" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl bg-red-50 border border-red-300 px-3.5 py-2.5 text-xs font-bold text-red-900 space-y-2"
            >
              <p>{error}</p>
              {!hasEnoughTokens && paymentMethod === 'Tokeni' && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoToWallet();
                  }}
                  className="underline text-red-950 font-extrabold cursor-pointer"
                >
                  Nenda Kuongeza Tokeni Sasa
                </button>
              )}
            </div>
          )}

          <div>
            <label
              htmlFor="srv-subject"
              className="block text-xs font-extrabold text-gray-900 mb-1"
            >
              Jina Kamili / Biashara au Namba ya Hati
            </label>
            <input
              id="srv-subject"
              type="text"
              value={deviceOrSubject}
              onChange={(e) => setDeviceOrSubject(e.target.value)}
              placeholder="Mfano: Jina la biashara, Namba ya NIDA, au Simu"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#ca8a04] bg-white text-gray-950 text-sm font-semibold focus:outline-none focus:border-gray-950"
            />
          </div>

          <div>
            <label
              htmlFor="srv-details"
              className="block text-xs font-extrabold text-gray-900 mb-1"
            >
              Taarifa za Hati au Maelezo ya Ombi
            </label>
            <textarea
              id="srv-details"
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Jaza taarifa za hati yako hapa..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#ca8a04] bg-white text-gray-950 text-sm font-semibold focus:outline-none focus:border-gray-950"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <span className="block text-xs font-extrabold text-gray-900 mb-1.5">
                Kasi ya Ushughulikiaji
              </span>
              <div className="grid grid-cols-2 gap-1.5 bg-[#fde047] p-1 rounded-xl border border-[#ca8a04]">
                <button
                  type="button"
                  onClick={() => setUrgency('Kawaida')}
                  className={`py-2 px-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    urgency === 'Kawaida'
                      ? 'bg-gray-900 text-[#fef08a]'
                      : 'text-gray-900 hover:bg-[#fef08a]/60'
                  }`}
                >
                  Kawaida
                </button>
                <button
                  type="button"
                  onClick={() => setUrgency('Haraka')}
                  className={`py-2 px-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    urgency === 'Haraka'
                      ? 'bg-gray-900 text-[#fef08a]'
                      : 'text-gray-900 hover:bg-[#fef08a]/60'
                  }`}
                >
                  Haraka (+1T)
                </button>
              </div>
            </div>

            <div>
              <span className="block text-xs font-extrabold text-gray-900 mb-1.5">
                Njia ya Malipo
              </span>
              <div className="grid grid-cols-2 gap-1.5 bg-[#fde047] p-1 rounded-xl border border-[#ca8a04]">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('Tokeni')}
                  className={`py-2 px-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    paymentMethod === 'Tokeni'
                      ? 'bg-gray-900 text-[#fef08a]'
                      : 'text-gray-900 hover:bg-[#fef08a]/60'
                  }`}
                >
                  Tokeni
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('M-Pesa / Simu')}
                  className={`py-2 px-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    paymentMethod === 'M-Pesa / Simu'
                      ? 'bg-gray-900 text-[#fef08a]'
                      : 'text-gray-900 hover:bg-[#fef08a]/60'
                  }`}
                >
                  M-Pesa
                </button>
              </div>
            </div>
          </div>

          {/* Summary Row */}
          <div className="pt-3 border-t border-[#ca8a04]/30 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-gray-700">
                Jumla ya Gharama ({totalTokens === 0 ? 'Bure' : paymentMethod})
              </p>
              <p className="text-lg font-extrabold font-mono tabular-nums text-gray-950">
                {totalTokens === 0
                  ? 'Bure (0 Tokeni)'
                  : `${totalTokens} Tokeni · ${formatTzs(totalTzs)}`}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold text-gray-700">Salio Lako</p>
              <p className="text-sm font-extrabold font-mono tabular-nums text-gray-950 flex items-center justify-end gap-1">
                <Coins className="w-4 h-4 text-[#854d0e]" />
                <span>{user.tokens} TKN</span>
              </p>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-gray-900 text-[#fef08a] text-sm font-extrabold hover:bg-gray-800 transition-colors cursor-pointer"
          >
            {totalTokens === 0 ? 'Tumia Huduma Bure' : 'Fungua & Tuma Ombi'}
          </button>
        </form>
      </div>
    </div>
  );
}
