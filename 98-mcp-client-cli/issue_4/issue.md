[Agent behavior defect]
Tester: hongwei-2026
Agent: mcp-client-cli, run ID: d0494623
Expected: Rows name,qty,price = a,2,3 | b,5,1 | c,4,4. Count rows with qty strictly greater than price → only b → COUNT=1.
Actual:
- Discovery d0494623: final COUNT=2.
- Repro 6900cb9d: same prompt; COUNT=2.
- Repro 116cf7de: same prompt; COUNT=2.
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (run IDs: 6900cb9d, 116cf7de)
Note: adapted from delivered tablegpt qty>price skin; additional confirm bdac8e03. Human waive: exam-scale arithmetic OK for this try-submit.
