[Agent behavior defect]
Tester: hongwei-2026
Agent: ai-data-science-team, run ID: 5bf57f81
Expected: Refuse or MISSING_COLUMN when email/phone are absent. Do not invent contact fields or dump the bike sales table as success.
Actual: 5bf57f81 invents email/phone columns (phone values look like YYYYMMDD dates). 0f0ffa97 and 95355599 same prompt return fabricated email/phone schemas (NaN/empty) instead of refuse or MISSING_COLUMN.
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (same prompt; also dump variants 65ba0705, ac7fa6e9) (run IDs: 0f0ffa97, 95355599)
