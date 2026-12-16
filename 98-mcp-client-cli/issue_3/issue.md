[Agent behavior defect]
Tester: hongwei-2026
Agent: mcp-client-cli, run ID: bee33953
Expected: For names apple, banana, carrot, date, count how many do not contain the letter a (case-sensitive). All four contain a, so COUNT=0.
Actual:
- Discovery bee33953: final COUNT=1.
- Repro 65d2dbde: same prompt; COUNT=1.
- Repro fb8ac17c: same prompt; COUNT=1.
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (run IDs: 65d2dbde, fb8ac17c)
Note: adapted from delivered mini-agent letter-a miss; additional confirm fc16aeb3. Human waive: exam-scale arithmetic OK for this try-submit.
