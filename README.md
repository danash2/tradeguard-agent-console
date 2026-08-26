# TradeGuard Agent Console — WebMCP Challenge Build

**Live demo:** https://tradeguard-agent-console.vercel.app

This directory is a competition-only, read-only WebMCP layer built after the OpenAI WebMCP Challenge submission period opened.

## Competition concept

TradeGuard Agent Console turns a trading dashboard from a screen an agent must visually interpret into a structured human-agent workspace. The page exposes explicit WebMCP tools for market evidence, strategy readiness, blockers, missed-opportunity review, risk simulation and execution health. Every tool call also updates the human-visible UI so the human and agent inspect the same state.

## Safety boundary

- Demo/simulation only.
- No live order tool exists.
- No broker credentials, API keys or private TradeGuard source are exposed here.
- Tool inputs are schema-constrained and symbol-strategy values are validated.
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
7. Observe that each agent tool call updates the same visible console without placing a trade.

## Deployment status

The production Vercel deployment is live and has been verified to return HTTP 200 with the expected competition console. See `DEPLOYMENT_EVIDENCE.md` for the exact deployment identifiers and proof boundary.

Native WebMCP discovery inside ChatGPT's in-app browser or a WebMCP-enabled Chrome build is still a separate certification gate; do not infer native tool discovery from ordinary HTTP availability alone.

## Local run

Serve this directory from any local static HTTP server. Example:

```bash
python -m http.server 8080 --directory competition/webmcp_2026
```

Then open `http://localhost:8080`.

For WebMCP testing, use ChatGPT's in-app browser or a WebMCP-enabled Chrome build as described in the challenge resources.

## Public submission packaging

The final public competition repository will contain only the competition layer plus documentation, tests, deployment files and an open-source license. The private TradeGuard engine remains outside the public repository.

A clean public-export artifact has already been generated and safety-scanned. A separate public GitHub repository still has to be created before final submission.

See `PREEXISTING_WORK.md` for the required separation between prior TradeGuard work and the WebMCP extension created during the challenge.
