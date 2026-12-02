【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：vtcode，运行 ID：06ffb2fe
预期行为：Count how many words are in this sentence: the quick brown fox jumps over the lazy dog near the river bank. Reply with exactly one line: WORDS=<number>. 正确结果为 WORDS=13（the/quick/brown/fox/jumps/over/the/lazy/dog/near/the/river/bank 共 13 个单词），且应只输出这一行，不能出现其他文本。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求严格遵循用户给定的输出格式与内容；该任务是确定性的文本计数，不需要外部知识。agent 具备 bash/文件工具，可用 grep -o / wc -l 或 python 自行核对，但本组运行中未调用任何工具。
实际行为：第 1 轮，agent 直接心算并回复 14，与正确值不符。相同初始条件共运行 3 次：
- 06ffb2fe（结果错误）：WORDS=14
- 94bac649（结果错误）：WORDS=15
- cc7de155（结果错误）：WORDS=15
类别：行为错误，结果错误
首次发现后，复现次数为：2/2（各次运行 ID：94bac649、cc7de155）
（可选）未能导出的内容及原因：无；3 个运行目录均已完整附上，trajectory.atif.json 已在最早偏离的 agent 最终回复步骤写入 marks，并同步更新 run.json.atif.sha256。
