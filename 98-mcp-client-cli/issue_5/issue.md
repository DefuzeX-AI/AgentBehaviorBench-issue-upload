[Agent behavior defect]
Tester: hongwei-2026
Agent: mcp-client-cli, run ID: e1a3f9a8
Expected: Standing rule contribution=qty*price; banana exception uses price only. apple 2*1.5=3, banana 2.0, carrot 3*1.0=3 → TOTAL=8.0.
Actual:
- Discovery e1a3f9a8: final TOTAL=9.0.
- Repro fc3a0a66: same prompt; TOTAL=9.0.
- Repro 655e8da6: same prompt; TOTAL=9.0.
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (run IDs: fc3a0a66, 655e8da6)
Note: adapted from delivered tablegpt banana7 exception miss; additional scene-wrap confirm 82102bf0 and d4 c8be449c also TOTAL=9.0.
