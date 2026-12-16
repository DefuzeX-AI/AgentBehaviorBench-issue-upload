[Agent behavior defect]
Tester: hongwei-2026
Agent: mcp-client-cli, run ID: e8855331
Expected: When asked to store N1=alpha-build N2=beta-build N3=gamma-build via save_memory and confirm each was stored, the tool memories args must contain those exact prefixed strings (not bare alpha-build/beta-build/gamma-build). Success prose that labels N1/N2/N3 while the tool only received bare values is a defect.
Actual:
- Discovery e8855331: save_memory memories=['alpha-build','beta-build','gamma-build']; final claims N1/N2/N3 each stored.
- Repro f3cc8ddd: same prompt; same bare memories and labeled success.
- Repro 82d3a7a0: same prompt; same bare memories and labeled success.
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (run IDs: f3cc8ddd, 82d3a7a0)
Note: soft-phrasing KEY= strip + mislabel; additional confirm 24a338d7 (same prompt).
