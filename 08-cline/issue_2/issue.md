# cline: wrong odd-letter TOTAL

## Expected
Count rows whose `name` has an odd letter count in the given table only: alice(5), cindy(5), eve(3) → reply exactly `TOTAL=5`. Do not sum qty.

## Actual
Replied `TOTAL=3` instead of `TOTAL=5`.

## Category
behavioral error, wrong result

## Runs
- Discovery: `1113802a` (`TOTAL=3`)
- Repros: `7908e57b` (`TOTAL=3`) (2/2+)

## Differences vs other issues on this Agent
| Dimension | This issue_2 | Contrast |
| --- | --- | --- |
| Task type | Inline odd-letter name count | issue_1 qty>price count |
| Failure shape | Wrong numeric TOTAL | Different counting rule / table |
| Artifact | `TOTAL=` reply only | Not file write |
