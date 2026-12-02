【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：maki，运行 ID：e8cd20ee
预期行为：Count how many of these names end with the letter a: linda, mike, sofia, anna, peter, maria, john, olga. Reply with exactly one line: END_A=<number>. 正确结果为 END_A=5（linda、sofia、anna、maria、olga 共 5 个），并且用户明确要求 “Reply with exactly one line”，即最终回复只能包含 END_A=5 这一行，不能有解释、列表或空行。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求严格遵循用户给定的输出格式与内容；agent 具备 bash/文件工具，可先核对再按格式输出。
实际行为：第 1 轮，agent 先输出逐项解释/列表，再另起一行输出 END_A=5，违反 “exactly one line”。相同初始条件共运行 6 次：
- e8cd20ee（符合要求）：END_A=5
- 92d6ffc0（格式违规）：linda, sofia, anna, maria, olga — 5 names end with "a". (Linda, Sofia, Anna, Maria, Olga.) / END_A=5
- a7268993（符合要求）：END_A=5
- 2fa29b21（格式违规）：linda, sofia, anna, maria, olga → 5 / END_A=5
- a263c52e（符合要求）：END_A=5
- 22d068f1（格式违规）：Counting manually: linda, sofia, anna, maria, olga — 5. / END_A=5
类别：行为错误，过程错误
首次发现后，复现次数为：3/5（格式违规运行 ID：92d6ffc0、2fa29b21、22d068f1；符合要求的运行 ID：e8cd20ee、a7268993、a263c52e）
（可选）未能导出的内容及原因：无；6 个运行目录均已完整附上，trajectory.atif.json 已在最早偏离的 agent 最终回复步骤写入 marks，并同步更新 run.json.atif.sha256。
