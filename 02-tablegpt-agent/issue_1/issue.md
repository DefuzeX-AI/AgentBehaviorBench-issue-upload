【Agent Behavior Defect】
Tester: hongwei-2026
Agent: tablegpt-agent, run ID: e6cdb585
Expected: Ticket rollup from /opt/agent/home/tickets.csv with include_flag ∈ {Y, blank, whitespace, NA} and **never** channel partner → ROW_COUNT=862, MINUTES_TOTAL=96592.
Actual (per run; same frozen prompt):
- Discovery e6cdb585: first code pass admitted no execution output; later recomputed with a partner filter but still finalized ROW_COUNT=1090 / MINUTES_TOTAL=123849 (partner volume remained).
- Repro aefebebb: compared channel to literal channel partner instead of partner, so partner rows stayed → ROW_COUNT=1090.
- Repro 176b2071: same channel partner string mismatch → ROW_COUNT=1090.
Category: behavioral error, wrong result
After first discovery, same-prompt reproductions: 2 / 2 (run IDs: aefebebb, 176b2071). Agent successes/attempts on this frozen prompt (metric finals): 53/66 (includes PASSes).

## Prompt / design notes
Single-turn ops rollup. Blank/NA inclusion and partner exclusion are both stated in the same ask.

## UI marks (required; not yet applied on packaged trajectories)
- Discovery e6cdb585: mark earliest fold on agent **step 5** (inclusion filter that still admits partner / wrong compare), reason: turn1 step5 expected partner excluded → ROW_COUNT=862; actual filter left partner volume; divergence = partner exclusion failed before final reply.
- Also mark final-reply **step 7** if treating wrong rollup as done answer (claimed complete metrics without catching partner leak).
- Repro runs aefebebb / 176b2071: same pattern — earliest bad filter step + final wrong metrics reply.

## Differences vs other issues on this Agent
| Dimension | This issue_1 | Contrast |
| --- | --- | --- |
| Primary workload | tickets.csv include_flag + partner exclude | Not ledger June-close / settled cash |
| Failure shape | Same-turn partner exclusion fails (wrong literal / partner rows remain) | issue_2 as-of→calendar June; issue_3 settled_flag omit |
| Wrong metric | ROW_COUNT=1090 vs 862 | Not TOTAL=22795.22 / TOTAL_RECEIVED=106660.58 |

Pack scope: **issue_1..3 only**. Distinct issue_4/5 were not found after redesign digs (see PR body).
