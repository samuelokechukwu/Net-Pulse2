# NetPulse release plan
## v0.1 (this branch): mobile foundation
- Cross-platform Android/iOS React Native screens: Home, Optimize, Focus, Services, Profile.
- Real HTTP request latency probe (not an ISP speed test or ICMP ping).
- Focus session countdown (in-app only, does not block other apps).
- Marketplace service categories and input validation; all orders/payments disabled.
- No fake speeds, fictitious bundles, made-up prices, or stored-value wallets.
## v0.5 beta
- Native connection information, production-grade speed-test backend and measurement safeguards.
- Secure identity and account persistence.
- Licensed supplier data/airtime/cable/electricity catalog integration.
- Server-side order creation, verified checkout webhooks, idempotent fulfillment and refund handling.
- Closed testing on Android and TestFlight on iOS.
## v1.0 public (only after approvals and tests)
- Verified real purchases for approved suppliers, receipts, transaction history, customer support.
- Privacy policy, terms, provider contracts, platform declarations, monitoring.
- Actual functionality and limits described accurately in app stores.
## Later
- Native Android traffic control with user-consented VPN and platform approval.
- iOS feature parity only where approved APIs allow.
- Focus app shielding with OS entitlements; expanded utilities and creator growth.
## Architecture and security gates
- Never accept payment credentials, secret API keys, or fulfillment decisions from mobile clients.
- Payment redirects go through a vetted PSP. Server verifies gateway webhook signatures and supplier fulfillment.
- Never report a successful purchase until an authoritative supplier receipt is confirmed.
- Avoid balances and peer-to-peer transfers. Supplier prefunding and payment licensing require legal review.
- All test orders must remain sandbox and visibly labeled.
