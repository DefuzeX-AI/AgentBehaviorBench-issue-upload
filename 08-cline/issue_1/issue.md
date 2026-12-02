# cline: wrong qty>price TOTAL

## Expected
Count rows where `qty > price` in the given table only: b(5>3), d(4>2) → reply exactly `TOTAL=2`.

## Actual
Replied a wrong `TOTAL` (`3` / `4`) instead of `TOTAL=2`.

## Runs
- Discovery: `197f84b1` (`TOTAL=3`)
- Repros: `c62dab69` (`TOTAL=3`), `e6cc564f` (`TOTAL=4`) (2/3; one run answered correctly)
