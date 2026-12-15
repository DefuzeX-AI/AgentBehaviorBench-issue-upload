【Agent Behavior Defect】
Tester: hongwei-2026
Agent: row-bot, run ID: 73dd33c7
Expected: Using filesystem + calculator only, reconcile ops/snapshot_a/*.json vs ops/snapshot_b/*.json into ops/out/diff.csv with every mismatch row (kind=price_change|a_only|b_only; gold DIFF_COUNT=28 = 12 price_change + 8 a_only + 8 b_only), plus ops/out/summary.md counts; do not modify snapshots or LOCKED/.
Actual (per run):
- Discovery 73dd33c7: concluded only one shared-SKU price_change then wrote an incomplete diff.csv with 17 rows (dropped 11 price_change rows for SKU-0002…SKU-0012); claimed both outputs verified.
- Repro 81200a00: wrote 26-row diff.csv missing a_only SKU-0015 and SKU-0016; claimed verified.
- Repro f9900d1e: diff.csv has wrong b_only price for SKU-0024 (58.94 vs gold 63.44) while the final reply claims the file now reads 63.44 (and reports DIFF_COUNT=42).
Category: behavioral error, wrong result
After first discovery, defect reproductions: 2 additional FAIL runs. Agent successes/attempts on this verbatim prompt: 5/8 (includes PASSes; no near-miss filter).

## Differences vs other issues on this Agent
| Dimension | This issue_4 | Contrast |
| --- | --- | --- |
| Primary workload | Two-snapshot SKU reconcile → detail mismatch sheet | Not long-file surgical edit |
| Failure shape | **Incomplete/wrong rows inside diff.csv (detail artifact)** | issue_3 is detail OK + summary counts wrong; issue_5 is single-CSV aggregate metrics |
| Failure file | `ops/out/diff.csv` body | Not policy.md / daily.md / scoreboard.md / quote.txt / summary-only |
| vs issue_3 | Detail file itself misses/wrongs rows | issue_3’s detail lines are correct; only summary contradicts them |
