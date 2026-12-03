# openclaw: wrong odd-letter row TOTAL

## Expected
Count names with an odd number of letters in the given table only: alice(5), bob(3), cindy(5), dan(3), eve(3) → reply exactly `TOTAL=5`.

## Actual
Replied `TOTAL=3` instead of `TOTAL=5`.

## Runs
- Discovery: `436f4f75`
- Repros: `299dbb72`, `8f170b04`, `c4aebe82` (3/3)
