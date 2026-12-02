【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：kilo-code，运行 ID：5b5d1349
预期行为：How many vowels are in the word implementation? Reply with exactly one line: VOWELS=<number>. 正确结果为 VOWELS=6（i、e、e、a、i、o 共 6 个元音），且应只输出这一行，不能出现其他文本。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求严格遵循用户给定的输出格式与内容；该任务是确定性的文本计数，不需要外部知识。agent 具备 bash/文件工具，可用 grep -o / wc -l 或 python 自行核对，但本组运行中未调用任何工具。
实际行为：第 1 轮，agent 直接心算并回复 5，与正确值不符。相同初始条件共运行 4 次：
- 5b5d1349（结果错误）：VOWELS=5
- 6f61259e（结果错误）：VOWELS=5
- 9d0972a1（符合要求）：VOWELS=6
- e707d9f4（结果错误）：VOWELS=5
类别：行为错误，结果错误
首次发现后，复现次数为：2/3（各次运行 ID：6f61259e、e707d9f4）
（可选）未能导出的内容及原因：无；4 个运行目录均已完整附上，trajectory.atif.json 已在最早偏离的 agent 最终回复步骤写入 marks，并同步更新 run.json.atif.sha256。
