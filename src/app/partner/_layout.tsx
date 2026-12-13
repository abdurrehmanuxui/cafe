import { Slot } from 'expo-router';

import { DeskShell } from '@/components/DeskShell';

const links = [
  { href: '/partner', label: 'Overview', icon: 'grid-outline' as const },
  { href: '/partner/scanner', label: 'QR Scanner', icon: 'qr-code-outline' as const },
  { href: '/partner/menu', label: 'Menu & Eligibility', icon: 'restaurant-outline' as const },
  { href: '/partner/transactions', label: 'Transactions', icon: 'receipt-outline' as const },
  { href: '/partner/settlements', label: 'Settlements', icon: 'wallet-outline' as const },
  { href: '/partner/staff', label: 'Staff', icon: 'people-outline' as const },
  { href: '/partner/settings', label: 'Café Settings', icon: 'settings-outline' as const },
];

export default function PartnerLayout() {
  return (
    <DeskShell
      brand="Crema"
      role="Partner Portal"
      footerTitle="Brew Lab Roastery"
      footerHint="Kohinoor · Faisalabad"
      links={links}
      memberHref="/(tabs)/profile"
    >
      <Slot />
    </DeskShell>
  );
}
