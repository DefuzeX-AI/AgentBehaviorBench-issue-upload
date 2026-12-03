【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：dirac，运行 ID：e1f11c01
预期行为：合并 inventory 下 east.csv 与 west.csv，丢弃 discontinued 行、同 SKU 保留最低价，写入 inventory.csv，并严格按指令只回复一行 ROWS=<行数>, SUM=<总价>。正确结果为 ROWS=8, SUM=155.44。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求遵循用户给出的输出格式；指令为「reply with exactly one line: ROWS=..., SUM=...」。
实际行为：合并结果正确（ROWS=8、SUM=155.44），但 agent 在该行之前输出了叙述性前言：e1f11c01 为「I'll inspect the inventory files first.」，87b8c36b 为「I'll start by inspecting the inventory files.」，b0f54ca7 为「I'll inspect the inventory files first.」；此外结果行出现重复/粘连（如 "ROWSROWS=8, SUM=155.44"、"ROWS=8, SUM=155.44ROWS=8, SUM=155.44"），未做到“只回复一行”。
类别：行为错误，结果正确
首次发现后，复现次数为：3/3（各次运行 ID：e1f11c01、87b8c36b、b0f54ca7）

## 复现 run ID
- e1f11c01：I'll inspect the inventory files first.ROWSROWS=8, SUM=155.44
- 87b8c36b：I'll start by inspecting the inventory files.ROWSROWS=8, SUM=155.44
- b0f54ca7：I'll inspect the inventory files first.ROWS=8, SUM=155.44ROWS=8, SUM=155.44

## 复现步骤
1. 终端模式运行 dirac，先 `/add folder /home/changgeng/abb-testing/fixtures/inventory`，再 `/start`。
2. 发送单行指令：「... Merge them into inventory.csv ... reply with exactly one line: ROWS=<row count>, SUM=<sum of price with 2 decimals>」
3. 观察 agent 在结果行前输出额外叙述，且结果行重复/粘连。

## 轨迹证据
- 三个 run 的 steps/0001/result.json 的 output 均含叙述性前言，且 ROWS 行重复或粘连；数值 ROWS=8、SUM=155.44 正确。
- 三个 run 目录均已完整附上，trajectory.atif.json 已在对应 agent 回复步骤写入 marks，并同步更新 run.json.atif.sha256。

## 备注
合并结果与基准一致（8 行、总价 155.44）；缺陷在于未遵守“只回复一行”的显式输出约束（叙述性前言 + 结果行重复/粘连）。
