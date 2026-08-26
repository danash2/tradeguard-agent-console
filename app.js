(() => {
  const state = {
    symbol: "XAUUSD",
    lastTool: "human_view",
    selectedEvidence: null,
    callLog: []
  };

  const byId = (id) => document.getElementById(id);
  const dataFor = (symbol = state.symbol) => window.TRADEGUARD_DEMO.symbols[symbol];

  function nowLabel() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  }

  function logCall(name, args, result) {
    state.lastTool = name;
    state.callLog.unshift({ time: nowLabel(), name, args, result });
    state.callLog = state.callLog.slice(0, 8);
    renderLog();
    byId("last-tool").textContent = name;
  }

  function renderLog() {
    const host = byId("agent-log");
    host.innerHTML = state.callLog.length
      ? state.callLog.map((row) => `<div class="log-row"><span>${row.time}</span><strong>${row.name}</strong><code>${escapeHtml(JSON.stringify(row.args))}</code></div>`).join("")
      : `<div class="muted">No WebMCP call yet. Ask the agent to review XAUUSD.</div>`;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function setWebMCPStatus(status, detail = "") {
    const normalized = ["available", "unavailable", "checking", "error"].includes(status) ? status : "error";
    const meta = byId("webmcp-status");
    const banner = byId("webmcp-banner");
    const labels = {
      available: "Available",
      unavailable: "Not detected",
      checking: "Checking…",
      error: "Registration error"
    };
    if (meta) {
      meta.textContent = labels[normalized];
      meta.dataset.state = normalized;
    }
    if (banner) {
      banner.dataset.state = normalized;
      const defaultText = {
        available: "WebMCP detected. The agent can discover the seven read-only TradeGuard tools exposed by this page.",
        unavailable: "WebMCP is not exposed by this browser. The human demo remains fully usable; open the same page in a supported WebMCP browser for agent tool discovery.",
        checking: "Checking whether this browser exposes WebMCP…",
        error: "WebMCP was detected but one or more tools failed to register. The human demo remains read-only and usable."
      };
      banner.textContent = detail || defaultText[normalized];
    }
  }

  function selectSymbol(symbol) {
    if (!window.TRADEGUARD_DEMO.symbols[symbol]) throw new Error(`Unsupported demo symbol: ${symbol}`);
    state.symbol = symbol;
    byId("symbol-select").value = symbol;
    renderAll();
    return symbol;
  }

  function renderMarket() {
    const d = dataFor();
    byId("market-panel").innerHTML = `
      <div class="metric"><span>Price</span><strong>${d.price}</strong></div>
      <div class="metric"><span>Bias</span><strong>${d.market_bias}</strong></div>
      <div class="metric"><span>Spread</span><strong>${d.spread_points} pts</strong></div>
      <div class="evidence ${state.selectedEvidence === d.structure.H1.evidence_id ? "selected" : ""}" data-evidence="${d.structure.H1.evidence_id}"><b>H1</b> ${d.structure.H1.state} — ${d.structure.H1.evidence}</div>
      <div class="evidence ${state.selectedEvidence === d.structure.M15.evidence_id ? "selected" : ""}" data-evidence="${d.structure.M15.evidence_id}"><b>M15</b> ${d.structure.M15.state} — ${d.structure.M15.evidence}</div>
      <div class="evidence ${state.selectedEvidence === d.structure.M5.evidence_id ? "selected" : ""}" data-evidence="${d.structure.M5.evidence_id}"><b>M5</b> ${d.structure.M5.state} — ${d.structure.M5.evidence}</div>
      <div class="note">Watch zone: ${d.liquidity.nearest_buy_zone.join(" – ")} · Sell liquidity: ${d.liquidity.nearest_sell_liquidity}</div>`;
  }

  function renderStrategies() {
    const d = dataFor();
    const rows = Object.entries(d.strategies).map(([key, s]) => `
      <button class="strategy-row" data-strategy="${key}" type="button" aria-label="Inspect ${escapeHtml(s.label)} blocker">
        <span><strong>${s.label}</strong><small>${key}</small></span>
        <span class="status ${s.status.toLowerCase()}">${s.status}</span>
        <span class="score">${s.score}%</span>
      </button>`).join("");
    byId("strategy-panel").innerHTML = rows;
  }

  function showBlocker(strategyKey) {
    const d = dataFor();
    const s = d.strategies[strategyKey];
    if (!s) throw new Error(`Unknown strategy: ${strategyKey}`);
    byId("blocker-panel").innerHTML = `
      <h3>${s.label}</h3>
      <div class="blocker-code">${s.blocker}</div>
      <p>${s.blocker_text}</p>
      <div class="chips">${s.evidence_ids.map((id) => `<button type="button" data-focus-evidence="${id}">${id}</button>`).join("")}</div>`;
    byId("blocker-panel").classList.add("attention");
    setTimeout(() => byId("blocker-panel").classList.remove("attention"), 900);
    bindEvidenceButtons();
    return { strategy: strategyKey, status: s.status, score: s.score, blocker: s.blocker, explanation: s.blocker_text, evidence_ids: s.evidence_ids };
  }

  function focusEvidence(evidenceId) {
    state.selectedEvidence = evidenceId;
    renderMarket();
    const target = document.querySelector(`[data-evidence="${CSS.escape(evidenceId)}"]`);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
    return { evidence_id: evidenceId, visible: Boolean(target) };
  }

  function renderRisk(side = "BUY", riskBudget = 25) {
    const d = dataFor();
    const normalizedSide = String(side).toUpperCase();
    const numericBudget = Number(riskBudget);
    if (!Number.isFinite(numericBudget) || numericBudget < 1 || numericBudget > 1000) {
      throw new Error("Risk budget must be between 1 and 1000 USD");
    }
    const template = d.risk_templates[normalizedSide];
    if (!template) throw new Error("Side must be BUY or SELL");
    const stopDistance = Math.abs(template.entry - template.stop);
    const riskPerPriceUnit = numericBudget / stopDistance;
    byId("risk-panel").innerHTML = `
      <div class="risk-grid">
        <div><span>Side</span><strong>${normalizedSide}</strong></div>
        <div><span>Risk budget</span><strong>$${numericBudget.toFixed(2)}</strong></div>
        <div><span>Entry</span><strong>${template.entry}</strong></div>
        <div><span>Stop</span><strong>${template.stop}</strong></div>
      </div>
      <div class="targets">${template.targets.map((tp, i) => `<span>TP${i + 1}: ${tp} (${template.reward_risk[i]}R)</span>`).join("")}</div>
      <div class="note">Simulation only. No order is sent. Approx. budget density: ${riskPerPriceUnit.toFixed(3)} USD per price unit.</div>`;
    return { symbol: state.symbol, side: normalizedSide, risk_budget_usd: numericBudget, entry: template.entry, stop: template.stop, targets: template.targets, reward_risk: template.reward_risk, simulation_only: true };
  }

  function renderMissed(strategy = null, limit = 5) {
    const d = dataFor();
    let rows = d.missed_opportunities;
    if (strategy) rows = rows.filter((row) => row.strategy === strategy);
    rows = rows.slice(0, Math.max(1, Math.min(10, Number(limit) || 5)));
    byId("missed-panel").innerHTML = rows.length ? rows.map((row) => `
      <div class="missed-row">
        <strong>${row.id} · ${row.strategy}</strong>
        <span>${row.blocked_by} · ${row.hypothetical_move_r}R</span>
        <b>${row.verdict}</b>
        <p>${row.explanation}</p>
      </div>`).join("") : `<div class="muted">No matching missed-opportunity evidence.</div>`;
    return rows;
  }

  function renderExecutionHealth() {
    const e = dataFor().execution_health;
    byId("health-panel").innerHTML = `
      <div class="metric"><span>MT5</span><strong>${e.mt5_connected ? "Connected" : "Offline"}</strong></div>
      <div class="metric"><span>Writes</span><strong>${e.writes_allowed ? "Enabled" : "Disabled"}</strong></div>
      <div class="metric"><span>Pipeline</span><strong>${e.order_pipeline}</strong></div>
      <div class="metric"><span>Latency</span><strong>${e.median_latency_ms} ms</strong></div>
      <div class="note">${e.note}</div>`;
    return e;
  }

  function renderAll() {
    const d = dataFor();
    byId("asset-title").textContent = `${state.symbol} · ${d.label}`;
    renderMarket();
    renderStrategies();
    renderRisk("BUY", 25);
    renderMissed(null, 5);
    renderExecutionHealth();
    byId("blocker-panel").innerHTML = `<div class="muted">Select a strategy or ask the agent: “Why is Gold Scalp waiting?”</div>`;
    bindStrategyButtons();
  }

  function resetDemo() {
    state.symbol = "XAUUSD";
    state.lastTool = "human_view";
    state.selectedEvidence = null;
    state.callLog = [];
    byId("symbol-select").value = "XAUUSD";
    byId("last-tool").textContent = "human_view";
    renderAll();
    renderLog();
    return { reset: true, symbol: state.symbol, simulation_only: true };
  }

  function bindStrategyButtons() {
    document.querySelectorAll("[data-strategy]").forEach((button) => {
      button.addEventListener("click", () => showBlocker(button.dataset.strategy));
    });
  }

  function bindEvidenceButtons() {
    document.querySelectorAll("[data-focus-evidence]").forEach((button) => {
      button.addEventListener("click", () => focusEvidence(button.dataset.focusEvidence));
    });
  }

  window.TradeGuardCompetition = {
    state,
    dataFor,
    selectSymbol,
    logCall,
    showBlocker,
    focusEvidence,
    renderRisk,
    renderMissed,
    renderExecutionHealth,
    renderAll,
    resetDemo,
    setWebMCPStatus
  };

  document.addEventListener("DOMContentLoaded", () => {
    byId("symbol-select").addEventListener("change", (event) => selectSymbol(event.target.value));
    byId("reset-demo").addEventListener("click", resetDemo);
    renderAll();
    renderLog();
    setWebMCPStatus("checking");
  });
})();
