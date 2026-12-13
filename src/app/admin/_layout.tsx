import { Slot } from 'expo-router';

import { DeskShell } from '@/components/DeskShell';

const links = [
  { href: '/admin', label: 'Overview', icon: 'pulse-outline' as const },
  { href: '/admin/customers', label: 'Customers', icon: 'people-outline' as const },
  { href: '/admin/cafes', label: 'Partner Cafés (48)', icon: 'storefront-outline' as const },
  { href: '/admin/plans', label: 'Subscription Plans', icon: 'ribbon-outline' as const },
  { href: '/admin/payouts', label: 'Payouts & Commissions', icon: 'card-outline' as const },
  { href: '/admin/fraud', label: 'Fraud & QR Logs', icon: 'shield-outline' as const },
  { href: '/admin/cities', label: 'City Management', icon: 'business-outline' as const },
  { href: '/admin/audit', label: 'Audit Logs', icon: 'time-outline' as const },
];

export default function AdminLayout() {
  return (
    <DeskShell
      brand="Crema"
      role="Super Admin"
      footerTitle="Operations HQ"
      footerHint="Pakistan Network"
      links={links}
      memberHref="/(tabs)/profile"
    >
      <Slot />
    </DeskShell>
  );
}
