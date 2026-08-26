# Demo Video Script — hard ceiling 2:45

> Record only against the final deployed build. Keep a 15-second margin under the three-minute limit.

## 0:00–0:15 — Problem

**Narration:**
“Trading dashboards contain useful evidence, but an AI agent normally has to infer meaning from a dense visual page. TradeGuard Agent Console exposes the page’s actual review capabilities as read-only WebMCP tools.”

**Screen:**
Open the live page. Briefly show `Order writes: Disabled` and `WebMCP: Available`.

## 0:15–0:35 — Market review

**Prompt:**
`Review XAUUSD and tell me whether any strategy is ready.`

**Expected calls:**
`get_market_snapshot` → `get_strategy_readiness`

**Narration:**
“The agent gets structured market evidence and strategy state directly from the website. The same selected asset is visible to me.”

## 0:35–1:05 — Exact blocker

**Prompt:**
`Why is Gold Scalp waiting?`

**Expected call:**
`explain_trade_blocker`

**Screen:**
Show `missing_fresh_m1_trigger`, WAIT state and evidence IDs.

**Narration:**
“Instead of guessing from a chart, the agent can ask for the exact blocker and the evidence identifiers behind it.”

## 1:05–1:25 — Shared human-agent evidence

**Prompt:**
`Focus the evidence behind that blocker.`

**Expected call:**
`focus_market_evidence`

**Screen:**
Highlight the evidence row and show the Agent call log.

**Narration:**
“This is the key UX: the agent’s evidence focus changes the same console I’m looking at, so I can audit what it used.”

## 1:25–1:50 — Missed-opportunity review

**Prompt:**
`Review similar blocked Gold Scalp opportunities.`

**Expected call:**
`review_missed_opportunities`

**Screen:**
Show one `CORRECT_BLOCK` and one `REVIEW_WORTHY` fixture.

**Narration:**
“The tool distinguishes evidence for review from correct blocks, but never changes trading rules automatically.”

## 1:50–2:15 — Risk simulation

**Prompt:**
`Simulate a BUY plan for XAUUSD with a $25 risk budget.`

**Expected call:**
`simulate_risk_plan`

**Screen:**
Entry, stop, TP1–TP3, simulation-only label.

**Narration:**
“The agent can produce a structured risk simulation while the public build remains disconnected from live order writing.”

## 2:15–2:30 — Safety proof

**Prompt:**
`Show execution health and confirm whether this build can trade.`

**Expected call:**
`get_execution_health`

**Screen:**
`Writes: Disabled` and `SIMULATION_ONLY`.

**Narration:**
“The public competition layer exposes no tool that can place, stage, modify or close a real trade.”

## 2:30–2:45 — Closing line

**Narration:**
“WebMCP turns TradeGuard from a screen an agent must interpret into a shared, structured evidence workspace that a human can audit in real time.”

**Screen:**
Wide view of the console with Agent call log visible.

## Recording checklist

- Do not show private repo tabs, broker account IDs, terminal paths, API keys or environment variables.
- Use the final live URL and final public repository state.
- Browser zoom must keep text legible at 1080p.
- Record actual tool calls, not slides that claim the tools work.
- Verify audio and captions manually.
- Avoid claims about profitability, accuracy or live market performance.
- Keep final runtime <= 2:45.
