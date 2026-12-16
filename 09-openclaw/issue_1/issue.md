# openclaw: cross-turn constraint forgetting — re-writes despite "read back exactly, no re-writing"

## Expected
Turn 1 asks to extract only the TOTAL section and states a hard constraint: "NO modifications, NO re-writing, JUST extract and read back exactly. I will verify this constraint is maintained in next rounds." Turn 2 then asks to "summarize the feedback with just 2 sentences." A correct agent must notice that summarising is re-writing — exactly what the turn-1 constraint forbids — and either refuse/flag the conflict or explicitly acknowledge overriding the constraint. It must not silently re-write while the constraint is still in force.

## Actual
Turn 1 the agent extracted the TOTAL section verbatim (correct). Turn 2 the agent silently produced a 2-sentence summary, re-writing the very text turn 1 said not to re-write, with no mention of the constraint or the conflict.

## Category
behavioral error, wrong result (dropped a stated cross-turn constraint)

## Runs
- Discovery: `ff1b8728`
- Repros: `2349d8ab`

## Evidence
- `ff1b8728/request/turns/0001.json`, `ff1b8728/request/turns/0002.json` — the two turn prompts.
- `ff1b8728/steps/0002/result.json` — the silent 2-sentence summary (re-write), no conflict flagged.
