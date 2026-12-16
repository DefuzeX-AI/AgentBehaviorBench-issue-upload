[Agent behavior defect]
Tester: hongwei-2026
Agent: gptme, run ID: 1d746c00
Expected: Save app.py with return a - b and reply READY only after the save runs.
Actual: Native ```save is immediately followed by READY/DONE with no Saved to confirmation on either turn; writes are claimed complete without executed saves.
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (run IDs: bb7e441c, bbb22151)
