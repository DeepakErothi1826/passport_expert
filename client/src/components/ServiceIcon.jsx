import {
  BookOpenCheck,
  Fingerprint,
  CreditCard,
  Baby,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';

const ICON_MAP = {
  BookOpenCheck,
  Fingerprint,
  CreditCard,
  Baby,
  HeartHandshake,
  ShieldCheck,
};

export function ServiceIcon({ name, className = 'w-6 h-6' }) {
  const Icon = ICON_MAP[name] || ShieldCheck;
  return <Icon className={className} />;
}
