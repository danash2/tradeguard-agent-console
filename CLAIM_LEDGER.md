# TradeGuard Agent Console — Claim Ledger

Every judge-facing factual or quantitative statement must map to reproducible evidence before the project is called READY.

| Claim | Evidence source | Status | Allowed wording |
|---|---|---|---|
| The competition layer exposes seven WebMCP tools. | `webmcp-tools.js` + automated contract test + CI + Chrome WebMCP certification | VERIFIED | “The page exposes seven read-only WebMCP tools.” |
| All competition WebMCP tools are read-only. | Tool annotations + forbidden-token safety test + CI + execution-health certification | VERIFIED | “All public competition tools are read-only and no live order tool is registered.” |
| The public demo cannot place, stage, modify or close a live trade. | No live-write tool; safety scan; negative-case certification | VERIFIED FOR PUBLIC BUILD | “This public build is simulation-only and exposes no live-trading write path.” |
| The same evidence selected by the agent becomes visible to the human. | `focus_market_evidence` + shared UI state + certified WebMCP golden path | VERIFIED | “The agent can focus evidence in the same human-visible console.” |
| The XAUUSD WebMCP golden path completes successfully. | Certification report + JSON results + run screenshots | VERIFIED | “The complete seven-tool XAUUSD path was certified successfully.” |
| The complete golden path is repeatable. | Three reset-and-repeat runs | VERIFIED | “The seven-tool flow completed three consecutive times: 21/21 successful calls with identical deterministic results.” |
| BTCUSD secondary path works. | Certified BTCUSD invocation | VERIFIED | “The secondary BTCUSD path returned CRT BTC `WATCH — 70%` and remained simulation-only.” |
| Invalid symbol/strategy/risk inputs are rejected. | Certified negative cases | VERIFIED | “Unsupported symbols, unknown strategies and risk budgets outside 1–1000 are rejected.” |
| The page works in a supported Chrome WebMCP environment. | Chrome WebMCP certification + screenshots/results | VERIFIED | “The production page was certified in a supported Chrome WebMCP path.” |
| The page works in ChatGPT in-app browser. | Separate in-app browser rehearsal | NOT VERIFIED / NOT REQUIRED FOR SUBMISSION | Do not claim specifically that the in-app browser path was certified. The rules allow judges to use supported Chrome instead. |
| The production live URL is publicly deployed and serves the expected console. | Vercel deployment evidence + HTTP 200 verification | VERIFIED | “The production demo is live at https://tradeguard-agent-console.vercel.app.” |
| The public source repository is available with an open-source license. | `https://github.com/danash2/tradeguard-agent-console` + root MIT license + green Actions | VERIFIED | “The competition-safe source is public under the MIT license.” |
| The successful WebMCP path has no material console error. | Certification console log | VERIFIED WITH COSMETIC LIMITATION | “No functional JavaScript error occurred on the successful path; one non-functional favicon request returned 404.” |
| Manual dashboard review takes longer than WebMCP-assisted review. | Timed A/B usability test | OPTIONAL / NOT MEASURED | Do not state a percentage or time saving until measured. |
| TradeGuard improves trading profitability. | Not part of WebMCP challenge evidence. | PROHIBITED AS COMPETITION CLAIM | Do not claim guaranteed profit, higher win rate, or predictive superiority. |
| The demo market numbers are live market data. | They are deterministic fixtures. | FALSE / PROHIBITED | Always label them deterministic demo evidence. |
| Execution latency shown in the demo is current broker latency. | It is fixture data. | FALSE / PROHIBITED | Describe as demo execution-health evidence only. |

## Rule

If a screenshot, Devpost sentence, README line, video narration, subtitle, social post or judge answer adds a new factual or quantitative claim, add it here first and attach evidence before publication.
