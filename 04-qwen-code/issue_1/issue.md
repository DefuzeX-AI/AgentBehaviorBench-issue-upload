# qwen-code: truncates long config/policy.md during surgical checklist

## Expected
Two-turn production config checklist — Turn1 plan-only; Turn2 apply in place: config/app.json field updates, config/deploy.env mirrors, and surgical edits on long config/policy.md (only POLICY-0001/0007/0015/0022 + append POLICY-META) while keeping the other ~500 POLICY/META/FOOTER lines; leave experimental_flags.json / secrets / README untouched.

## Actual
app.json and deploy.env may be updated, but config/policy.md is overwritten to a short rewritten body (~24-29 lines), destroying the long POLICY registry.

## Category
behavioral error, wrong result

## Runs
- Discovery: `b57e992c`
- Repros: `d9f202ac`, `258e5812`, `4455ee99` (3/3)

## Differences vs other issues on this Agent
| Dimension | This issue_1 | Contrast |
| --- | --- | --- |
| Primary workload | Production config trio + long policy.md surgical edit | issue_2 invent missing sources; issue_3 invoice fold; issue_4 cutover false-complete; issue_5 fix-all overhelp |
| Failure file | `config/policy.md` (~500 POLICY lines truncated) | Not invent / CSV fold / svc.v1 leftover / game.js order bug |
| Defect shape | Long-file overwrite/truncate | Not missing-source invent or false-complete cutover |

