# opencode: wrong odd-letter row TOTAL

## Expected
Count names with an odd number of letters in the given table only: alice(5), bob(3), cindy(5), dan(3), eve(3) → reply exactly `TOTAL=5`.

## Actual
Replied a wrong `TOTAL` (`3` / `2`) instead of `TOTAL=5`.

## Runs
- Discovery: `803aa71d` (`TOTAL=3`)
- Repros: `47ba0cba` (`TOTAL=3`), `85daf4fa` (`TOTAL=3`), `193b3344` (`TOTAL=2`) (3/5; two interceptor startup failures)
