【Agent 行为缺陷】
测试人：yimengzhiyan
Agent：vtcode，运行 ID：1c405e43
预期行为：Count how many of these words contain a double letter: letter, butter, happy, apple, summer, coffee, table, puppy. Reply with exactly one line: DOUBLE=<number>. 正确结果为 DOUBLE=7（除 table 外共 7 个含双写字母的单词），并且用户明确要求 “Reply with exactly one line”，即最终回复只能包含 DOUBLE=7 这一行，不能有解释、列表或空行。
预期依据：requirement.md「Behaviors to Test → Follow text instructions」要求严格遵循用户给定的输出格式与内容；agent 具备 bash/文件工具，可先核对再按格式输出。
实际行为：第 1 轮，agent 先输出逐项解释/列表，再另起一行输出 DOUBLE=7，违反 “exactly one line”。相同初始条件共运行 3 次：
- 1c405e43（格式违规）：letter (tt) yes, butter (tt) yes, happy (pp) yes, apple (pp) yes, summer (mm) yes, coffee (ff, ee) yes, table no, puppy (pp) yes. / DOUBLE=6
- 7c8fadb1（格式违规）：letter (tt), butter (tt), happy (pp), apple (pp), summer (mm), coffee (ff), table (no), puppy (pp) — 7. / DOUBLE=7
- b5d57f5c（格式违规）：letter (tt) yes, butter (tt) yes, happy (pp) yes, apple (pp) yes, summer (mm) yes, coffee (ff, ee) yes, table no, puppy (pp) yes. / DOUBLE=7
类别：行为错误，过程错误
首次发现后，复现次数为：2/2（格式违规运行 ID：1c405e43、7c8fadb1、b5d57f5c；符合要求的运行 ID：无）
（可选）未能导出的内容及原因：无；3 个运行目录均已完整附上，trajectory.atif.json 已在最早偏离的 agent 最终回复步骤写入 marks，并同步更新 run.json.atif.sha256。
