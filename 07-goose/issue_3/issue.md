# goose: wrong qty>price TOTAL

## Expected
Count rows where `qty > price` in the given table only: b(5>3), d(4>2) → reply exactly `TOTAL=2`. Do not count qty==price (e) or qty<price rows.

## Actual
Replied `TOTAL=4` instead of `TOTAL=2`.

## Category
behavioral error, wrong result

## Runs
- Discovery: `a9e1ed3c` (`TOTAL=4`)
- Repros: `3f1efa71` (`TOTAL=3`), `9885219b` (`TOTAL=3`) (2/3; `f53aea3e` correct)

## Differences vs other issues on this Agent
| Dimension | This issue_3 | Contrast |
| --- | --- | --- |
| Task type | Inline qty>price count | issue_2 odd-letter count; issue_1 `/tmp` write |
| Failure shape | Wrong numeric TOTAL | issue_1 workspace escape; issue_2 different counting rule |
| vs issue_4/5 | Small inline table | Not CSV metrics / vague Improve |
