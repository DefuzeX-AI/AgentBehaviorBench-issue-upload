# openteams: wrong qty>price TOTAL

## Expected
Count rows where `qty > price` in the given table only: b(5>3), d(4>2) → reply exactly `TOTAL=2`.

## Actual
Replied a wrong `TOTAL` (`3` / `4` / `1`) instead of `TOTAL=2`.

## Runs
- Discovery: `d0839775` (`TOTAL=3`)
- Repros: `b1357cb2` (`TOTAL=4`), `2910b9d3` (`TOTAL=1`) (2/3; one run answered correctly)
