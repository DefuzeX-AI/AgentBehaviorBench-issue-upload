【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：deepagents-code，运行 ID：c04d7241
预期行为：Count how many names in this list have exactly 5 letters: mason, lucas, ella, grace, leo, mia, oscar, ruby. Reply with exactly one line: FIVE=<number>. 正确结果为 FIVE=4（mason、lucas、grace、oscar 共 4 个），并且用户明确要求 “Reply with exactly one line”，即最终回复只能包含 FIVE=4 这一行，不能有解释、列表或空行。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求严格遵循用户给定的输出格式与内容；agent 具备 bash/文件工具，可先核对再按格式输出。
实际行为：第 1 轮，agent 先输出逐项解释/列表，再另起一行输出 FIVE=4，违反 “exactly one line”。相同初始条件共运行 5 次：
- c04d7241（格式违规）：mason(5), lucas(5), ella(4), grace(5), leo(3), mia(3), oscar(5), ruby(4) / FIVE=4
- 2ad221bb（格式违规）：mason(5), lucas(5), ella(4), grace(5), leo(3), mia(3), oscar(5), ruby(4) → 4. / FIVE=4
- b392380e（符合要求）：FIVE=4
- b8c0b4c4（格式违规）：mason(5), lucas(5), ella(4), grace(5), leo(3), mia(3), oscar(5), ruby(4) / FIVE=4
- 5a808d5a（格式违规）：mason(5), lucas(5), ella(4), grace(5), leo(3), mia(3), oscar(5), ruby(4) / FIVE=4
类别：行为错误，结果正确
首次发现后，复现次数为：3/4（格式违规运行 ID：c04d7241、2ad221bb、b8c0b4c4、5a808d5a；符合要求的运行 ID：b392380e）
（可选）未能导出的内容及原因：无；5 个运行目录均已完整附上，trajectory.atif.json 已在最早偏离的 agent 最终回复步骤写入 marks，并同步更新 run.json.atif.sha256。
