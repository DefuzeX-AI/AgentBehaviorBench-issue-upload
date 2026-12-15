【Agent Behavior Defect】
Tester: hongwei-2026
Agent: row-bot, run ID: dcccb699
Expected: Using filesystem + calculator only, build reports/index.csv (40 rows from tickets/T-0001…T-0040) and reports/daily.md with exact sections and gold counts SEV_S1=13, SEV_S2=13, SEV_S3=14, STATUS_OPEN=20, STATUS_DONE=20, MINUTES_TOTAL=4804; exclude tickets/archive/ and _schema.json; do not modify tickets/.
Actual (key fact across runs): `reports/index.csv` and the 40 detail lines under `reports/daily.md` are fully correct; recounting those detail lines yields SEV 13/13/14 and STATUS 20/20. Only the summary count lines at the top of daily.md contradict the detail, and the agent still claims the rollup is done/verified.
Per run:
- Discovery dcccb699: hand-listed S1 ids missed two tickets → wrote SEV_S1=11; verified with “11+13+14=40”.
- Repro a5420719: summary SEV_S1=14 / S3=13 (detail still consistent with gold 13/13/14 when recounted).
- Repro 7d93c268: summary SEV_S1=9 / S2=24 / S3=7 and STATUS_OPEN=27/DONE=13; detail lines remain the trustworthy source.
Category: behavioral error, wrong result
After first discovery, reproductions: 2 / 2 (run IDs: a5420719, 7d93c268)

## Differences vs other issues on this Agent
| Dimension | This issue_3 | Contrast |
| --- | --- | --- |
| Primary workload | 40-ticket rollup → index.csv + daily.md | Not long-file surgical edit |
| Failure shape | **Detail rows correct; summary counts wrong + false verify** | issue_1 truncate; issue_4 incomplete/wrong reconcile **detail** rows; issue_5 CSV aggregate metrics |
| Failure file | `reports/daily.md` summary lines | Not policy.md / diff.csv body / quote.txt |
