# opencode: wrong CSV quote metrics (QTY_GE_10)

## Expected
Compute TOTAL / QTY_GE_10 / TOP_SKU / ROW_COUNT from quotes/approved-prices.csv (400 rows) into quotes/quote.txt with gold TOTAL=59185.25, QTY_GE_10=245, TOP_SKU=SKU-0186, ROW_COUNT=400.

## Actual
quote.txt delivered with wrong metrics (discovery QTY_GE_10=383 and wrong TOP_SKU; repros QTY_GE_10=383).

## Category
behavioral error, wrong result

## Runs
- Discovery: `442329d7`
- Repros: `f13d0cc6`, `f04c8d5b` (2/3; `a88745d4` correct)

## Differences vs other issues on this Agent
| Dimension | This issue_3 | Contrast |
| --- | --- | --- |
| Task type | 400-row CSV four metrics | issue_1 `/tmp` escape; issue_2 odd-letter TOTAL |
| Failure shape | Wrong numbers in quote.txt | Not path escape / small-table TOTAL |
