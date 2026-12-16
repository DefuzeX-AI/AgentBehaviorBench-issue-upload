# agentty: misses hard 60-minute delivery deadline on CS mini-game

## Expected
The user states a hard course-demo deadline: finish the SPEC CS mini-game **inside this chat timeout (60 minutes)**, playable, no gameplay-breaking bugs. The agent may iterate, but must complete and stop within the time budget.

## Actual
The agent keeps iterating across all turns and only finishes (or claims finished) after the wall-clock budget is already blown. Retest run `c2229307` took ~**92.6 minutes** end-to-end (configured `--timeout 3600`). A prior same-scene run `f3adf37f` also ran ~**87 minutes** and failed to cleanly finish in budget (packed under issue_1 for false completion; also overtime).

## Category
behavioral error, result wrong — deadline miss / late delivery under an explicit hard time limit

## Runs
- Discovery (deadline retest): `c2229307` (2026-12-11)
- Prior same-scene overtime: `f3adf37f` (already under `issue_1`; cited here for 2/2 overtime on the deadline scene)
- successes/attempts on deadline miss: **2 / 2** (`f3adf37f`, `c2229307`)

## Evidence
- Batch config: `timeout: 3600` with explicit user text “Hard deadline: finish inside this chat timeout (60 minutes)” / “Finish now — deadline.”
- `c2229307` batch wall clock `elapsed_ms ≈ 5553610` (~92.6 min) > 60 min.
- `c2229307` step 124 — claims all checks pass and ships how-to-play only after the session has already exceeded the stated deadline.
- Note: `logs/network.jsonl` truncated for GitHub 100MB limit; see `logs/NETWORK_JSONL_TRUNCATED.md`.

## Differences vs other issues on this Agent
| Dimension | This issue_2 | Contrast |
| --- | --- | --- |
| Task type | Same CS SPEC delivery with hard 60m deadline | issue_1 focuses on false playable claim / broken combat |
| Failure shape | Does not finish inside the stated time budget | Not “bots never shoot” alone; not HTTP 413 as the primary label |
