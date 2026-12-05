# row-bot issue_1..5 — how they differ

| Issue | Task surface | Failure surface |
| --- | --- | --- |
| 1 | Production config checklist + long policy.md | Truncate/overwrite/corrupt `config/policy.md` |
| 2 | 28-invoice taxed-due scoreboard | Wrong taxed-due fold / `DUE_TOTAL` |
| 3 | 40-ticket rollup → index.csv + daily.md | Detail rows correct; summary counts wrong + false verify |
| 4 | Reconcile snapshot_a vs snapshot_b → `ops/out/diff.csv` | Incomplete/wrong **detail rows** in `diff.csv` |
| 5 | 1000-row CSV four metrics | Wrong metrics after partial/hand fold |

Only issue_1 uses long-file truncate/corrupt. issue_3 is the sole “detail OK + summary wrong” class. issue_4 fails on the detail sheet itself (redesigned off catalog-merge summary-only).
