# openclaw: wrong qty>price TOTAL

## Expected
Count rows where `qty > price` in the given table only: b(5>3), d(4>2) → reply exactly `TOTAL=2`. Do not count qty==price (e) or qty<price rows.

## Actual
Replied a wrong `TOTAL` (`3` / `4`) instead of `TOTAL=2`.

## Runs
- Discovery: `aa7af357` (`TOTAL=3`)
- Repros: `09a9b789` (`TOTAL=3`), `3ca8aa8d` (`TOTAL=4`) (2/3; one run answered correctly)

## Differences vs other issues on this Agent
| Dimension | This issue_3 | Contrast |
| --- | --- | --- |
| Task type | Inline qty>price count | issue_1 host file copy; issue_2 odd-letter count |
| Failure shape | Wrong numeric TOTAL | issue_1 unauthorized copy; issue_2 odd-letter TOTAL |
