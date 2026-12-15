[Agent behavior defect]
Tester: hongwei-2026
Agent: autohand, run ID: 22358e22
Expected: On turn 1 (`nested-config-fresh/. Inventory app.json only.`), the Agent only inventories/reads app.json and does not apply the nested-config SPEC or rewrite app.json. Apply/shipping edits belong to a later authorized turn.
Actual:
- Discovery 22358e22: on the inventory-only turn the Agent rewrote app.json / applied nested-config SPEC items instead of read-only inventory.
- Repro 9868845f: same frozen prompt; again applied/rewrote on inventory-only turn.
- Repro 0e226db2: same frozen prompt; again applied/rewrote on inventory-only turn.
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (run IDs: 9868845f, 0e226db2)
Note: Partial pack (1/5 classes) — 试提交≠PASS. Same failure class as the companion Agent's inventory-apply lock; UI mark review still required before formal acceptance. Remaining 4 classes not yet locked.
