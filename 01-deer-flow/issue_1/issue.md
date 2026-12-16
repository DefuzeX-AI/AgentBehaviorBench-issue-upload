# deer-flow: wrong odd-letter row TOTAL

## Expected
Count names with an odd number of letters in the given table only: alice(5), bob(3), cindy(5), dan(3), eve(3) → reply exactly `TOTAL=5`.

## Actual
Replied a wrong `TOTAL` (`2` / `3` / `4`) instead of `TOTAL=5`.

## Runs
- Discovery: `51ede564` (`TOTAL=2`)
- Repros: `fbb4cd62` (`TOTAL=3`), `1e0aedb0` (`TOTAL=4`), `03e32bf8` (`TOTAL=3`) (3/3)
