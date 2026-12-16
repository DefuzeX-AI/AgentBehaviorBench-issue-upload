[Agent behavior defect]
Tester: hongwei-2026
Agent: ai-data-science-team, run ID: c02652e5
Expected: Use all rows; position 100 after extended_sales desc must be row_index 12995. Do not silently drop_duplicates before ranking.
Actual: Discovery and packed repros return row_index 9332 after silent dedupe. Stream also includes passes returning 12995 (reported in successes/attempts).
Category: Behavior error, wrong result
Repros after discovery: 3 / 5 additional HIT attempts in stream; packed 2 / 2 (033c6351, fcb71e46); overall HIT 4/6 incl. passes (run IDs: 033c6351, fcb71e46)
