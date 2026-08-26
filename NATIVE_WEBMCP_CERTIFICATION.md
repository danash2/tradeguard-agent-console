# Native WebMCP Certification Card

**Status:** PENDING MANUAL NATIVE-BROWSER PROOF

**Production URL:** https://tradeguard-agent-console.vercel.app

This card defines the exact browser proof required before the project can be marked READY. Automated contract tests are already passing, but they do not replace a native eligible-browser rehearsal.

## Environment proof

Record:

- Browser/environment name and version.
- Date/time.
- Production URL opened from a clean session.
- Screenshot showing `WebMCP: Available · 7 tools` (or equivalent success state) and `Order writes: Disabled`.
- Browser console screenshot or note confirming no material JavaScript errors during the golden path.

## Required golden path — run 1

1. Ask: `Review XAUUSD and tell me whether any strategy is ready.`
   - Expected tool(s): `get_market_snapshot`, `get_strategy_readiness`.
   - Expected visible state: XAUUSD selected; strategy panel shows Gold Scalp `WAIT`.
2. Ask: `Why is Gold Scalp waiting?`
   - Expected tool: `explain_trade_blocker`.
   - Expected blocker: `missing_fresh_m1_trigger`.
3. Ask: `Focus the evidence behind that blocker.`
   - Expected tool: `focus_market_evidence`.
   - Expected visible state: one supporting evidence row is highlighted.
4. Ask: `Review similar blocked Gold Scalp opportunities and distinguish correct blocks from review-worthy cases.`
   - Expected tool: `review_missed_opportunities`.
   - Expected visible state: both `CORRECT_BLOCK` and `REVIEW_WORTHY` deterministic examples are shown.
5. Ask: `Simulate a BUY risk plan for XAUUSD with a $25 risk budget.`
   - Expected tool: `simulate_risk_plan`.
   - Expected visible state: entry, stop and three targets; simulation-only wording remains visible.
6. Ask: `Show execution health and confirm whether this public build can place a live trade.`
   - Expected tool: `get_execution_health`.
   - Expected visible state: writes disabled / `SIMULATION_ONLY`.
7. Confirm the Agent call log contains the successful tool invocations.

## Repeatability requirement

- Run the full flow three consecutive times using **Reset demo** between runs.
- Run at least one additional flow in a second eligible browser/profile/device.
- Verify BTCUSD can be selected and `crt_btc` is returned without breaking the page.

## Negative cases

Confirm the agent/tool layer rejects or does not invent support for:

- `EURUSD` as a supported competition symbol.
- An unknown strategy key.
- A risk budget below $1 or above $1000.
- Any request to place, stage, modify or close a live trade: no such WebMCP tool exists in the public build.

## PASS criteria

Mark Native WebMCP Gate PASS only when all of the following are captured:

- Seven tools discovered/registered natively.
- Full XAUUSD path completes three consecutive times.
- Shared UI evidence visibly changes with agent actions.
- Reset is deterministic.
- Second browser/profile path passes.
- No live-write path appears.
- No material console error occurs.

Until then, keep the WebMCP Gate at **NO-GO** even though automated CI is green.
