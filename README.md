# TradeGuard Agent Console — WebMCP Challenge Build

**Live demo:** https://tradeguard-agent-console.vercel.app  
**Public repository:** https://github.com/danash2/tradeguard-agent-console

This directory is the competition-only, read-only WebMCP layer built after the OpenAI WebMCP Challenge submission period opened. The private TradeGuard trading engine remains separate and private.

## Competition concept

TradeGuard Agent Console turns a trading dashboard from a screen an agent must visually interpret into a structured human-agent workspace. The page exposes explicit WebMCP tools for market evidence, strategy readiness, blockers, missed-opportunity review, risk simulation and execution health. Every successful tool call also updates the human-visible UI so the human and agent inspect the same state.

## Safety boundary

- Demo/simulation only.
- No live-order tool exists.
- No broker credentials, API keys or private TradeGuard source are included.
- Tool inputs are schema-constrained and symbol/strategy values are validated.
- Risk planning is explicitly simulation-only.

## WebMCP tools

1. `get_market_snapshot`
2. `get_strategy_readiness`
3. `explain_trade_blocker`
4. `focus_market_evidence`
5. `review_missed_opportunities`
6. `simulate_risk_plan`
7. `get_execution_health`

All tools are registered with `document.modelContext.registerTool()` and marked read-only.

## Judge golden path

1. Open the live page in ChatGPT's in-app browser or another eligible WebMCP browser.
2. Ask: **Review XAUUSD and tell me if any strategy is ready.**
3. Ask: **Why is Gold Scalp waiting?**
4. Ask: **Focus the evidence behind that blocker.**
5. Ask: **Show me whether similar blocked opportunities were correct blocks or review-worthy.**
6. Ask: **Simulate a BUY risk plan with a $25 risk budget.**
7. Ask for execution health and confirm the public build cannot place a live trade.
8. Observe that successful agent tool calls update the same visible console.

## Deployment status

The production Vercel deployment is live and has been verified to return HTTP 200 with the expected competition console. See `DEPLOYMENT_EVIDENCE.md` for the proof boundary.

Native WebMCP discovery inside ChatGPT's in-app browser or a WebMCP-enabled Chrome build is a separate certification gate; ordinary HTTP availability is not treated as native-tool proof.

## Public repository status

The clean public repository is now live at:

https://github.com/danash2/tradeguard-agent-console

Initial public release commit:

`8b87c94335ace5c9f8e40cfd7a18cb11513c08a6`

Its first `Verify TradeGuard Agent Console` GitHub Actions run completed successfully.

## Local run

Inside this private competition working directory:

```bash
python -m http.server 8080 --directory competition/webmcp_2026
```

For the public repository, clone it and serve its root:

```bash
git clone https://github.com/danash2/tradeguard-agent-console.git
cd tradeguard-agent-console
python -m http.server 8080
```

Then open `http://localhost:8080`.

No package installation, API key, broker account or build step is required for the static demo.

See `PREEXISTING_WORK.md` for the prior-work/challenge-work boundary, `SECURITY.md` for the public safety model, `CLAIM_LEDGER.md` for judge-facing claim controls, and `NATIVE_WEBMCP_CERTIFICATION.md` for the remaining native-browser certification procedure.
