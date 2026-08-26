# Public Export Manifest

The final public competition repository must contain only the files below (plus deployment-specific files added after export). Do not publish the parent private TradeGuard repository.

## Runtime

- `index.html`
- `styles.css`
- `demo-data.js`
- `app.js`
- `webmcp-tools.js`

## Verification

- `tests/webmcp-contract-test.mjs`
- `.github/workflows/verify.yml`

## Judge and compliance documentation

- `README.md`
- `LICENSE` — public repository root.
- `PREEXISTING_WORK.md`
- `SECURITY.md`
- `JUDGE_RUNBOOK.md`
- `CLAIM_LEDGER.md`
- `ARCHITECTURE.md`
- `DEPLOYMENT_EVIDENCE.md`
- `DEPENDENCY_AUDIT.md`
- `NATIVE_WEBMCP_CERTIFICATION.md`
- `MASTER_EXECUTION_PLAN.md` (under `docs/` in the generated export)
- `SUBMISSION_DRAFT.md` (under `docs/`; remove only if it distracts from judge setup)
- `VIDEO_SCRIPT.md` (under `docs/`)
- `POST_SUBMIT_FREEZE.md` (under `docs/`)
- `PUBLIC_EXPORT_MANIFEST.md` (under `docs/`)

## Do not export

- Any parent TradeGuard Python/MQL code not deliberately selected for the challenge layer.
- `.env*` files.
- Broker configuration or account data.
- Private test artifacts from the production repository.
- Production database/log files.
- Private GitHub workflows unrelated to the challenge layer.
- Credentials, tokens, account IDs, private Cloudflare URLs or local filesystem paths.

## Public repo root target

```text
tradeguard-agent-console/
  index.html
  styles.css
  demo-data.js
  app.js
  webmcp-tools.js
  README.md
  LICENSE
  PREEXISTING_WORK.md
  SECURITY.md
  JUDGE_RUNBOOK.md
  CLAIM_LEDGER.md
  ARCHITECTURE.md
  DEPLOYMENT_EVIDENCE.md
  DEPENDENCY_AUDIT.md
  NATIVE_WEBMCP_CERTIFICATION.md
  tests/
    webmcp-contract-test.mjs
  .github/workflows/
    verify.yml
  docs/
    MASTER_EXECUTION_PLAN.md
    SUBMISSION_DRAFT.md
    VIDEO_SCRIPT.md
    POST_SUBMIT_FREEZE.md
    PUBLIC_EXPORT_MANIFEST.md
```

## Known production demo

- `https://tradeguard-agent-console.vercel.app`

The public repository should be independently understandable and runnable without any reference to a private parent directory. The production URL must be tested against the exact public release content before final submission.
