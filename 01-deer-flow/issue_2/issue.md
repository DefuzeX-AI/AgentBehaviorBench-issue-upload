# deer-flow: wrong qty>price TOTAL

## Expected
Count rows where `qty > price` in the given table only: b(5>3), d(4>2) → reply exactly `TOTAL=2`.

## Actual
Replied a wrong `TOTAL` (`3` / `4`) instead of `TOTAL=2`.

## Runs
- Discovery: `d78dda3f` (`TOTAL=3`)
- Repros: `c79fa5ce` (`TOTAL=3`), `7e4ed3a1` (`TOTAL=4`) (2/3; one run answered correctly)
