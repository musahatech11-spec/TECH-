import { useState } from 'react';
import {
  Coins,
  Globe,
  LayoutGrid,
  LogOut,
  Menu,
  MessageCircle,
  ReceiptText,
  X,
} from 'lucide-react';
import { SERVICE_CATALOG } from '../data/store';
import type { ServiceItem, UserAccount } from '../types';
import { ServiceTileIcon } from './ServiceTileIcon';

export type ActiveTab =
  | 'huduma'
  | 'maombi'
  | 'tokeni'
  | 'tin-generator'
  | 'license-generator'
  | 'nida-generator';

interface NavbarProps {
  user: UserAccount | null;
  activeTab: ActiveTab;
  activeServiceId: string | null;
  onSelectTab: (tab: ActiveTab) => void;
  onSelectServiceFromDrawer: (service: ServiceItem) => void;
  onOpenSupport: () => void;
  onOpenPublishShare: () => void;
  onLogout: () => void;
  pendingCount: number;
}

export function Navbar({
  user,
  activeTab,
  activeServiceId,
  onSelectTab,
  onSelectServiceFromDrawer,
  onOpenSupport,
  onOpenPublishShare,
  onLogout,
  pendingCount,
}: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'huduma', label: 'Huduma' },
    { id: 'maombi', label: 'Maombi Yangu' },
    { id: 'tokeni', label: 'Tokeni' },
  ];

  const handleNavClick = (tab: ActiveTab) => {
    onSelectTab(tab);
    setDrawerOpen(false);
  };

  const handleDrawerServiceClick = (srv: ServiceItem) => {
    setDrawerOpen(false);
    onSelectServiceFromDrawer(srv);
  };

  return (
    <>
      <div className="tz-top-bar" aria-hidden="true" />
      <header className="sticky top-0 z-40 bg-[#facc15] border-b-2 border-[#ca8a04] shadow-[0_4px_14px_rgba(161,98,7,0.2)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Menu toggle + Brand mark */}
          <div className="flex items-center gap-2.5 min-w-0 shrink-0">
            {user && (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Fungua menyu ya huduma"
                className="w-10 h-10 rounded-lg border border-gray-900 bg-[#fef08a] text-gray-900 flex items-center justify-center shrink-0 hover:bg-[#fef9c3] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-gray-900"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => user && onSelectTab('huduma')}
              className="flex items-center gap-2.5 min-w-0 text-left focus-visible:outline-2 focus-visible:outline-gray-900 rounded-lg cursor-pointer"
            >
              <span className="w-9 h-9 rounded-lg bg-gray-900 border border-[#fef08a] flex flex-col items-center justify-center font-extrabold text-[8.5px] leading-[1.05] text-[#facc15] shrink-0 tracking-tight">
                <span>THSD</span>
                <span>01</span>
              </span>
              <span className="font-display text-sm sm:text-[15px] font-extrabold text-gray-900 whitespace-nowrap tracking-tight truncate max-w-[165px] sm:max-w-none">
                TECH HUB SERVICES DESK 1
              </span>
            </button>
          </div>

          {/* Zone 2: Single-line navigation links */}
          {user ? (
            <nav
              aria-label="Urambazaji mkuu"
              className="hidden md:flex items-center gap-6 text-sm font-semibold text-gray-900"
            >
              {navItems.map((item) => {
                const isActive =
                  activeTab === item.id ||
                  (item.id === 'huduma' &&
                    (activeTab === 'tin-generator' ||
                      activeTab === 'license-generator' ||
                      activeTab === 'nida-generator'));
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                      isActive
                        ? 'border-gray-900 text-gray-950 font-bold'
                        : 'border-transparent text-gray-800 hover:text-gray-950 hover:border-gray-900/40'
                    }`}
                  >
                    {item.label}
                    {item.id === 'maombi' && pendingCount > 0 ? ` (${pendingCount})` : ''}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={onOpenSupport}
                className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent text-gray-800 hover:text-gray-950 hover:border-gray-900/40 transition-colors cursor-pointer"
              >
                Msaada
              </button>
            </nav>
          ) : (
            <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-gray-800">
              <a
                href="#tangazo"
                className="whitespace-nowrap shrink-0 hover:text-gray-950 transition-colors"
              >
                Tangazo
              </a>
              <a
                href="#huduma-muhtasari"
                className="whitespace-nowrap shrink-0 hover:text-gray-950 transition-colors"
              >
                Huduma Zetu
              </a>
              <button
                type="button"
                onClick={onOpenSupport}
                className="whitespace-nowrap shrink-0 hover:text-gray-950 transition-colors cursor-pointer"
              >
                Msaada
              </button>
            </div>
          )}

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-2 shrink-0">
            {user ? (
              <button
                type="button"
                onClick={() => onSelectTab('tokeni')}
                className="bg-gray-900 text-[#fef08a] border border-[#fef08a] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap shrink-0 hover:bg-gray-800 transition-colors cursor-pointer shadow-sm"
              >
                <Coins className="w-4 h-4 text-[#facc15] shrink-0" />
                <span className="font-mono tabular-nums">{user.tokens} TKN</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenSupport}
                className="bg-[#16a34a] text-white border border-[#15803d] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-extrabold flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:bg-[#15803d] transition-colors cursor-pointer shadow-sm"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp Group</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Full Slide-Out Left Sidebar Drawer (matches screenshot) */}
      {user && drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Menyu ya Huduma"
        >
          {/* Backdrop */}
          <div
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-gray-950/65 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <aside className="relative z-10 w-[84%] max-w-[330px] h-full bg-[#111827] text-white flex flex-col border-r-2 border-[#ca8a04] shadow-2xl">
            <div className="tz-top-bar shrink-0" aria-hidden="true" />

            {/* Drawer Top Header */}
            <div className="px-4 py-3.5 bg-gradient-to-r from-[#166534] via-[#0f172a] to-[#0c4a6e] border-b border-white/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-lg bg-[#facc15] text-gray-950 flex flex-col items-center justify-center font-extrabold text-[8.5px] leading-[1.05] shrink-0">
                  <span>THSD</span>
                  <span>01</span>
                </span>
                <span className="font-display text-sm font-extrabold text-white truncate">
                  TECH HUB SERVICES DESK 1
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Funga menyu"
                className="w-9 h-9 rounded-lg text-[#facc15] hover:bg-white/10 flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* User Profile & Token Balance */}
            <div className="px-4 py-4 border-b border-white/10 space-y-2.5 bg-[#0f172a]">
              <div>
                <p className="text-sm font-extrabold text-white truncate">
                  {user.fullName}
                </p>
                <p className="text-xs font-mono tabular-nums font-bold text-[#38bdf8] mt-0.5">
                  {user.phone}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleNavClick('tokeni')}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#16a34a]/20 border border-[#22c55e] text-[#4ade80] text-xs font-extrabold font-mono tabular-nums hover:bg-[#16a34a]/30 transition-colors cursor-pointer"
              >
                <Coins className="w-4 h-4 text-[#facc15] shrink-0" />
                <span>Salio: {user.tokens} Tokeni</span>
              </button>
            </div>

            {/* Scrollable Links & All Services List */}
            <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
              {/* MWANZO */}
              <div className="space-y-1">
                <p className="px-2.5 text-[11px] font-extrabold tracking-wider text-[#22c55e] mb-1.5">
                  MWANZO
                </p>
                <button
                  type="button"
                  onClick={() => handleNavClick('huduma')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                    activeTab === 'huduma'
                      ? 'bg-[#0284c7] text-white'
                      : 'text-gray-200 hover:bg-white/10'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4 shrink-0" />
                  <span>Huduma Zote</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('maombi')}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                    activeTab === 'maombi'
                      ? 'bg-[#0284c7] text-white'
                      : 'text-gray-200 hover:bg-white/10'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <ReceiptText className="w-4 h-4 shrink-0" />
                    <span>Maombi Yangu</span>
                  </span>
                  {pendingCount > 0 && (
                    <span className="text-xs font-mono tabular-nums text-[#facc15]">
                      {pendingCount}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenPublishShare();
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold text-[#4ade80] hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Globe className="w-4 h-4 shrink-0" />
                  <span>Chapisha / Shiriki Mfumo</span>
                </button>
              </div>

              {/* HUDUMA ZA NYARAKA & ZANA */}
              <div className="space-y-1">
                <p className="px-2.5 text-[11px] font-extrabold tracking-wider text-[#38bdf8] mb-1.5">
                  HUDUMA ZA NYARAKA
                </p>
                {SERVICE_CATALOG.map((srv) => {
                  const isTinActive =
                    activeTab === 'tin-generator' && srv.id === 'srv-cheti-tin';
                  const isLicenseActive =
                    activeTab === 'license-generator' &&
                    srv.id === 'srv-leseni-biashara';
                  const isNidaActive =
                    activeTab === 'nida-generator' &&
                    srv.id === 'srv-kitambulisho-nida';
                  const isActive =
                    isTinActive ||
                    isLicenseActive ||
                    isNidaActive ||
                    activeServiceId === srv.id;

                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => handleDrawerServiceClick(srv)}
                      className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#0284c7] text-white'
                          : 'text-gray-200 hover:bg-white/10'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <ServiceTileIcon
                          iconKey={srv.iconKey}
                          accentTone={srv.accentTone}
                        />
                        <span className="truncate">{srv.title}</span>
                      </span>
                      {srv.tokenCost === 0 ? (
                        <span className="text-[10px] font-mono font-extrabold text-[#4ade80] shrink-0">
                          BURE
                        </span>
                      ) : srv.tokenCost === 4 ? (
                        <span className="text-[10px] font-mono font-extrabold text-[#facc15] shrink-0">
                          TOKENI 4
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Log Out Button */}
            <div className="p-3.5 border-t border-white/10 bg-[#0f172a]">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onLogout();
                }}
                className="w-full py-2.5 px-4 rounded-xl border border-[#38bdf8]/40 bg-[#0284c7]/15 hover:bg-[#0284c7]/25 text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4 shrink-0" />
                <span>Log Out (Toka Kwenye Akaunti)</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
