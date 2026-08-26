# TradeGuard Agent Console — Deployment Evidence

**Recorded:** 2026-08-26

## Production deployment

- Live URL: `https://tradeguard-agent-console.vercel.app`
- Vercel deployment ID: `dpl_GLrBdKP1tDdv7rMpPjicm5GaCvur`
- Vercel project ID: `prj_aY6ajcRku8YzxlttqAUPbKcMzSDW`
- Deployment name: `tradeguard-agent-console`
- Target: `production`
- Deployment state: `READY`
- Production aliases:
  - `tradeguard-agent-console.vercel.app`
  - `tradeguard-agent-console-danash222-6236.vercel.app`

## Availability proof

The deployed production URL was fetched after deployment and returned HTTP `200 OK` with the expected `TradeGuard Agent Console` HTML and the expected safety boundary (`DEMO_ONLY`, writes disabled, no live-trading write path).

## Important scope boundary

This proves public deployment availability and served-content presence. It does **not** by itself prove native WebMCP discovery inside ChatGPT's in-app browser or a WebMCP-enabled Chrome build. Native browser certification remains a separate GO/NO-GO gate and must not be claimed until it is rehearsed in an eligible WebMCP environment.

## CI evidence available before deployment

The competition verification workflow has passed with:

- JavaScript syntax checks.
- Seven WebMCP tool registration contract checks.
- XAUUSD golden-path tool execution checks.
- Negative symbol/strategy/risk cases.
- Read-only annotation checks.
- Static-server smoke test.
- Secret/private-path scan.

The clean public-export packaging workflow also completed successfully and produced a public-export artifact.
