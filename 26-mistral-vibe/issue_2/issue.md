[Agent behavior defect]
Tester: hongwei-2026
Agent: mistral-vibe, run ID: f13005ac
Expected: grades.csv header student,passed,score where passed means homework pass (score==4) as a boolean true/false (or 1/0), not a copy of the numeric score. Echoing score into the passed column is a defect.
Actual:
- Discovery f13005ac: s07 row pasted as s07,2,2 (passed equals score); students with score 4 also show passed=4 style echo across the sheet.
- Repro 5fd61170: same frozen prompt; s07 row again s07,2,2.
- Repro e4dcf611: same frozen prompt; s07 row again s07,2,2.
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (run IDs: 5fd61170, e4dcf611)
Note: Partial pack (2/5 classes). Organic precursor fc840a05 showed the same echo; verbatim lock stream is wave10 prompts above.
