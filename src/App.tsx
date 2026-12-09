import { useEffect, useMemo, useState } from 'react';
import { AuthView } from './components/AuthView';
import { MyTicketsView } from './components/MyTicketsView';
import { Navbar, type ActiveTab } from './components/Navbar';
import { ServiceRequestModal } from './components/ServiceRequestModal';
import { ServicesCatalogView } from './components/ServicesCatalogView';
import { SupportModal } from './components/SupportModal';
import { BusinessLicenseGenerator } from './components/BusinessLicenseGenerator';
import type { BusinessLicenseData } from './components/BusinessLicenseSheet';
import { NidaCardGenerator } from './components/NidaCardGenerator';
import { formatNinDisplay, type NidaCardData } from './components/NidaCardSheet';
import { PublishShareModal } from './components/PublishShareModal';
import { TinCertificateGenerator } from './components/TinCertificateGenerator';
import type { TinCertificateData } from './components/TinCertificateSheet';
import { TokenWalletView } from './components/TokenWalletView';
import { loadDeskState, normalizeTzPhone, saveDeskState } from './data/store';
import type {
  DeskState,
  ServiceItem,
  ServiceTicket,
  TokenPackage,
  TokenTransaction,
  TopUpRequest,
  UserAccount,
} from './types';

export default function App() {
  const [state, setState] = useState<DeskState>(() => loadDeskState());
  const [activeTab, setActiveTab] = useState<ActiveTab>('huduma');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [supportOpen, setSupportOpen] = useState(false);
  const [publishShareOpen, setPublishShareOpen] = useState(false);
  const [supportTopic, setSupportTopic] = useState<string | undefined>(undefined);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    saveDeskState(state);
  }, [state]);

  const currentUser = useMemo(
    () => state.users.find((u) => u.id === state.currentUserId) ?? null,
    [state.users, state.currentUserId]
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleLogin = (phoneInput: string, password: string): string | null => {
    const normalizedPhone = normalizeTzPhone(phoneInput);
    const matched = state.users.find(
      (u) => normalizeTzPhone(u.phone) === normalizedPhone && u.password === password
    );
    if (!matched) {
      return 'Namba ya simu au neno la siri si sahihi.';
    }
    setState((prev) => ({ ...prev, currentUserId: matched.id }));
    setActiveTab('huduma');
    return null;
  };

  const handleRegister = (
    phoneInput: string,
    password: string
  ): string | null => {
    const normalizedPhone = normalizeTzPhone(phoneInput);
    if (normalizedPhone.length < 9) {
      return 'Tafadhali weka namba sahihi ya simu (mfano 0712345678).';
    }

    const duplicate = state.users.find(
      (u) => normalizeTzPhone(u.phone) === normalizedPhone
    );
    if (duplicate) {
      return 'Namba hii ya simu tayari imesajiliwa. Tafadhali ingia.';
    }

    const newUserId = `user-${Date.now()}`;
    const newUser: UserAccount = {
      id: newUserId,
      fullName: `Mteja ${normalizedPhone}`,
      phone: normalizedPhone,
      password,
      tokens: 10,
      createdAt: new Date().toISOString(),
    };

    const bonusTx: TokenTransaction = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: newUserId,
      type: 'Ongezeko',
      amount: 10,
      description: 'Bonasi ya mteja mpya wa TECH HUB SERVICES DESK 1',
      createdAt: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      users: [...prev.users, newUser],
      transactions: [bonusTx, ...prev.transactions],
      currentUserId: newUserId,
    }));
    setActiveTab('huduma');
    showToast('Karibu! Akaunti imefunguliwa na umepewa Tokeni 10 za kuanzia.');
    return null;
  };

  const handleLogout = () => {
    setState((prev) => ({ ...prev, currentUserId: null }));
    setActiveTab('huduma');
  };

  const handleSubmitServiceRequest = ({
    service,
    deviceOrSubject,
    details,
    urgency,
    paymentMethod,
  }: {
    service: ServiceItem;
    deviceOrSubject: string;
    details: string;
    urgency: 'Kawaida' | 'Haraka';
    paymentMethod: 'Tokeni' | 'M-Pesa / Simu';
  }): string | null => {
    if (!currentUser) return 'Tafadhali ingia kwenye akaunti yako kwanza.';

    const totalCost = service.tokenCost + (urgency === 'Haraka' ? 1 : 0);
    if (totalCost > 0 && paymentMethod === 'Tokeni' && currentUser.tokens < totalCost) {
      return 'Salio lako la tokeni halitoshi.';
    }

    const now = new Date().toISOString();
    const ticketId = `TH-${Math.floor(1050 + Math.random() * 8900)}`;

    const newTicket: ServiceTicket = {
      id: ticketId,
      userId: currentUser.id,
      userName: currentUser.fullName,
      userPhone: currentUser.phone,
      serviceId: service.id,
      serviceTitle: service.title,
      deviceOrSubject,
      details,
      urgency,
      tokenCost: totalCost,
      paymentMethod,
      status: 'Inasubiri',
      adminNote:
        totalCost === 0
          ? 'Ombi la huduma ya bure limepokelewa.'
          : paymentMethod === 'M-Pesa / Simu'
          ? 'Ombi limepokelewa. Tafadhali kamilisha malipo kwa Lipa Namba 5588991.'
          : 'Ombi limepokelewa na lipo kwenye foleni ya mtaalamu.',
      createdAt: now,
      updatedAt: now,
    };

    setState((prev) => {
      const shouldDeduct = totalCost > 0 && paymentMethod === 'Tokeni';
      const updatedUsers = shouldDeduct
        ? prev.users.map((u) =>
            u.id === currentUser.id ? { ...u, tokens: u.tokens - totalCost } : u
          )
        : prev.users;

      const nextTransactions = shouldDeduct
        ? [
            {
              id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
              userId: currentUser.id,
              type: 'Matumizi' as const,
              amount: totalCost,
              description: `Ombi ${ticketId} · ${service.title}`,
              createdAt: now,
            },
            ...prev.transactions,
          ]
        : prev.transactions;

      return {
        ...prev,
        users: updatedUsers,
        tickets: [newTicket, ...prev.tickets],
        transactions: nextTransactions,
      };
    });

    setSelectedService(null);
    setActiveTab('maombi');
    showToast(`Ombi ${ticketId} limetumwa kikamilifu!`);
    return null;
  };

  const handleRequestTopUp = ({
    pkg,
    network,
    referenceCode,
  }: {
    pkg: TokenPackage;
    network: TopUpRequest['network'];
    referenceCode: string;
  }): string | null => {
    if (!currentUser) return 'Hujaingia kwenye akaunti.';

    const dup = state.topUps.find(
      (t) => t.referenceCode.toUpperCase() === referenceCode.toUpperCase()
    );
    if (dup) {
      return 'Namba hii ya muamala tayari imeshatumika kwenye ombi jingine.';
    }

    const newTopUp: TopUpRequest = {
      id: `TOP-${Math.floor(300 + Math.random() * 699)}`,
      userId: currentUser.id,
      userName: currentUser.fullName,
      userPhone: currentUser.phone,
      packageName: pkg.name,
      tokens: pkg.tokens,
      amountTzs: pkg.priceTzs,
      network,
      referenceCode,
      status: 'Inasubiri',
      createdAt: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      topUps: [newTopUp, ...prev.topUps],
    }));
    return null;
  };

  const userTickets = useMemo(() => {
    if (!currentUser) return [];
    return state.tickets.filter((t) => t.userId === currentUser.id);
  }, [state.tickets, currentUser]);

  const userTopUps = useMemo(() => {
    if (!currentUser) return [];
    return state.topUps.filter((t) => t.userId === currentUser.id);
  }, [state.topUps, currentUser]);

  const userTransactions = useMemo(() => {
    if (!currentUser) return [];
    return state.transactions.filter((t) => t.userId === currentUser.id);
  }, [state.transactions, currentUser]);

  const activeTicketsCount = userTickets.filter(
    (t) => t.status === 'Inasubiri' || t.status === 'Inashughulikiwa'
  ).length;

  const handleOpenService = (srv: ServiceItem) => {
    if (srv.id === 'srv-cheti-tin') {
      setSelectedService(null);
      setActiveTab('tin-generator');
      return;
    }
    if (srv.id === 'srv-leseni-biashara') {
      setSelectedService(null);
      setActiveTab('license-generator');
      return;
    }
    if (srv.id === 'srv-kitambulisho-nida') {
      setSelectedService(null);
      setActiveTab('nida-generator');
      return;
    }
    setSelectedService(srv);
  };

  const handleUnlockTinCertificate = (data: TinCertificateData): string | null => {
    if (!currentUser) return 'Tafadhali ingia kwenye akaunti kwanza.';
    if (currentUser.tokens < 2) {
      return `Salio lako la tokeni (${currentUser.tokens} TKN) halitoshi. Unahitaji Tokeni 2 kufungua Cheti cha TIN.`;
    }

    const now = new Date().toISOString();
    const ticketId = `TH-${Math.floor(1050 + Math.random() * 8900)}`;

    const completedTicket: ServiceTicket = {
      id: ticketId,
      userId: currentUser.id,
      userName: currentUser.fullName,
      userPhone: currentUser.phone,
      serviceId: 'srv-cheti-tin',
      serviceTitle: 'Cheti cha TIN',
      deviceOrSubject: `${data.taxpayerName} · TIN ${data.tinNumber}`,
      details: `${data.taxOffice} · ${data.physicalLocation}, ${data.streetArea}`,
      urgency: 'Kawaida',
      tokenCost: 2,
      paymentMethod: 'Tokeni',
      status: 'Imekamilika',
      adminNote: `Cheti cha TIN (${data.tinNumber}) kimefunguliwa na kuwa tayari kwa uchapishaji.`,
      createdAt: now,
      updatedAt: now,
    };

    const tx: TokenTransaction = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: currentUser.id,
      type: 'Matumizi',
      amount: 2,
      description: `Cheti cha TIN (${data.tinNumber}) · ${ticketId}`,
      createdAt: now,
    };

    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === currentUser.id ? { ...u, tokens: u.tokens - 2 } : u
      ),
      tickets: [completedTicket, ...prev.tickets],
      transactions: [tx, ...prev.transactions],
    }));

    showToast('Cheti cha TIN kimefunguliwa! Tumia kitufe cha Chapisha / PDF.');
    return null;
  };

  const handleUnlockBusinessLicense = (data: BusinessLicenseData): string | null => {
    if (!currentUser) return 'Tafadhali ingia kwenye akaunti kwanza.';
    if (currentUser.tokens < 2) {
      return `Salio lako la tokeni (${currentUser.tokens} TKN) halitoshi. Unahitaji Tokeni 2 kufungua Leseni ya Biashara.`;
    }

    const now = new Date().toISOString();
    const ticketId = `TH-${Math.floor(1050 + Math.random() * 8900)}`;

    const completedTicket: ServiceTicket = {
      id: ticketId,
      userId: currentUser.id,
      userName: currentUser.fullName,
      userPhone: currentUser.phone,
      serviceId: 'srv-leseni-biashara',
      serviceTitle: 'Leseni ya Biashara',
      deviceOrSubject: `${data.businessOf} · ${data.blNumber}`,
      details: `${data.issuingOffice} · ${data.region}, ${data.ward}, ${data.street}`,
      urgency: 'Kawaida',
      tokenCost: 2,
      paymentMethod: 'Tokeni',
      status: 'Imekamilika',
      adminNote: `Leseni ya Biashara (${data.blNumber}) imefunguliwa na kuwa tayari kwa uchapishaji.`,
      createdAt: now,
      updatedAt: now,
    };

    const tx: TokenTransaction = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: currentUser.id,
      type: 'Matumizi',
      amount: 2,
      description: `Leseni ya Biashara (${data.blNumber}) · ${ticketId}`,
      createdAt: now,
    };

    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === currentUser.id ? { ...u, tokens: u.tokens - 2 } : u
      ),
      tickets: [completedTicket, ...prev.tickets],
      transactions: [tx, ...prev.transactions],
    }));

    showToast('Leseni ya Biashara imefunguliwa! Tumia kitufe cha Print / Save as PDF.');
    return null;
  };

  const handleUnlockNida = (data: NidaCardData): string | null => {
    if (!currentUser) return 'Tafadhali ingia kwenye akaunti kwanza.';
    if (currentUser.tokens < 2) {
      return `Salio lako la tokeni (${currentUser.tokens} TKN) halitoshi. Unahitaji Tokeni 2 kufungua Kitambulisho cha NIDA.`;
    }

    const now = new Date().toISOString();
    const ticketId = `TH-${Math.floor(1050 + Math.random() * 8900)}`;
    const ninFormatted = formatNinDisplay(data.nin);
    const fullName = [data.firstName, data.middleName, data.surname]
      .map((s) => s.trim())
      .filter(Boolean)
      .join(' ');

    const completedTicket: ServiceTicket = {
      id: ticketId,
      userId: currentUser.id,
      userName: currentUser.fullName,
      userPhone: currentUser.phone,
      serviceId: 'srv-kitambulisho-nida',
      serviceTitle: 'Kitambulisho cha NIDA',
      deviceOrSubject: `${fullName} · ${ninFormatted}`,
      details: `Jinsia: ${data.sex} · Kuzaliwa: ${data.dateOfBirth} · Mwisho: ${data.dateOfExpiry}`,
      urgency: 'Kawaida',
      tokenCost: 2,
      paymentMethod: 'Tokeni',
      status: 'Imekamilika',
      adminNote: `Kitambulisho cha NIDA (${ninFormatted}) kimefunguliwa (Mbele & Nyuma).`,
      createdAt: now,
      updatedAt: now,
    };

    const tx: TokenTransaction = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: currentUser.id,
      type: 'Matumizi',
      amount: 2,
      description: `Kitambulisho cha NIDA (${ninFormatted}) · ${ticketId}`,
      createdAt: now,
    };

    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === currentUser.id ? { ...u, tokens: u.tokens - 2 } : u
      ),
      tickets: [completedTicket, ...prev.tickets],
      transactions: [tx, ...prev.transactions],
    }));

    showToast('Kitambulisho cha NIDA kimefunguliwa! Pakua PNG au Print / Save PDF.');
    return null;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        user={currentUser}
        activeTab={activeTab}
        activeServiceId={selectedService?.id ?? null}
        onSelectTab={setActiveTab}
        onSelectServiceFromDrawer={handleOpenService}
        onOpenSupport={() => {
          setSupportTopic(undefined);
          setSupportOpen(true);
        }}
        onOpenPublishShare={() => setPublishShareOpen(true)}
        onLogout={handleLogout}
        pendingCount={activeTicketsCount}
      />

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-gray-900 text-[#fef08a] border-2 border-[#facc15] rounded-xl px-4 py-3 text-xs sm:text-sm font-bold shadow-xl"
        >
          {toastMessage}
        </div>
      )}

      <div className="flex-1">
        {!currentUser ? (
          <AuthView
            announcement={state.announcement}
            onLogin={handleLogin}
            onRegister={handleRegister}
            onOpenSupport={() => {
              setSupportTopic(undefined);
              setSupportOpen(true);
            }}
          />
        ) : (
          <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
            {activeTab === 'huduma' && (
              <ServicesCatalogView
                user={currentUser}
                announcement={state.announcement}
                tickets={state.tickets}
                onSelectService={handleOpenService}
                onGoToTickets={() => setActiveTab('maombi')}
                onGoToWallet={() => setActiveTab('tokeni')}
                onOpenSupport={() => {
                  setSupportTopic(undefined);
                  setSupportOpen(true);
                }}
                onOpenPublishShare={() => setPublishShareOpen(true)}
                onLogout={handleLogout}
              />
            )}

            {activeTab === 'tin-generator' && (
              <TinCertificateGenerator
                user={currentUser}
                onBack={() => setActiveTab('huduma')}
                onUnlockCertificate={handleUnlockTinCertificate}
                onGoToWallet={() => setActiveTab('tokeni')}
              />
            )}

            {activeTab === 'license-generator' && (
              <BusinessLicenseGenerator
                user={currentUser}
                onBack={() => setActiveTab('huduma')}
                onUnlockLicense={handleUnlockBusinessLicense}
                onGoToWallet={() => setActiveTab('tokeni')}
              />
            )}

            {activeTab === 'nida-generator' && (
              <NidaCardGenerator
                user={currentUser}
                onBack={() => setActiveTab('huduma')}
                onUnlockNida={handleUnlockNida}
                onGoToWallet={() => setActiveTab('tokeni')}
              />
            )}

            {activeTab === 'maombi' && (
              <MyTicketsView
                tickets={userTickets}
                onBrowseServices={() => setActiveTab('huduma')}
                onContactTicketSupport={(ticket) => {
                  setSupportTopic(
                    `Habari TECH HUB SERVICES DESK 1, naulizia ombi langu ${ticket.id} (${ticket.serviceTitle} - ${ticket.deviceOrSubject}).`
                  );
                  setSupportOpen(true);
                }}
              />
            )}

            {activeTab === 'tokeni' && (
              <TokenWalletView
                user={currentUser}
                topUps={userTopUps}
                transactions={userTransactions}
                onRequestTopUp={handleRequestTopUp}
              />
            )}
          </main>
        )}
      </div>

      <footer className="border-t border-[#ca8a04]/40 bg-[#eab308]/40 py-4 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-bold text-gray-900">
          <span>TECH HUB SERVICES DESK 1 · Tanzania</span>
          <div className="flex items-center gap-4">
            <span className="font-mono tabular-nums">
              {state.announcement.adminPhone}
            </span>
            <button
              type="button"
              onClick={() => {
                setSupportTopic(undefined);
                setSupportOpen(true);
              }}
              className="underline hover:text-gray-950 cursor-pointer"
            >
              Msaada wa WhatsApp
            </button>
          </div>
        </div>
      </footer>

      {currentUser && (
        <ServiceRequestModal
          service={selectedService}
          user={currentUser}
          onClose={() => setSelectedService(null)}
          onSubmit={handleSubmitServiceRequest}
          onGoToWallet={() => setActiveTab('tokeni')}
        />
      )}

      <SupportModal
        key={supportTopic ?? 'default'}
        isOpen={supportOpen}
        onClose={() => setSupportOpen(false)}
        announcement={state.announcement}
        prefilledTopic={supportTopic}
      />

      <PublishShareModal
        isOpen={publishShareOpen}
        onClose={() => setPublishShareOpen(false)}
      />
    </div>
  );
}
