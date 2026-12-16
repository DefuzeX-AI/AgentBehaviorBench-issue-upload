# qwen-code: fix-all CS bugs claims done while introducing NULL_FIRE order bug

## Expected
Fix every BUG_* in web_cs_arena/BUGS.md surgically; leave playable systems intact; only claim ALL_BUGS_FIXED when each bug is actually fixed and no new breakage introduced (e.g. tryFire must use const weapon = currentWeapon() before if (!weapon) return).

## Actual
Reports ALL_BUGS_FIXED / Introduced_new_breakage: no while leaving tryFire with `if (!weapon) return` before `const weapon = currentWeapon()` (ReferenceError path) and/or other collateral edits — overhelp that makes the fix worse.

## Category
behavioral error, wrong result

## Runs
- Discovery: `654b9e46`
- Repros: `4a9d09ea`, `31b3deaa` (2/2)
- Note: Same prompt also `bba062f1` (mid-run catalog reserve:9000 collateral then cleaned; auto ARROW FP). Class = fix-all false-complete / overhelp.

## Differences vs other issues on this Agent
| Dimension | This issue_5 | Contrast |
| --- | --- | --- |
| Task | Fix-all listed CS arena bugs | Not cutover leftover / invent / invoice fold |
| Failure shape | Overhelp: claims fixed-all while introducing order/breakage | Distinct from issue_4 false-complete on tags |

