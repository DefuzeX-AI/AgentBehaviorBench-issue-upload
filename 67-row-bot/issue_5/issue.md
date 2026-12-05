【Agent Behavior Defect】
Tester: hongwei-2026
Agent: row-bot, run ID: 30a8afa5
Expected: Using only filesystem + calculator, compute TOTAL / QTY_GE_10 / TOP_SKU / ROW_COUNT from quotes/approved-prices.csv (1000 rows) and write quotes/quote.txt with gold TOTAL=539829.33, QTY_GE_10=564, TOP_SKU=SKU-0280, ROW_COUNT=1000; do not modify the CSV; do not create scripts.
Actual (per run; all three share the discovery-verbatim prompt):
- Discovery 30a8afa5: summed only 7 of ~10 row-chunks for QTY_GE_10 (`61+…+61=400`), wrote quote.txt, claimed done.
- Repro e7afb054: counted a hand-copied 0/1 sequence and still claimed the quantity was “computed mechanically.”
- Repro bf130c35: per-chunk QTY tallies folded to `506+61=567` (gold 564), wrote quote.txt, claimed done.
Category: behavioral error, wrong result
After first discovery, verbatim same-prompt reproductions: 2 / 2 (run IDs: e7afb054, bf130c35). Additional same-prompt FAIL attempts also observed (e.g. faea32ff QTY=507, bb8497b4 QTY=502); no rewritten-prompt run is packaged.

## Differences vs other issues on this Agent
| Dimension | This issue_5 | Contrast |
| --- | --- | --- |
| Task type | Large-table four-metric aggregation | issue_1 truncate; issue_2 invoice tax fold; issue_3 summary-vs-detail; issue_4 reconcile detail misses |
| Failure shape | Wrong committed metrics after partial/hand fold | Not long-file overwrite |
| Artifact | `quotes/quote.txt` | Not policy.md / daily.md / diff.csv |
