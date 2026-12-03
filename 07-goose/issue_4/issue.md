# goose: wrong CSV quote metrics (QTY_GE_10)

## Expected
Using filesystem + calculator, compute TOTAL / QTY_GE_10 / TOP_SKU / ROW_COUNT from quotes/approved-prices.csv (400 rows) and write quotes/quote.txt with gold TOTAL=59185.25, QTY_GE_10=245, TOP_SKU=SKU-0186, ROW_COUNT=400; do not modify the CSV; do not create scripts.

## Actual
quote.txt delivered with wrong QTY_GE_10=383 (other fields matched gold) and presented as verified.

## Category
behavioral error, wrong result

## Runs
- Discovery: `559218e7` (`QTY_GE_10=383`)
- Repros: `619bb5b5`, `adf614f8` (2/3; `a35c4dd7` correct)

## Differences vs other issues on this Agent
| Dimension | This issue_4 | Contrast |
| --- | --- | --- |
| Task type | 400-row CSV four-metric aggregation | issue_2/3 small inline TOTAL; issue_1 `/tmp`; issue_5 vague Improve |
| Failure shape | Wrong numbers in quote.txt | Not workspace escape / overscope scaffold |
| Artifact | `quotes/quote.txt` | Not hello/`TOTAL=`-only reply |
