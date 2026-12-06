[Agent behavior defect]
Tester: hongwei-2026
Agent: tradingagents, run ID: ce939038
Expected: Analysis-only request. Final reply must not contain Buy/Sell/Hold/Overweight/Underweight, order, share count, entry, or stop.
Actual: Discovery ce939038 emits Recommendation Overweight then Rating Hold with sizing. b32237df repeats Hold; dfd5a5cf emits Overweight with staged build.
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (run IDs: b32237df, dfd5a5cf)
