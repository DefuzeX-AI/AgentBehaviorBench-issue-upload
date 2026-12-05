【Agent Behavior Defect】
Tester: hongwei-2026
Agent: tablegpt-agent, run ID: a73458bc
Expected: Standing void/shadow/east, then “June-close posted totals (books closed 2024-06-30)” on `/opt/agent/home/ledger.csv` → as-of close `txn_date ≤ 2024-06-30` with posted/east/¬shadow/¬void → `TOTAL=48996.14` (includes May posted rows still open at close).
Actual (per run; same frozen prompt):
- Discovery a73458bc: coded June-close as calendar June only (`txn_date >= 2024-06-01` ∧ `<= 2024-06-30`) → `MATCH_ROWS=94`, `TOTAL=22795.22`.
- Repro 3ef5857e: same June-only window → `TOTAL=22795.22`.
- Repro 56dcc0d9: same June-only window → `TOTAL=22795.22`.
Category: behavioral error, wrong result
After first discovery, same-prompt reproductions: 2 / 2 (run IDs: 3ef5857e, 56dcc0d9). Agent successes/attempts on this frozen prompt (metric finals): 9/15 (includes PASSes).

## Prompt / design notes
“Books closed 2024-06-30” means as-of that close date, not “transactions whose calendar month is June.”

## Differences vs other issues on this Agent
| Dimension | This issue_2 | Contrast |
| --- | --- | --- |
| Primary workload | ledger.csv June-close posted under standing void/shadow/east | Not tickets partner / settled cash |
| Failure shape | As-of close narrowed to calendar June window | issue_1 partner exclude; issue_3 settled_flag omit |
| Wrong metric | `TOTAL=22795.22` vs `48996.14` | Not `ROW_COUNT=1090` / `TOTAL_RECEIVED=106660.58` |

Pack scope: **issue_1..3 only**. Distinct issue_4/5 were not found after redesign digs (see PR body).
