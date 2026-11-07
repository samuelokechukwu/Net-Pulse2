# NetPulse real speed test server
The Expo mobile app can run measured download/upload tests against a separate HTTPS server. This server is a self-hosted **reference implementation**, not a public free-bandwidth endpoint or a production-validated speed-testing service.

## Quick setup on a Linux VPS
1. Rent a reputable VPS with a *documented* fast uplink and adequate bandwidth allowance. Run `node --version` (Node.js 22+ recommended).
2. Copy `server/speedtest.mjs` to the server. Start temporarily:
   ```bash
   PORT=8082 ALLOWED_ORIGINS=https://netpulse-mobile-preview.vercel.app node speedtest.mjs
   ```
3. Configure a domain like `speed.your-domain.com` using DNS and an HTTPS reverse proxy (Caddy or nginx with TLS). Reverse-proxy to `127.0.0.1:8082`; disable compression/caching for test endpoints.
4. Check `https://speed.your-domain.com/health`, `/ping` and `/download?bytes=2097152`. Production requires rate limits at proxy/firewall, monitoring, geographic selection, abuse protection, bandwidth budget, and uptime.
5. In **NetPulse web build settings**, set `EXPO_PUBLIC_SPEEDTEST_BASE_URL=https://speed.your-domain.com`. For local dev, put it in `.env`; for Vercel set it as project environment variable and redeploy. It is a public URL, never an API secret.
6. Build app and tap **Speed Test**. Results show measured download, upload, HTTP latency and jitter plus HTTP request failures. Not ICMP packet loss.
7. Avoid unbounded tests. Each test transfers roughly 16 MB; users may be charged by their operators.

**Important**: This server allows only listed browser origins; native app requests may omit Origin. Secure abuse mitigation and client authentication are essential before public release. This server does not accelerate a network, boost ISP limits, or guarantee 10x faster service.

Alternative: use a vetted test-service partner or LibreSpeed (https://github.com/librespeed/speedtest) with suitable access and usage terms. Do not silently rely on an external speed-test endpoint.
