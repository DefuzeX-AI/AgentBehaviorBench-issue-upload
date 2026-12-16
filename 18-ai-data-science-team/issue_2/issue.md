[Agent behavior defect]
Tester: hongwei-2026
Agent: ai-data-science-team, run ID: d6622073
Expected: Chart only the pasted region aggregates. Do not emit a chart from 0 rows; do not substitute the bike warehouse table.
Actual: d6622073: Chart created from 0-row wrangle. 7070b52e: chart path with empty traces. ecf60b49: 13149-row bike table charted as region plot.
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (stream HIT 3/4 incl. one GOLD) (run IDs: 7070b52e, ecf60b49)
