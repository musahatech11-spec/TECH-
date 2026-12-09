import { useMemo, useState } from 'react';
import { LogOut, Megaphone, Phone, Search, Share2 } from 'lucide-react';
import { SERVICE_CATALOG } from '../data/store';
import type {
  AnnouncementConfig,
  ServiceCategory,
  ServiceItem,
  ServiceTicket,
  UserAccount,
} from '../types';
import { getTileBorderClass, ServiceTileIcon } from './ServiceTileIcon';

interface ServicesCatalogViewProps {
  user: UserAccount;
  announcement: AnnouncementConfig;
  tickets: ServiceTicket[];
  onSelectService: (service: ServiceItem) => void;
  onGoToTickets: () => void;
  onGoToWallet: () => void;
  onOpenSupport: () => void;
  onOpenPublishShare: () => void;
  onLogout: () => void;
}

const CATEGORIES: ServiceCategory[] = [
  'Zote',
  'Nyaraka',
  'Malipo & QR',
  'Zana & Huduma',
];

export function ServicesCatalogView({
  user,
  announcement,
  tickets,
  onSelectService,
  onGoToTickets,
  onGoToWallet,
  onOpenSupport,
  onOpenPublishShare,
  onLogout,
}: ServicesCatalogViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('Zote');
  const [searchQuery, setSearchQuery] = useState('');

  const userTickets = tickets.filter((t) => t.userId === user.id);
  const activeCount = userTickets.filter(
    (t) => t.status === 'Inasubiri' || t.status === 'Inashughulikiwa'
  ).length;
  const completedCount = userTickets.filter((t) => t.status === 'Imekamilika').length;

  const categoryCounts = useMemo(() => {
    return {
      Zote: SERVICE_CATALOG.length,
      Nyaraka: SERVICE_CATALOG.filter((s) => s.category === 'Nyaraka').length,
      'Malipo & QR': SERVICE_CATALOG.filter((s) => s.category === 'Malipo & QR')
        .length,
      'Zana & Huduma': SERVICE_CATALOG.filter(
        (s) => s.category === 'Zana & Huduma'
      ).length,
    };
  }, []);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICE_CATALOG.filter((srv) => {
      const matchesCat =
        selectedCategory === 'Zote' || srv.category === selectedCategory;
      const matchesQuery =
        !q ||
        srv.title.toLowerCase().includes(q) ||
        srv.summary.toLowerCase().includes(q) ||
        srv.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Top Welcome & Account Strip */}
      <section className="bg-[#fef9c3] border-2 border-[#ca8a04] rounded-2xl p-4 sm:p-5 shadow-[0_8px_20px_rgba(161,98,7,0.16)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-[#ca8a04]/30">
          <div>
            <p className="text-xs font-bold text-[#854d0e]">
              Akaunti ya Mteja ·{' '}
              <span className="font-mono tabular-nums">{user.phone}</span>
            </p>
            <h1 className="text-lg sm:text-2xl font-extrabold text-gray-950 mt-0.5">
              Karibu, {user.fullName}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenPublishShare}
              className="px-3.5 py-2 rounded-xl bg-[#16a34a] text-white text-xs font-extrabold flex items-center gap-1.5 hover:bg-[#15803d] transition-colors cursor-pointer whitespace-nowrap shadow-xs"
            >
              <Share2 className="w-3.5 h-3.5 shrink-0" />
              <span>Chapisha / Shiriki Mfumo</span>
            </button>
            <button
              type="button"
              onClick={onGoToWallet}
              className="px-3.5 py-2 rounded-xl bg-gray-900 text-[#fef08a] text-xs font-extrabold hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              Ongeza Tokeni
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="px-3 py-2 rounded-xl border border-[#ca8a04] bg-[#fde047] hover:bg-[#facc15] text-xs font-extrabold text-gray-900 flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Ondoka</span>
            </button>
          </div>
        </div>

        {/* 4-column summary metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-3.5">
          <div>
            <p className="text-xs font-bold text-gray-700">Salio la Tokeni</p>
            <p className="text-lg sm:text-xl font-extrabold font-mono tabular-nums text-gray-950 mt-0.5">
              {user.tokens} TKN
            </p>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-700">Maombi Yanayoendelea</p>
            <button
              type="button"
              onClick={onGoToTickets}
              className="text-lg sm:text-xl font-extrabold font-mono tabular-nums text-[#0284c7] hover:underline mt-0.5 cursor-pointer"
            >
              {activeCount}
            </button>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-700">Huduma Zilizokamilika</p>
            <p className="text-lg sm:text-xl font-extrabold font-mono tabular-nums text-[#16a34a] mt-0.5">
              {completedCount}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-700">Namba ya Msaidizi</p>
            <p className="text-sm sm:text-base font-extrabold font-mono tabular-nums text-gray-950 mt-1">
              {announcement.adminPhone}
            </p>
          </div>
        </div>
      </section>

      {/* Live Announcement Banner */}
      <section className="bg-[#fef9c3] border border-[#ca8a04] rounded-xl px-4 py-3 flex items-start gap-3">
        <Megaphone className="w-4 h-4 text-[#854d0e] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm font-semibold text-gray-900 leading-relaxed">
          <span className="font-extrabold text-[#854d0e] mr-1.5">
            {announcement.title}:
          </span>
          {announcement.message}
        </p>
      </section>

      {/* Huduma Zetu Section (Screenshot Layout) */}
      <section className="space-y-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight">
            Huduma zetu
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-gray-900 mt-1">
            Jaza taarifa za hati yako, kisha tumia Tokeni 2 kufungua na kupakua papo hapo.
          </p>
        </div>

        {/* Category Filter Bar with Counts */}
        <div
          role="tablist"
          aria-label="Makundi ya huduma"
          className="flex items-center gap-1.5 overflow-x-auto bg-[#fef9c3] border border-[#ca8a04] p-1.5 rounded-2xl"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                  active
                    ? 'bg-gray-950 text-[#facc15] shadow-xs'
                    : 'text-gray-900 hover:bg-[#fde047]'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`font-mono tabular-nums text-xs ${
                    active ? 'text-[#fef08a]' : 'text-[#854d0e]'
                  }`}
                >
                  {categoryCounts[cat]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-gray-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tafuta huduma..."
            aria-label="Tafuta huduma"
            className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-[#ca8a04] bg-[#fef9c3] text-sm font-semibold text-gray-950 placeholder:text-gray-700 focus:outline-none focus:bg-white focus:border-gray-950"
          />
        </div>

        {/* Compact 4-Column Service Tile Grid */}
        {filteredServices.length === 0 ? (
          <div className="bg-[#fef9c3] border-2 border-[#ca8a04] rounded-2xl p-8 text-center space-y-3">
            <p className="text-base font-extrabold text-gray-950">
              Hakuna huduma iliyopatikana kwa utafutaji huu.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Zote');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-gray-900 text-[#fef08a] text-xs font-extrabold cursor-pointer"
            >
              Onyesha Huduma Zote
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2 sm:gap-3">
            {filteredServices.map((srv) => (
              <button
                key={srv.id}
                type="button"
                onClick={() => onSelectService(srv)}
                className={`group bg-white rounded-xl border-2 ${getTileBorderClass(
                  srv.accentTone
                )} overflow-hidden flex flex-col justify-between text-center shadow-[0_3px_10px_rgba(161,98,7,0.14)] hover:shadow-[0_6px_16px_rgba(17,24,39,0.16)] active:scale-[0.98] transition-all cursor-pointer min-h-[100px] sm:min-h-[112px]`}
              >
                <div className="tz-card-bar shrink-0" aria-hidden="true" />
                <div className="p-2 sm:p-2.5 flex-1 flex flex-col justify-between w-full">
                  <div className="flex items-center justify-between gap-1 w-full">
                    <ServiceTileIcon
                      iconKey={srv.iconKey}
                      accentTone={srv.accentTone}
                    />
                    <span
                      className={`text-[11px] sm:text-xs font-extrabold font-mono tabular-nums shrink-0 ${
                        srv.tokenCost === 0 ? 'text-[#16a34a]' : 'text-gray-900'
                      }`}
                    >
                      {srv.tokenCost === 0 ? 'Bure' : `${srv.tokenCost}T`}
                    </span>
                  </div>

                  <span className="mt-2 text-[11px] sm:text-xs font-extrabold text-gray-950 leading-tight line-clamp-2 text-center w-full">
                    {srv.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Bottom Msaidizi Contact Card (from screenshot) */}
      <section className="bg-[#fef9c3] border-2 border-[#ca8a04] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_6px_16px_rgba(161,98,7,0.14)]">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#facc15] border border-[#ca8a04] text-gray-950 flex items-center justify-center shrink-0">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm sm:text-base font-extrabold text-gray-950">
              Namba ya Msaidizi:{' '}
              <span className="font-mono tabular-nums text-[#854d0e]">
                {announcement.adminPhone}
              </span>
            </p>
            <p className="text-xs sm:text-sm font-medium text-gray-800 mt-0.5">
              Piga simu au tuma ujumbe WhatsApp kwa msaada wa haraka.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenSupport}
          className="px-4 py-2.5 rounded-xl bg-gray-900 text-[#fef08a] text-xs font-extrabold hover:bg-gray-800 transition-colors cursor-pointer shrink-0 whitespace-nowrap self-start sm:self-auto"
        >
          Wasiliana WhatsApp
        </button>
      </section>
    </div>
  );
}
