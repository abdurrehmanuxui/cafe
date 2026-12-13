import { Redirect, type Href } from 'expo-router';

import { useAppStore } from '@/store/AppStore';

export default function Index() {
  const { ready, session } = useAppStore();
  if (!ready) return null;
  if (session) return <Redirect href="/(tabs)" />;
  return <Redirect href={'/splash' as Href} />;
}
