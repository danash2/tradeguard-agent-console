# TradeGuard Agent Console — Dependency & Runtime Surface Audit

**Recorded:** 2026-08-26

## Runtime model

The competition layer is deliberately a static HTML/CSS/JavaScript application. It does not require npm, a Python runtime, a broker SDK, an OpenAI API key, or a server-side application process for the judge flow.

## Runtime files

- `index.html`
- `styles.css`
- `demo-data.js`
- `app.js`
- `webmcp-tools.js`

## External runtime dependency policy

The judge-facing page must not load JavaScript, CSS, fonts, analytics, tracking pixels, market APIs, broker APIs, or CDN assets from third-party URLs. Runtime references in `index.html` are expected to remain local relative files only.

## CI enforcement

The competition verification workflow checks that:

- No `package.json`, npm lockfile, pnpm lockfile, Yarn lockfile, or Python `requirements.txt` is required by the static competition layer.
- `index.html` contains no `http://`, `https://`, or protocol-relative runtime `src`/`href` dependency.
- The expected local stylesheet and three local JavaScript files are referenced.
- JavaScript syntax, WebMCP contracts, safety tokens, static serving, and secret/private-path scans all pass.

## Security consequence

This does not prove the absence of every possible browser or hosting vulnerability, but it materially reduces dependency/supply-chain surface for the deterministic challenge demo and makes the exact judge runtime easier to audit.
