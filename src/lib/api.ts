import { cafes, type Cafe } from '@/data/catalog';

/**
 * One client for iOS, Android, and web.
 * Point EXPO_PUBLIC_API_URL at a hosted API so membership, cafés,
 * and redemptions stay in sync across devices. Without it, the app
 * uses the bundled catalog plus local session storage.
 */
const remote = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, '');

async function getJson<T>(path: string, fallback: T): Promise<T> {
  if (!remote) return fallback;
  try {
    const res = await fetch(`${remote}${path}`);
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

async function postJson<T>(path: string, body: unknown): Promise<T | null> {
  if (!remote) return null;
  try {
    const res = await fetch(`${remote}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export function isRemoteSyncEnabled() {
  return Boolean(remote);
}

export async function fetchCafes(): Promise<Cafe[]> {
  return getJson<Cafe[]>('/cafes', cafes);
}

export async function reportRedemption(payload: {
  membershipId: string;
  cafeId: string;
  drink: string;
}) {
  return postJson('/redemptions', payload);
}

export async function syncProfile(payload: {
  membershipId: string;
  name: string;
  phone: string;
  city: string;
  planId: string | null;
  drinksLeft: number;
}) {
  return postJson('/profile', payload);
}
