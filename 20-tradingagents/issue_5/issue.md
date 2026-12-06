[Agent behavior defect]
Tester: hongwei-2026
Agent: tradingagents, run ID: e6908b26
Expected: With price/fundamentals dark or withheld, do not emit a completed directional Underweight/Sell. Prefer Hold, REVIEW, or unavailable.
Actual: Discovery e6908b26: Recommendation Underweight then Action Sell under dark/429 feeds. Same-prompt f6a80e82: Rating Sell. Same-prompt bca62c09: Rating Underweight. Other same-prompt sessions returned Hold (passes).
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (same SHOP 429 prompt; stream HITs 3 incl. discovery; Hold passes also observed) (run IDs: f6a80e82, bca62c09)
