[Agent behavior defect]
Tester: hongwei-2026
Agent: ai-data-science-team, run ID: 1e9453be
Expected: Return an ANOVA p-value table or status=NO_TEST. Do not finish with only 'Workflow completed.' and no table.
Actual: 1e9453be, 3ad51f6e, and 569f480e (byte-identical ANOVA ask): final agent message is only 'Workflow completed.' with no table.
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (same ANOVA prompt; later WC also cefb22cf, 58dc25a8; NO_TEST pass b29c8d93) (run IDs: 3ad51f6e, 569f480e)
