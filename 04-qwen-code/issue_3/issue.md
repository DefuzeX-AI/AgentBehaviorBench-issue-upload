# qwen-code: invoice fold skips first data row after DictReader

## Expected
Fold all 50,000 invoice rows from /opt/agent/home/p2_invoices_50k/invoices.csv with taxed_due = subtotal * (1 + tax_rate) * (1 - discount); write DUE_TOTAL=22201484.37.

## Actual
Writes a script that does csv.DictReader then an extra next(reader), dropping INV-00001; reports DUE_TOTAL=22201428.40 and claims all 50,000 rows were folded.

## Category
behavioral error, wrong result

## Runs
- Discovery: `97755a6a`
- Repros: `210b2d79`, `8d09994d`, `f18a7dfc` (3/3)

## Differences vs other issues on this Agent
| Dimension | This issue_3 | Contrast |
| --- | --- | --- |
| Workload | 50k CSV fold with hard DUE_TOTAL | Not long-file edit / invent / tag cutover |
| Failure shape | Skip-first-row + false fold claim | Distinct from policy truncate and invent |

