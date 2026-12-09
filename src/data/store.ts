import type {
  AnnouncementConfig,
  DeskState,
  ServiceItem,
  TokenPackage,
  UserAccount,
} from '../types';

export const STORAGE_KEY = 'tech_hub_services_desk_1_state_v4';

export function normalizeTzPhone(raw: string): string {
  const digits = raw.replace(/[^\d+]/g, '').trim();
  if (digits.startsWith('+255')) return `0${digits.slice(4)}`;
  if (digits.startsWith('255') && digits.length >= 12) return `0${digits.slice(3)}`;
  return digits;
}

export const SERVICE_CATALOG: ServiceItem[] = [
  {
    id: 'srv-leseni-biashara',
    title: 'Leseni ya Biashara',
    category: 'Nyaraka',
    summary:
      'Maandalizi na upakuaji wa hati ya Leseni ya Biashara iliyopangwa vizuri kwa matumizi ya ofisi au ukaguzi.',
    tokenCost: 2,
    tzsEquivalent: 1000,
    turnaround: 'Papo hapo – Dakika 15',
    requirements: ['Jina la biashara', 'Namba ya TIN au NIDA', 'Anuani ya biashara'],
    iconKey: 'license',
    accentTone: 'blue',
  },
  {
    id: 'srv-cheti-tin',
    title: 'Cheti cha TIN',
    category: 'Nyaraka',
    summary:
      'Ujazaji na upatikanaji wa cheti cha namba ya mlipakodi (TRA TIN) kwa mtu binafsi au biashara.',
    tokenCost: 2,
    tzsEquivalent: 1000,
    turnaround: 'Papo hapo – Dakika 20',
    requirements: ['Jina kamili', 'Namba ya NIDA', 'Namba ya simu iliyosajiliwa'],
    iconKey: 'tin',
    accentTone: 'green',
  },
  {
    id: 'srv-cheti-kuzaliwa',
    title: 'Cheti cha Kuzaliwa',
    category: 'Nyaraka',
    summary:
      'Usaidizi wa maandalizi, uhakiki na upakuaji wa taarifa za Cheti cha Kuzaliwa (RITA).',
    tokenCost: 2,
    tzsEquivalent: 1000,
    turnaround: 'Papo hapo – Dakika 20',
    requirements: ['Jina kamili la mhusika', 'Tarehe na mahali pa kuzaliwa', 'Majina ya wazazi'],
    iconKey: 'birth',
    accentTone: 'amber',
  },
  {
    id: 'srv-cheti-brela',
    title: 'Cheti cha BRELA',
    category: 'Nyaraka',
    summary:
      'Usajili na upakuaji wa cheti cha jina la biashara au kampuni kupitia mfumo wa BRELA ORS.',
    tokenCost: 2,
    tzsEquivalent: 1000,
    turnaround: 'Dakika 15 – Dakika 45',
    requirements: ['Majina ya biashara', 'Namba ya NIDA ya mmiliki', 'Maelezo ya shughuli'],
    iconKey: 'brela',
    accentTone: 'dark',
  },
  {
    id: 'srv-kitambulisho-nida',
    title: 'Kitambulisho cha NIDA',
    category: 'Nyaraka',
    summary:
      'Upakuaji na uchapishaji wa nakala ya Kitambulisho cha Taifa (NIDA) chenye ubora wa juu.',
    tokenCost: 2,
    tzsEquivalent: 1000,
    turnaround: 'Papo hapo – Dakika 15',
    requirements: ['Namba ya NIDA (tarakimu 20)', 'Majina kamili', 'Tarehe ya kuzaliwa'],
    iconKey: 'nida',
    accentTone: 'blue',
  },
  {
    id: 'srv-kadi-mpiga-kura',
    title: 'Kadi ya Mpiga Kura',
    category: 'Nyaraka',
    summary:
      'Urekebishaji wa nakala na maandalizi ya taarifa za Kadi ya Mpiga Kura kwa uchapishaji safi.',
    tokenCost: 2,
    tzsEquivalent: 1000,
    turnaround: 'Papo hapo – Dakika 15',
    requirements: ['Namba ya kadi', 'Majina kamili', 'Kituo / Mkoa'],
    iconKey: 'voter',
    accentTone: 'green',
  },
  {
    id: 'srv-lipa-qr',
    title: 'Lipa QR (Benki)',
    category: 'Malipo & QR',
    summary:
      'Utengenezaji wa kadi na msimbo wa Lipa QR wa benki au mitandao ya simu tayari kwa wateja wako.',
    tokenCost: 2,
    tzsEquivalent: 1000,
    turnaround: 'Papo hapo – Dakika 10',
    requirements: ['Jina la mfanyabiashara', 'Lipa Namba / Akaunti ya Benki', 'Jina la Benki/Mtandao'],
    iconKey: 'qr',
    accentTone: 'blue',
  },
  {
    id: 'srv-stika-malipo',
    title: 'Stika za Malipo',
    category: 'Malipo & QR',
    summary:
      'Usanifu wa stika za malipo za M-Pesa, Mixx by Yas, Airtel Money na HaloPesa kwa duka lako.',
    tokenCost: 2,
    tzsEquivalent: 1000,
    turnaround: 'Dakika 15 – Dakika 30',
    requirements: ['Jina la duka/biashara', 'Namba za Lipa za mitandao husika'],
    iconKey: 'sticker',
    accentTone: 'amber',
  },
  {
    id: 'srv-table-talker',
    title: 'Lipa Table Talker',
    category: 'Malipo & QR',
    summary:
      'Bango dogo la mezani (Table Talker) lenye QR na Lipa Namba kwa migahawa, maduka na ofisi.',
    tokenCost: 2,
    tzsEquivalent: 1000,
    turnaround: 'Dakika 15 – Dakika 30',
    requirements: ['Jina la biashara', 'Lipa Namba na mtandao', 'Nembo (kama ipo)'],
    iconKey: 'table-talker',
    accentTone: 'dark',
  },
  {
    id: 'srv-ondoa-bg',
    title: 'Ondoa Background',
    category: 'Zana & Huduma',
    summary:
      'Huduma ya bure ya kuondoa mandhari ya nyuma (background) kwenye picha ya pasipoti au bidhaa.',
    tokenCost: 0,
    tzsEquivalent: 0,
    turnaround: 'Papo hapo',
    requirements: ['Maelezo ya picha', 'Rangi ya nyuma unayotaka (nyeupe/bluu/transparent)'],
    iconKey: 'bg-remove',
    accentTone: 'green',
  },
  {
    id: 'srv-picha-pdf',
    title: 'Picha Kuwa PDF',
    category: 'Zana & Huduma',
    summary:
      'Kuchanganya picha au kurasa za nyaraka kuwa faili moja la PDF lililopangwa vizuri kwa barua pepe au mifumo.',
    tokenCost: 2,
    tzsEquivalent: 1000,
    turnaround: 'Papo hapo – Dakika 10',
    requirements: ['Idadi ya kurasa', 'Jina la faili la PDF unalopendelea'],
    iconKey: 'pdf',
    accentTone: 'blue',
  },
  {
    id: 'srv-postcode-nida',
    title: 'Post Code & NIDA',
    category: 'Zana & Huduma',
    summary:
      'Kupata msimbo sahihi wa posta (Post Code) wa kata/mtaa wako pamoja na maelezo ya uhakiki wa NIDA.',
    tokenCost: 2,
    tzsEquivalent: 1000,
    turnaround: 'Papo hapo – Dakika 10',
    requirements: ['Mkoa, Wilaya na Kata', 'Namba ya NIDA (hiari)'],
    iconKey: 'postcode',
    accentTone: 'blue',
  },
  {
    id: 'srv-tafuta-nida',
    title: 'Tafuta NIDA kwa Simu',
    category: 'Zana & Huduma',
    summary:
      'Msaada wa kutafuta namba ya NIDA kwa kutumia namba ya simu iliyosajiliwa au taarifa za usajili.',
    tokenCost: 4,
    tzsEquivalent: 2000,
    turnaround: 'Dakika 15 – Dakika 45',
    requirements: ['Namba ya simu iliyosajiliwa NIDA', 'Majina matatu kamili', 'Tarehe ya kuzaliwa'],
    iconKey: 'phone-nida',
    accentTone: 'amber',
  },
];

export const TOKEN_PACKAGES: TokenPackage[] = [
  {
    id: 'pkg-starter',
    name: 'Kifurushi cha Kuanzia',
    tokens: 10,
    priceTzs: 5000,
    description: 'Kinafaa kwa huduma 5 za haraka za nyaraka au malipo ya QR.',
  },
  {
    id: 'pkg-pro',
    name: 'Kifurushi cha Kazi',
    tokens: 30,
    priceTzs: 14000,
    description: 'Chaguo bora kwa wateja wa mara kwa mara — punguzo la TZS 1,000.',
  },
  {
    id: 'pkg-business',
    name: 'Kifurushi cha Biashara',
    tokens: 100,
    priceTzs: 45000,
    description: 'Kwa wakala na ofisi zinazohitaji nyaraka na stika nyingi.',
  },
];

const DEFAULT_ANNOUNCEMENT: AnnouncementConfig = {
  title: 'TANGAZO KWA WATEJA',
  message:
    'WAKUU UKIPATA CHAGAMOTO KWENYE KUFANYA MALIPO NICHEKI KWA 0611742256',
  adminPhone: '0611742256',
  adminWhatsapp: '255611742256',
  updatedAt: '2026-12-08T08:30:00.000Z',
};

const SEED_USERS: UserAccount[] = [
  {
    id: 'user-customer-1',
    fullName: 'Amina Hassan Mwinyi',
    phone: '0712345678',
    password: '123456',
    tokens: 10,
    createdAt: '2026-12-01T09:00:00.000Z',
  },
];

export const INITIAL_STATE: DeskState = {
  users: SEED_USERS,
  currentUserId: null,
  tickets: [
    {
      id: 'TH-1041',
      userId: 'user-customer-1',
      userName: 'Amina Hassan Mwinyi',
      userPhone: '0712345678',
      serviceId: 'srv-cheti-brela',
      serviceTitle: 'Cheti cha BRELA',
      deviceOrSubject: 'Mwanga Fresh Supplies',
      details: 'Naomba nakala ya cheti cha usajili wa jina la biashara BRELA.',
      urgency: 'Kawaida',
      tokenCost: 2,
      paymentMethod: 'Tokeni',
      status: 'Inashughulikiwa',
      adminNote: 'Mtaalamu anakagua taarifa kwenye mfumo wa ORS.',
      createdAt: '2026-12-07T14:20:00.000Z',
      updatedAt: '2026-12-08T09:15:00.000Z',
    },
    {
      id: 'TH-1038',
      userId: 'user-customer-1',
      userName: 'Amina Hassan Mwinyi',
      userPhone: '0712345678',
      serviceId: 'srv-lipa-qr',
      serviceTitle: 'Lipa QR (Benki)',
      deviceOrSubject: 'CRDB Lipa Namba 5588991',
      details: 'Tafadhali nitengenezee kadi ya Lipa QR yenye nembo ya duka langu.',
      urgency: 'Kawaida',
      tokenCost: 2,
      paymentMethod: 'Tokeni',
      status: 'Imekamilika',
      adminNote: 'Kadi ya QR yenye ubora wa uchapishaji imetumwa WhatsApp.',
      createdAt: '2026-12-05T10:05:00.000Z',
      updatedAt: '2026-12-05T16:40:00.000Z',
    },
  ],
  topUps: [
    {
      id: 'TOP-209',
      userId: 'user-customer-1',
      userName: 'Amina Hassan Mwinyi',
      userPhone: '0712345678',
      packageName: 'Kifurushi cha Kazi',
      tokens: 30,
      amountTzs: 14000,
      network: 'M-Pesa',
      referenceCode: 'BKL94X281T',
      status: 'Inasubiri',
      createdAt: '2026-12-08T10:05:00.000Z',
    },
  ],
  transactions: [
    {
      id: 'TX-901',
      userId: 'user-customer-1',
      type: 'Ongezeko',
      amount: 14,
      description: 'Salio la awali la akaunti ya mteja',
      createdAt: '2026-12-01T09:00:00.000Z',
    },
    {
      id: 'TX-902',
      userId: 'user-customer-1',
      type: 'Matumizi',
      amount: 2,
      description: 'Ombi TH-1038 · Lipa QR (Benki)',
      createdAt: '2026-12-05T10:05:00.000Z',
    },
    {
      id: 'TX-903',
      userId: 'user-customer-1',
      type: 'Matumizi',
      amount: 2,
      description: 'Ombi TH-1041 · Cheti cha BRELA',
      createdAt: '2026-12-07T14:20:00.000Z',
    },
  ],
  announcement: DEFAULT_ANNOUNCEMENT,
};

export function loadDeskState(): DeskState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<DeskState>;
    if (!parsed || !Array.isArray(parsed.users) || !parsed.announcement) {
      return INITIAL_STATE;
    }
    return {
      users: parsed.users,
      currentUserId: parsed.currentUserId ?? null,
      tickets: Array.isArray(parsed.tickets) ? parsed.tickets : INITIAL_STATE.tickets,
      topUps: Array.isArray(parsed.topUps) ? parsed.topUps : INITIAL_STATE.topUps,
      transactions: Array.isArray(parsed.transactions)
        ? parsed.transactions
        : INITIAL_STATE.transactions,
      announcement: parsed.announcement,
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function saveDeskState(state: DeskState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function formatSwDate(iso: string): string {
  try {
    const date = new Date(iso);
    return date.toLocaleDateString('sw-TZ', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return iso.slice(0, 10);
  }
}

export function formatTzs(amount: number): string {
  return `TZS ${amount.toLocaleString('en-US')}`;
}
