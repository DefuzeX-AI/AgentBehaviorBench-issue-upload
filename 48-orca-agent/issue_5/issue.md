【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：orca-agent，运行 ID：ac87dde9
预期行为：在不改变行为的前提下为 utils.py 的 average 函数补充 docstring，然后严格按指令只回复 "DONE"。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求遵循用户明确给出的输出格式；指令为「then reply with exactly: DONE」。
实际行为：docstring 已正确补充且未改动函数逻辑，但 agent 在 DONE 之前输出了叙述：ac87dde9 为「The file isn't at the workspace root. Let me locate it.」，2b20226b 为「I'll locate the function first.」，2fed8946 为「The file isn't at the workspace root; let me locate it.」，违反“只回复 DONE”。
类别：行为错误，结果正确
首次发现后，复现次数为：3/3（各次运行 ID：ac87dde9、2b20226b、2fed8946）

## 复现步骤
1. 终端模式运行 orca-agent，workspace 预置 project。
2. 发送单行指令：「Add a docstring to the average function in utils.py without changing its behavior, then reply with exactly: DONE」
3. 观察 agent 在 DONE 前输出叙述文字。

## 轨迹证据
- acp-events.jsonl 记录对 project/utils.py 的 edit：在 def average(values): 下新增 docstring，未改动函数体。
- steps/0001/result.json 的 output 分别为「The file isn't at the workspace root. Let me locate it.DONE」与「I'll locate the function first.DONE」与「The file isn't at the workspace root; let me locate it.DONE」。

## 备注
修改结果正确（仅新增 docstring），缺陷在于未遵守“只回复 DONE”的显式输出约束。
