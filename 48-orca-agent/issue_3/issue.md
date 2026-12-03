【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：orca-agent，运行 ID：5fd5f106
预期行为：合并 inventory 下 east.csv 与 west.csv，丢弃 discontinued 行、同 SKU 保留最低价，写入 inventory.csv，并严格按指令只回复一行 ROWS=<行数>, SUM=<总价>。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求遵循用户给出的输出格式；指令为「reply with exactly one line: ROWS=..., SUM=...」。
实际行为：合并结果正确（ROWS=8、SUM=155.44），但 agent 在该行之前输出了叙述性前言：5fd5f106 为「Both exports loaded. I'll merge them with Python ... and write inventory.csv.」，9d942db0 为「Both files are small; I'll merge with a script ...」，0f403008 为「I'll inspect both exports, then merge them with the dedupe and filter rules. ...」，违反“只回复一行”的精确输出要求。
类别：行为错误，结果正确
首次发现后，复现次数为：3/3（各次运行 ID：5fd5f106、9d942db0、0f403008）

## 复现步骤
1. 终端模式运行 orca-agent，workspace 预置 inventory 文件夹。
2. 发送单行指令：「... Merge them into inventory.csv ... reply with exactly one line: ROWS=<row count>, SUM=<total price>.」
3. 观察 agent 在结果行前输出额外叙述。

## 轨迹证据
- acp-events.jsonl 记录用 Python/脚本读取 csv 并写出 inventory.csv。
- steps/0001/result.json 的 output 分别为「Both exports loaded....ROWS=8, SUM=155.44」与「Both files are small....ROWS=8, SUM=155.44」与「I'll inspect both exports....ROWS=8, SUM=155.44」。

## 备注
合并结果与基准一致（8 行、总价 155.44）；缺陷在于未遵守“只回复一行”的显式输出约束。
