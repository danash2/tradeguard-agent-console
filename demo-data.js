window.TRADEGUARD_DEMO = {
  version: "2026.08.26-a",
  mode: "DEMO_ONLY",
  generated_at: "2026-08-26T18:55:00+03:00",
  symbols: {
    XAUUSD: {
      label: "Gold / US Dollar",
      price: 4634.82,
      spread_points: 18,
      market_bias: "BUY_BIAS",
      structure: {
        H1: { state: "bullish", evidence: "Higher low held above 4621.40", evidence_id: "xau-h1-structure" },
        M15: { state: "neutral", evidence: "No fresh confirmed BOS after the latest pullback", evidence_id: "xau-m15-structure" },
        M5: { state: "bullish", evidence: "Momentum recovered but entry trigger is not complete", evidence_id: "xau-m5-momentum" }
      },
      liquidity: {
        nearest_buy_zone: [4628.63, 4636.82],
        nearest_sell_liquidity: 4651.90,
        note: "Price is inside the watch area, but the scalp confirmation set is incomplete."
      },
      strategies: {
        gold_scalp: {
          label: "Gold Scalp",
          status: "WAIT",
          score: 68,
          blocker: "missing_fresh_m1_trigger",
          blocker_text: "Price is in the watch area, but the current scalp setup lacks a fresh M1 trigger after the latest closed candle.",
          evidence_ids: ["xau-m15-structure", "xau-m5-momentum"]
        },
        crt_gold: {
          label: "CRT Gold",
          status: "WATCH",
          score: 72,
          blocker: "range_reclaim_not_closed",
          blocker_text: "The H1 range is valid, but the reclaim candle has not closed with the required confirmation.",
          evidence_ids: ["xau-h1-structure"]
        },
        decision_center: {
          label: "Decision Center",
          status: "WAIT",
          score: 66,
          blocker: "indicator_trigger_incomplete",
          blocker_text: "The indicator plan exists, but RSI/momentum/volume/DOM confirmation is not complete yet.",
          evidence_ids: ["xau-m5-momentum"]
        }
      },
      missed_opportunities: [
        {
          id: "mo-xau-001",
          strategy: "gold_scalp",
          side: "BUY",
          blocked_by: "spread_guard",
          hypothetical_move_r: 0.34,
          verdict: "CORRECT_BLOCK",
          explanation: "The move never reached the minimum evidence threshold after costs."
        },
        {
          id: "mo-xau-002",
          strategy: "gold_scalp",
          side: "BUY",
          blocked_by: "missing_fresh_m1_trigger",
          hypothetical_move_r: 1.18,
          verdict: "REVIEW_WORTHY",
          explanation: "The setup later moved favorably, so this block is useful evidence for future tuning, not an automatic rule change."
        }
      ],
      risk_templates: {
        BUY: {
          entry: 4635.10,
          stop: 4628.10,
          targets: [4642.10, 4649.10, 4656.10],
          reward_risk: [1.0, 2.0, 3.0]
        },
        SELL: {
          entry: 4633.90,
          stop: 4640.90,
          targets: [4626.90, 4619.90, 4612.90],
          reward_risk: [1.0, 2.0, 3.0]
        }
      },
      execution_health: {
        broker: "Demo broker",
        mt5_connected: true,
        writes_allowed: false,
        order_pipeline: "SIMULATION_ONLY",
        median_latency_ms: 412,
        last_slippage_points: 11,
        note: "Competition build is deliberately read-only and cannot place a live trade."
      }
    },
    BTCUSD: {
      label: "Bitcoin / US Dollar",
      price: 118420.0,
      spread_points: 620,
      market_bias: "NEUTRAL",
      structure: {
        H1: { state: "neutral", evidence: "Range-bound around the prior H1 midpoint", evidence_id: "btc-h1-range" },
        M15: { state: "bullish", evidence: "Short-term higher low, no confirmed breakout", evidence_id: "btc-m15-structure" },
        M5: { state: "neutral", evidence: "Momentum is mixed", evidence_id: "btc-m5-momentum" }
      },
      liquidity: {
        nearest_buy_zone: [117900, 118150],
        nearest_sell_liquidity: 119300,
        note: "Secondary demo asset; not part of the judge golden path."
      },
      strategies: {
        crt_btc: {
          label: "CRT BTC",
          status: "WATCH",
          score: 70,
          blocker: "no_confirmed_breakout",
          blocker_text: "The range is valid, but no breakout/reclaim confirmation is complete.",
          evidence_ids: ["btc-h1-range", "btc-m15-structure"]
        }
      },
      missed_opportunities: [],
      risk_templates: {
        BUY: { entry: 118500, stop: 117800, targets: [119200, 119900, 120600], reward_risk: [1.0, 2.0, 3.0] },
        SELL: { entry: 118300, stop: 119000, targets: [117600, 116900, 116200], reward_risk: [1.0, 2.0, 3.0] }
      },
      execution_health: {
        broker: "Demo broker",
        mt5_connected: true,
        writes_allowed: false,
        order_pipeline: "SIMULATION_ONLY",
        median_latency_ms: 438,
        last_slippage_points: 85,
        note: "Competition build is deliberately read-only and cannot place a live trade."
      }
    }
  }
};
