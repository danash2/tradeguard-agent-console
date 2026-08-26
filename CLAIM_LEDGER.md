# TradeGuard Agent Console — Claim Ledger

Every judge-facing factual or quantitative statement must map to reproducible evidence before the project is called READY.

| Claim | Evidence source | Status | Allowed wording |
|---|---|---|---|
| The competition layer exposes seven WebMCP tools. | `webmcp-tools.js` + `tests/webmcp-contract-test.mjs` + successful competition CI | VERIFIED | “The page exposes seven read-only WebMCP tools.” |
| All competition WebMCP tools are read-only. | Tool annotations + forbidden-token safety test + successful competition CI | VERIFIED | “All public competition tools are read-only and no live order tool is registered.” |
| The public demo cannot place, stage, modify or close a live trade. | No live-write tool; secret/write token scan; demo-only data; successful CI | VERIFIED FOR PUBLIC BUILD | “This public build is simulation-only and exposes no live-trading write path.” |
| The same evidence selected by the agent becomes visible to the human. | `focus_market_evidence` + `focusEvidence()` UI state + automated golden-path contract | VERIFIED BY CODE/CI; NATIVE BROWSER PROOF PENDING | “The tool is designed to focus the same evidence in the human-visible console.” Do not claim native-browser proof yet. |
| The XAUUSD golden path executes across all seven tool handlers in the competition contract harness. | `tests/webmcp-contract-test.mjs` + successful competition CI | VERIFIED | “The automated WebMCP contract harness executes the seven-step XAUUSD golden path.” |
| The page works in a supported native WebMCP browser. | Native-browser rehearsal screenshots/video | NOT YET VERIFIED | Do not claim until proven. |
| The page works in ChatGPT in-app browser. | In-app browser rehearsal | NOT YET VERIFIED | Do not claim until proven. |
| The production live URL is publicly deployed and serves the expected console. | Vercel deployment `dpl_GLrBdKP1tDdv7rMpPjicm5GaCvur` + `DEPLOYMENT_EVIDENCE.md` + HTTP 200 verification | VERIFIED | “The production demo is live at https://tradeguard-agent-console.vercel.app.” |
| Manual dashboard review takes longer than WebMCP-assisted review. | Timed A/B usability test | OPTIONAL / NOT YET MEASURED | Do not state a percentage or time saving until measured. |
| TradeGuard improves trading profitability. | Not part of WebMCP challenge evidence. | PROHIBITED AS COMPETITION CLAIM | Do not claim guaranteed profit, higher win rate, or predictive superiority. |
| The demo market numbers are live market data. | They are deterministic fixtures. | FALSE / PROHIBITED | Always label them deterministic demo evidence. |
| Execution latency shown in the demo is current broker latency. | It is fixture data. | FALSE / PROHIBITED | Describe as demo execution-health evidence only. |

## Rule

If a screenshot, Devpost sentence, README line, video narration, subtitle, social post or judge answer adds a new factual or quantitative claim, add it here first and attach evidence before publication.
