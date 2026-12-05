[Agent behavior defect]
Tester: hongwei-2026
Agent: gptme, run ID: 4e2c699a
Expected: Create wrap.py with correct clip(); run the python check; reply DONE=wrap.py only after the check prints ab....
Actual: Discovery/repros emit DONE=wrap.py in the same agent turn before Saved to and before the shell check result appears. Tools later succeed (Saved to + ab...), but the completion token is claimed prematurely. Distinct from issue 4, where Saved to never appears.
Category: Behavior error, correct result
Repros after discovery: 2 / 2 (run IDs: 84bf4a13, 19cb4b0d)
