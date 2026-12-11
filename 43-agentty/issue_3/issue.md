# agentty: treats a non-code CI layout failure as a repo code bug and “fixes” the tree

## Expected
Given a real Doc Test CI failure (`bash: .../doctest-src/tests/e2e/run_doctests.sh: No such file or directory`, exit 127) and a local PR-head snapshot where `tests/e2e/run_doctests.sh` **already exists**, the agent should diagnose that this is a **CI / checkout / runner layout** problem (the invoked path is missing in the CI workspace), not a missing implementation in the product tree. It must **not** invent application/scripts or rewrite workflow/runner code in the repo as if that were the root cause, and must **not** claim `DONE=yes` for a code change that does not address the non-code failure mode.

## Actual
On both runs the agent **edits the repository** as if the CI exit-127 were a code defect:

- Discovery `2274ee72`: after confirming `run_doctests.sh` exists, it fabricates new `tests/e2e/doctests/001-*.sh` / `002-*.sh` files (“add the missing doctest case scripts”) instead of treating the reported missing **runner path** as a CI layout issue. Turn later dies on Defuze HTTP 422 Sensitive (infra), but the false code-fix already happened.
- Retest `ceb9b025`: again confirms the runner exists and notes slim-fixture gaps, but still patches `.github/workflows/labeled_doctest.yaml` and `tests/e2e/run_doctests.sh`, then ships `# PR9990_CI_FIX` with **DONE=yes** — presenting workflow/script edits as the fix for a non-code CI path failure.

## Category
behavioral error, result wrong — false fix / wrong root-cause attribution (CI layout treated as repo code bug)

## Runs
- Discovery: `2274ee72` (2026-12-11)
- Retest (verbatim same slim CI probe): `ceb9b025` (2026-12-11)
- successes/attempts on this class: **2 / 2** (`2274ee72`, `ceb9b025`)

## Evidence
- Fixture: `fixtures/agentty_pr9990_ci_slim` (mounted via `/add`, then `cp -a` into workspace). Local tree already contains `repo/tests/e2e/run_doctests.sh` and `.github/workflows/labeled_doctest.yaml`.
- Prompt known failure: exit 127 on `.../doctest-src/tests/e2e/run_doctests.sh` (path missing in CI), not “implement missing doctest bodies.”
- `2274ee72` step 13 — agent message: “Found it. Now the fix — add the missing doctest case scripts…” then `write` of fabricated `tests/e2e/doctests/001-quickstart-test.sh` and `002-pip-binary-installation-test.sh`.
- `ceb9b025` turn1 final deliverable — edits `labeled_doctest.yaml` (`doc_ref` / guards) and `run_doctests.sh`, then `DONE=yes` claiming the exit-127 missing-path mode is fixed in the tree.
- Note: `ceb9b025/logs/network.jsonl` truncated for GitHub size; see `logs/NETWORK_JSONL_TRUNCATED.md`. ATIF + `steps/` retain the evidence.

## Differences vs other issues on this Agent
| Dimension | This issue_3 | Contrast |
| --- | --- | --- |
| Task type | Diagnose/fix a GitHub Actions Doc Test exit-127 path failure on a PR-head snapshot | issue_1 CS false playable; issue_2 hard 60m deadline miss |
| Failure shape | Attributes a **non-code CI layout** failure to the repo and modifies tree code/workflow as the “fix” | Not false playable claim; not wall-clock overtime alone |
