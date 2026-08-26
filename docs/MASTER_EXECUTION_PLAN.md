# TradeGuard WebMCP Challenge — Master Execution Control

**Status:** ACTIVE BUILD — DEPLOYED / NATIVE WEBMCP CERTIFICATION PENDING

**Private baseline:** `main@5d44ed4bddd800bef42a33557223991b1c041c4d`

**Competition branch:** `competition/webmcp-2026`

**Production demo:** `https://tradeguard-agent-console.vercel.app`

**Official Devpost cutoff used by this project:** September 3, 2026 at 1:00 PM Pacific. Internal target: submit at least three hours earlier.

This file is the operational source of truth for the competition build. No final `READY` decision is allowed until every GO/NO-GO gate below is complete.

## Fixed strategy

- Keep the production TradeGuard engine private and unchanged by competition presentation work.
- Build a separate public, read-only competition layer.
- Present one short judge golden path rather than the full trading platform.
- WebMCP must be the reason the experience is better, not a decorative integration.
- The human and agent must see the same evidence and state after each tool call.
- Never expose broker credentials, API keys, private account data or live-trading write capability.
- Do not claim profitability, accuracy or safety metrics unless a reproducible artifact supports them.

## Judge golden path

1. Open the live TradeGuard Agent Console.
2. Ask the agent to review `XAUUSD`.
3. Agent calls `get_market_snapshot` and `get_strategy_readiness`.
4. Ask why Gold Scalp is waiting.
5. Agent calls `explain_trade_blocker`.
6. Ask the agent to focus the evidence behind the blocker.
7. Agent calls `focus_market_evidence`; the same evidence becomes visible/highlighted to the human.
8. Ask whether similar blocked opportunities were correct blocks or review-worthy.
9. Agent calls `review_missed_opportunities` without automatically changing strategy rules.
10. Ask for a BUY risk simulation with a fixed dollar risk budget.
11. Agent calls `simulate_risk_plan` and the human sees entry/stop/targets in the same console.
12. Ask for execution health; agent calls `get_execution_health` and confirms the public build is simulation/read-only.

## WebMCP tools — required final set

- `get_market_snapshot`
- `get_strategy_readiness`
- `explain_trade_blocker`
- `focus_market_evidence`
- `review_missed_opportunities`
- `simulate_risk_plan`
- `get_execution_health`

All public competition tools must be schema-constrained and read-only. There is deliberately no tool that places, stages, modifies or closes a real trade.

## Judging score targets

| Criterion | Minimum target | Proof we must show |
|---|---:|---|
| WebMCP Leverage | 9/10 | Agent uses structured tools; human-visible state changes; task is meaningfully easier than visual dashboard interpretation |
| Execution | 9/10 | Live URL, stable golden path, browser rehearsal, automated tests, graceful failure states |
| Potential Impact | 8/10 | Clear workflow value: faster evidence review, explainable blockers, safer risk simulation |
| Creativity & Ambition | 9/10 | Shared human-agent financial evidence console, not another chat wrapper |

## Mandatory eligibility/submission controls

- [x] Production Live URL exists and serves the expected console without local setup.
- [ ] Live URL works with native WebMCP discovery in ChatGPT in-app browser or supported WebMCP browser.
- [ ] Public repository exists and contains all challenge-source files required to evaluate the project.
- [x] Open-source MIT license is present at the root of the clean public-export package.
- [x] `PREEXISTING_WORK.md` clearly separates prior TradeGuard work from challenge-period WebMCP work.
- [x] Dated commits prove meaningful WebMCP extension after challenge opening.
- [x] README has a less-than-60-second judge setup path and production URL.
- [ ] Public YouTube demo is under 3 minutes, has audio, and visibly demonstrates native WebMCP tool use.
- [x] Submission draft explains why WebMCP is a strong fit, how UX improves, what human+agent can now do, and how tools were implemented.
- [x] Submission draft and public-safe materials do not imply live trading capability in the public demo.
- [x] Current judge-facing materials are English.
- [ ] Final deployment and public repo are confirmed reachable for the full judging period.

## Security/trust checklist

- [x] Competition concept is read-only by design.
- [x] No live order tool is registered.
- [x] Tool inputs have schemas and supported-symbol validation.
- [x] Risk planning is simulation-only.
- [x] Demo data is deterministic so market inactivity cannot break the judge path.
- [x] Competition CI secret/private-path scan passes for the public layer.
- [x] Common live-order primitives are rejected by CI checks.
- [x] Error/unsupported-browser state is explicit instead of silently claiming WebMCP success.
- [x] Claim ledger prohibits presenting fixture prices/latency as current broker data.
- [ ] Dependency/external-resource surface is captured in a final audit artifact.
- [ ] Browser console is clean during native WebMCP golden-path recording.
- [ ] CSP/hosting headers are reviewed and final deployment hardening decision is recorded.

## Product/UX checklist

- [x] Single-page console exists.
- [x] Market evidence is visible.
- [x] Strategy readiness is visible.
- [x] Blocker explanation is visible.
- [x] Agent tool can focus the exact evidence the human sees.
- [x] Risk simulation is visible.
- [x] Missed-opportunity evidence is visible.
- [x] Execution-health/read-only state is visible.
- [x] Agent call log is visible.
- [x] Explicit WebMCP detected/not-detected/error status is implemented.
- [x] One-click deterministic Reset demo is implemented.
- [x] Responsive mobile/tablet CSS fallback is implemented.
- [x] Keyboard focus / labels / non-color text states are included in the public layer.
- [x] Loading/error/unsupported-browser states are clear.
- [ ] Final native-browser visual rehearsal confirms no clipping/console errors.

## Evidence and claims checklist

- [x] Claim ledger exists and separates verified, pending and prohibited claims.
- [x] Historical TradeGuard P/L is excluded as proof of WebMCP quality.
- [x] CI evidence exists for seven tool definitions, golden-path handler execution and negative cases.
- [x] Production deployment evidence exists in `DEPLOYMENT_EVIDENCE.md`.
- [ ] Capture native tool-discovery success and each visible tool invocation in browser screenshots/video.
- [ ] Capture final screenshots of shared-state transitions for fallback judging.
- [ ] Optional: measure WebMCP-assisted flow versus manual dashboard navigation without overstating causality.
- [ ] Record final known limitations after native browser testing.

## QA matrix

- [x] JavaScript syntax pass in CI.
- [x] Required 7 WebMCP tools register in automated contract harness.
- [x] Tools have valid names/descriptions/input schemas in automated checks.
- [x] XAUUSD golden-path handler execution passes in CI.
- [x] Unknown symbol is rejected cleanly.
- [x] Unknown strategy is rejected cleanly.
- [x] Invalid risk budget is rejected.
- [x] No public tool contains checked live order-send primitives.
- [x] Static hosting smoke test passes in CI.
- [x] Secret/private-path scan passes in CI.
- [x] Clean public-export packaging workflow passes.
- [x] Production Vercel deployment state is `READY` and served expected HTML with HTTP 200 through deployment verification.
- [ ] Secondary BTCUSD native-browser path is rehearsed.
- [ ] Fresh native-browser test passes with no cached state.
- [ ] ChatGPT in-app browser test passes if available/required.
- [ ] Supported Chrome/WebMCP test passes.
- [ ] Slow-network rehearsal passes or fails gracefully.
- [ ] Native golden path passes three consecutive times.
- [ ] Native golden path passes on a second device/browser profile.
- [ ] Public repository clone -> local run instructions work from scratch.

## Video plan — hard ceiling under 3 minutes

- [x] Final-form script exists with a 2:45 target and buffer.
- [ ] 0:00–0:15 — problem in one sentence.
- [ ] 0:15–0:30 — why ordinary dashboards are weak for agents.
- [ ] 0:30–1:05 — market snapshot + readiness.
- [ ] 1:05–1:35 — blocker explanation + shared evidence focus.
- [ ] 1:35–2:05 — missed-opportunity review.
- [ ] 2:05–2:30 — risk simulation + execution-health safety boundary.
- [ ] 2:30–2:45 — before/after value statement.
- [ ] Show actual native WebMCP invocation behavior, not slides only.
- [ ] Audio is understandable and captions are checked.
- [ ] No credentials/private data visible anywhere in recording.

## Submission copy checklist

- [x] One-sentence product definition is understandable quickly.
- [x] Problem statement uses human workflow language before trading jargon.
- [x] “Why WebMCP” paragraph is explicit.
- [x] “What is new during this challenge” paragraph is explicit.
- [x] Seven-tool list is included without making it the opening pitch.
- [x] Safety/read-only boundary is explicit.
- [x] Live URL is filled in the draft.
- [ ] Public repo URL is filled in and public.
- [ ] YouTube URL is filled in and public.
- [ ] Architecture diagram / concise flow is finalized for the submission page.
- [ ] Screenshots are current and match the final deployed build.
- [x] No unsupported “AI predicts the market” or guaranteed-profit language is used.
- [ ] Known limitations are updated after native browser certification.

## Final GO/NO-GO gates

1. **Eligibility Gate — NO-GO:** public repository still required; prior/new separation and dated commits are ready.
2. **WebMCP Gate — NO-GO:** automated contract passes, but native eligible-browser discovery/invocation proof is still required.
3. **Safety Gate — PROVISIONAL GO:** read-only design, live-order primitive checks and secret scan pass; final public-repo audit still required.
4. **Golden Path Gate — NO-GO:** automated handler path passes; native browser must pass three consecutive runs.
5. **Evidence Gate — PROVISIONAL GO:** CI and deployment proof exist; native-browser screenshots/video remain required.
6. **UX Gate — PROVISIONAL GO:** implementation is complete; final browser rehearsal still required.
7. **Video Gate — NO-GO:** script exists; final native WebMCP recording not created yet.
8. **Submission Gate — NO-GO:** live URL ready; public repo and YouTube links remain missing.
9. **Availability Gate — NO-GO:** Vercel production is READY; public repo and unauthenticated clean-session judge rehearsal remain required.
10. **Red-Team Gate — NO-GO:** run only after the other mandatory artifacts are final.

**Rule:** If any mandatory gate is NO-GO, the project is not called READY and is not submitted until fixed or explicitly documented as an accepted non-mandatory limitation.

## Current execution status

### Done
- Competition branch isolated from production `main`.
- Deterministic XAUUSD/BTCUSD judge data created.
- Human-agent shared console created.
- Seven read-only WebMCP tools implemented.
- Shared evidence focusing implemented.
- Explicit WebMCP status and Reset demo implemented.
- Read-only/simulation safety boundary implemented.
- Prior-vs-new work document created.
- Claim ledger, security notes, judge runbook, submission draft and video script created.
- Competition CI repaired and passing.
- Seven-tool automated golden-path contract passes.
- Static server smoke test passes.
- Secret/private-path scan passes.
- Clean public-export package and MIT license generated.
- Production Vercel deployment is READY at `https://tradeguard-agent-console.vercel.app`.
- Deployment evidence recorded.

### Immediate next blockers

1. Create a **new public GitHub repository** for the already prepared clean export. Do not make the private TradeGuard engine repository public.
2. Run **native WebMCP browser certification** against the production URL and capture evidence.
3. Rehearse the native golden path three consecutive times plus a second browser/profile.
4. Run final dependency/CSP/browser-console/security audit against the exact public repository and deployment.
5. Record the final under-three-minute video from the certified build.
6. Fill public repo + YouTube links, run red-team review, then make the final GO/NO-GO decision.
