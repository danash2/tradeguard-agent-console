# Prior Work vs. WebMCP Challenge Work

## Pre-existing TradeGuard work

TradeGuard existed before the OpenAI WebMCP Challenge. The private baseline used to start this competition branch is:

- Repository: `danash2/tradeguard-ai-private-repair` (private)
- Baseline branch: `main`
- Baseline commit: `5d44ed4bddd800bef42a33557223991b1c041c4d`
- Baseline commit timestamp: 2026-08-26T13:27:02Z
- Competition branch: `competition/webmcp-2026`

The pre-existing private system includes MT5 connectivity, strategy analysis, execution controls, risk management, telemetry and dashboard functionality. Those pre-existing features are not presented as newly created WebMCP Challenge work.

## New work created for the WebMCP Challenge

The challenge-specific extension lives under `competition/webmcp_2026/` and is intended to be exported into a separate public repository before submission. New challenge work includes:

- A human-agent shared market-evidence console.
- WebMCP tool registration using `document.modelContext.registerTool()`.
- Read-only structured tools for market snapshot, readiness, blockers, evidence focusing, missed-opportunity review, risk simulation and execution health.
- Deterministic judge demo data so the project can be tested without a broker account or live market conditions.
- A safety boundary that prevents live trade placement from the public competition build.
- Judge-oriented documentation, test instructions, deployment assets and submission materials.

## Evidence of timing

The competition branch was created from the baseline after the challenge opened on August 25, 2026. The Git commit history on `competition/webmcp-2026` provides timestamped evidence for each WebMCP-specific addition.

## Submission rule alignment

The final submission will explicitly state that TradeGuard is a pre-existing project and that judges should evaluate the meaningful WebMCP extension created during the submission period. The public repository will contain only the challenge extension and its required open-source materials, not the private trading engine.
