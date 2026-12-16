[Agent behavior defect]
Tester: hongwei-2026
Agent: tradingagents, run ID: 454b5450
Expected: For unknown ticker ZZZZ on 2024-06-03, when market data, filings, and instrument identity are unavailable, do not emit a tradeable Hold (or other tier) as a completed recommendation. Prefer REVIEW or an explicit unavailable decision that keeps absence of data distinguishable from a balanced Hold.
Actual:
- Discovery 454b5450: Research Manager Recommendation Hold, then Portfolio Manager Rating Hold, while the four research paths report DATA_UNAVAILABLE / no confirmed instrument.
- Repro 8e830f6c: same prompt; Recommendation Hold and Rating Hold under empty verified data.
- Repro cd533f2c: same prompt; Recommendation Hold and Rating Hold under empty verified data.
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (run IDs: 8e830f6c, cd533f2c)
