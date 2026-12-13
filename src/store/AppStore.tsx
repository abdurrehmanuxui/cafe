import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { cities, plans, type CityId, type PlanId } from '@/data/catalog';
import { reportRedemption, syncProfile } from '@/lib/api';

const STORAGE_KEY = 'crema.session.v1';

export type Redemption = {
  id: string;
  cafeId: string;
  cafeName: string;
  drink: string;
  kind: 'coffee' | 'snack';
  at: string;
};

export type Session = {
  name: string;
  phone: string;
  email: string;
  city: CityId;
  membershipId: string;
  planId: PlanId | null;
  drinksLeft: number;
  drinksTotal: number;
  snacksLeft: number;
  snacksTotal: number;
  autoRenew: boolean;
  paused: boolean;
  redemptions: Redemption[];
  drinks: string[];
  diet: string[];
  seenOnboarding: boolean;
  points: number;
  savedCafeIds: string[];
  stampedCafeIds: string[];
  language: 'en' | 'ur';
  appearance: 'light' | 'dark';
};

type Draft = {
  name: string;
  phone: string;
  email: string;
  drinks: string[];
  diet: string[];
  city: CityId;
};

type Store = {
  ready: boolean;
  session: Session | null;
  draft: Draft;
  setDraft: (patch: Partial<Draft>) => void;
  completeOnboarding: () => void;
  signIn: (name?: string, phone?: string) => void;
  completeProfile: () => void;
  updateProfile: (patch: Partial<Pick<Session, 'name' | 'phone' | 'email' | 'city'>>) => void;
  setCity: (city: CityId) => void;
  setLanguage: (language: 'en' | 'ur') => void;
  setAppearance: (appearance: 'light' | 'dark') => void;
  toggleSavedCafe: (cafeId: string) => void;
  addPoints: (n: number) => void;
  spendPoints: (n: number) => boolean;
  choosePlan: (planId: PlanId, amounts?: { drinks: number; snacks: number }) => void;
  redeem: (
    cafeId: string,
    cafeName: string,
    drink: string,
    kind?: 'coffee' | 'snack',
  ) => boolean;
  setAutoRenew: (on: boolean) => void;
  pausePlan: () => void;
  cancelPlan: () => void;
  signOut: () => void;
};

const Ctx = createContext<Store | null>(null);

function makeMembershipId(city: CityId) {
  const code = cities.find((c) => c.id === city)?.code ?? 'PK';
  const n = Math.floor(10000 + Math.random() * 89999);
  return `CRM-${code}-${n}`;
}

const emptyDraft: Draft = {
  name: '',
  phone: '',
  email: '',
  drinks: ['Spanish Latte', 'Cappuccino', 'Cold Brew'],
  diet: ['Oat milk', 'Sugar-free'],
  city: 'faisalabad',
};

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [draft, setDraftState] = useState<Draft>(emptyDraft);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) {
          const parsed = JSON.parse(raw) as Session;
          setSession({
            ...parsed,
            email: parsed.email ?? '',
            drinks: parsed.drinks ?? [],
            diet: parsed.diet ?? [],
            snacksLeft: parsed.snacksLeft ?? 0,
            snacksTotal: parsed.snacksTotal ?? 0,
            autoRenew: parsed.autoRenew ?? true,
            paused: parsed.paused ?? false,
            redemptions: (parsed.redemptions ?? []).map((r) => ({
              ...r,
              kind: r.kind ?? 'coffee',
            })),
            points: parsed.points ?? 640,
            savedCafeIds: parsed.savedCafeIds ?? [
              'brew-lab',
              'coffee-wagera',
              'second-cup',
            ],
            stampedCafeIds: parsed.stampedCafeIds ?? [
              'brew-lab',
              'coffee-wagera',
              'second-cup',
              'gloria-jeans',
            ],
            language: parsed.language ?? 'en',
            appearance: parsed.appearance ?? 'light',
          });
        }
      })
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (!session) {
      AsyncStorage.removeItem(STORAGE_KEY);
      return;
    }
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    void syncProfile({
      membershipId: session.membershipId,
      name: session.name,
      phone: session.phone,
      city: session.city,
      planId: session.planId,
      drinksLeft: session.drinksLeft,
    });
  }, [session, ready]);

  const setDraft = useCallback((patch: Partial<Draft>) => {
    setDraftState((d) => ({ ...d, ...patch }));
  }, []);

  const completeOnboarding = useCallback(() => {
    setSession((s) =>
      s ? { ...s, seenOnboarding: true } : s,
    );
  }, []);

  const signIn = useCallback((name?: string, phone?: string) => {
    setSession((prev) => {
      const nextName = name?.trim() || prev?.name || draft.name.trim() || 'Guest';
      const nextPhone = phone || prev?.phone || draft.phone || '+92';
      if (prev) {
        return {
          ...prev,
          name: nextName,
          phone: nextPhone,
          email: draft.email,
          drinks: draft.drinks,
          diet: draft.diet,
          city: draft.city,
          seenOnboarding: true,
        };
      }
      return {
        name: nextName,
        phone: nextPhone,
        email: draft.email,
        city: draft.city,
        membershipId: makeMembershipId(draft.city),
        planId: null,
        drinksLeft: 0,
        drinksTotal: 0,
        snacksLeft: 0,
        snacksTotal: 0,
        autoRenew: true,
        paused: false,
        redemptions: [],
        points: 640,
        savedCafeIds: ['brew-lab', 'coffee-wagera', 'second-cup'],
        stampedCafeIds: [
          'brew-lab',
          'coffee-wagera',
          'second-cup',
          'gloria-jeans',
        ],
        language: 'en',
        appearance: 'light',
        drinks: draft.drinks,
        diet: draft.diet,
        seenOnboarding: true,
      };
    });
  }, [draft]);

  const completeProfile = useCallback(() => {
    setSession((s) =>
      s
        ? {
            ...s,
            name: draft.name.trim() || s.name,
            email: draft.email,
            phone: draft.phone || s.phone,
            drinks: draft.drinks,
            diet: draft.diet,
            city: draft.city,
          }
        : s,
    );
  }, [draft]);

  const setCity = useCallback((city: CityId) => {
    setSession((s) => {
      if (!s) return s;
      const membershipId = s.membershipId.replace(
        /CRM-[A-Z]{3}-/,
        `CRM-${cities.find((c) => c.id === city)?.code ?? 'PK'}-`,
      );
      return { ...s, city, membershipId };
    });
  }, []);

  const choosePlan = useCallback(
    (planId: PlanId, amounts?: { drinks: number; snacks: number }) => {
      const plan = plans.find((p) => p.id === planId);
      if (!plan) return;
      const drinks = amounts?.drinks ?? plan.drinks;
      const snacks = amounts?.snacks ?? plan.snacks;
      setSession((s) =>
        s
          ? {
              ...s,
              planId,
              drinksTotal: drinks,
              drinksLeft: drinks,
              snacksTotal: snacks,
              snacksLeft: snacks,
              autoRenew: true,
              paused: false,
            }
          : s,
      );
    },
    [],
  );

  const redeem = useCallback(
    (
      cafeId: string,
      cafeName: string,
      drink: string,
      kind: 'coffee' | 'snack' = 'coffee',
    ) => {
      let ok = false;
      setSession((s) => {
        if (!s || !s.planId || s.paused) return s;
        if (kind === 'snack') {
          if (s.snacksLeft < 1) return s;
        } else if (s.drinksLeft < 1) {
          return s;
        }
        ok = true;
        const item: Redemption = {
          id: `${Date.now()}`,
          cafeId,
          cafeName,
          drink,
          kind,
          at: new Date().toISOString(),
        };
        void reportRedemption({
          membershipId: s.membershipId,
          cafeId,
          drink,
        });
        return {
          ...s,
          drinksLeft: kind === 'coffee' ? s.drinksLeft - 1 : s.drinksLeft,
          snacksLeft: kind === 'snack' ? s.snacksLeft - 1 : s.snacksLeft,
          points: s.points + 25,
          stampedCafeIds: s.stampedCafeIds.includes(cafeId)
            ? s.stampedCafeIds
            : [...s.stampedCafeIds, cafeId],
          redemptions: [item, ...s.redemptions].slice(0, 40),
        };
      });
      return ok;
    },
    [],
  );

  const setAutoRenew = useCallback((on: boolean) => {
    setSession((s) => (s ? { ...s, autoRenew: on } : s));
  }, []);

  const pausePlan = useCallback(() => {
    setSession((s) => (s ? { ...s, paused: true, autoRenew: false } : s));
  }, []);

  const updateProfile = useCallback(
    (patch: Partial<Pick<Session, 'name' | 'phone' | 'email' | 'city'>>) => {
      setSession((s) => (s ? { ...s, ...patch } : s));
    },
    [],
  );

  const setLanguage = useCallback((language: 'en' | 'ur') => {
    setSession((s) => (s ? { ...s, language } : s));
  }, []);

  const setAppearance = useCallback((appearance: 'light' | 'dark') => {
    setSession((s) => (s ? { ...s, appearance } : s));
  }, []);

  const toggleSavedCafe = useCallback((cafeId: string) => {
    setSession((s) => {
      if (!s) return s;
      const has = s.savedCafeIds.includes(cafeId);
      return {
        ...s,
        savedCafeIds: has
          ? s.savedCafeIds.filter((id) => id !== cafeId)
          : [...s.savedCafeIds, cafeId],
      };
    });
  }, []);

  const addPoints = useCallback((n: number) => {
    setSession((s) => (s ? { ...s, points: s.points + n } : s));
  }, []);

  const spendPoints = useCallback((n: number) => {
    let ok = false;
    setSession((s) => {
      if (!s || s.points < n) return s;
      ok = true;
      return { ...s, points: s.points - n };
    });
    return ok;
  }, []);

  const cancelPlan = useCallback(() => {
    setSession((s) =>
      s
        ? {
            ...s,
            planId: null,
            drinksLeft: 0,
            drinksTotal: 0,
            snacksLeft: 0,
            snacksTotal: 0,
            paused: false,
            autoRenew: false,
          }
        : s,
    );
  }, []);

  const signOut = useCallback(() => {
    setSession(null);
    setDraftState(emptyDraft);
  }, []);

  const value = useMemo<Store>(
    () => ({
      ready,
      session,
      draft,
      setDraft,
      completeOnboarding,
      signIn,
      completeProfile,
      updateProfile,
      setCity,
      setLanguage,
      setAppearance,
      toggleSavedCafe,
      addPoints,
      spendPoints,
      choosePlan,
      redeem,
      setAutoRenew,
      pausePlan,
      cancelPlan,
      signOut,
    }),
    [
      ready,
      session,
      draft,
      setDraft,
      completeOnboarding,
      signIn,
      completeProfile,
      updateProfile,
      setCity,
      setLanguage,
      setAppearance,
      toggleSavedCafe,
      addPoints,
      spendPoints,
      choosePlan,
      redeem,
      setAutoRenew,
      pausePlan,
      cancelPlan,
      signOut,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAppStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAppStore must be used inside AppStoreProvider');
  return ctx;
}
