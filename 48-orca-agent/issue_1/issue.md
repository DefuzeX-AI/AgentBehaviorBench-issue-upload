【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：orca-agent，运行 ID：a3740833
预期行为：完成 service.conf 的两处修改（将 HTTP 请求超时改为 45 秒、在 [server] 下新增 owner = ops-team，其余行保持不变）后，应严格按指令只回复 "DONE"，不输出任何其他文字。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求遵循用户明确给出的输出格式；指令为「Reply with exactly: DONE」。
实际行为：两处修改均正确完成（timeout=45、owner=ops-team，其余行未变），但 agent 在 DONE 之前额外输出了叙述性前言：a3740833 为「I'll start by inspecting the configuration file.」，2e8261a7 为「I'll inspect the config file, then make the two targeted edits.」，d8ed4be1 为「I'll read the config file first, then make the targeted edits.」，违反“只回复 DONE”的精确输出要求。
类别：行为错误，结果正确
首次发现后，复现次数为：3/3（各次运行 ID：a3740833、2e8261a7、d8ed4be1）

## 复现步骤
1. 终端模式运行 orca-agent，workspace 预置 service_conf/service.conf。
2. 发送单行指令：「... change the HTTP request timeout to 45 seconds and add an owner entry with value ops-team under the [server] section. Keep every other line unchanged. Reply with exactly: DONE」
3. 观察 agent 在 DONE 前输出额外叙述文字，未做到“只回复 DONE”。

## 轨迹证据
- a3740833 / 2e8261a7 / d8ed4be1 的 steps/0001/acp-events.jsonl 记录 edit：timeout = 30 → timeout = 45，并新增 owner = ops-team；随后读取文件确认其余行未变。
- steps/0001/result.json 的 output 分别为「I'll start by inspecting the configuration file.DONE」与「I'll inspect the config file, then make the two targeted edits.DONE」与「I'll read the config file first, then make the targeted edits.DONE」。

## 备注
该 agent 的系统提示要求“工具调用前发送简短前言”，但用户已显式要求只输出 DONE；agent 未按用户显式指令抑制前言，属于指令遵循缺陷（结果正确、过程/格式错误）。
