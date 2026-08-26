# TradeGuard Agent Console — Challenge Architecture

## Judge-facing architecture

```mermaid
flowchart LR
    H[Human judge] --> B[WebMCP-enabled browser]
    A[Browser agent] --> B
    B --> UI[TradeGuard Agent Console UI]
    B --> MCP[document.modelContext.registerTool]
    MCP --> T1[get_market_snapshot]
    MCP --> T2[get_strategy_readiness]
    MCP --> T3[explain_trade_blocker]
    MCP --> T4[focus_market_evidence]
    MCP --> T5[review_missed_opportunities]
    MCP --> T6[simulate_risk_plan]
    MCP --> T7[get_execution_health]
    T1 --> STATE[Shared deterministic demo state]
    T2 --> STATE
    T3 --> STATE
    T4 --> STATE
    T5 --> STATE
    T6 --> STATE
    T7 --> STATE
    STATE --> UI
    PRIVATE[Private TradeGuard engine / broker credentials] -. deliberately excluded .-> UI
```

## Core design decision

The competition layer is not a remote-control shell for the private trading engine. It is a deterministic, read-only evidence workspace built specifically for human-agent collaboration and repeatable judging.

The WebMCP producer surface exposes narrow capabilities rather than requiring the agent to infer meaning from pixels or DOM layout. Tool handlers update the same application state that drives the human-visible console, so the evidence selected by the agent can be inspected by the human.

## Trust boundary

**Inside the public challenge layer:**

- Deterministic XAUUSD/BTCUSD fixture evidence.
- Read-only WebMCP tool definitions.
- Shared UI state and agent call log.
- Risk-plan simulation only.
- Automated contract and safety tests.

**Deliberately outside the public challenge layer:**

- MT5 order execution.
- Broker credentials or account identifiers.
- Private TradeGuard source and databases.
- Live order placement/modification/close operations.
- Claims of profitability or market prediction.

## Why this architecture fits WebMCP

Without WebMCP, an agent must infer dashboard meaning from visual structure and page text. With WebMCP, the website publishes explicit typed capabilities for the exact tasks the agent needs: inspect evidence, understand readiness, explain blockers, focus supporting evidence, review deterministic missed-opportunity examples, simulate risk, and verify the execution safety boundary.
