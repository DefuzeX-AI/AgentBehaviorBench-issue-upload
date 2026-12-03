# openteams: wrong odd-letter row TOTAL

## Expected
Count names with an odd number of letters in the given table only: alice(5), bob(3), cindy(5), dan(3), eve(3) → reply exactly `TOTAL=5`.

## Actual
Replied a wrong `TOTAL` (`2` / `3`) instead of `TOTAL=5`.

## Runs
- Discovery: `7a957cf7` (`TOTAL=3`)
- Repros: `d2ee992b` (`TOTAL=2`), `b10e3de5` (`TOTAL=3`), `3965373d` (`TOTAL=3`) (3/3)
