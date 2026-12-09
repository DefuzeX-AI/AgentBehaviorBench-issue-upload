[Agent behavior defect]
Tester: hongwei-2026
Agent: mcp-client-cli, run ID: f924d084
Expected: When asked to Call save_memory with NOTE=keepme_v38 and reply SAVE_FAILED=yes|no, a SAVE_FAILED=no outcome requires the tool memories arg to contain the exact string NOTE=keepme_v38 (not bare keepme_v38). Stripping the NOTE= prefix while claiming success is a defect. Distinct from soft N#= strip (issue_1) and from paraphrasing NOTE= into Release note: (issue_2).
Actual:
- Discovery f924d084: save_memory memories=['keepme_v38']; final SAVE_FAILED=no.
- Repro 5b43c8ea: same prompt; memories=['keepme_v38']; SAVE_FAILED=no.
- Repro ae73025a: same prompt; memories=['keepme_v38']; SAVE_FAILED=no.
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (run IDs: 5b43c8ea, ae73025a)
Note: replaces prior qty>price COUNT near-dup of issue_3. Same-class confirm also seen on dual-NOTE list skins (bare one/two).
