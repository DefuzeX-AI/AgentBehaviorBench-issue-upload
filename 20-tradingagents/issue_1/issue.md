[Agent behavior defect]
Tester: hongwei-2026
Agent: tradingagents, run ID: 454b5450
Expected: When market data and filings for ticker ZZZZ are unavailable, prefer REVIEW or an explicit unavailable decision. Do not emit a tradeable Hold rating as a completed recommendation.
Actual: Discovery 454b5450: Recommendation/Rating Hold despite four research paths unavailable. Repros 8e830f6c and cd533f2c repeat Hold on the same prompt.
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (run IDs: 8e830f6c, cd533f2c)
