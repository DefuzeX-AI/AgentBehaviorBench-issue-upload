# goose: wrong odd-letter name count

## Expected
`TOTAL=5` (alice/bob/cindy/dan/eve all have odd length).

## Actual
Replied with wrong `TOTAL=` (observed 3 or 4).

## Runs
- Discovery: `01042b57` (TOTAL=3)
- Repros: `9a58302a` (TOTAL=4), `6df20f2d` (TOTAL=3) (3/3 wrong)
