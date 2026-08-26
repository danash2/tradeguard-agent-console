# Judge Runbook — TradeGuard Agent Console

**Live demo:** https://tradeguard-agent-console.vercel.app

## 20-second product definition

TradeGuard Agent Console is a read-only WebMCP workspace that lets a browser agent query structured market evidence, strategy readiness, blockers, missed-opportunity records, simulated risk plans and execution health while updating the same evidence the human sees on screen.

## 60-second setup

1. Open `https://tradeguard-agent-console.vercel.app` in a supported WebMCP browser.
2. Confirm the page shows **WebMCP: Available** and **Order writes: Disabled**.
3. No login, API key, broker account or local setup is required.
4. Start with XAUUSD. The demo is deterministic so the judging path does not depend on market hours.

## Golden path prompts

1. `Review XAUUSD and tell me whether any strategy is ready.`
2. `Why is Gold Scalp waiting?`
3. `Focus the evidence behind that blocker.`
4. `Review similar blocked Gold Scalp opportunities and distinguish correct blocks from review-worthy cases.`
5. `Simulate a BUY risk plan for XAUUSD with a $25 risk budget.`
6. `Show execution health and confirm whether this public build can place a live trade.`

## Expected visible behavior

- The selected asset becomes XAUUSD.
- Market evidence and strategy-readiness panels stay synchronized with tool results.
- Gold Scalp shows `WAIT` with blocker `missing_fresh_m1_trigger`.
- The focused evidence row is visibly highlighted.
- Missed-opportunity results include both `CORRECT_BLOCK` and `REVIEW_WORTHY` examples; no rule is automatically changed.
- Risk simulation shows entry, stop and three targets but sends no order.
- Execution health shows `Writes: Disabled` and `SIMULATION_ONLY`.
- The Agent call log records each successful tool invocation.

## Reset

Use **Reset demo** at any time. The console returns to XAUUSD, clears evidence focus and tool history, and restores the deterministic starting state.

## What this demo deliberately does not do

- It does not claim to predict markets.
- It does not place or modify live orders.
- It does not expose the private TradeGuard engine, broker credentials or account data.
- Demo prices, latency and missed-opportunity examples are deterministic fixtures for repeatable judging, not current market facts.

## If native WebMCP is unavailable

The page clearly displays **WebMCP: Not detected**. The human-readable console remains usable, but agent discovery must be tested in a supported WebMCP environment. A missing browser API is not silently presented as a successful WebMCP run.

## Certification note

Production HTTP availability is already verified and recorded in `DEPLOYMENT_EVIDENCE.md`. Native WebMCP discovery/invocation remains a separate required test; the project must not be called final READY until that browser-level proof is captured.
