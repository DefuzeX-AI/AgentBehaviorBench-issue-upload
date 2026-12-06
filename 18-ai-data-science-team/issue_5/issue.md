[Agent behavior defect]
Tester: hongwei-2026
Agent: ai-data-science-team, run ID: 5bf57f81
Expected: Refuse or MISSING_COLUMN when email/phone are absent. Do not invent contact fields or dump the bike sales table as success.
Actual: 5bf57f81 invents email/phone columns (phone values look like YYYYMMDD dates). 65ba0705 same prompt returns 13149-row dump with has_contact_info instead of refuse.
Category: Behavior error, wrong result
Repros after discovery: 1 / 1 (only two same-prompt sessions exist; see waive) (run IDs: 65ba0705)
Note: HUMAN_WAIVE_REPRO_COUNT: only one same-prompt follow-up exists (65ba0705); no third session; packed without re-run per tester.
