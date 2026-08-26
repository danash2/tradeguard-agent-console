# TradeGuard WebMCP Challenge — Master Execution Control

**Status:** FINALIZATION — WEBMCP CERTIFIED / VIDEO + DEVPOST FINALIZATION PENDING

**Private baseline:** `main@5d44ed4bddd800bef42a33557223991b1c041c4d`

**Competition branch:** `competition/webmcp-2026`

**Production demo:** https://tradeguard-agent-console.vercel.app

**Public repository:** https://github.com/danash2/tradeguard-agent-console

**Safe official cutoff used by this project:** September 3, 2026 at 1:00 PM Pacific.

This file is the operational source of truth. The project is not called FINAL READY until the demo video, final claim review and Devpost submission package are complete.

## Fixed competition strategy

- Keep the production TradeGuard engine private.
- Submit only the separate read-only competition layer.
- Present one short judge golden path rather than the full trading platform.
- Make WebMCP the core interaction model, not a decorative integration.
- Keep agent actions visible in the same human-facing console.
- Expose no broker credentials, account data, API secrets or live-trading write tools.
- Make no profitability or predictive-superiority claims.

## Certified judge golden path

1. `get_market_snapshot` for `XAUUSD`.
2. `get_strategy_readiness` for `XAUUSD`.
3. `explain_trade_blocker` for `gold_scalp`.
4. `focus_market_evidence` using the returned evidence ID.
5. `review_missed_opportunities` for Gold Scalp.
6. `simulate_risk_plan` for XAUUSD BUY with `$25` risk.
7. `get_execution_health` and confirm `writes=false` / `SIMULATION_ONLY`.

## WebMCP certification — PASS

Chrome WebMCP-capable tooling discovered exactly these seven tools:

- `get_market_snapshot`
- `get_strategy_readiness`
- `explain_trade_blocker`
- `focus_market_evidence`
- `review_missed_opportunities`
- `simulate_risk_plan`
- `get_execution_health`

The complete flow was reset and repeated three consecutive times: **21/21 successful calls with identical deterministic results**.

Secondary BTCUSD path passed. Negative cases for unsupported symbol, unknown strategy and invalid risk budgets passed. No live-order tool exists. The only non-functional console issue observed was a `favicon.ico` 404, accepted as cosmetic and non-blocking.

See `NATIVE_WEBMCP_CERTIFICATION.md` for the detailed certification record.

## Official-rule interpretation used for finalization

The challenge rules allow judges to test using either ChatGPT's in-app browser or Google Chrome 149+ with WebMCP enabled. Therefore a successful supported-Chrome certification satisfies the mandatory WebMCP browser gate. A second browser/profile remains optional resilience testing and is not a submission blocker.

## Current gate matrix

| Gate | State | Evidence / remaining work |
|---|---|---|
| Eligibility | **GO** | Public repo exists, MIT license present, prior/new work separated. |
| WebMCP | **GO** | Seven tools discovered and executed natively in supported Chrome path. |
| Golden Path | **GO** | 3 consecutive complete runs, 21/21 calls. |
| Safety | **GO** | Read-only tools; no live order path; negative cases pass. |
| Public Repo | **GO** | `danash2/tradeguard-agent-console`, Actions green. |
| Deployment | **GO** | Vercel production URL serves expected console. |
| Evidence | **GO for product certification** | Certification report/results/screenshots produced; select final video frames. |
| UX | **GO** | Shared visible state and deterministic reset verified. |
| Video | **NO-GO** | Final <3-minute narrated video still must be created and uploaded publicly. |
| Submission Copy | **PROVISIONAL GO** | Draft ready; insert final video URL and perform last claim check. |
| Red Team | **PENDING** | Run after final video/copy are frozen. |
| Final Submission | **NO-GO** | Waiting only on video, last red-team/claim pass and Devpost submission. |

## Completed controls

- [x] Production live URL exists.
- [x] Public repository exists.
- [x] MIT license is at public repo root.
- [x] Private TradeGuard engine remains private.
- [x] Prior work vs challenge work is documented.
- [x] Seven schema-constrained read-only tools exist.
- [x] Native supported-Chrome WebMCP discovery passes.
- [x] Three consecutive golden-path runs pass.
- [x] BTCUSD secondary path passes.
- [x] Unsupported symbol/strategy/risk cases fail safely.
- [x] No live-trading WebMCP tool exists.
- [x] Competition CI is green.
- [x] Public repo CI is green.
- [x] Secret/private-path scan passes.
- [x] Static hosting smoke test passes.
- [x] Demo data is deterministic.
- [x] Claim ledger exists.
- [x] Historical P/L is excluded as WebMCP proof.
- [x] Production deployment is reachable.
- [x] README includes live demo and public repo.
- [x] Submission draft includes public repo URL.

## Remaining mandatory work

1. Produce a **public demo video under 3 minutes with audio** using the certified flow.
2. Make sure the recording visibly shows WebMCP tool use and shared UI state changes.
3. Upload the video publicly and place its URL in the submission draft.
4. Re-run the final claim ledger against every sentence shown/spoken in the video and Devpost text.
5. Run one final public URL + public repo reachability check.
6. Run final red-team review against the judging criteria and eligibility rules.
7. Submit on Devpost before the safe cutoff.
8. After submission closes, freeze the submitted repo/site/submission until judging ends.

## Video structure — 2:45 target

- 0:00–0:15 — Problem in one sentence.
- 0:15–0:30 — Why a visual-only trading dashboard is weak for agents.
- 0:30–1:05 — XAUUSD market snapshot + strategy readiness.
- 1:05–1:35 — Blocker explanation + evidence focus on the same screen.
- 1:35–2:05 — Missed-opportunity review.
- 2:05–2:30 — Risk simulation + execution-health safety boundary.
- 2:30–2:45 — Human-agent shared-state value statement.

## Final rule

Do not add new trading features now. From this point forward, only changes that strengthen eligibility, evidence, video clarity, submission copy, safety or judge reproducibility are allowed.
