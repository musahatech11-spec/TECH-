import {
  Award,
  Building2,
  CreditCard,
  FileCheck2,
  FileImage,
  FileText,
  MapPin,
  Phone,
  Printer,
  QrCode,
  Scissors,
  Smartphone,
  UserCheck,
} from 'lucide-react';
import type { ServiceIconKey, ServiceItem } from '../types';

export function ServiceTileIcon({
  iconKey,
  accentTone,
}: {
  iconKey: ServiceIconKey;
  accentTone: ServiceItem['accentTone'];
}) {
  const boxClass =
    accentTone === 'dark'
      ? 'bg-gray-950 border-gray-950 text-[#facc15]'
      : accentTone === 'green'
      ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
      : accentTone === 'amber'
      ? 'bg-amber-50 border-amber-300 text-amber-700'
      : 'bg-sky-50 border-sky-300 text-sky-700';

  const renderIcon = () => {
    switch (iconKey) {
      case 'license':
        return <FileCheck2 className="w-4 h-4" />;
      case 'tin':
        return <FileText className="w-4 h-4" />;
      case 'birth':
        return <Award className="w-4 h-4" />;
      case 'brela':
        return <Building2 className="w-4 h-4" />;
      case 'nida':
        return <CreditCard className="w-4 h-4" />;
      case 'voter':
        return <UserCheck className="w-4 h-4" />;
      case 'qr':
        return <QrCode className="w-4 h-4" />;
      case 'sticker':
        return <Smartphone className="w-4 h-4" />;
      case 'table-talker':
        return <Printer className="w-4 h-4" />;
      case 'bg-remove':
        return <Scissors className="w-4 h-4" />;
      case 'pdf':
        return <FileImage className="w-4 h-4" />;
      case 'postcode':
        return <MapPin className="w-4 h-4" />;
      case 'phone-nida':
        return <Phone className="w-4 h-4" />;
    }
  };

  return (
    <span
      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg border flex items-center justify-center shrink-0 ${boxClass}`}
    >
      {renderIcon()}
    </span>
  );
}

export function getTileBorderClass(accentTone: ServiceItem['accentTone']) {
  switch (accentTone) {
    case 'green':
      return 'border-emerald-400 hover:border-emerald-600';
    case 'amber':
      return 'border-amber-400 hover:border-amber-600';
    case 'dark':
      return 'border-slate-300 hover:border-gray-900';
    default:
      return 'border-sky-300 hover:border-sky-600';
  }
}
