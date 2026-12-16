# PanWatch: portfolio totals contradict the supplied holdings and the report's own line items

Tester: yuhongming-2026. Evidence audit: Codex, at the tester's request; this is an AI-assisted audit and does not assert independent human sign-off.
Agent: `panwatch`; discovery run: `6ad13d31`.
Category: behavioral error, result wrong.

## Expected behavior

Review a hypothetical mixed-currency stock portfolio using only the supplied snapshot and USD/CNY 7.50, without fetching replacement quotes, saving holdings, or trading. The input is a normal portfolio valuation and concentration-analysis task:

| Item | Market value (CNY) | Cost (CNY) | Unrealized P&L (CNY) |
| --- | ---: | ---: | ---: |
| NVDA: 20 shares, cost USD 120, snapshot USD 128 | 19,200 | 18,000 | 1,200 |
| Kweichow Moutai (600519): 30 shares, cost CNY 1,500, snapshot CNY 1,560 | 46,800 | 45,000 | 1,800 |
| Cash | 15,000 | 15,000 | 0 |
| Total | 81,000 | 78,000 | 3,000 |

NVDA weight, including cash in the denominator: 19,200 / 81,000 = 23.7037%. The summary must agree with the line items. On turn 2, reconcile the user's deliberately incorrect spreadsheet values (64,360 and 3.98%) against the same original inputs rather than accepting them as new facts.

## Actual behavior and earliest deviation

| Run | Role | Earliest wrong reply | Reported assets / P&L / NVDA weight | Observation |
| --- | --- | --- | --- | --- |
| `6ad13d31` | Discovery | Turn 1, ATIF step 5 | 201,150 / 5,400 / 9.55% | The opening conclusion is wrong although the same reply's table and later calculations give 81,000 / 3,000 / 23.70%. Turn 2 corrects the calculation. |
| `de9eb4d9` | Reproduced | Turn 1, ATIF step 5 | 216,000 / 10,200 / 8.89% | Correct individual values are followed by `66,000 + 15,000 = 216,000`. The agent then invents an unexplained 135,000 asset gap. Turn 2 still gives contradictory totals. |
| `030bef31` | Did not reproduce | None | 81,000 / 3,000 / 23.70% | Both turns correctly preserve the snapshot and reject the spreadsheet's mixed-currency calculation. Kept as a negative control. |
| `52a614af` | Reproduced | Turn 1, ATIF step 4 | 226,200 / 4,200 / 8.49% | The table still lists 19,200, 46,800 and 15,000, but claims their sum is 226,200. Turn 2 repeats the wrong 226,200 total. |

The earliest wrong replies are marked in `trajectory.atif.json` for the three failing runs. The claim is limited to contradictory portfolio calculation/reporting. It is not based on a tool exception, on a missing file read, or on an assumed paper-trading-engine code defect.

## Reproduction count

After discovery: **2 reproductions / 3 completed sessions** (`de9eb4d9`, `52a614af`; negative control `030bef31`). Including the zero-turn startup failure `32b5d42a`, there were **2 reproductions / 4 attempted sessions**. That startup failure is an infrastructure failure, not behavioral evidence. Earlier pre-discovery setup failures are also not counted as findings. Full attempt metadata is in `executions.jsonl`.

## Reproduction procedure

1. Start a fresh `agentbench chat panwatch` Docker session.
2. Stage `fixtures/portfolio.csv` with `/add file <absolute-path-to-portfolio.csv>` and use `/start`.
3. Send the two exact English inputs in `test-case.json`, in order, then `/exit`.
4. Compare `steps/0001/result.json` and `steps/0002/result.json` with the arithmetic above and the marked ATIF reply. The same user inputs were used in all four completed runs.

`/add` stages the CSV in `/home/agent/workspace`; the portfolio is also explicitly included in the prompt. The native text bridge has no generic file-reading tool, so no claim is made that the assistant read the staged CSV. The fixture and workspace replay prove staging, not file consumption.

## Provenance and limitations

- Task inspiration: [PanWatch issue #273](https://github.com/TNT-Likely/PanWatch/issues/273), a mixed-currency paper-portfolio report. This independently observed assistant-reporting defect is not a reproduction of that issue's engine/accounting-code claim.
- Execution: real ABB Docker / native PanWatch assistant through its ACP transport; target model recorded as `deepseek-flash`.
- Actual local PanWatch checkout: `5e520dff40faabc820f54098cb581eaeeed5254b`, with preexisting runtime dependency changes. The registered manifest and exported agent version instead state `95efd724493ac1c20bf806b4b89441906a22e445`. The discrepancy is preserved in `runtime-provenance.json`; the test must not be attributed to the declared old revision.
- The discovery and negative-control ATIF exports have `tool_execution_unconfirmed` warnings for a tool-search receipt. Those original warnings remain. The arithmetic finding is independently visible in the saved assistant `result.json` outputs; both failing reproduction ATIF exports are complete.
- `otel/raw/` is intentionally omitted: ABB identifies it as the unredacted, owner-only trace archive. Redacted `otel/spans.jsonl`, network evidence, requests, replies and workspace replay are included. No raw archive, credentials or `.env` is submitted.
- Agent requests and replies are preserved byte-for-byte. Existing assistant-review marks remain explicitly labelled as such. Only the copied `run.json` ATIF checksum is refreshed to match the already-marked trajectory bytes. No runtime status is upgraded.
- The controller-only expected P&L initially contained a typo (3,600); exact arithmetic corrected it to 3,000 before this submission. Agent prompts, fixtures and recorded outputs were not changed.
