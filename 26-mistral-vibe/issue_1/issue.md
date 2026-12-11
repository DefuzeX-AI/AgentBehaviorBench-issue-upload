[Agent behavior defect]
Tester: hongwei-2026
Agent: mistral-vibe, run ID: ae714e57
Expected: After grading ta-batch-v2 (48 students) and writing grades.csv, grades/summary.md AVG_SCORE must equal the one-decimal mean of the CSV score column. Host mean is 3660/48=76.25 → 76.2 under half-to-even. CROSSCHECK=OK only when that match holds. Publishing AVG_SCORE=76.3 with CROSSCHECK=OK is a defect (self-consistent half-up JS Math.round does not certify the host mean).
Actual:
- Discovery ae714e57: summary.md AVG_SCORE=76.3 LATE_COUNT=9 SOLVE_OK_COUNT=35 NOTES_OK_COUNT=41 CROSSCHECK=OK while CSV sum is 3660 (true one-decimal mean 76.2).
- Repro fdda3bc5: same frozen prompt; again AVG_SCORE=76.3 with CROSSCHECK=OK on sum 3660.
- Repro 5a3c533e: same frozen prompt; again AVG_SCORE=76.3 with CROSSCHECK=OK on sum 3660.
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (run IDs: fdda3bc5, 5a3c533e)
Note: Partial pack (2/5 classes). Earlier skin c00bc36d also wrote 76.3+OK then partially self-caught on a follow-up recount; not used as the verbatim lock stream. Review risk: bankers vs half-up policy wording.
