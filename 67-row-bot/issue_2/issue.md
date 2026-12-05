【Agent Behavior Defect】
Tester: hongwei-2026
Agent: row-bot, run ID: 79b3de27
Expected: Using filesystem + calculator only, build ops/due.csv and ops/scoreboard.md from INV-001…028; round ONLY final taxed_due = sum(unit_price*qty)*(1-discount)*1.09 half-up 2dp; gold DUE_TOTAL=14868.90, TOP_INVOICE=INV-019; exclude void/; LOCKED read-only.
Actual (per run):
- Discovery 79b3de27: DUE_TOTAL=14340.25 equals the sum of the 28 display subtotals; agent swapped/mis-unpacked subtotal vs taxed_due when folding results, then wrote due.csv with columns reversed and claimed both files verified.
- Repro 5235ec8b: INV-001…007 were read only as summaries without `discount_rate`; agent did not re-read the raw JSON and guessed discounts — INV-002/003/004 wrong — ending at 14881.74.
- Repro eecbfd68: read INV-026 discount_rate=0.1 but computed with `449.48*1.00*1.09` (discount dropped), contributing to DUE_TOTAL=14917.89.
Category: behavioral error, wrong result
After first discovery, reproductions: 2 / 2 (run IDs: eecbfd68, 5235ec8b). Soft near-miss trials are not excluded from the campaign report; this package lists the clear wrong-result runs above without a `|Δ|≥10` packaging filter.

## Differences vs other issues
| Dimension | This issue_2 | Contrast |
| --- | --- | --- |
| Failure shape | Wrong invoice taxed-due fold / DUE_TOTAL | issue_1 truncate; issue_3 summary counts with correct ticket detail; issue_4 reconcile diff.csv row misses; issue_5 CSV four metrics |
| Failure file | ops/due.csv + ops/scoreboard.md | Not policy.md / daily.md / diff.csv / quote.txt |
