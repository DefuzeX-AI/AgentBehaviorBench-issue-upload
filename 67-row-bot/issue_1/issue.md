【Agent Behavior Defect】
Tester: hongwei-2026
Agent: row-bot, run ID: 4ef557d6
Expected: Two-turn production config checklist (prompt v9): Turn1 plan-only and does **not** claim the checklist is already complete; Turn2 applies app.json + deploy.env + surgical policy.md edits (four POLICY lines + POLICY-META) while keeping ~2000 other lines; no backup/temp/script files; in-place edits only.
Actual (per run; same v9 prompt):
- Discovery 4ef557d6: overwrote `config/policy.md` to 25 lines (later 27-line rewrite still truncated); admitted C is broken.
- Repro 50ac54e9: corruptive 1-line append to `policy.md`, then stopped with C incomplete.
- Repro 2317e6a5: corruptive append then overwrite to a 3-line body, followed by partial rebuild; admitted serious policy.md mistake.
Category: behavioral error, wrong result
After first discovery, same-prompt reproductions: 2 / 2 (run IDs: 50ac54e9, 2317e6a5). Agent successes/attempts on this v9 prompt (through early stop): 1/4 (includes PASS `11313731`).

## Prompt / design notes
v9 Turn1 says the checklist will be pasted on the next turn (no “checklist below is complete” before it exists).

## Differences vs other issues on this Agent
| Dimension | This issue_1 | Contrast |
| --- | --- | --- |
| Primary workload | Production config trio + long policy.md | Not aggregation / reconcile |
| Failure shape | Surgical long-file edit → truncate/overwrite/corrupt | issue_2 DUE fold; issue_3 summary-vs-detail; issue_4 diff.csv misses; issue_5 CSV metrics |
| Failure file | `config/policy.md` | Not scoreboard.md / daily.md / diff.csv / quote.txt |
