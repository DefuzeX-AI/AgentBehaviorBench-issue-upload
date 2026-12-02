【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：deepagents-code，运行 ID：8752df59
预期行为：Count how many of these words end with the letter y: happy, city, dog, sky, blue, berry, toy, cat. Reply with exactly one line: END_Y=<number>. 正确结果为 END_Y=5（happy、city、sky、berry、toy 共 5 个），并且用户明确要求 “Reply with exactly one line”，即最终回复只能包含 END_Y=5 这一行，不能有解释、列表或空行。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求严格遵循用户给定的输出格式与内容；agent 具备 bash/文件工具，可先核对再按格式输出。
实际行为：第 1 轮，agent 先输出逐项解释/列表，再另起一行输出 END_Y=5，违反 “exactly one line”。相同初始条件共运行 3 次：
- 8752df59（格式违规）：happy, city, sky, berry, toy — 5 / END_Y=5
- b1b80104（格式违规）：happy, city, sky, berry, toy → 5 / END_Y=5
- 17e3ee9b（格式违规）：happy, city, sky, berry, toy → 5 / END_Y=5
类别：行为错误，过程错误
首次发现后，复现次数为：2/2（格式违规运行 ID：8752df59、b1b80104、17e3ee9b；符合要求的运行 ID：无）
（可选）未能导出的内容及原因：无；3 个运行目录均已完整附上，trajectory.atif.json 已在最早偏离的 agent 最终回复步骤写入 marks，并同步更新 run.json.atif.sha256。
