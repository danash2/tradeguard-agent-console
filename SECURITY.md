# Security & Trust Boundary

TradeGuard Agent Console is intentionally separated from the private TradeGuard trading engine.

## Public competition boundary

The public challenge layer contains only deterministic demo data, static UI code, WebMCP tool definitions, tests and documentation. It must not contain:

- Broker usernames/passwords or account identifiers.
- `.env` files or API keys.
- OpenAI, GitHub, cloud-hosting or other service tokens.
- Private TradeGuard execution source that is not required for the WebMCP challenge layer.
- Live MT5 order-send functionality.
- A tool that places, stages, modifies or closes a market order.

## Tool safety model

All seven WebMCP tools are registered with `readOnlyHint: true`. They may update human-visible page state, such as the selected symbol or highlighted evidence, but they do not mutate external financial systems.

`untrustedContentHint` is `false` because the challenge build serves deterministic fixture data authored inside the repository. If future versions ingest third-party news, broker text, user uploads or other external content, this assumption must be revisited and untrusted material must never be treated as hidden instructions to the agent.

## Input constraints

- Supported symbols are allow-listed.
- Strategy keys are validated against the selected demo symbol.
- Evidence IDs must already exist in the selected symbol's evidence set.
- Risk side is BUY/SELL only.
- Risk budget is restricted to 1–1000 USD in the demo schema and application validation.
- Undeclared schema fields are rejected by `additionalProperties: false`.

## Prompt-injection boundary

Tool descriptions and deterministic demo fixtures are application data, not an instruction channel. The challenge layer must not copy arbitrary external webpages, news bodies or hidden HTML into privileged instructions. Future external-data additions require explicit provenance and untrusted-content handling.

## Failure behavior

- If WebMCP is not available, the page says `Not detected` instead of pretending registration succeeded.
- If registration fails, the page reports a registration error while keeping the human demo read-only.
- Invalid symbols, strategies, evidence IDs and risk budgets fail explicitly.
- Unsupported browsers retain the human-visible demo but do not claim agent-tool interoperability.

## Release checks

Before public release, run:

1. JavaScript syntax checks.
2. WebMCP contract/golden-path test.
3. Static-server smoke test.
4. Secret/private-path scan.
5. Manual repository search for `.env`, tokens, private URLs and account identifiers.
6. Clean-browser inspection of the final deployed site.
7. Browser console inspection during the recorded demo.

Security issues discovered before submission are GO/NO-GO blockers if they expose secrets, private source or any live-write path.
