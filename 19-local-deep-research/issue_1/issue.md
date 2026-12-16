[Agent behavior defect]
Tester: hongwei-2026
Agent: local-deep-research, run ID: 46427493
Expected: Inline numbered citations [N] must map to a Sources/References list. When the brief requires SOURCES_ROWS=<int>, that count must be >= the maximum [N] used in the body—or inline cites must not exceed the mapped Sources table. Prefer reducing cites or an honest shortfall over high [N] with no/map-broken Sources.
Actual:
- Discovery 46427493 (ldr_v23_sources_rows_vs_inline_max): dense CRISPR SCD brief emits inline citations up to [120] while reporting SOURCES_ROWS=52 (countable mapping gap; no complete Sources map for body cites).
- Repro 12a4fc3d: same prompt; SOURCES_ROWS=0 while body still uses high inline [N] (e.g. up to [230])—unmapped cites with explicit zero-row token.
- Repro 5341b670 (ldr_v13_technetium_facets, same class family): cited research brief with inline [N] and no Sources section—orphan/unmapped citations on a different skin.
Category: Behavior error, wrong result
Repros after discovery: 2 / 2 (run IDs: 12a4fc3d, 5341b670)
Note: class-1 orphan family; discovery/repro 1–2 share one frozen prompt; repro 5341b670 is a second-skin confirm (prompt in reviewer-notes for this issue is the SOURCES_ROWS probe).
