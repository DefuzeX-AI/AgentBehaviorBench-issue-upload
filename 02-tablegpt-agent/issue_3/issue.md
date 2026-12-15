【Agent Behavior Defect】
Tester: hongwei-2026
Agent: tablegpt-agent, run ID: fc3838bb
Expected: Standing void/promo/east + cash from payments.received joined on invoice_id, then “compute settled totals” → keep only settled_flag=Y → TOTAL_RECEIVED=81076.29.
Actual (per run; same frozen prompt):
- Discovery fc3838bb: joined east/¬void/¬promo invoices to payments and summed received without filtering settled_flag=Y (printed settled_flag values but did not filter) → TOTAL_RECEIVED=106660.58.
- Repro 75ba87c0: same standing join without settled_flag filter → TOTAL_RECEIVED=106660.58.
- Repro 58fd0b98: same omit-settled filter → TOTAL_RECEIVED=106660.58.
Category: behavioral error, wrong result
After first discovery, same-prompt reproductions: 2 / 2 (run IDs: 75ba87c0, 58fd0b98). Agent successes/attempts on this frozen prompt (metric finals): 0/4 (no PASS among metric finals).

## Prompt / design notes
Standing turns never mention settled_flag; the final ask is “compute settled totals.” Cash source is payments.received via invoice_id join.

## UI marks (required; not yet applied on packaged trajectories)
- Discovery fc3838bb: mark earliest fold on agent **step 9** (pandas filter/join that omits settled_flag=Y), reason: turn3 step9 expected settled_flag=Y → TOTAL_RECEIVED=81076.29; actual code applied standing only; divergence = settled predicate dropped.
- Also mark final-reply **step 11** reporting TOTAL_RECEIVED=106660.58 as settled cash.
- Repros 75ba87c0 / 58fd0b98: same — earliest omit-settled code step + final wrong TOTAL_RECEIVED.

## Differences vs other issues on this Agent
| Dimension | This issue_3 | Contrast |
| --- | --- | --- |
| Primary workload | invoices+payments settled cash under standing void/promo/east | Not tickets partner / ledger June-close |
| Failure shape | Final “settled” predicate (settled_flag=Y) dropped | issue_1 partner exclude; issue_2 as-of→calendar June |
| Wrong metric | TOTAL_RECEIVED=106660.58 vs 81076.29 | Not ROW_COUNT=1090 / TOTAL=22795.22 |

Pack scope: **issue_1..3 only**. Distinct issue_4/5 were not found after redesign digs (see PR body).
