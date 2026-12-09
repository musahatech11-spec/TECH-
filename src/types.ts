export interface UserAccount {
  id: string;
  fullName: string;
  phone: string;
  password: string;
  tokens: number;
  createdAt: string;
}

export type ServiceCategory =
  | 'Zote'
  | 'Nyaraka'
  | 'Malipo & QR'
  | 'Zana & Huduma';

export type ServiceIconKey =
  | 'license'
  | 'tin'
  | 'birth'
  | 'brela'
  | 'nida'
  | 'voter'
  | 'qr'
  | 'sticker'
  | 'table-talker'
  | 'bg-remove'
  | 'pdf'
  | 'postcode'
  | 'phone-nida';

export interface ServiceItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'Zote'>;
  summary: string;
  tokenCost: number;
  tzsEquivalent: number;
  turnaround: string;
  requirements: string[];
  iconKey: ServiceIconKey;
  accentTone: 'blue' | 'green' | 'amber' | 'dark';
}

export type TicketStatus =
  | 'Inasubiri'
  | 'Inashughulikiwa'
  | 'Imekamilika'
  | 'Imesitishwa';

export interface ServiceTicket {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  serviceId: string;
  serviceTitle: string;
  deviceOrSubject: string;
  details: string;
  urgency: 'Kawaida' | 'Haraka';
  tokenCost: number;
  paymentMethod: 'Tokeni' | 'M-Pesa / Simu';
  status: TicketStatus;
  adminNote: string;
  createdAt: string;
  updatedAt: string;
}

export interface TokenPackage {
  id: string;
  name: string;
  tokens: number;
  priceTzs: number;
  description: string;
}

export interface TopUpRequest {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  packageName: string;
  tokens: number;
  amountTzs: number;
  network: 'M-Pesa' | 'Tigo Pesa' | 'Airtel Money' | 'HaloPesa';
  referenceCode: string;
  status: 'Inasubiri' | 'Imethibitishwa' | 'Imekataliwa';
  createdAt: string;
}

export interface TokenTransaction {
  id: string;
  userId: string;
  type: 'Ongezeko' | 'Matumizi' | 'Marejesho';
  amount: number;
  description: string;
  createdAt: string;
}

export interface AnnouncementConfig {
  title: string;
  message: string;
  adminPhone: string;
  adminWhatsapp: string;
  updatedAt: string;
}

export interface DeskState {
  users: UserAccount[];
  currentUserId: string | null;
  tickets: ServiceTicket[];
  topUps: TopUpRequest[];
  transactions: TokenTransaction[];
  announcement: AnnouncementConfig;
}
