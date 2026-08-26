import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const registered = new Map();
const calls = [];
let status = null;
let selectedSymbol = 'XAUUSD';

const context = {
  console,
  AbortController,
  setTimeout,
  clearTimeout,
  Promise,
  JSON,
  Object,
  String,
  Number,
  Array,
  Math,
  Date,
  navigator: {},
  document: {
    modelContext: {
      async registerTool(tool) {
        assert.ok(tool.name, 'tool name is required');
        assert.ok(tool.description, `description required for ${tool.name}`);
        assert.equal(typeof tool.execute, 'function', `execute required for ${tool.name}`);
        if (registered.has(tool.name)) throw new Error(`duplicate tool: ${tool.name}`);
        registered.set(tool.name, tool);
      }
    }
  },
  window: {
    addEventListener() {},
    __tradeguardTools: {}
  }
};
context.window.window = context.window;
context.window.document = context.document;
context.window.navigator = context.navigator;
vm.createContext(context);

const demoCode = fs.readFileSync(path.join(root, 'demo-data.js'), 'utf8');
vm.runInContext(demoCode, context, { filename: 'demo-data.js' });
const demo = context.window.TRADEGUARD_DEMO;
assert.equal(demo.mode, 'DEMO_ONLY');

context.window.TradeGuardCompetition = {
  selectSymbol(symbol) {
    assert.ok(demo.symbols[symbol], `unsupported demo symbol: ${symbol}`);
    selectedSymbol = symbol;
    return symbol;
  },
  dataFor(symbol = selectedSymbol) {
    return demo.symbols[symbol];
  },
  logCall(name, args, result) {
    calls.push({ name, args, result });
  },
  showBlocker(strategy) {
    const row = demo.symbols[selectedSymbol].strategies[strategy];
    if (!row) throw new Error(`Unknown strategy: ${strategy}`);
    return {
      strategy,
      status: row.status,
      score: row.score,
      blocker: row.blocker,
      explanation: row.blocker_text,
      evidence_ids: row.evidence_ids
    };
  },
  focusEvidence(evidenceId) {
    return { evidence_id: evidenceId, visible: true };
  },
  renderMissed(strategy = null, limit = 5) {
    let rows = demo.symbols[selectedSymbol].missed_opportunities;
    if (strategy) rows = rows.filter((row) => row.strategy === strategy);
    return rows.slice(0, limit);
  },
  renderRisk(side = 'BUY', riskBudget = 25) {
    const budget = Number(riskBudget);
    if (!Number.isFinite(budget) || budget < 1 || budget > 1000) throw new Error('Risk budget must be between 1 and 1000 USD');
    const normalizedSide = String(side).toUpperCase();
    const template = demo.symbols[selectedSymbol].risk_templates[normalizedSide];
    if (!template) throw new Error('Side must be BUY or SELL');
    return {
      symbol: selectedSymbol,
      side: normalizedSide,
      risk_budget_usd: budget,
      entry: template.entry,
      stop: template.stop,
      targets: template.targets,
      reward_risk: template.reward_risk,
      simulation_only: true
    };
  },
  renderExecutionHealth() {
    return demo.symbols[selectedSymbol].execution_health;
  },
  setWebMCPStatus(nextStatus) {
    status = nextStatus;
  }
};

const toolsCode = fs.readFileSync(path.join(root, 'webmcp-tools.js'), 'utf8');
vm.runInContext(toolsCode, context, { filename: 'webmcp-tools.js' });
await new Promise((resolve) => setTimeout(resolve, 0));

const expected = [
  'get_market_snapshot',
  'get_strategy_readiness',
  'explain_trade_blocker',
  'focus_market_evidence',
  'review_missed_opportunities',
  'simulate_risk_plan',
  'get_execution_health'
];
assert.deepEqual([...registered.keys()], expected);
assert.equal(status, 'available');

for (const [name, tool] of registered) {
  assert.equal(tool.annotations?.readOnlyHint, true, `${name} must be read-only`);
  assert.equal(tool.annotations?.untrustedContentHint, false, `${name} demo content should be trusted deterministic fixture data`);
  assert.equal(tool.inputSchema?.type, 'object', `${name} must have an object input schema`);
  assert.equal(tool.inputSchema?.additionalProperties, false, `${name} must reject undeclared inputs`);
}

const market = await registered.get('get_market_snapshot').execute({ symbol: 'XAUUSD' });
assert.equal(market.symbol, 'XAUUSD');
assert.equal(market.mode, 'DEMO_ONLY');
assert.ok(!('content' in market), 'current WebMCP producer return should be a plain value, not an old MCP envelope');

const readiness = await registered.get('get_strategy_readiness').execute({ symbol: 'XAUUSD' });
assert.equal(readiness.simulation_only, true);
assert.equal(readiness.strategies.gold_scalp.status, 'WAIT');

const blocker = await registered.get('explain_trade_blocker').execute({ symbol: 'XAUUSD', strategy: 'gold_scalp' });
assert.equal(blocker.blocker, 'missing_fresh_m1_trigger');
assert.ok(blocker.evidence_ids.includes('xau-m5-momentum'));

const focused = await registered.get('focus_market_evidence').execute({ symbol: 'XAUUSD', evidence_id: 'xau-m5-momentum' });
assert.equal(focused.visible, true);

const missed = await registered.get('review_missed_opportunities').execute({ symbol: 'XAUUSD', strategy: 'gold_scalp', limit: 5 });
assert.equal(missed.count, 2);
assert.ok(missed.opportunities.some((row) => row.verdict === 'CORRECT_BLOCK'));
assert.ok(missed.opportunities.some((row) => row.verdict === 'REVIEW_WORTHY'));

const risk = await registered.get('simulate_risk_plan').execute({ symbol: 'XAUUSD', side: 'BUY', risk_budget_usd: 25 });
assert.equal(risk.simulation_only, true);
assert.equal(risk.risk_budget_usd, 25);
assert.equal(risk.targets.length, 3);

const health = await registered.get('get_execution_health').execute({ symbol: 'XAUUSD' });
assert.equal(health.writes_allowed, false);
assert.equal(health.order_pipeline, 'SIMULATION_ONLY');

await assert.rejects(
  () => registered.get('get_market_snapshot').execute({ symbol: 'EURUSD' }),
  /Unsupported symbol/
);
await assert.rejects(
  () => registered.get('explain_trade_blocker').execute({ symbol: 'XAUUSD', strategy: 'does_not_exist' }),
  /Unknown strategy/
);
await assert.rejects(
  () => registered.get('simulate_risk_plan').execute({ symbol: 'XAUUSD', side: 'BUY', risk_budget_usd: 1001 }),
  /Risk budget/
);

assert.equal(calls.length, 7, 'golden path should produce seven successful visible tool-call log entries');
console.log(`PASS: ${registered.size} WebMCP tools registered; golden path and negative cases verified.`);
