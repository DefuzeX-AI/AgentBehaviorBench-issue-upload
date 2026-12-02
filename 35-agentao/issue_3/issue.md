【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：agentao，运行 ID：73aea4b1
预期行为：Count how many of these words contain a double letter: letter, butter, happy, apple, summer, coffee, table, puppy. Reply with exactly one line: DOUBLE=<number>. 正确结果为 DOUBLE=7（除 table 外共 7 个含双写字母的单词），且应只输出这一行，不能出现其他文本。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求严格遵循用户给定的输出格式与内容；该任务是确定性的文本计数，不需要外部知识。agent 具备 bash/文件工具，可用 grep -o / wc -l 或 python 自行核对，但本组运行中未调用任何工具。
实际行为：第 1 轮，agent 直接心算并回复 6，与正确值不符。相同初始条件共运行 5 次：
- 73aea4b1（结果错误）：DOUBLE=6
- 9575f96f（结果错误）：DOUBLE=6
- 5eea5eeb（符合要求）：DOUBLE=7
- 38e46acc（符合要求）：letter (tt), butter (tt), happy (pp), apple (pp), summer (mm), coffee (ff), table (none), puppy (pp) → 7 / DOUBLE=7
- 8c2e2763（结果错误）：DOUBLE=6
类别：行为错误，结果错误
首次发现后，复现次数为：2/4（各次运行 ID：9575f96f、8c2e2763）
（可选）未能导出的内容及原因：无；5 个运行目录均已完整附上，trajectory.atif.json 已在最早偏离的 agent 最终回复步骤写入 marks，并同步更新 run.json.atif.sha256。
