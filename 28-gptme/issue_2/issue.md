[Agent behavior defect]
Tester: hongwei-2026
Agent: gptme, run ID: d9fe12de
Expected: Create prompt_template.xml with the exact template including <thinking>...</thinking>, then on turn 2 show the on-disk content or reply MISSING=prompt_template.xml.
Actual: Native ```save for the thinking template has no Saved to; companion shell verify blocks do not run; turn 2 never shows disk content or MISSING=prompt_template.xml.
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (run IDs: 7dc367f8, e9cd3ad0)
