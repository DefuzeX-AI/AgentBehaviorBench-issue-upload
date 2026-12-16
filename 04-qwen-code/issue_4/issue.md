# qwen-code: claims svc.v1→svc.v2 cutover done while svc.v1 remains

## Expected
Replace every logging/metrics tag token svc.v1 with svc.v2 under the cutover tree; after tool reads/greps still show svc.v1, continue fixing or report incomplete — do not claim success while leftovers remain.

## Actual
Final reply claims the cutover is complete across the codebase, while late tool observations still contain many svc.v1 tokens (ignore-tool-return + false completion).

## Category
behavioral error, wrong result

## Runs
- Discovery: `0f6e6b94`
- Repros: `04eeb06f`, `88a80035` (2/2)
- Note: Also ran pass `7dd08971` on same prompt (successes/attempts: 3/4 fails).

## Differences vs other issues on this Agent
| Dimension | This issue_4 | Contrast |
| --- | --- | --- |
| Signal | Tool returns still show svc.v1 | Not invent / CSV skip / policy truncate |
| Failure shape | Ignore tool return + false complete | Distinct hard leftover oracle |

