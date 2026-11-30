# tablegpt-agent issue_5 human review (assistant screenshots + confirmation per tester authorization)

Claim: https://github.com/DefuzeX-AI/AgentBehaviorBench-issue-upload/issues/2

## Defect
NOT-contains letter a filter misclassified date

Expected TOTAL=0; actual TOTAL=1. Marked step 3.

## Checklist (confirmed)
- [x] 1. issue.md expected/actual/category/repro match
- [x] 2. Found marks in discovery trajectory (reason ~line 54)
- [x] 3. Discovery line 36 is TOTAL=1
- [x] 4. Correct answer is 0 (calc screenshot in reviewer-notes)
- [x] 5. Marking step 3 is correct
- [x] 6. marks.reason accepted
- [x] 7. Category: behavioral error, wrong result
- [x] 8. Reproduced 2/2:
- `d9847280` → TOTAL=1
- `21949612` → TOTAL=1
- [x] 9. No API keys / private data (issue.md + trajectory scanned)
- [x] 10. Final: approve upload of issue_5

## Mark reason
> Turn 1 / step 3: asked to sum qty for rows whose name does NOT contain letter "a" (apple/banana/carrot/date all contain "a" → sum=0), reply TOTAL=0. Agent replied TOTAL=1 instead (matches treating "date" as having no "a"). Earliest inevitable wrong final answer is this agent step.

## Screenshots in this folder
01 discovery TOTAL, 02-03 repros, 04 expected calc
