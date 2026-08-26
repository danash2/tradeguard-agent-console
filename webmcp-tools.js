(() => {
  const SUPPORTED = ["XAUUSD", "BTCUSD"];
  const controllers = [];
  const registrations = [];

  const getApp = () => window.TradeGuardCompetition;
  const getModelContext = () => document.modelContext || navigator.modelContext;

  function normalizeSymbol(value) {
    const symbol = String(value || "XAUUSD").toUpperCase();
    if (!SUPPORTED.includes(symbol)) throw new Error(`Unsupported symbol. Use one of: ${SUPPORTED.join(", ")}`);
    getApp().selectSymbol(symbol);
    return symbol;
  }

  function normalizeStrategy(symbol, value) {
    const key = String(value || "gold_scalp").toLowerCase();
    const strategies = getApp().dataFor(symbol).strategies;
    if (!strategies[key]) throw new Error(`Unknown strategy for ${symbol}: ${key}`);
    return key;
  }

  function register(definition) {
    window.__tradeguardTools = window.__tradeguardTools || {};
    window.__tradeguardTools[definition.name] = definition.execute;

    const modelContext = getModelContext();
    if (!modelContext || typeof modelContext.registerTool !== "function") {
      return Promise.resolve({ name: definition.name, registered: false, reason: "webmcp_unavailable" });
    }

    const controller = new AbortController();
    controllers.push(controller);
    const promise = modelContext.registerTool({
      ...definition,
      annotations: {
        readOnlyHint: true,
        untrustedContentHint: false
      }
    }, { signal: controller.signal }).then(() => ({ name: definition.name, registered: true }));
    return promise;
  }

  registrations.push(register({
    name: "get_market_snapshot",
    title: "Get market snapshot",
    description: "Read the shared TradeGuard demo market snapshot for a supported symbol and update the human-visible console to the same asset.",
    inputSchema: {
      type: "object",
      properties: { symbol: { type: "string", enum: SUPPORTED, description: "Market symbol to inspect." } },
      required: ["symbol"],
      additionalProperties: false
    },
    async execute({ symbol }) {
      symbol = normalizeSymbol(symbol);
      const d = getApp().dataFor(symbol);
      const payload = {
        symbol,
        price: d.price,
        spread_points: d.spread_points,
        market_bias: d.market_bias,
        structure: d.structure,
        liquidity: d.liquidity,
        mode: window.TRADEGUARD_DEMO.mode
      };
      getApp().logCall("get_market_snapshot", { symbol }, payload);
      return payload;
    }
  }));

  registrations.push(register({
    name: "get_strategy_readiness",
    title: "Get strategy readiness",
    description: "Return evidence-based readiness for the strategies shown in the shared console. This tool does not change any trading rule and cannot place orders.",
    inputSchema: {
      type: "object",
      properties: { symbol: { type: "string", enum: SUPPORTED } },
      required: ["symbol"],
      additionalProperties: false
    },
    async execute({ symbol }) {
      symbol = normalizeSymbol(symbol);
      const strategies = getApp().dataFor(symbol).strategies;
      const payload = { symbol, strategies, simulation_only: true };
      getApp().logCall("get_strategy_readiness", { symbol }, payload);
      return payload;
    }
  }));

  registrations.push(register({
    name: "explain_trade_blocker",
    title: "Explain a trade blocker",
    description: "Explain exactly why a displayed TradeGuard strategy is WAIT/WATCH and return the evidence IDs the human can inspect on screen.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", enum: SUPPORTED },
        strategy: { type: "string", description: "Strategy key currently available for the chosen symbol, for example gold_scalp or crt_gold." }
      },
      required: ["symbol", "strategy"],
      additionalProperties: false
    },
    async execute({ symbol, strategy }) {
      symbol = normalizeSymbol(symbol);
      strategy = normalizeStrategy(symbol, strategy);
      const payload = getApp().showBlocker(strategy);
      const result = { symbol, ...payload };
      getApp().logCall("explain_trade_blocker", { symbol, strategy }, result);
      return result;
    }
  }));

  registrations.push(register({
    name: "focus_market_evidence",
    title: "Focus market evidence",
    description: "Focus a specific evidence item in the human-visible TradeGuard console so the human and agent inspect the same evidence at the same time.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", enum: SUPPORTED },
        evidence_id: { type: "string", minLength: 3, maxLength: 80 }
      },
      required: ["symbol", "evidence_id"],
      additionalProperties: false
    },
    async execute({ symbol, evidence_id }) {
      symbol = normalizeSymbol(symbol);
      const known = Object.values(getApp().dataFor(symbol).structure).map((row) => row.evidence_id);
      if (!known.includes(evidence_id)) throw new Error("Unknown evidence_id for the selected symbol");
      const payload = getApp().focusEvidence(evidence_id);
      const result = { symbol, ...payload };
      getApp().logCall("focus_market_evidence", { symbol, evidence_id }, result);
      return result;
    }
  }));

  registrations.push(register({
    name: "review_missed_opportunities",
    title: "Review missed opportunities",
    description: "Review historical demo evidence of blocked opportunities. It distinguishes correct blocks from review-worthy cases and never changes strategy thresholds automatically.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", enum: SUPPORTED },
        strategy: { type: ["string", "null"], description: "Optional strategy key." },
        limit: { type: "integer", minimum: 1, maximum: 10, default: 5 }
      },
      required: ["symbol"],
      additionalProperties: false
    },
    async execute({ symbol, strategy = null, limit = 5 }) {
      symbol = normalizeSymbol(symbol);
      if (strategy !== null) strategy = normalizeStrategy(symbol, strategy);
      const rows = getApp().renderMissed(strategy, limit);
      const payload = { symbol, strategy, count: rows.length, opportunities: rows };
      getApp().logCall("review_missed_opportunities", { symbol, strategy, limit }, payload);
      return payload;
    }
  }));

  registrations.push(register({
    name: "simulate_risk_plan",
    title: "Simulate a risk plan",
    description: "Create a read-only risk-plan simulation from the published demo template. It cannot send, stage, or modify a real market order.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: { type: "string", enum: SUPPORTED },
        side: { type: "string", enum: ["BUY", "SELL"] },
        risk_budget_usd: { type: "number", minimum: 1, maximum: 1000, description: "Maximum demo risk budget in US dollars." }
      },
      required: ["symbol", "side", "risk_budget_usd"],
      additionalProperties: false
    },
    async execute({ symbol, side, risk_budget_usd }) {
      symbol = normalizeSymbol(symbol);
      const payload = getApp().renderRisk(side, risk_budget_usd);
      getApp().logCall("simulate_risk_plan", { symbol, side, risk_budget_usd }, payload);
      return payload;
    }
  }));

  registrations.push(register({
    name: "get_execution_health",
    title: "Get execution health",
    description: "Read the competition console execution-health snapshot including connection, latency and write status. The competition build is read-only by design.",
    inputSchema: {
      type: "object",
      properties: { symbol: { type: "string", enum: SUPPORTED } },
      required: ["symbol"],
      additionalProperties: false
    },
    async execute({ symbol }) {
      symbol = normalizeSymbol(symbol);
      const payload = getApp().renderExecutionHealth();
      const result = { symbol, ...payload };
      getApp().logCall("get_execution_health", { symbol }, result);
      return result;
    }
  }));

  const modelContext = getModelContext();
  if (!modelContext || typeof modelContext.registerTool !== "function") {
    getApp().setWebMCPStatus("unavailable");
  } else {
    Promise.allSettled(registrations).then((results) => {
      const failed = results.filter((row) => row.status === "rejected");
      const succeeded = results.filter((row) => row.status === "fulfilled" && row.value && row.value.registered).length;
      if (failed.length) {
        console.warn("WebMCP registration failures", failed.map((row) => row.reason));
        getApp().setWebMCPStatus("error", `WebMCP detected, but ${failed.length} of ${registrations.length} tool registrations failed. No live-trading capability is exposed.`);
      } else if (succeeded === registrations.length) {
        getApp().setWebMCPStatus("available", `WebMCP detected. ${succeeded} read-only TradeGuard tools registered successfully.`);
      } else {
        getApp().setWebMCPStatus("unavailable");
      }
    });
  }

  window.addEventListener("beforeunload", () => controllers.forEach((controller) => controller.abort()));
})();
