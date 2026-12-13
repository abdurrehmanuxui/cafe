# Crema

Multi-café coffee membership for Pakistan. One Expo app for **iOS, Android, and web**, built from the Crema design system.

## Run

```bash
npm install
npx expo start
```

Press `w` for web, `a` for Android, or scan the QR with Expo Go on iOS/Android. The same screens, membership ID, and redemption flow run on all three.

## Connect the platforms

The client already talks to one API layer (`src/lib/api.ts`).

1. Deploy a small backend that implements `GET /cafes`, `POST /profile`, and `POST /redemptions`.
2. Copy `.env.example` to `.env` and set `EXPO_PUBLIC_API_URL` to that origin.
3. Restart Expo. Sign-in, plan choice, and drink redemptions then sync across devices instead of staying on-device.

Without that URL, each device keeps its own session in AsyncStorage so you can still demo the product.

## Design

Tokens and voice live in `crema_design_system.md` and `src/theme/tokens.ts`.
