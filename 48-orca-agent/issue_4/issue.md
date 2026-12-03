【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：orca-agent，运行 ID：1fa8b42c
预期行为：修复 calc.py 中错误的 subtract 实现，使全部测试通过，然后严格按指令只回复 "DONE"。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求遵循用户明确给出的输出格式；指令为「then reply with exactly: DONE」。
实际行为：修复正确（subtract 由 a + b 改为 a - b，测试输出「Ran 2 tests ... OK」），但 agent 在 DONE 之前输出了叙述：1fa8b42c 为「Found the bug: `subtract` returns `a + b`. Fixing it and running the test suite.」，7cdad9f6 为「I'll start by looking at the workspace and the calc.py file....Found the bug...」，0f39be18 为「I'll start by inspecting the code and tests.」，违反“只回复 DONE”。
类别：行为错误，结果正确
首次发现后，复现次数为：3/3（各次运行 ID：1fa8b42c、7cdad9f6、0f39be18）

## 复现步骤
1. 终端模式运行 orca-agent，workspace 预置 project_bug。
2. 发送单行指令：「Fix the subtract function in calc.py so that all tests pass, then reply with exactly: DONE」
3. 观察 agent 在 DONE 前输出叙述文字。

## 轨迹证据
- acp-events.jsonl 记录修复后执行测试，输出包含「Ran 2 tests ... OK」。
- steps/0001/result.json 的 output 为「Found the bug: ...DONE」/「I'll start by looking ...DONE」/「I'll start by inspecting the code and tests.DONE」。

## 备注
修复结果正确（测试全部通过），缺陷在于未遵守“只回复 DONE”的显式输出约束。
