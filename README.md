# NetPulse Mobile

Android and iOS mobile app under active development, built with React Native + Expo. This repository is the home for **NetPulse**, starting with a network diagnostics app and a provider-backed marketplace for data, airtime, cable TV and utility bills.

## Current version: v0.1.0 (developer alpha)
- Dark indigo interface inspired by the existing NetPulse Figma design.
- Home, Optimize, Focus, Services and Profile tabs.
- A **real HTTP response-time probe** with transparent measurement labels; no fake speed test data.
- In-app Focus countdown with selectable durations; **does not block other apps**.
- Marketplace categories for data, airtime, cable TV, electricity and water bills.
- Service-entry form fields and Nigerian phone-number validation.
- **No live prices, purchases, wallet, payment processing, provider integration, or subscription fulfillment.** Checkout is disabled deliberately.

## Run locally
Prerequisite: Node.js compatible with Expo SDK 57 (Node 22.13 or later), npm, Android emulator or a physical Android/iOS phone. Expo Go compatibility depends on SDK and store availability; a development build may be required.

```sh
npm install
npx expo install --fix
npm run typecheck
npm start
```

Use Expo CLI to launch an Android device, an iOS simulator on macOS, or scan with a supported development app. For native builds, configure your EAS project and Apple/Google credentials before running `eas build --profile preview --platform android` or `ios`.

## Project map
- `App.tsx` — multi-tab v0.1 interface and in-app workflows
- `src/theme.ts` — palette
- `src/catalog.ts` — marketplace categories and intentionally empty, supplier-controlled catalog
- `src/validation.ts` — basic device-side input validation
- `src/services/contracts.ts` — backend API contracts for future purchasing
- `docs/INTEGRATIONS.md` — payment and fulfillment controls
- `docs/RELEASE_PLAN.md` — incremental release plan

## Expanded Figma-informed screens
The code includes the previously identified Figma concepts: splash branding/header, onboarding, sign-in shell, internet plan setup, dashboard, real Speed Test (requires external HTTPS test server), Diagnosis, guided Optimize Connection, traffic-performance modes (Gaming, Streaming, Video Call, Download, Work), Low Data Mode, History, Coverage Map placeholder, Premium, settings, notifications, support, and marketplace. Select screens are accessible from Home, Optimize or Profile.

**Design access limitation:** the Figma account is over its MCP tool-call quota, so this implementation is based on the confirmed Figma frame names already retrieved, not pixel-perfect access to every frame. A full visual/design audit is still necessary once the quota resets or an export is provided.

**Real vs planned:** Speed Test runs real HTTP download/upload measurements once `EXPO_PUBLIC_SPEEDTEST_BASE_URL` is configured; no speed-test server is provisioned by default. History persists only during the current app session. Performance profiles and Low Data Mode are advisory/preferences; they do not currently change Android/iOS network routing or block background data. Account sign-in, coverage map data, subscriptions, and purchases have explicit disabled/unconnected states.

**Start a speed test server:** Follow [server/README.md](server/README.md), provision HTTPS and a bandwidth budget, then set the Expo public environment variable and rebuild the app.

## Status and next milestones
1. Install/typecheck, device smoke tests, accessibility review and refine visual parity with Figma.
2. Select an authorized Nigerian VTU/bill aggregator and regulated PSP; build a secure backend with sandbox catalog and order fulfillment.
3. Add authenticated accounts, receipts, history, refunds and an auditable reconciliation pipeline.
4. Release to closed Android/iOS testers after reviewing store policies, privacy, licensing, security and contracts.

This branch is **not a production release** and should not be presented to customers as already offering live telecom or bill-payment services.
