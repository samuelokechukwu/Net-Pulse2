# NetPulse transaction integrations — implementation contract

## Current reality
Version 0.1 has **no active sales**. The Marketplace lists categories but intentionally has no prices or packages. The checkout button is disabled. Never describe this app as able to recharge or pay bills until end-to-end verification passes.

## Proposed first-release purchase flows
1. Connect a licensed/authorized Nigerian supplier for mobile data, airtime, and cable television; optionally electricity.
2. Backend GET /api/catalog?kind=data|airtime|cable|electricity|water responds with provider-verified plans/prices, availability and timestamps.
3. User chooses a verified product and provides phone/decoder/meter/account. Validate on device AND on server. Resolve account names with supplier verification where available.
4. Backend POST /api/orders with signed-in user, product ID, recipient and idempotency key. Create pending order server-side with authoritative amount in minor units. Do not trust client prices.
5. Backend creates provider-hosted payment checkout via an authorized PSP, returns checkout URL. No customer balance held by NetPulse.
6. Backend verifies PSP webhook authenticity and paid amount and resolves duplicate webhook deliveries idempotently; never trust mobile payment success alone.
7. Backend initiates fulfillment with contracted supplier, stores provider reference and final status. No service is reported complete until supplier confirms it.
8. Expose GET /api/orders/:id for status and receipt. Handle partial failures, refunds, reconciling payment without delivery, support/escalation.
9. Implement proper access controls, audit logs, rate limits, fraud detection, callback signature verification, secret rotation and monitoring before publishing.

## Open requirements before real commerce
- Supplier and PSP selections, vetted contracts, authorization to resell and commercial terms.
- Prices, supported products, sandbox credentials, production API access.
- Legal review of licensing, user terms, privacy policy, refund policy, tax treatment, app-store payment policy.
- Backend hosting/database and webhook delivery, support contact, security review.
- Customer payment takes place through provider checkout; never store card numbers or PSP secrets on client.
- Some suppliers may require a **merchant prefunded balance** even when customers have no wallet; assess and disclose that before integration.

## Why no 10× speed guarantee
NetPulse cannot create bandwidth. The v0.1 network probe measures elapsed HTTP round-trip request time, which is not ICMP ping, throughput, or a full speed test. Native optimization requires engineering and review, not a cosmetic UI toggle.

## Focus Mode
The v0.1 focus timer runs within the app, pauses when the app backgrounds, and does not block other apps. Real app shielding requires OS-specific native development, consent and applicable entitlements.
