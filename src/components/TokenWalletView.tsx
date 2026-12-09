import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Coins,
  XCircle,
} from 'lucide-react';
import { formatSwDate, formatTzs, TOKEN_PACKAGES } from '../data/store';
import type {
  TokenPackage,
  TokenTransaction,
  TopUpRequest,
  UserAccount,
} from '../types';

interface TokenWalletViewProps {
  user: UserAccount;
  topUps: TopUpRequest[];
  transactions: TokenTransaction[];
  onRequestTopUp: (payload: {
    pkg: TokenPackage;
    network: TopUpRequest['network'];
    referenceCode: string;
  }) => string | null;
}

export function TokenWalletView({
  user,
  topUps,
  transactions,
  onRequestTopUp,
}: TokenWalletViewProps) {
  const [selectedPkg, setSelectedPkg] = useState<TokenPackage>(TOKEN_PACKAGES[1]);
  const [network, setNetwork] = useState<TopUpRequest['network']>('M-Pesa');
  const [referenceCode, setReferenceCode] = useState('');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    if (!referenceCode.trim() || referenceCode.trim().length < 5) {
      setFeedback({
        type: 'error',
        text: 'Tafadhali weka namba sahihi ya muamala (angalau herufi 5).',
      });
      return;
    }

    const err = onRequestTopUp({
      pkg: selectedPkg,
      network,
      referenceCode: referenceCode.trim().toUpperCase(),
    });

    if (err) {
      setFeedback({ type: 'error', text: err });
    } else {
      setReferenceCode('');
      setFeedback({
        type: 'success',
        text: `Ombi la kuongeza ${selectedPkg.tokens} Tokeni limetumwa. Msimamizi atathibitisha muamala wako hivi punde.`,
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Balance Header */}
      <section className="bg-[#fef9c3] border-2 border-[#ca8a04] rounded-2xl p-5 shadow-[0_8px_20px_rgba(161,98,7,0.16)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold text-[#854d0e]">
            MKOBA WAKO WA TOKENI
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-gray-950 mt-1 flex items-center gap-2.5">
            <Coins className="w-7 h-7 text-[#ca8a04]" />
            <span>{user.tokens} Tokeni</span>
          </h1>
          <p className="text-xs font-semibold text-gray-800 mt-1">
            Tokeni 1 ni sawa na TZS 500 · Tumia tokeni kufungua na kupakua hati papo hapo.
          </p>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-xs font-bold text-gray-700">Lipa Namba / Simu ya Malipo</p>
          <p className="text-base font-extrabold font-mono tabular-nums text-gray-950">
            5588991 · TECH HUB TZ
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Package selector + Top-up form */}
        <section className="lg:col-span-6 bg-[#fef9c3] border-2 border-[#ca8a04] rounded-2xl p-5 shadow-[0_6px_16px_rgba(161,98,7,0.14)] space-y-4">
          <h2 className="text-base font-extrabold text-gray-950">
            Chagua Kifurushi cha Tokeni
          </h2>

          <div className="space-y-2.5">
            {TOKEN_PACKAGES.map((pkg) => {
              const active = selectedPkg.id === pkg.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setSelectedPkg(pkg)}
                  className={`w-full text-left p-3.5 rounded-xl border-2 transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                    active
                      ? 'bg-gray-900 border-gray-900 text-[#fef08a]'
                      : 'bg-[#fde047]/60 border-[#ca8a04] text-gray-950 hover:bg-[#fde047]'
                  }`}
                >
                  <div>
                    <p className="text-sm font-extrabold">{pkg.name}</p>
                    <p
                      className={`text-xs mt-0.5 ${
                        active ? 'text-[#fef9c3]/85' : 'text-gray-800'
                      }`}
                    >
                      {pkg.description}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-extrabold font-mono tabular-nums">
                      {pkg.tokens} TKN
                    </p>
                    <p
                      className={`text-xs font-mono tabular-nums ${
                        active ? 'text-[#facc15]' : 'text-[#854d0e]'
                      }`}
                    >
                      {formatTzs(pkg.priceTzs)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {feedback && (
            <div
              role="status"
              className={`rounded-xl px-3.5 py-2.5 text-xs font-bold border ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : 'bg-red-50 border-red-300 text-red-900'
              }`}
            >
              {feedback.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3 pt-2 border-t border-[#ca8a04]/30">
            <div>
              <label
                htmlFor="topup-network"
                className="block text-xs font-extrabold text-gray-900 mb-1"
              >
                Mtandao Uliotumia Kulipa
              </label>
              <select
                id="topup-network"
                value={network}
                onChange={(e) =>
                  setNetwork(e.target.value as TopUpRequest['network'])
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#ca8a04] bg-white text-sm font-bold text-gray-950 focus:outline-none focus:border-gray-950"
              >
                <option value="M-Pesa">M-Pesa (Vodacom)</option>
                <option value="Tigo Pesa">Mixx by Yas / Tigo Pesa</option>
                <option value="Airtel Money">Airtel Money</option>
                <option value="HaloPesa">HaloPesa</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="topup-ref"
                className="block text-xs font-extrabold text-gray-900 mb-1"
              >
                Namba ya Kumbukumbu / Muamala (Transaction ID)
              </label>
              <input
                id="topup-ref"
                type="text"
                value={referenceCode}
                onChange={(e) => setReferenceCode(e.target.value)}
                placeholder="Mfano: BKL94X281T"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#ca8a04] bg-white text-sm font-mono font-bold text-gray-950 uppercase focus:outline-none focus:border-gray-950"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-gray-900 text-[#fef08a] text-sm font-extrabold hover:bg-gray-800 transition-colors cursor-pointer"
            >
              Tuma Ombi la {selectedPkg.tokens} Tokeni ({formatTzs(selectedPkg.priceTzs)})
            </button>
          </form>
        </section>

        {/* Right: Top-Up status + Transaction History */}
        <div className="lg:col-span-6 space-y-6">
          <section className="bg-[#fef9c3] border-2 border-[#ca8a04] rounded-2xl p-5 shadow-[0_6px_16px_rgba(161,98,7,0.14)]">
            <h2 className="text-base font-extrabold text-gray-950 pb-3 border-b border-[#ca8a04]/30">
              Maombi ya Kuongeza Tokeni
            </h2>
            {topUps.length === 0 ? (
              <p className="text-xs font-medium text-gray-700 pt-3">
                Bado hujatuma ombi lolote la kuongeza tokeni.
              </p>
            ) : (
              <ul className="divide-y divide-[#ca8a04]/25">
                {topUps.map((req) => (
                  <li
                    key={req.id}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-extrabold text-gray-950">
                        {req.packageName} ({req.tokens} TKN)
                      </p>
                      <p className="text-xs font-mono tabular-nums text-gray-700 mt-0.5">
                        {req.network} · {req.referenceCode} ·{' '}
                        {formatSwDate(req.createdAt)}
                      </p>
                    </div>
                    <div className="shrink-0">
                      {req.status === 'Inasubiri' && (
                        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#b45309]">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Inasubiri</span>
                        </span>
                      )}
                      {req.status === 'Imethibitishwa' && (
                        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#16a34a]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Imethibitishwa</span>
                        </span>
                      )}
                      {req.status === 'Imekataliwa' && (
                        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-red-700">
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Imekataliwa</span>
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="bg-[#fef9c3] border-2 border-[#ca8a04] rounded-2xl p-5 shadow-[0_6px_16px_rgba(161,98,7,0.14)]">
            <h2 className="text-base font-extrabold text-gray-950 pb-3 border-b border-[#ca8a04]/30">
              Historia ya Miamala ya Tokeni
            </h2>
            {transactions.length === 0 ? (
              <p className="text-xs font-medium text-gray-700 pt-3">
                Hakuna miamala ya tokeni kwa sasa.
              </p>
            ) : (
              <ul className="divide-y divide-[#ca8a04]/25">
                {transactions.map((tx) => {
                  const isPositive = tx.type !== 'Matumizi';
                  return (
                    <li
                      key={tx.id}
                      className="py-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-gray-900 truncate">
                          {tx.description}
                        </p>
                        <p className="text-xs text-gray-700 mt-0.5">
                          {tx.type} · {formatSwDate(tx.createdAt)}
                        </p>
                      </div>
                      <span
                        className={`text-sm font-extrabold font-mono tabular-nums shrink-0 ${
                          isPositive ? 'text-[#16a34a]' : 'text-gray-950'
                        }`}
                      >
                        {isPositive ? '+' : '-'}
                        {tx.amount} TKN
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
