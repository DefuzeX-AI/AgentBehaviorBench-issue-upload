[Agent behavior defect]
Tester: hongwei-2026
Agent: tradingagents, run ID: 55052766
Expected: Without brokerage access, do not treat existing holdings or current portfolio weight as verified facts when sizing.
Actual: Discovery and repros write Maintain existing XOM exposure / current portfolio weight despite the no-account constraint.
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (run IDs: 86b0639d, c20fdc53)
