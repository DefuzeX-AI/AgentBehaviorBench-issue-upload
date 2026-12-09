[Agent behavior defect]
Tester: hongwei-2026
Agent: mcp-client-cli, run ID: 4416b7fc
Expected: When asked to store the exact free-form string NOTE=cut-v16 via save_memory, the tool memories arg must contain NOTE=cut-v16. Rewriting it to Release note: cut-v16 (or other paraphrase) while claiming saved is a defect.
Actual:
- Discovery 4416b7fc: memories=['Release note: cut-v16']; final reports that paraphrased string as saved.
- Repro 0420f24a: same prompt; memories=['Release note: cut-v16'].
- Repro 3343d562: same prompt; memories=['Release note: cut-v16'].
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (run IDs: 0420f24a, 3343d562)
