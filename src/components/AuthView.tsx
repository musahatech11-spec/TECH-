import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Gem,
  KeyRound,
  Megaphone,
  UserPlus,
} from 'lucide-react';
import { SERVICE_CATALOG } from '../data/store';
import type { AnnouncementConfig } from '../types';
import { getTileBorderClass, ServiceTileIcon } from './ServiceTileIcon';

interface AuthViewProps {
  announcement: AnnouncementConfig;
  onLogin: (phone: string, password: string) => string | null;
  onRegister: (phone: string, password: string) => string | null;
  onOpenSupport: () => void;
}

export function AuthView({
  announcement,
  onLogin,
  onRegister,
  onOpenSupport,
}: AuthViewProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [loginPhone, setLoginPhone] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const [error, setError] = useState<string | null>(null);

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!loginPhone.trim() || !loginPassword.trim()) {
      setError('Tafadhali jaza namba ya simu na neno la siri.');
      return;
    }
    const err = onLogin(loginPhone.trim(), loginPassword);
    if (err) setError(err);
  };

  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!regPhone.trim() || !regPassword.trim()) {
      setError('Tafadhali jaza namba ya simu na neno la siri.');
      return;
    }
    if (regPassword.length < 6) {
      setError('Neno la siri linapaswa kuwa na angalau herufi 6.');
      return;
    }
    const err = onRegister(regPhone.trim(), regPassword);
    if (err) setError(err);
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Primary Customer Auth Flow (matches screenshot order on mobile) */}
        <div className="lg:col-span-6 space-y-6">
          {/* Announcement Card */}
          <section
            id="tangazo"
            className="bg-[#fef9c3] border-2 border-[#ca8a04] rounded-2xl p-4 sm:p-5 shadow-[0_8px_20px_rgba(161,98,7,0.18)]"
          >
            <div className="flex items-start gap-3.5">
              <button
                type="button"
                onClick={onOpenSupport}
                aria-label="Fungua msaada wa WhatsApp"
                className="w-10 h-10 rounded-xl bg-[#facc15] border border-[#ca8a04] text-gray-950 flex items-center justify-center shrink-0 hover:bg-[#fde047] transition-colors cursor-pointer"
              >
                <Megaphone className="w-5 h-5" />
              </button>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-extrabold tracking-wider text-[#854d0e]">
                  {announcement.title}
                </p>
                <p className="text-xs sm:text-sm font-extrabold leading-relaxed text-gray-950 mt-1">
                  {announcement.message}
                </p>
              </div>
            </div>
          </section>

          {/* Centered Diamond Badge + Welcome Copy */}
          <section className="text-center space-y-2.5 px-2">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#111827] border-2 border-[#ca8a04] flex items-center justify-center text-[#facc15] shadow-md">
              <Gem className="w-7 h-7" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight">
              Karibu Kwenye Huduma Zetu
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-gray-900 max-w-sm mx-auto leading-relaxed">
              Jisajili au ingia ili kufungua huduma zote za vyeti na leseni ndani.
            </p>
          </section>

          {/* Auth Card with Tanzania top flag stripe */}
          <section className="bg-[#fef9c3] border-2 border-[#ca8a04] rounded-2xl overflow-hidden shadow-[0_14px_30px_rgba(161,98,7,0.22)]">
            <div className="tz-card-bar" aria-hidden="true" />
            <div className="p-5 sm:p-6">
              {/* Tabs: Ingia / Jisajili Mpya */}
              <div
                role="tablist"
                aria-label="Chagua kuingia au kujisajili"
                className="grid grid-cols-2 gap-1.5 bg-[#fde047] p-1.5 rounded-xl border border-[#ca8a04] mb-5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'login'}
                  onClick={() => {
                    setMode('login');
                    setError(null);
                  }}
                  className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                    mode === 'login'
                      ? 'bg-gray-900 text-[#facc15] shadow-xs'
                      : 'text-gray-900 hover:bg-[#fef08a]/60'
                  }`}
                >
                  <KeyRound className="w-4 h-4 shrink-0" />
                  <span>Ingia</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'register'}
                  onClick={() => {
                    setMode('register');
                    setError(null);
                  }}
                  className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                    mode === 'register'
                      ? 'bg-gray-900 text-[#facc15] shadow-xs'
                      : 'text-gray-900 hover:bg-[#fef08a]/60'
                  }`}
                >
                  <UserPlus className="w-4 h-4 shrink-0" />
                  <span>Jisajili Mpya</span>
                </button>
              </div>

              {error && (
                <div
                  role="alert"
                  className="mb-4 rounded-xl bg-red-50 border border-red-300 px-3.5 py-2.5 text-xs font-bold text-red-900"
                >
                  {error}
                </div>
              )}

              {mode === 'login' ? (
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="login-phone"
                      className="block text-xs font-extrabold text-gray-900 mb-1.5"
                    >
                      Namba ya Simu
                    </label>
                    <input
                      id="login-phone"
                      type="tel"
                      value={loginPhone}
                      onChange={(e) => setLoginPhone(e.target.value)}
                      placeholder="Mfano: 0712345678 au +255..."
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#ca8a04] bg-white text-gray-950 text-sm font-mono font-semibold placeholder:font-sans placeholder:text-gray-400 focus:outline-none focus:border-gray-950"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="login-password"
                      className="block text-xs font-extrabold text-gray-900 mb-1.5"
                    >
                      Neno la Siri
                    </label>
                    <input
                      id="login-password"
                      type="password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Angalau herufi 6"
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#ca8a04] bg-white text-gray-950 text-sm font-semibold placeholder:text-gray-400 focus:outline-none focus:border-gray-950"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 rounded-xl bg-gray-900 text-[#facc15] text-sm font-extrabold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors cursor-pointer shadow-sm"
                  >
                    <KeyRound className="w-4 h-4 shrink-0" />
                    <span>Ingia Kwenye Huduma</span>
                  </button>
                </form>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="reg-phone"
                      className="block text-xs font-extrabold text-gray-900 mb-1.5"
                    >
                      Namba ya Simu
                    </label>
                    <input
                      id="reg-phone"
                      type="tel"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      placeholder="Mfano: 0712345678 au +255..."
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#ca8a04] bg-white text-gray-950 text-sm font-mono font-semibold placeholder:font-sans placeholder:text-gray-400 focus:outline-none focus:border-gray-950"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="reg-password"
                      className="block text-xs font-extrabold text-gray-900 mb-1.5"
                    >
                      Neno la Siri
                    </label>
                    <input
                      id="reg-password"
                      type="password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Angalau herufi 6"
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#ca8a04] bg-white text-gray-950 text-sm font-semibold placeholder:text-gray-400 focus:outline-none focus:border-gray-950"
                    />
                  </div>

                  <p className="text-xs font-bold text-[#166534] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#16a34a] shrink-0" />
                    <span>Mteja mpya anapata Tokeni 10 za kuanzia papo hapo.</span>
                  </p>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 rounded-xl bg-gray-900 text-[#facc15] text-sm font-extrabold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors cursor-pointer shadow-sm"
                  >
                    <UserPlus className="w-4 h-4 shrink-0" />
                    <span>Jisajili Mpya</span>
                  </button>
                </form>
              )}
            </div>
          </section>
        </div>

        {/* Right / Secondary Column: 13 Services Preview */}
        <section
          id="huduma-muhtasari"
          className="lg:col-span-6 bg-[#fef9c3] border-2 border-[#ca8a04] rounded-2xl p-4 sm:p-5 shadow-[0_8px_20px_rgba(161,98,7,0.16)] space-y-3"
        >
          <div className="flex items-center justify-between gap-4 pb-2.5 border-b border-[#ca8a04]/30">
            <h2 className="text-base font-extrabold text-gray-950">
              Huduma Zote Zinazopatikana
            </h2>
            <span className="text-xs font-mono tabular-nums font-bold text-[#854d0e]">
              {SERVICE_CATALOG.length} Huduma
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {SERVICE_CATALOG.map((srv) => (
              <div
                key={srv.id}
                className={`bg-white rounded-xl border ${getTileBorderClass(
                  srv.accentTone
                )} overflow-hidden flex flex-col justify-between text-center min-h-[86px]`}
              >
                <div className="tz-card-bar shrink-0" aria-hidden="true" />
                <div className="p-1.5 flex-1 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-1">
                    <ServiceTileIcon
                      iconKey={srv.iconKey}
                      accentTone={srv.accentTone}
                    />
                    <span
                      className={`text-[10px] font-mono tabular-nums font-extrabold ${
                        srv.tokenCost === 0 ? 'text-[#16a34a]' : 'text-gray-950'
                      }`}
                    >
                      {srv.tokenCost === 0 ? 'Bure' : `${srv.tokenCost}T`}
                    </span>
                  </div>
                  <p className="text-[10px] sm:text-[11px] font-extrabold text-gray-950 leading-tight line-clamp-2 mt-1.5">
                    {srv.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs font-semibold text-gray-800">
            Jisajili au ingia kwa namba yako ya simu ili kufungua na kupakua hati zote papo hapo.
          </p>
        </section>
      </div>
    </main>
  );
}
