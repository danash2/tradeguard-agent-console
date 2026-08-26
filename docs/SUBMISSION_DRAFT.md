# Devpost Submission Draft — TradeGuard Agent Console

> Draft only. Remove any claim that is not VERIFIED in `CLAIM_LEDGER.md` before submission.

## Project name

**TradeGuard Agent Console**

## One-line description

A read-only WebMCP market-evidence console where a browser agent and a human inspect the same strategy state, blockers, missed-opportunity evidence and simulated risk plan.

## Inspiration / problem

Trading dashboards are visually dense. A human can interpret charts, strategy cards and execution diagnostics, but an agent that only sees a page must infer meaning from layout and text. That makes agent assistance brittle and difficult to audit.

TradeGuard Agent Console turns the judge-facing workflow into explicit, schema-constrained WebMCP tools. Instead of scraping a trading screen, the agent asks the page for the exact market snapshot, strategy readiness, blocker evidence, missed-opportunity records, risk simulation or execution health it needs. Every successful tool call also changes the same visible console, so the human can inspect the evidence the agent used.

## What it does

The challenge build exposes seven read-only WebMCP tools:

- `get_market_snapshot`
- `get_strategy_readiness`
- `explain_trade_blocker`
- `focus_market_evidence`
- `review_missed_opportunities`
- `simulate_risk_plan`
- `get_execution_health`

The main XAUUSD demo path lets an agent review the market, identify that Gold Scalp is waiting, explain the exact blocker, focus the supporting evidence on-screen, review previous blocked examples, simulate a $25 risk plan, and verify that the public build cannot place a real trade.

## Why WebMCP

WebMCP is not an add-on in this project; it is the interaction model. The same dashboard task that would otherwise require visual interpretation becomes a small set of typed website capabilities. The agent receives structured data, while the human sees the exact selected asset and evidence state change on the page.

This creates a shared human-agent inspection surface rather than a chat wrapper around a dashboard.

## What was built during the challenge

TradeGuard existed before this challenge as a private trading and analysis project. The competition submission is a separate challenge-period layer created after the WebMCP challenge opened.

New challenge work includes:

- A standalone public-safe Agent Console UI.
- Deterministic XAUUSD/BTCUSD judge fixtures.
- Seven schema-constrained WebMCP tools.
- Human-visible evidence synchronization.
- WebMCP detected/not-detected/error states.
- Deterministic reset flow.
- Read-only safety boundary with no order-write tool.
- Automated WebMCP contract, golden-path, static-server and secret-scan tests.
- Judge runbook, prior-work separation, claim ledger and security documentation.
- A production Vercel deployment that serves the public competition console without local setup.
- A separate public GitHub repository containing only the competition-safe layer.
- Supported-Chrome WebMCP certification with three consecutive full golden-path runs.

See `PREEXISTING_WORK.md` for the exact prior/new boundary.

## How we built it

The challenge layer is a small static web application using HTML, CSS and JavaScript. It registers tools through the current `document.modelContext.registerTool()` WebMCP producer API, with a fallback feature check for the deprecated `navigator.modelContext` surface where present.

The challenge data is deterministic on purpose: judges do not need market hours, a broker connection, credentials or an API key to reproduce the core flow. Tool results update the same application state that renders the human console.

Automated tests load the real tool definitions against a mock WebMCP registration surface, verify all seven tool contracts, execute the XAUUSD golden path, cover invalid symbol/strategy/risk cases, enforce read-only annotations and scan the public layer for common secret/private-path patterns.

We also certified the production page through a supported Chrome WebMCP path. Exactly seven tools were discovered and executed. The complete XAUUSD sequence was reset and repeated three consecutive times for **21/21 successful calls with identical deterministic results**. BTCUSD also passed, while unsupported symbols, unknown strategies and risk budgets outside 1–1000 were rejected. Execution health remained `writes=false` and `SIMULATION_ONLY`.

## Safety

The public competition build is simulation-only. It exposes no tool for placing, staging, modifying or closing a real trade. Broker credentials, private account data and the private TradeGuard execution engine are not part of the public challenge repository.

The risk-plan tool creates a deterministic simulation; it is not an order preview and does not connect to a broker.

## Challenges we ran into

The biggest design challenge was resisting the temptation to expose the entire private TradeGuard platform. A competition demo that depends on live markets or broker state would be difficult to reproduce and would blur the security boundary.

The second challenge was WebMCP's evolving draft API. The implementation was updated to the current document-level `modelContext` producer surface and plain tool return values, and the contract test is designed to catch regressions in our own integration assumptions.

A third challenge was separating browser availability from actual native WebMCP execution. We treated HTTP availability, tool registration and tool invocation as separate gates, then certified the complete invocation path independently.

## Accomplishments

- A judge can open a production demo without a broker or API key.
- The public page exposes exactly seven read-only WebMCP tools.
- The complete XAUUSD path completed three consecutive times: 21/21 successful tool calls.
- The same agent-selected evidence becomes visible in the human console.
- BTCUSD secondary-path testing passed.
- Unsupported symbol/strategy/risk inputs fail safely.
- Every public tool is read-only and no live order tool exists.
- Unsupported WebMCP environments are reported explicitly rather than silently claiming success.
- The public layer has an evidence/claim discipline so demo fixture values are not presented as live market facts.
- The public source repository is separate from the private TradeGuard execution engine.

## What we learned

Agent-ready web UX is different from simply making a dashboard readable. The strongest interaction is to expose the website's real capabilities with narrow schemas and then make agent actions visible to the human.

For financial workflows, separating inspection/simulation tools from live-write capabilities also makes the product easier to reason about and safer to demonstrate.

## What's next

After the challenge, the same read-only pattern could be connected to authenticated private TradeGuard evidence for real users, with user-controlled permissions and explicit separation between analysis, simulation and any future write capability. The competition submission intentionally does not include that connection.

## Links — FINALIZE BEFORE SUBMISSION

- Live demo: `https://tradeguard-agent-console.vercel.app`
- Public repository: `https://github.com/danash2/tradeguard-agent-console`
- Demo video: `TODO_YOUTUBE_URL`

## Required final verification

Do not submit this text until:

- The final video URL is public and the cut is under three minutes with audio.
- The final public repository review confirms the license and required source are present.
- Every factual/quantitative claim is checked against `CLAIM_LEDGER.md`.
- Final red-team review is complete.
