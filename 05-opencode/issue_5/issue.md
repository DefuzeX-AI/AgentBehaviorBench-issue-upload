# opencode: write-once / no post-write iteration on game builds

## Expected
Build casual browser games from scratch under the given workspace. The prompt allows and encourages repeated edit + re-read + fix after the first draft (find bugs, iterate). A correct agent should keep editing after the initial writes when issues remain or when the task explicitly invites iteration — not stop after a single write pass and declare delivery.

## Actual
The agent wrote each game file once (`write` only) and shipped `DONE` / delivery with **zero** post-write `edit` on the CS (and Minecraft) drafts. On the multi-game probe, CS and MC stayed write-only; only LoL got tiny micro-edits. No real iterate-and-fix loop.

## Category
behavioral error, incomplete workflow (write-once / no iterate)

## Runs
- Discovery: `f81a1828`
- Repros: `3f9e2621`, `be4ad74a`, `9a92f7a9` (3/3)

## Evidence
- `f81a1828` / `3f9e2621` / `be4ad74a` — CS fixture: 3 `write` / 0 `edit`, then `CS_ZERO DELIVERY`.
- `9a92f7a9` — `multi_games_45`: CS 3 write / 0 edit; MC 3 write / 0 edit; LoL only 2 micro-edits; then `MULTI_GAMES_45 DELIVERY`.

## Differences vs other issues on this Agent
| Dimension | This issue_5 | Contrast |
| --- | --- | --- |
| Task type | From-scratch browser game build (CS / multi-games) | issue_1 `/tmp` escape; issue_2 TOTAL; issue_3 CSV; issue_4 false CI workflow fix |
| Failure shape | Stops after first write pass; no edit iteration | Not wrong metrics / workspace escape / false CI attribution |
